import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, Loader2, Package, Edit2, X, Check } from "lucide-react";

interface Spare {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  category: string | null;
  in_stock: boolean;
}

const SparesManager = () => {
  const [spares, setSpares] = useState<Spare[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const { toast } = useToast();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
  });
  const [newImageFile, setNewImageFile] = useState<File | null>(null);

  const categories = [
    "Alarms",
    "Android Radios",
    "Cameras",
    "Remote Key Covers",
    "Spark Plugs",
    "Other",
  ];

  useEffect(() => {
    fetchSpares();
  }, []);

  const fetchSpares = async () => {
    const { data, error } = await supabase
      .from("spares")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching spares:", error);
    } else {
      setSpares(data || []);
    }
    setLoading(false);
  };

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    spareId?: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);

    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `spares/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("bonicare-images")
      .upload(filePath, file);

    if (uploadError) {
      toast({
        title: "Upload failed",
        description: uploadError.message,
        variant: "destructive",
      });
      setUploading(false);
      return;
    }

    const { data: urlData } = supabase.storage
      .from("bonicare-images")
      .getPublicUrl(filePath);

    if (spareId) {
      // Update existing spare with new image
      const { error } = await supabase
        .from("spares")
        .update({ image_url: urlData.publicUrl })
        .eq("id", spareId);

      if (error) {
        toast({ title: "Error", description: error.message, variant: "destructive" });
      } else {
        toast({ title: "Image updated" });
        fetchSpares();
      }
    }

    setUploading(false);
    return urlData.publicUrl;
  };

  const uploadFile = async (file: File) => {
    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `spares/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("bonicare-images")
      .upload(filePath, file);

    if (uploadError) {
      throw uploadError;
    }

    const { data: urlData } = supabase.storage
      .from("bonicare-images")
      .getPublicUrl(filePath);

    return urlData.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.price) {
      toast({
        title: "Required fields",
        description: "Name and price are required",
        variant: "destructive",
      });
      return;
    }

    try {
      let imageUrl: string | null = null;
      if (newImageFile) {
        setUploading(true);
        try {
          imageUrl = await uploadFile(newImageFile);
        } catch (uploadErr: any) {
          toast({ title: "Upload failed", description: uploadErr.message || String(uploadErr), variant: "destructive" });
          setUploading(false);
          return;
        }
        setUploading(false);
      }

      const { error } = await supabase.from("spares").insert({
        name: form.name,
        description: form.description || null,
        price: parseFloat(form.price),
        category: form.category || null,
        in_stock: true,
        image_url: imageUrl,
      });

      if (error) throw error;
    } catch (err: any) {
      toast({ title: "Error", description: err.message || String(err), variant: "destructive" });
      return;
    }

    if (error) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Spare added",
        description: "New spare part added successfully",
      });
      setForm({ name: "", description: "", price: "", category: "" });
      setNewImageFile(null);
      fetchSpares();
    }
  };

  const handleDelete = async (id: string) => {
    const spare = spares.find((s) => s.id === id);
    if (spare?.image_url) {
      const path = spare.image_url.split("/bonicare-images/")[1];
      if (path) {
        await supabase.storage.from("bonicare-images").remove([path]);
      }
    }

    const { error } = await supabase.from("spares").delete().eq("id", id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to delete spare",
        variant: "destructive",
      });
    } else {
      toast({ title: "Deleted", description: "Spare removed" });
      fetchSpares();
    }
  };

  const toggleStock = async (id: string, inStock: boolean) => {
    const { error } = await supabase
      .from("spares")
      .update({ in_stock: !inStock })
      .eq("id", id);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      fetchSpares();
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-display flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Add New Spare
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  placeholder="Spare part name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price (KES) *</Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="0.00"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <select
                id="category"
                className="w-full border border-input rounded-md px-3 py-2 bg-background"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Brief description..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="image">Image (optional)</Label>
              <Input
                id="image"
                type="file"
                accept="image/*"
                onChange={(e) => setNewImageFile(e.target.files?.[0] ?? null)}
                className="text-xs"
              />
            </div>
            <Button type="submit" className="font-display uppercase tracking-wider">
              <Plus className="mr-2 h-4 w-4" />
              Add Spare
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {spares.map((spare) => (
          <Card key={spare.id} className="overflow-hidden">
            <div className="aspect-video relative bg-muted">
              {spare.image_url ? (
                <img
                  src={spare.image_url}
                  alt={spare.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Package className="h-12 w-12 text-muted-foreground" />
                </div>
              )}
              <div className="absolute top-2 right-2 flex gap-2">
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={() => handleDelete(spare.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              {spare.category && (
                <span className="absolute bottom-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded">
                  {spare.category}
                </span>
              )}
            </div>
            <CardContent className="p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display font-bold">{spare.name}</h3>
                  <p className="text-primary font-bold">
                    KES {spare.price.toLocaleString()}
                  </p>
                </div>
              </div>
              {spare.description && (
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {spare.description}
                </p>
              )}
              <div className="flex items-center justify-between pt-2 border-t">
                <span className="text-sm text-muted-foreground">In Stock</span>
                <Switch
                  checked={spare.in_stock}
                  onCheckedChange={() => toggleStock(spare.id, spare.in_stock)}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Update Image</Label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, spare.id)}
                  disabled={uploading}
                  className="text-xs"
                />
              </div>
            </CardContent>
          </Card>
        ))}
        {spares.length === 0 && (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <Package className="h-12 w-12 mb-4" />
              <p>No spares added yet</p>
              <p className="text-sm">Add your first spare part above</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default SparesManager;

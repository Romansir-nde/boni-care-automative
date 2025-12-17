import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { ShoppingCart, Search, Package, Plus, Minus, MessageCircle, Loader2 } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

interface Spare {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  category: string | null;
  in_stock: boolean;
}

const Spares = () => {
  const [spares, setSpares] = useState<Spare[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { items, addItem, removeItem, updateQuantity, totalItems, totalPrice, clearCart } = useCart();
  const { toast } = useToast();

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
      .eq("in_stock", true)
      .order("name");

    if (error) {
      console.error("Error fetching spares:", error);
    } else {
      setSpares(data || []);
    }
    setLoading(false);
  };

  const filteredSpares = spares.filter((spare) => {
    const matchesSearch = spare.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = !selectedCategory || spare.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (spare: Spare) => {
    addItem({
      id: spare.id,
      name: spare.name,
      price: spare.price,
      image_url: spare.image_url,
    });
    toast({
      title: "Added to cart",
      description: `${spare.name} added to your cart`,
    });
  };

  const handleWhatsAppInquiry = () => {
    const itemsList = items
      .map((item) => `- ${item.name} (x${item.quantity}) - KES ${(item.price * item.quantity).toLocaleString()}`)
      .join("\n");
    const message = `Hi Boni Care! I'm interested in the following spare parts:\n\n${itemsList}\n\nTotal: KES ${totalPrice.toLocaleString()}\n\nPlease let me know availability and delivery options.`;
    const whatsappUrl = `https://wa.me/254769796069?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 bg-industrial-gradient text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Spare <span className="text-primary">Parts</span>
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Quality automotive spare parts and accessories. Add items to your cart and inquire via WhatsApp.
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search spares..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === null ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(null)}
              >
                All
              </Button>
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </Button>
              ))}
            </div>
            <Sheet>
              <SheetTrigger asChild>
                <Button className="relative">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Cart
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle className="font-display">Your Cart</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-4">
                  {items.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      Your cart is empty
                    </p>
                  ) : (
                    <>
                      {items.map((item) => (
                        <div key={item.id} className="flex gap-3 py-3 border-b">
                          <div className="w-16 h-16 bg-muted rounded overflow-hidden flex-shrink-0">
                            {item.image_url ? (
                              <img
                                src={item.image_url}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <Package className="h-6 w-6 text-muted-foreground" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium truncate">{item.name}</h4>
                            <p className="text-primary font-bold text-sm">
                              KES {item.price.toLocaleString()}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="text-sm">{item.quantity}</span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                      <div className="pt-4 space-y-4">
                        <div className="flex justify-between font-display text-lg">
                          <span>Total:</span>
                          <span className="text-primary font-bold">
                            KES {totalPrice.toLocaleString()}
                          </span>
                        </div>
                        <Button
                          className="w-full font-display uppercase tracking-wider"
                          onClick={handleWhatsAppInquiry}
                        >
                          <MessageCircle className="mr-2 h-4 w-4" />
                          Inquire via WhatsApp
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full"
                          onClick={clearCart}
                        >
                          Clear Cart
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filteredSpares.length === 0 ? (
            <div className="text-center py-20">
              <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="font-display text-xl mb-2">No spares found</h3>
              <p className="text-muted-foreground">
                {search ? "Try a different search term" : "Check back soon for new products"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredSpares.map((spare) => (
                <Card key={spare.id} className="overflow-hidden group">
                  <div className="aspect-square relative bg-muted">
                    {spare.image_url ? (
                      <img
                        src={spare.image_url}
                        alt={spare.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="h-16 w-16 text-muted-foreground" />
                      </div>
                    )}
                    {spare.category && (
                      <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded">
                        {spare.category}
                      </span>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-display font-bold text-lg mb-1">{spare.name}</h3>
                    {spare.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {spare.description}
                      </p>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-primary font-bold text-lg">
                        KES {spare.price.toLocaleString()}
                      </span>
                      <Button
                        size="sm"
                        onClick={() => handleAddToCart(spare)}
                      >
                        <Plus className="h-4 w-4 mr-1" />
                        Add
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Spares;

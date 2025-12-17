import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/Layout";
import WhatsAppButton from "@/components/WhatsAppButton";

const services = [
  "Diagnostics",
  "Spark Plugs",
  "Oil Change Service",
  "Suspension",
  "Wheel Balancing",
  "Wheel Alignment",
  "Key Programming/Spare",
  "Vehicle Electronics",
  "Other (Please specify)",
];

const Booking = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    vehicle: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke("send-booking-email", {
        body: formData,
      });

      if (error) {
        // Surface backend error details when available
        const errMsg = (error && (error.message || JSON.stringify(error))) || "Unknown error";
        throw new Error(errMsg);
      }

      toast({
        title: "Booking Request Sent!",
        description: "We'll get back to you shortly. A confirmation email has been sent to your inbox.",
      });
      
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        vehicle: "",
        message: "",
      });
    } catch (error: any) {
      console.error("Error sending booking:", error);
      const friendly = error?.message ? String(error.message) : "Failed to send booking request. Please try again or contact us via WhatsApp.";
      toast({
        title: "Error sending booking",
        description: friendly,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 bg-industrial-gradient text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Book a <span className="text-primary">Service</span>
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Fill out the form below and we'll get back to you as soon as possible.
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-xl p-8">
                <h2 className="font-display text-2xl font-bold mb-6">Request a Service</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name *</label>
                      <Input
                        required
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email Address *</label>
                      <Input
                        type="email"
                        required
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone Number *</label>
                      <Input
                        type="tel"
                        required
                        placeholder="0769796069"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Service Needed *</label>
                      <Select
                        value={formData.service}
                        onValueChange={(value) => setFormData({ ...formData, service: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {services.map((service) => (
                            <SelectItem key={service} value={service}>
                              {service}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Vehicle Details</label>
                    <Input
                      placeholder="e.g., Toyota Corolla 2020"
                      value={formData.vehicle}
                      onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Additional Message</label>
                    <Textarea
                      placeholder="Describe your issue or any specific requirements..."
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full font-display uppercase tracking-wider"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="mr-2" size={18} />
                        Submit Booking Request
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </div>

            {/* Contact Info Sidebar */}
            <div>
              <div className="bg-secondary text-secondary-foreground rounded-xl p-8 sticky top-28">
                <h3 className="font-display text-xl font-bold mb-6 text-primary">Contact Information</h3>
                
                <div className="space-y-6">
                  <a href="mailto:Bonicareba@gmail.com" className="flex items-start gap-4 group">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="text-primary" size={20} />
                    </div>
                    <div>
                      <p className="font-medium group-hover:text-primary transition-colors">Email Us</p>
                      <p className="text-secondary-foreground/70 text-sm">Bonicareba@gmail.com</p>
                    </div>
                  </a>

                  <a href="tel:0769796069" className="flex items-start gap-4 group">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="text-primary" size={20} />
                    </div>
                    <div>
                      <p className="font-medium group-hover:text-primary transition-colors">Call Us</p>
                      <p className="text-secondary-foreground/70 text-sm">0769796069</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-primary" size={20} />
                    </div>
                    <div>
                      <p className="font-medium">Visit Us</p>
                      <p className="text-secondary-foreground/70 text-sm">
                        Kisii County, Kenya<br />
                        Postal Code: 40200
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-secondary-foreground/20">
                  <p className="text-sm text-secondary-foreground/70 mb-4">
                    For faster response, reach us on WhatsApp:
                  </p>
                  <WhatsAppButton size="md" className="w-full justify-center" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Booking;

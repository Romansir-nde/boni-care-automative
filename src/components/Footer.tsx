import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import Logo from "./Logo";
import WhatsAppButton from "./WhatsAppButton";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Logo size="md" className="mb-6" />
            <p className="text-secondary-foreground/80 leading-relaxed">
              Professional automotive care and repair services. Your trusted partner for all vehicle maintenance needs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg uppercase tracking-wider mb-6 text-primary">
              Quick Links
            </h3>
            <div className="flex flex-col gap-3">
              <Link to="/" className="text-secondary-foreground/80 hover:text-primary transition-colors">Home</Link>
              <Link to="/services" className="text-secondary-foreground/80 hover:text-primary transition-colors">Services</Link>
              <Link to="/spares" className="text-secondary-foreground/80 hover:text-primary transition-colors">Spares Shop</Link>
              <Link to="/about" className="text-secondary-foreground/80 hover:text-primary transition-colors">About Us</Link>
              <Link to="/gallery" className="text-secondary-foreground/80 hover:text-primary transition-colors">Gallery</Link>
              <Link to="/booking" className="text-secondary-foreground/80 hover:text-primary transition-colors">Book a Service</Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-lg uppercase tracking-wider mb-6 text-primary">
              Our Services
            </h3>
            <div className="flex flex-col gap-3 text-secondary-foreground/80">
              <span>Diagnostics</span>
              <span>Oil Change Service</span>
              <span>Wheel Alignment</span>
              <span>Suspension Repair</span>
              <span>Vehicle Electronics</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg uppercase tracking-wider mb-6 text-primary">
              Contact Us
            </h3>
            <div className="flex flex-col gap-4">
              <a href="mailto:Bonicareba@gmail.com" className="flex items-center gap-3 text-secondary-foreground/80 hover:text-primary transition-colors">
                <Mail size={18} />
                <span>Bonicareba@gmail.com</span>
              </a>
              <a href="tel:0769796069" className="flex items-center gap-3 text-secondary-foreground/80 hover:text-primary transition-colors">
                <Phone size={18} />
                <span>0769796069</span>
              </a>
              <div className="flex items-start gap-3 text-secondary-foreground/80">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>Kisii County, Kenya<br />Postal Code: 40200</span>
              </div>
              <div className="mt-2">
                <WhatsAppButton size="sm" />
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 mt-12 pt-8 text-center text-secondary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Boni Care. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

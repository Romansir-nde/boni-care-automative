import { Link } from "react-router-dom";
import { ArrowRight, Wrench, Settings, Car } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import heroImage from "@/assets/hero-car.jpg";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-hero-overlay" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-fade-in">
              <Wrench className="text-primary" size={18} />
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Professional Auto Care</span>
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Expert Mechanical <br />
              <span className="text-primary">Services</span> You Can Trust
            </h1>
            
            <p className="text-white/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
              From diagnostics to complete repairs, Boni Care delivers quality automotive service with expertise and dedication.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Link to="/booking">
                <Button size="lg" className="font-display uppercase tracking-wider text-lg px-10 py-7 group">
                  Get Started
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="font-display uppercase tracking-wider text-lg px-10 py-7 border-white/30 text-white hover:bg-white/10">
                  Our Services
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-primary rounded-full" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Wrench, title: "Expert Technicians", desc: "Skilled professionals with years of experience" },
              { icon: Settings, title: "Quality Parts", desc: "Only genuine and reliable parts used" },
              { icon: Car, title: "All Vehicles", desc: "Service for all makes and models" },
            ].map((feature, index) => (
              <div 
                key={index}
                className="bg-card p-8 rounded-xl text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-xl mb-6">
                  <feature.icon className="text-primary" size={32} />
                </div>
                <h3 className="font-display text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary-foreground mb-6">
            Ready to Get Your Vehicle Serviced?
          </h2>
          <p className="text-secondary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            Book your appointment today and experience professional automotive care that you can trust.
          </p>
          <Link to="/booking">
            <Button size="lg" className="font-display uppercase tracking-wider text-lg px-12 py-7">
              Book Now
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;

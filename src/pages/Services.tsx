import { Link } from "react-router-dom";
import { 
  Gauge, 
  Zap, 
  Droplets, 
  ToggleLeft, 
  CircleDot, 
  Target, 
  Key, 
  Cpu,
  MessageSquare 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";

const services = [
  {
    icon: Gauge,
    title: "Diagnostics",
    description: "Comprehensive vehicle diagnostics using advanced equipment to identify and troubleshoot any issues with your car.",
  },
  {
    icon: Zap,
    title: "Spark Plugs",
    description: "Spark plug inspection, cleaning, and replacement services to ensure optimal engine performance and fuel efficiency.",
  },
  {
    icon: Droplets,
    title: "Oil Change Service",
    description: "Regular oil changes with quality oils and filters to keep your engine running smoothly and extend its lifespan.",
  },
  {
    icon: ToggleLeft,
    title: "Suspension",
    description: "Complete suspension repair and maintenance including shocks, struts, and springs for a comfortable ride.",
  },
  {
    icon: CircleDot,
    title: "Wheel Balancing",
    description: "Precision wheel balancing to eliminate vibrations, improve tire life, and ensure a smooth driving experience.",
  },
  {
    icon: Target,
    title: "Wheel Alignment",
    description: "Professional wheel alignment services to correct your vehicle's steering and prevent uneven tire wear.",
  },
  {
    icon: Key,
    title: "Key Programming/Spare",
    description: "Car key programming, duplication, and spare key creation for all vehicle makes and models.",
  },
  {
    icon: Cpu,
    title: "Vehicle Electronics",
    description: "Expert repair and installation of vehicle electronics including sensors, wiring, and computer systems.",
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 bg-industrial-gradient text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-primary">Services</span>
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Professional automotive services tailored to keep your vehicle running at its best.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-card border border-border rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/30"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-xl mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <service.icon className="text-primary group-hover:text-primary-foreground transition-colors" size={28} />
                </div>
                <h3 className="font-display text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Request */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-xl mb-6">
              <MessageSquare className="text-primary" size={32} />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Need Something Else?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Don't see the service you need? No problem! Let us know what you're looking for and we'll do our best to help.
            </p>
            <Link to="/booking">
              <Button size="lg" className="font-display uppercase tracking-wider">
                Request Custom Service
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;

import { CheckCircle, Award, Clock, Users } from "lucide-react";
import Layout from "@/components/Layout";
import ownerImage from "@/assets/owner.jpg";

const About = () => {
  const values = [
    { icon: CheckCircle, title: "Quality Service", desc: "We never compromise on the quality of our work" },
    { icon: Award, title: "Expertise", desc: "Years of experience in automotive repair" },
    { icon: Clock, title: "Reliability", desc: "On-time service you can count on" },
    { icon: Users, title: "Customer Focus", desc: "Your satisfaction is our priority" },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 bg-industrial-gradient text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-primary">Boni Care</span>
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Your trusted partner for professional automotive services in Kisii County, Kenya.
          </p>
        </div>
      </section>

      {/* Owner Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={ownerImage} 
                  alt="Owner of Boni Care" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary rounded-xl -z-10" />
              <div className="absolute -top-6 -left-6 w-32 h-32 border-4 border-primary/30 rounded-xl -z-10" />
            </div>

            {/* Content */}
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
                Meet the <span className="text-primary">Expert</span> Behind Boni Care
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                At Boni Care, we believe in delivering exceptional automotive services with a personal touch. 
                Our founder brings years of hands-on experience in mechanical engineering and a passion for 
                keeping vehicles running at their best.
              </p>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Every vehicle that comes through our doors receives the same level of care and attention to detail. 
                We combine traditional craftsmanship with modern diagnostic technology to provide comprehensive 
                solutions for all your automotive needs.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                {values.map((value, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <value.icon className="text-primary flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h4 className="font-display font-bold">{value.title}</h4>
                      <p className="text-muted-foreground text-sm">{value.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-8">
            Visit <span className="text-primary">Our Location</span>
          </h2>
          <div className="max-w-md mx-auto bg-card rounded-xl p-8 shadow-lg">
            <div className="text-6xl mb-4">📍</div>
            <h3 className="font-display text-xl font-bold mb-2">Boni Care Auto Services</h3>
            <p className="text-muted-foreground">
              Kisii County, Kenya<br />
              Postal Code: 40200
            </p>
            <p className="text-muted-foreground mt-4">
              <strong className="text-foreground">Phone:</strong> 0769796069<br />
              <strong className="text-foreground">Email:</strong> Bonicareba@gmail.com
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;

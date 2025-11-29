import { CheckCircle2 } from "lucide-react";

const About = () => {
  const features = [
    "Premium Quality Products",
    "Fast & Reliable Delivery",
    "Secure Payment Options",
    "24/7 Customer Support",
    "Easy Returns & Exchanges",
    "Authentic Products Guaranteed",
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              About Vachhraj
            </h2>
            <p className="text-lg text-muted-foreground">
              Your trusted partner for premium quality products
            </p>
          </div>

          <div className="space-y-8 animate-slide-up">
            <div className="bg-card rounded-2xl p-8 shadow-md">
              <h3 className="text-2xl font-semibold text-foreground mb-4">
                Who We Are
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                At Vachhraj, we are passionate about bringing you the finest selection of products
                at competitive prices. With years of experience in the industry, we have built a
                reputation for quality, reliability, and exceptional customer service. Our mission
                is to make premium products accessible to everyone through convenient ordering
                via WhatsApp and phone.
              </p>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-md">
              <h3 className="text-2xl font-semibold text-foreground mb-6">
                Why Choose Us
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="text-accent h-6 w-6 flex-shrink-0" />
                    <span className="text-foreground font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions? We're here to help! Reach out to us via WhatsApp or phone
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <Card className="hover:shadow-xl transition-shadow duration-300 animate-slide-up">
            <CardContent className="p-8 text-center">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="text-accent h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">WhatsApp</h3>
              <p className="text-muted-foreground mb-4">Chat with us instantly</p>
              <Button
                className="bg-accent hover:bg-accent/90"
                onClick={() => window.open("https://wa.me/918160186492", "_blank")}
              >
                Message on WhatsApp
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-xl transition-shadow duration-300 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <CardContent className="p-8 text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="text-primary h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Phone</h3>
              <p className="text-muted-foreground mb-4">Call Darshit patel</p>
              <Button
                variant="outline"
                onClick={() => window.open("tel:+918160186492", "_self")}
              >
                <Phone className="mr-2 h-4 w-4" />
                +91 8160186492
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="bg-gradient-to-br from-primary to-primary/80 text-white animate-scale-in">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-semibold mb-4">Ready to Order?</h3>
              <p className="mb-6 opacity-95">
                Browse our products and place your order now. We're available to assist you with
                any questions or special requests!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90"
                  onClick={() => {
                    const element = document.getElementById("products");
                    if (element) element.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  View Products
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white text-white hover:bg-white/10"
                  onClick={() => window.open("https://wa.me/918160186492", "_blank")}
                >
                  Order via WhatsApp
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;

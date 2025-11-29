import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const scrollToProducts = () => {
    const element = document.getElementById("products");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(51, 65, 85, 0.95) 0%, rgba(71, 85, 105, 0.90) 100%), url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Welcome to <span className="text-accent">Vachhraj</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 font-light">
            Discover Premium Quality Products at Unbeatable Prices
          </p>
          <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
            Shop with confidence and get your favorite products delivered to your doorstep.
            Order now via WhatsApp or call us directly!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              onClick={scrollToProducts}
              className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 group"
            >
              Browse Products
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => window.open("https://wa.me/918160186492", "_blank")}
              className="bg-accent hover:bg-accent/90 text-white border-accent text-lg px-8 py-6"
            >
              Order on WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Shield, Truck, MessageCircle } from "lucide-react";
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
        backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(88, 28, 135, 0.85) 50%, rgba(15, 23, 42, 0.90) 100%), url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-amber-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-emerald-500 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-purple-500 rounded-full blur-2xl"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-3 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-full px-6 py-3 mb-8 animate-fade-in">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-sm text-gray-300">Trusted by 50,000+ Customers</span>
            <Shield className="w-4 h-4 text-emerald-400" />
          </div>

          {/* Main Heading */}
          <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
              Welcome to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-emerald-400">
                Vachhraj
              </span>
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-emerald-400 mx-auto mb-8 rounded-full"></div>
          </div>

          {/* Subheading */}
          <div className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <p className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-6 font-light leading-relaxed">
              Discover <span className="text-amber-400 font-semibold">Premium Quality</span> Products at{" "}
              <span className="text-emerald-400 font-semibold">Unbeatable Prices</span>
            </p>
            <p className="text-lg text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              Shop with confidence and get your favorite products delivered to your doorstep. 
              Experience exceptional service with secure payments and 24/7 customer support.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.6s" }}>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <Truck className="w-5 h-5 text-amber-400" />
              <span>Fast Delivery</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <Shield className="w-5 h-5 text-emerald-400" />
              <span>Quality Guaranteed</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <MessageCircle className="w-5 h-5 text-amber-400" />
              <span>24/7 Support</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="animate-fade-in" style={{ animationDelay: "0.8s" }}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                onClick={scrollToProducts}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white border-0 text-lg px-8 py-6 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
              >
                Browse Premium Products
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => window.open("https://wa.me/918160186492", "_blank")}
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white border-0 text-lg px-8 py-6 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
              >
                <MessageCircle className="mr-2 group-hover:scale-110 transition-transform duration-300" />
                Order on WhatsApp
              </Button>
            </div>

            {/* Contact Info */}
            <div className="mt-8 text-center">
              <p className="text-gray-400 text-sm mb-2">Prefer to call? Speak directly with Darshit Patel</p>
              <button
                onClick={() => window.open("tel:+918160186492", "_self")}
                className="text-amber-400 hover:text-amber-300 transition-colors duration-300 font-semibold text-lg"
              >
                +91 8160186492
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-amber-400/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-amber-400/70 rounded-full mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
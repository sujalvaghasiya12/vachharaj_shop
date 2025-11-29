import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, MessageCircle, Star } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 right-10 w-24 h-24 bg-amber-500 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 left-10 w-32 h-32 bg-emerald-500 rounded-full blur-xl"></div>
        <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-purple-500 rounded-full blur-lg"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
            <span className="text-sm font-medium text-amber-400 uppercase tracking-wider">
              Contact Us
            </span>
            <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-emerald-400">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-emerald-400 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Have questions? We're here to help! Reach out to us via WhatsApp or phone for instant assistance
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* WhatsApp Card */}
          <Card className="bg-slate-800/80 backdrop-blur-sm border-slate-700/50 hover:border-amber-400/30 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
            <CardContent className="p-8 text-center">
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <MessageCircle className="text-white h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">WhatsApp</h3>
              <p className="text-gray-400 mb-6">Chat with us instantly for quick responses</p>
              <Button
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105"
                onClick={() => window.open("https://wa.me/918160186492", "_blank")}
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Message on WhatsApp
              </Button>
            </CardContent>
          </Card>

          {/* Phone Card */}
          <Card className="bg-slate-800/80 backdrop-blur-sm border-slate-700/50 hover:border-amber-400/30 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group" style={{ animationDelay: "0.1s" }}>
            <CardContent className="p-8 text-center">
              <div className="bg-gradient-to-br from-amber-500 to-amber-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Phone className="text-white h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Direct Call</h3>
              <p className="text-gray-400 mb-2">Speak directly with Darshit Patel</p>
              <div className="flex items-center justify-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <Button
                variant="outline"
                className="border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105"
                onClick={() => window.open("tel:+918160186492", "_self")}
              >
                <Phone className="mr-2 h-5 w-5" />
                +91 8160186492
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="max-w-2xl mx-auto">
          <Card className="bg-gradient-to-br from-amber-500/90 to-amber-600 border-amber-400/30 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-1">
            <CardContent className="p-10 text-center relative overflow-hidden">
              {/* Background pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-amber-300/10 rounded-full translate-y-12 -translate-x-12"></div>
              
              <div className="relative z-10">
                <h3 className="text-3xl font-bold text-white mb-4">Ready to Order?</h3>
                <p className="text-amber-100 mb-8 text-lg leading-relaxed">
                  Browse our premium products and place your order now. We're available to assist you with
                  any questions or special requests!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    className="bg-white text-slate-900 hover:bg-white/90 font-bold py-4 px-8 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg border-2 border-transparent"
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
                    className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-slate-900 font-bold py-4 px-8 rounded-xl transition-all duration-300 hover:scale-105"
                    onClick={() => window.open("https://wa.me/918160186492", "_blank")}
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Order via WhatsApp
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-4 text-gray-500 text-sm">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-amber-400/50"></div>
            <span className="flex items-center gap-2">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              Trusted by Thousands
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            </span>
            <div className="w-8 h-px bg-gradient-to-r from-amber-400/50 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
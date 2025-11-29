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
    <section id="about" className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-purple-500 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-amber-500 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-emerald-400 rounded-full blur-lg"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
              <span className="text-sm font-medium text-amber-400 uppercase tracking-wider">
                About Us
              </span>
              <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-emerald-400">Vachhraj</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-emerald-400 mx-auto mb-6 rounded-full"></div>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Your trusted partner for premium quality products with exceptional service and reliability
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div className="group">
              <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-slate-700/50 hover:border-amber-400/30 hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <span className="text-white font-bold text-lg">V</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Who We Are
                  </h3>
                </div>
                <p className="text-gray-300 leading-relaxed text-justify">
                  At Vachhraj, we are passionate about bringing you the finest selection of products
                  at competitive prices. With years of experience in the industry, we have built a
                  reputation for quality, reliability, and exceptional customer service. Our mission
                  is to make premium products accessible to everyone through convenient ordering
                  via WhatsApp and phone.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="bg-gradient-to-br from-purple-900/40 to-amber-900/20 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-purple-700/30 hover:border-emerald-400/30 hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <CheckCircle2 className="text-white h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Why Choose Us
                  </h3>
                </div>
                <div className="space-y-4">
                  {features.map((feature, index) => (
                    <div 
                      key={index} 
                      className="flex items-center gap-4 p-3 rounded-xl bg-slate-800/60 backdrop-blur-sm hover:bg-slate-700/60 hover:shadow-lg transition-all duration-300 group/item border border-slate-700/30"
                    >
                      <CheckCircle2 className="text-amber-400 h-5 w-5 flex-shrink-0 group-hover/item:scale-110 transition-transform duration-300" />
                      <span className="text-gray-200 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-slate-700/50">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="group">
                <div className="text-3xl font-bold text-amber-400 group-hover:scale-110 transition-transform duration-300">50K+</div>
                <div className="text-gray-400 text-sm mt-2">Happy Customers</div>
              </div>
              <div className="group">
                <div className="text-3xl font-bold text-emerald-400 group-hover:scale-110 transition-transform duration-300">100+</div>
                <div className="text-gray-400 text-sm mt-2">Products</div>
              </div>
              <div className="group">
                <div className="text-3xl font-bold text-purple-400 group-hover:scale-110 transition-transform duration-300">24/7</div>
                <div className="text-gray-400 text-sm mt-2">Support</div>
              </div>
              <div className="group">
                <div className="text-3xl font-bold text-amber-400 group-hover:scale-110 transition-transform duration-300">5★</div>
                <div className="text-gray-400 text-sm mt-2">Rating</div>
              </div>
            </div>
          </div>

          {/* Additional decorative element inspired by the Arabic design */}
          <div className="text-center mt-12">
            <div className="inline-flex items-center gap-4 text-gray-500 text-sm">
              <div className="w-8 h-px bg-gradient-to-r from-transparent to-amber-400/50"></div>
              <span>Trusted & Reliable</span>
              <div className="w-8 h-px bg-gradient-to-r from-amber-400/50 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
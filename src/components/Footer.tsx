import { Heart, MapPin, Phone, MessageCircle, Shield, Truck } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 relative overflow-hidden border-t border-slate-700/50">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5">
        <div className="absolute bottom-10 left-10 w-16 h-16 bg-amber-500 rounded-full blur-lg"></div>
        <div className="absolute top-10 right-10 w-20 h-20 bg-emerald-500 rounded-full blur-xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="py-12">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Brand Section */}
            <div className="text-center lg:text-left">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-emerald-400 bg-clip-text text-transparent mb-4">
                Vachhraj
              </h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Premium quality products with exceptional service. Your trusted partner for all your needs.
              </p>
              <div className="flex items-center justify-center lg:justify-start gap-2 text-amber-400">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Shield key={star} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm text-gray-400">Trusted Seller</span>
              </div>
            </div>

            {/* Contact Info */}
            <div className="text-center">
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                <span className="text-sm font-medium text-amber-400 uppercase tracking-wider">
                  Contact Info
                </span>
                <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-center gap-3 text-gray-300">
                  <MapPin className="w-5 h-5 text-amber-400" />
                  <span className="text-sm">
                    Shop no-9, Saiamro, Part-1,<br />
                    Near BRTS Busstop, Cosad, Surat
                  </span>
                </div>
                <div className="flex items-center justify-center gap-3 text-gray-300">
                  <Phone className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm">+91 8160186492</span>
                </div>
                <div className="flex items-center justify-center gap-3 text-gray-300">
                  <MessageCircle className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm">Available on WhatsApp</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="text-center lg:text-right">
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                <span className="text-sm font-medium text-emerald-400 uppercase tracking-wider">
                  Quick Access
                </span>
                <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
              </div>
              
              <div className="space-y-2">
                <button 
                  onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-gray-300 hover:text-amber-400 transition-colors duration-300 text-sm"
                >
                  View Products
                </button>
                <button 
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-gray-300 hover:text-amber-400 transition-colors duration-300 text-sm"
                >
                  About Us
                </button>
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-gray-300 hover:text-amber-400 transition-colors duration-300 text-sm"
                >
                  Contact Us
                </button>
                <button 
                  onClick={() => window.open('https://wa.me/918160186492', '_blank')}
                  className="block text-gray-300 hover:text-emerald-400 transition-colors duration-300 text-sm"
                >
                  Order via WhatsApp
                </button>
              </div>
            </div>
          </div>

          {/* Features Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-slate-700/50 mb-8">
            <div className="text-center">
              <Truck className="w-8 h-8 text-amber-400 mx-auto mb-2" />
              <p className="text-sm text-gray-300">Fast Delivery</p>
            </div>
            <div className="text-center">
              <Shield className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
              <p className="text-sm text-gray-300">Quality Guaranteed</p>
            </div>
            <div className="text-center">
              <MessageCircle className="w-8 h-8 text-amber-400 mx-auto mb-2" />
              <p className="text-sm text-gray-300">24/7 Support</p>
            </div>
            <div className="text-center">
              <Heart className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
              <p className="text-sm text-gray-300">Trusted Seller</p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="text-center">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-4">
              <div className="text-sm text-gray-400">
                © {currentYear} Vachhraj. All rights reserved.
              </div>
              
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span>Owned by Darshit Patel</span>
                <div className="w-1 h-1 bg-amber-400 rounded-full"></div>
                <span>Made with</span>
                <Heart className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>for our customers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import { MessageCircle, Phone, X } from "lucide-react";
import { useState } from "react";

const WhatsAppButton = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      {/* Main WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {/* Expanded Menu */}
        {isExpanded && (
          <div className="absolute bottom-16 right-0 mb-4 space-y-3 animate-scale-in">
            {/* Call Button */}
            <a
              href="tel:+918160186492"
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-full p-4 shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center group"
              aria-label="Call Darshit Patel"
            >
              <Phone className="h-6 w-6 group-hover:scale-110 transition-transform" />
              <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                <Phone className="w-3 h-3" />
              </span>
            </a>

            {/* Quick Order Button */}
            <button
              onClick={() => {
                const message = encodeURIComponent(
                  "Hi, I'd like to place an order. Can you share your product catalog?"
                );
                window.open(`https://wa.me/918160186492?text=${message}`, "_blank");
              }}
              className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-full p-4 shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center group"
              aria-label="Quick Order"
            >
              <span className="text-sm font-bold">📦</span>
              <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                !
              </span>
            </button>
          </div>
        )}

        {/* Main WhatsApp Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white rounded-full p-4 shadow-2xl hover:scale-110 transition-all duration-300 group relative"
          aria-label="Chat on WhatsApp"
        >
          {isExpanded ? (
            <X className="h-7 w-7 group-hover:rotate-90 transition-transform duration-300" />
          ) : (
            <MessageCircle className="h-7 w-7 group-hover:rotate-12 transition-transform duration-300" />
          )}
          
          {/* Notification Badge */}
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center animate-pulse border-2 border-slate-900">
            <MessageCircle className="w-3 h-3" />
          </span>

          {/* Pulse Animation */}
          <div className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-20"></div>
        </button>

        {/* Direct WhatsApp Link (hidden but accessible) */}
        <a
          href="https://wa.me/918160186492"
          target="_blank"
          rel="noopener noreferrer"
          className="sr-only"
          aria-label="Chat on WhatsApp"
        >
          Chat on WhatsApp
        </a>
      </div>

      {/* Floating Contact Info */}
      <div className="fixed bottom-6 left-6 z-50">
        <div className="bg-slate-800/90 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4 shadow-2xl max-w-xs animate-slide-in-left">
          <div className="text-center">
            <p className="text-sm text-gray-300 mb-2">Need help?</p>
            <p className="text-xs text-amber-400 font-semibold mb-1">Darshit Patel</p>
            <a
              href="tel:+918160186492"
              className="text-emerald-400 hover:text-emerald-300 text-sm font-semibold transition-colors duration-300"
            >
              +91 8160186492
            </a>
            <div className="flex items-center justify-center gap-1 mt-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-xs text-gray-400">Available Now</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WhatsAppButton;
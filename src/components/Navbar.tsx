import { Menu, X, Phone, MessageCircle, Star } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const { isMobile } = useIsMobile();

  const navItems = [
    { id: "home", label: "Home" },
    { id: "products", label: "Products" },
    { id: "about", label: "About Us" },
    { id: "testimonials", label: "Reviews" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Update scroll progress
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollProgress(scrolled);
      
      // Update active section based on scroll position
      const current = navItems.find(item => {
        const element = document.getElementById(item.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current.id);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav className={`
      fixed top-0 left-0 right-0 z-50 transition-all duration-500
      ${isScrolled 
        ? "bg-slate-900/95 backdrop-blur-xl border-b border-slate-700/50 shadow-2xl" 
        : "bg-slate-900/80 backdrop-blur-md border-b border-slate-700/30"
      }
    `}>
      {/* Scroll Progress Bar */}
      {isScrolled && (
        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-slate-700/30">
          <div 
            className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
            style={{ width: `${scrollProgress}%` }}
          ></div>
        </div>
      )}

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">V</span>
            </div>
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-amber-400 to-emerald-400 bg-clip-text text-transparent">
                Vachhraj
              </span>
              {!isMobile && (
                <div className="flex items-center gap-1 mt-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`
                  px-4 py-2 transition-all duration-300 font-medium rounded-lg relative
                  ${activeSection === item.id 
                    ? "text-amber-400" 
                    : "text-gray-300 hover:text-amber-400"
                  }
                `}
              >
                <span className="relative">
                  {item.label}
                  {/* Active/Hover Underline */}
                  <span className={`
                    absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-amber-400 to-emerald-400 
                    transition-all duration-300 transform origin-left
                    ${activeSection === item.id 
                      ? "scale-x-100 opacity-100" 
                      : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                    }
                  `}></span>
                </span>
              </button>
            ))}
            
            {/* Contact Buttons */}
            <div className="flex items-center gap-2 ml-4 pl-4 border-l border-slate-700/50">
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open("tel:+918160186492", "_self")}
                className="border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-white transition-all duration-300"
              >
                <Phone className="h-4 w-4 mr-2" />
                Call
              </Button>
              <Button
                onClick={() => window.open("https://wa.me/918160186492", "_blank")}
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white border-0 transition-all duration-300 hover:scale-105 shadow-lg"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Order Now
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-300 hover:text-amber-400 transition-colors duration-300 p-2 rounded-lg hover:bg-slate-800/50"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`
          md:hidden overflow-hidden transition-all duration-300 ease-in-out
          ${isOpen ? 'max-h-96 opacity-100 py-4 border-t border-slate-700/50' : 'max-h-0 opacity-0'}
        `}>
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`
                  px-4 py-3 transition-all duration-300 font-medium rounded-lg text-left flex items-center
                  ${activeSection === item.id 
                    ? "text-amber-400 bg-slate-800/50" 
                    : "text-gray-300 hover:text-amber-400 hover:bg-slate-800/50"
                  }
                `}
              >
                <div className={`
                  w-1 h-6 bg-gradient-to-b from-amber-400 to-emerald-400 rounded-full mr-3 transition-opacity duration-300
                  ${activeSection === item.id ? "opacity-100" : "opacity-0"}
                `}></div>
                {item.label}
              </button>
            ))}
            
            {/* Mobile Contact Buttons */}
            <div className="flex flex-col gap-2 pt-4 mt-2 border-t border-slate-700/50">
              <Button
                variant="outline"
                onClick={() => window.open("tel:+918160186492", "_self")}
                className="border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-white transition-all duration-300 justify-center"
              >
                <Phone className="h-4 w-4 mr-2" />
                Call Darshit Patel
              </Button>
              <Button
                onClick={() => window.open("https://wa.me/918160186492", "_blank")}
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white border-0 transition-all duration-300 hover:scale-105 justify-center shadow-lg"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Order on WhatsApp
              </Button>
            </div>

            {/* Quick Contact Info */}
            <div className="bg-slate-800/50 rounded-lg p-4 mt-2">
              <p className="text-sm text-gray-400 text-center">Need help? Contact us directly</p>
              <a 
                href="tel:+918160186492" 
                className="text-amber-400 font-semibold text-center block mt-1 hover:text-amber-300 transition-colors"
              >
                +91 8160186492
              </a>
              <div className="flex items-center justify-center gap-1 mt-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-gray-500">Available Now</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
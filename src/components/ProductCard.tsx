import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Star, Shield } from "lucide-react";

interface ProductCardProps {
  name: string;
  price: string;
  description: string;
  image: string;
  rating?: number;
  features?: string[];
}

const ProductCard = ({ name, price, description, image, rating = 4.5, features = [] }: ProductCardProps) => {
  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hi, I'm interested in ordering: ${name} - ${price}\n\nProduct Details: ${description}`
    );
    window.open(`https://wa.me/918160186492?text=${message}`, "_blank");
  };

  const handleCallOrder = () => {
    window.open("tel:+918160186492", "_self");
  };

  return (
    <Card className="group bg-slate-800/80 backdrop-blur-sm border-slate-700/50 hover:border-amber-400/30 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden">
      {/* Product Image with Overlay */}
      <div className="relative overflow-hidden aspect-square">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Rating Badge */}
        <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span className="text-xs font-semibold text-white">{rating}</span>
        </div>

        {/* Trust Badge */}
        <div className="absolute top-3 right-3 bg-emerald-600/90 backdrop-blur-sm rounded-full px-2 py-1">
          <Shield className="w-3 h-3 text-white" />
        </div>
      </div>

      <CardContent className="p-6">
        {/* Product Name */}
        <h3 className="text-xl font-bold text-white mb-2 line-clamp-1 group-hover:text-amber-400 transition-colors duration-300">
          {name}
        </h3>

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <p className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-emerald-400 bg-clip-text text-transparent">
            {price}
          </p>
          <span className="text-sm text-gray-400 line-through opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {typeof price === 'string' && price.includes('₹') 
              ? `₹${(parseInt(price.replace('₹', '').replace(',', '')) * 1.2).toLocaleString()}`
              : ''
            }
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-2">
          {description}
        </p>

        {/* Features */}
        {features.length > 0 && (
          <div className="space-y-1 mb-4">
            {features.slice(0, 2).map((feature, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div>
                <span className="text-xs text-gray-400">{feature}</span>
              </div>
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className="p-6 pt-0 flex flex-col gap-3">
        {/* WhatsApp Button */}
        <Button
          onClick={handleWhatsAppOrder}
          className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white border-0 font-semibold py-3 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg group"
        >
          <MessageCircle className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
          Order on WhatsApp
        </Button>

        {/* Call Button */}
        <Button
          onClick={handleCallOrder}
          variant="outline"
          className="w-full border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-white font-semibold py-3 rounded-xl transition-all duration-300 hover:scale-105 group"
        >
          <Phone className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
          Call Darshit Patel
        </Button>

        {/* Quick Info */}
        <div className="flex items-center justify-between text-xs text-gray-500 pt-2">
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            In Stock
          </span>
          <span>Free Delivery</span>
          <span>24/7 Support</span>
        </div>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
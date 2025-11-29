import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

interface ProductCardProps {
  name: string;
  price: string;
  description: string;
  image: string;
}

const ProductCard = ({ name, price, description, image }: ProductCardProps) => {
  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hi, I'm interested in ordering: ${name} - ${price}`
    );
    window.open(`https://wa.me/918160186492?text=${message}`, "_blank");
  };

  const handleCallOrder = () => {
    window.open("tel:+918160186492", "_self");
  };

  return (
    <Card className="group hover:shadow-2xl transition-all duration-300 overflow-hidden animate-scale-in">
      <div className="relative overflow-hidden aspect-square">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold text-foreground mb-2">{name}</h3>
        <p className="text-2xl font-bold text-primary mb-3">{price}</p>
        <p className="text-muted-foreground text-sm line-clamp-2">{description}</p>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex flex-col gap-2">
        <Button
          onClick={handleWhatsAppOrder}
          className="w-full bg-accent hover:bg-accent/90"
        >
          Order on WhatsApp
        </Button>
        <Button
          onClick={handleCallOrder}
          variant="outline"
          className="w-full"
        >
          <Phone className="mr-2 h-4 w-4" />
          Call Now
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;

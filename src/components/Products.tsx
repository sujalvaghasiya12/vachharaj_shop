import ProductCard from "./ProductCard";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
import product7 from "@/assets/product-7.jpg";
import product8 from "@/assets/product-8.jpg";
import product9 from "@/assets/product-9.jpg";
import product10 from "@/assets/product-10.jpg";
import product11 from "@/assets/product-11.jpg";

const products = [
  {
    id: 1,
    name: "Head Card",
    price: "₹250",
    // description: "High-quality sound with noise cancellation technology and long battery life.",
    image: product1,
  },
  {
    id: 2,
    name: "Power Card",
    price: "₹999",
    // description: "Track your fitness, receive notifications, and stay connected on the go.",
    image: product2,
  },
  {
    id: 3,
    name: "Sequence Card",
    price: "₹1499",
    // description: "Handcrafted premium leather wallet with multiple card slots and coin pocket.",
    image: product3,
  },
  {
    id: 4,
    name: "Panasonic Driver",
    price: "₹9999",
    // description: "High-performance smartphone with stunning display and powerful camera system.",
    image: product4,
  },
  {
    id: 5,
    name: "Main Motor Driver",
    price: "₹9999",
    // description: "Stylish UV protection sunglasses with premium frames and polarized lenses.",
    image: product5,
  },
  {
    id: 6,
    name: "MH-21",
    price: "₹6999",
    // description: "Portable waterproof speaker with 360° surround sound and deep bass.",
    image: product6,
  },
  {
    id: 7,
    name: "Main Motor Driver",
    price: "₹13,999",
    // description: "Track steps, heart rate, sleep patterns, and calories burned throughout the day.",
    image: product7,
  },
  {
    id: 8,
    name: "MS-21",
    price: "₹3499",
    // description: "Durable water-resistant backpack with padded laptop compartment up to 15.6 inches.",
    image: product8,
  },
  {
    id: 9,
    name: "MD-02",
    price: "6499",
    // description: "Ergonomic wireless mouse with adjustable DPI and long-lasting battery.",
    image: product9,
  },
  {
    id: 10,
    name: "2-KW Motor",
    price: "₹6999",
    // description: "Professional 3-in-1 lens kit with wide angle, macro, and fisheye lenses.",
    image: product10,
  },
  {
    id: 11,
    name: "Motor",
    price: "₹7999",
    // description: "Fast charging portable power bank with dual USB ports and LED display.",
    image: product11,
  },
];

const Products = () => {
  return (
    <section id="products" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Our Products
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse our carefully curated collection of premium products. Each item is selected for quality and value.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div
              key={product.id}
              style={{ animationDelay: `${index * 0.05}s` }}
              className="animate-slide-up"
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;

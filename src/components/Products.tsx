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
    description: "Premium quality head card with advanced features for optimal performance.",
    image: product1,
    rating: 4.8,
    features: ["High Quality", "Durable", "Easy Installation"]
  },
  {
    id: 2,
    name: "Power Card",
    price: "₹999",
    description: "Advanced power management card for efficient energy distribution.",
    image: product2,
    rating: 4.6,
    features: ["Energy Efficient", "Reliable", "Compact Design"]
  },
  {
    id: 3,
    name: "Sequence Card",
    price: "₹1,499",
    description: "Professional sequence card for precise control and timing operations.",
    image: product3,
    rating: 4.9,
    features: ["Precision Control", "High Speed", "Accurate Timing"]
  },
  {
    id: 4,
    name: "Panasonic Driver",
    price: "₹9,999",
    description: "Industrial-grade Panasonic driver with superior performance and durability.",
    image: product4,
    rating: 4.7,
    features: ["Industrial Grade", "Long Lasting", "High Torque"]
  },
  {
    id: 5,
    name: "Main Motor Driver",
    price: "₹9,999",
    description: "High-performance main motor driver for industrial applications.",
    image: product5,
    rating: 4.8,
    features: ["High Performance", "Robust Build", "Smooth Operation"]
  },
  {
    id: 6,
    name: "MH-21 Controller",
    price: "₹6,999",
    description: "Advanced MH-21 controller with smart features and reliable performance.",
    image: product6,
    rating: 4.5,
    features: ["Smart Control", "User Friendly", "Reliable"]
  },
  {
    id: 7,
    name: "Main Motor Driver Pro",
    price: "₹13,999",
    description: "Professional grade motor driver with enhanced capabilities and durability.",
    image: product7,
    rating: 4.9,
    features: ["Professional Grade", "Enhanced Power", "Durable"]
  },
  {
    id: 8,
    name: "MS-21 Module",
    price: "₹3,499",
    description: "Compact MS-21 module for efficient system integration and control.",
    image: product8,
    rating: 4.4,
    features: ["Compact Size", "Easy Integration", "Efficient"]
  },
  {
    id: 9,
    name: "MD-02 Driver",
    price: "₹6,499",
    description: "Reliable MD-02 driver with precision engineering and smooth operation.",
    image: product9,
    rating: 4.6,
    features: ["Precision Engineered", "Smooth Operation", "Reliable"]
  },
  {
    id: 10,
    name: "2-KW Motor",
    price: "₹6,999",
    description: "Powerful 2-KW motor for heavy-duty applications and industrial use.",
    image: product10,
    rating: 4.7,
    features: ["High Power", "Heavy Duty", "Industrial Use"]
  },
  {
    id: 11,
    name: "Premium Motor",
    price: "₹7,999",
    description: "High-efficiency premium motor with advanced features and long lifespan.",
    image: product11,
    rating: 4.8,
    features: ["High Efficiency", "Long Lifespan", "Advanced Features"]
  },
];

const Products = () => {
  return (
    <section id="products" className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 right-20 w-24 h-24 bg-amber-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-emerald-500 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/3 w-20 h-20 bg-purple-500 rounded-full blur-2xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
            <span className="text-sm font-medium text-amber-400 uppercase tracking-wider">
              Our Collection
            </span>
            <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-emerald-400">Products</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-emerald-400 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Discover our carefully curated collection of industrial-grade components and premium products. 
            Each item is selected for exceptional quality, reliability, and outstanding performance.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              style={{ animationDelay: `${index * 0.1}s` }}
              className="animate-fade-in"
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Can't Find What You're Looking For?
            </h3>
            <p className="text-gray-300 mb-6">
              We source specialized industrial components. Contact us with your requirements 
              and we'll help you find the perfect solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.open("https://wa.me/918160186492", "_blank")}
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                WhatsApp Your Requirements
              </button>
              <button
                onClick={() => window.open("tel:+918160186492", "_self")}
                className="border border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 hover:scale-105"
              >
                Call for Custom Orders
              </button>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              Premium Quality Guaranteed
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
              Fast Delivery Available
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
              24/7 Technical Support
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
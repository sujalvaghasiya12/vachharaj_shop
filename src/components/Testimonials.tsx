import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote, Shield, Heart } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    review: "Excellent quality products and very fast delivery! The WhatsApp ordering system is so convenient. Highly recommended!",
    rating: 5,
    location: "Surat",
    verified: true
  },
  {
    id: 2,
    name: "Priya Sharma",
    review: "Amazing customer service! Got my order within 2 days. The product quality exceeded my expectations. Will definitely order again.",
    rating: 5,
    location: "Mumbai",
    verified: true
  },
  {
    id: 3,
    name: "Amit Patel",
    review: "Very professional service. The team is responsive and helpful. Products are genuine and worth the price. Great experience!",
    rating: 5,
    location: "Ahmedabad",
    verified: true
  },
  {
    id: 4,
    name: "Sneha Reddy",
    review: "Love shopping from Vachhraj! Easy ordering through WhatsApp and the products are always top quality. Best prices in the market!",
    rating: 5,
    location: "Hyderabad",
    verified: true
  },
  {
    id: 5,
    name: "Vikram Singh",
    review: "Outstanding service! The product arrived exactly as shown. Customer support is very responsive. Highly satisfied with my purchase.",
    rating: 5,
    location: "Delhi",
    verified: true
  },
  {
    id: 6,
    name: "Anita Desai",
    review: "Fantastic experience! Quick delivery, excellent packaging, and authentic products. This is now my go-to store for online shopping!",
    rating: 5,
    location: "Bangalore",
    verified: true
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-10 right-20 w-28 h-28 bg-amber-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-20 w-32 h-32 bg-emerald-500 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/4 w-20 h-20 bg-purple-500 rounded-full blur-2xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
            <span className="text-sm font-medium text-amber-400 uppercase tracking-wider">
              Customer Reviews
            </span>
            <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-emerald-400">Customers Say</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-emerald-400 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Don't just take our word for it - hear from thousands of satisfied customers who trust Vachhraj
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto">
          <div className="text-center bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
            <div className="text-2xl font-bold text-amber-400 mb-1">50K+</div>
            <div className="text-sm text-gray-400">Happy Customers</div>
          </div>
          <div className="text-center bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
            <div className="text-2xl font-bold text-emerald-400 mb-1">4.9/5</div>
            <div className="text-sm text-gray-400">Average Rating</div>
          </div>
          <div className="text-center bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
            <div className="text-2xl font-bold text-amber-400 mb-1">98%</div>
            <div className="text-sm text-gray-400">Recommend Us</div>
          </div>
          <div className="text-center bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
            <div className="text-2xl font-bold text-emerald-400 mb-1">24/7</div>
            <div className="text-sm text-gray-400">Support</div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.id}
              className="bg-slate-800/80 backdrop-blur-sm border-slate-700/50 hover:border-amber-400/30 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 relative">
                {/* Quote Icon */}
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center shadow-lg">
                  <Quote className="w-4 h-4 text-white" />
                </div>

                {/* Rating Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400 group-hover:scale-110 transition-transform duration-300" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-300 mb-6 leading-relaxed text-justify group-hover:text-gray-200 transition-colors duration-300">
                  "{testimonial.review}"
                </p>

                {/* Customer Info */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
                  <div>
                    <p className="font-semibold text-white flex items-center gap-2">
                      {testimonial.name}
                      {testimonial.verified && (
                        <Shield className="w-4 h-4 text-emerald-400" />
                      )}
                    </p>
                    <p className="text-sm text-gray-400">{testimonial.location}</p>
                  </div>
                  <div className="flex items-center gap-1 text-amber-400">
                    <Heart className="w-4 h-4 fill-amber-400" />
                    <span className="text-sm font-semibold">Verified</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Message */}
        <div className="text-center mt-16">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center justify-center gap-3">
              <Shield className="w-8 h-8 text-emerald-400" />
              Trusted by Thousands
              <Heart className="w-8 h-8 text-amber-400 fill-amber-400" />
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Join our growing family of satisfied customers who have experienced the Vachhraj difference. 
              We're committed to providing exceptional quality products and outstanding customer service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.open("https://wa.me/918160186492", "_blank")}
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105"
              >
                Become Our Next Happy Customer
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
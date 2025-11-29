import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    review: "Excellent quality products and very fast delivery! The WhatsApp ordering system is so convenient. Highly recommended!",
    rating: 5,
  },
  {
    id: 2,
    name: "Priya Sharma",
    review: "Amazing customer service! Got my order within 2 days. The product quality exceeded my expectations. Will definitely order again.",
    rating: 5,
  },
  {
    id: 3,
    name: "Amit Patel",
    review: "Very professional service. The team is responsive and helpful. Products are genuine and worth the price. Great experience!",
    rating: 5,
  },
  {
    id: 4,
    name: "Sneha Reddy",
    review: "Love shopping from Vachhraj! Easy ordering through WhatsApp and the products are always top quality. Best prices in the market!",
    rating: 5,
  },
  {
    id: 5,
    name: "Vikram Singh",
    review: "Outstanding service! The product arrived exactly as shown. Customer support is very responsive. Highly satisfied with my purchase.",
    rating: 5,
  },
  {
    id: 6,
    name: "Anita Desai",
    review: "Fantastic experience! Quick delivery, excellent packaging, and authentic products. This is now my go-to store for online shopping!",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.id}
              className="animate-slide-up hover:shadow-xl transition-shadow duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  "{testimonial.review}"
                </p>
                <p className="font-semibold text-foreground">- {testimonial.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

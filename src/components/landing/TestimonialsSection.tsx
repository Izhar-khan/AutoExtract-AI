import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Verified Daraz Seller",
    quote: "AutoExtract turned my 4-hour inventory update into a 5-minute task. The keyword search is a game-changer for finding trending items.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    fallback: "SJ"
  },
  {
    name: "Ahmed Raza",
    role: "E-commerce Agency Lead",
    quote: "We manage over 20 stores. This engine's bulk page scanning is the most robust we've used. No captchas, no hassle, just clean data.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    fallback: "AR"
  },
  {
    name: "Michael Chen",
    role: "Dropshipping Specialist",
    quote: "The one-click export to Shopify saved me so much time. It's built by someone who actually understands the seller workflow.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    fallback: "MC"
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden bg-white">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-6xl opacity-[0.03] pointer-events-none">
        <Quote className="w-full h-full rotate-12" />
      </div>
      
      <div className="container relative mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-success/15 bg-success/5 px-4 py-1.5 text-xs font-semibold text-success mb-6 uppercase tracking-wider">
            Testimonials
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-5 tracking-tight">
            Trusted by the world's <span className="text-gradient">best sellers</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto italic">
            "The most reliable data engine I've used in 5 years of e-commerce."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, idx) => (
            <div 
              key={t.name}
              className="group p-8 rounded-3xl border border-slate-100 bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 relative"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                ))}
              </div>
              
              <p className="text-slate-600 mb-8 leading-relaxed font-medium">
                "{t.quote}"
              </p>
              
              <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
                <Avatar className="h-10 w-10 border border-slate-100">
                  <AvatarImage src={t.avatar} />
                  <AvatarFallback className="bg-slate-100 text-slate-600 text-xs font-bold">{t.fallback}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-bold text-slate-900">{t.name}</p>
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">{t.role}</p>
                </div>
              </div>

              {/* Decorative accent */}
              <div className="absolute top-8 right-8 text-slate-50 group-hover:text-primary/5 transition-colors">
                <Quote className="h-10 w-10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

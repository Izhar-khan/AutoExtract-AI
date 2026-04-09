import { ArrowRight, Sparkles, Star, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-primary/5 blur-[120px] animate-pulse-slow" />
      <div className="absolute top-40 -left-20 w-72 h-72 rounded-full bg-primary/8 blur-[80px] animate-float" />
      <div className="absolute top-60 -right-20 w-72 h-72 rounded-full bg-[hsl(258_90%_66%/0.08)] blur-[80px] animate-float-delayed" />

      <div className="container relative mx-auto px-6 pt-20 pb-28 lg:pt-32 lg:pb-40">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-5 py-2 text-sm font-semibold text-primary mb-10 shadow-card backdrop-blur-sm animate-fade-in">
            <Sparkles className="h-4 w-4" />
            The #1 Product Data Engine for Global Sellers
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground mb-8 leading-[1.1] animate-fade-in">
            Import, Optimize &{" "}
            <span className="text-gradient">Publish</span>
            <br />
            Products Everywhere
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in">
            Scrape product data from any marketplace, edit inline with AI-powered tools,
            and export to Daraz, Shopify, Amazon & more — all in one workspace.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in">
            <Button
              size="lg"
              className="gradient-primary text-primary-foreground px-10 h-14 text-base font-bold shadow-premium hover:opacity-90 transition-all duration-300 hover:scale-[1.02]"
              onClick={() => navigate("/dashboard")}
            >
              Start Free — No Credit Card
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="px-10 h-14 text-base font-semibold border-border/80 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
              onClick={() => navigate("/dashboard")}
            >
              Watch Demo
            </Button>
          </div>

          {/* Social proof */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-muted-foreground animate-fade-in">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-8 w-8 rounded-full gradient-primary border-2 border-background flex items-center justify-center text-[10px] font-bold text-primary-foreground">
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <span className="font-medium">2,400+ sellers</span>
            </div>
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-warning text-warning" />
              ))}
              <span className="font-medium ml-1">4.9/5 rating</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-primary" />
              <span className="font-medium">500K+ products managed</span>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
};

export default HeroSection;

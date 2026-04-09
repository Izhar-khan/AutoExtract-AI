import { ArrowRight, Sparkles, Star, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute top-[10%] left-[10%] w-72 h-72 bg-primary/10 rounded-full blur-[100px] animate-blob filter" />
      <div className="absolute top-[20%] right-[10%] w-96 h-96 bg-primary/5 rounded-full blur-[120px] animate-blob animation-delay-2000 filter" />
      <div className="absolute bottom-[20%] left-[20%] w-80 h-80 bg-slate-200/20 rounded-full blur-[100px] animate-blob animation-delay-4000 filter" />

      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="container relative mx-auto px-6 pt-16 pb-20 lg:pt-24 lg:pb-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-white/40 px-5 py-2 text-sm font-medium text-primary mb-8 shadow-sm backdrop-blur-md animate-fade-in group cursor-default">
            <Sparkles className="h-4 w-4 animate-pulse text-primary" />
            <span className="font-semibold text-slate-900/80">
              The #1 Product Data Engine for Global Sellers
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold text-slate-900 mb-6 leading-[1.05] animate-fade-in tracking-tight">
            Import, Optimize &{" "}
            <span className="text-gradient decoration-clone drop-shadow-sm">Publish</span>
            <br className="hidden sm:block" />
            Products <span className="relative inline-block">Everywhere
              <span className="absolute -bottom-1 left-0 w-full h-1 bg-primary/10 rounded-full"></span>
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in">
            Scrape product data from any marketplace, edit inline with AI-powered tools,
            and export to Daraz, Shopify, Amazon & more - all in one workspace.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in">
            <Button
              size="lg"
              className="gradient-primary text-primary-foreground px-10 h-14 text-base font-semibold shadow-premium hover:opacity-90 transition-all duration-300 hover:scale-[1.02]"
              onClick={() => navigate("/dashboard")}
            >
              Start Free — No Credit Card
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="px-10 h-14 text-base font-medium border-border/80 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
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
                  <div key={i} className="h-8 w-8 rounded-full gradient-primary border-2 border-background flex items-center justify-center text-[10px] font-semibold text-primary-foreground">
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <span className="font-medium">2,400+ sellers</span>
            </div>
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary/20 text-primary/40" />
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

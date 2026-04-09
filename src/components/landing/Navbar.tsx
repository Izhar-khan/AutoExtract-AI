import { Package, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-border/50 glass">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl gradient-primary flex items-center justify-center shadow-premium">
            <Package className="h-4.5 w-4.5 text-primary-foreground" />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-foreground">AutoExtract AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition-colors duration-200">Features</a>
          <a href="#pricing" className="hover:text-foreground transition-colors duration-200">Pricing</a>
          <a href="#" className="hover:text-foreground transition-colors duration-200">Docs</a>
        </div>
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm" className="font-medium" onClick={() => navigate("/dashboard")}>
            Log in
          </Button>
          <Button
            size="sm"
            className="gradient-primary text-primary-foreground hover:opacity-90 shadow-premium font-semibold px-5"
            onClick={() => navigate("/dashboard")}
          >
            Get Started Free
          </Button>
        </div>
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>
      {mobileOpen && (
        <div className="md:hidden border-t border-border/50 glass px-6 py-4 space-y-3 animate-fade-in">
          <a href="#features" className="block text-sm font-medium text-muted-foreground hover:text-foreground">Features</a>
          <a href="#pricing" className="block text-sm font-medium text-muted-foreground hover:text-foreground">Pricing</a>
          <div className="flex gap-2 pt-2">
            <Button variant="outline" size="sm" className="flex-1" onClick={() => navigate("/dashboard")}>Log in</Button>
            <Button size="sm" className="flex-1 gradient-primary text-primary-foreground" onClick={() => navigate("/dashboard")}>Get Started</Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

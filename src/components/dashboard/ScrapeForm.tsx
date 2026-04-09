import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger
} from "@/components/ui/collapsible";
import { ArrowRight, ChevronDown, Filter, Globe, Loader2, Plus, Search, Settings2, SortAsc, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Product } from "@/components/dashboard/ProductsTable";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Advanced simulation for keyword-based search extraction
const simulateSearchScrape = async (keyword: string, prioritizeTrending: boolean): Promise<Product[]> => {
  const pages = 1;
  // SaaS feel: longer delay to simulate "deep scanning"
  const baseDelay = prioritizeTrending ? 2000 : 1000;
  const delay = Math.min(baseDelay + (pages * 800), 6000);
  await new Promise((r) => setTimeout(r, delay));

  const templates = [
    { title: "Pro", price: 89.99, variants: 3, images: 12 },
    { title: "Elite Edition", price: 145.00, variants: 2, images: 15 },
    { title: "Advanced Series", price: 54.50, variants: 5, images: 8 },
    { title: "Standard Kit", price: 29.99, variants: 1, images: 6 },
    { title: "Value Pack", price: 19.95, variants: 6, images: 4 },
  ];

  const results: Product[] = [];
  const itemsPerPage = 6;
  const totalItems = pages * itemsPerPage;

  for (let i = 0; i < totalItems; i++) {
    const template = templates[Math.floor(Math.random() * templates.length)];
    const title = prioritizeTrending 
      ? `[BEST SELLER] ${keyword} ${template.title}`
      : `${keyword} ${template.title} #${Math.floor(Math.random() * 1000)}`;

    const description = prioritizeTrending
      ? `Top-rated ${keyword.toLowerCase()} with high sales volume. Verified as a trending item in the marketplace. Premium quality guaranteed.`
      : `High-performance ${keyword.toLowerCase()} solution. Optimised for performance and reliability. Sourced via AutoExtract AI search index.`;

    results.push({
      id: `extract-${Date.now()}-${i}`,
      title,
      price: template.price,
      variants: template.variants,
      images: template.images,
      description,
      currency: "USD",
      status: prioritizeTrending ? "ready" : "draft",
    });
  }

  return results;
};

interface ScrapeFormProps {
  onScrapeComplete: (products: Product[]) => void;
}

const ScrapeForm = ({ onScrapeComplete }: ScrapeFormProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const [source, setSource] = useState("daraz");
  const [region, setRegion] = useState("pk");
  const [keyword, setKeyword] = useState("");
  const [sortBy, setSortBy] = useState("relevance");
  const [isTrendingMode, setIsTrendingMode] = useState(true);
  const [isExtracting, setIsExtracting] = useState(false);
  const { toast } = useToast();

  const handleStartExtraction = async () => {
    if (!keyword.trim()) {
      toast({
        title: "Missing Parameters",
        description: "Please enter a product name or keyword to begin the search.",
        variant: "destructive"
      });
      return;
    }

    setIsExtracting(true);
    try {
      const results = await simulateSearchScrape(keyword, isTrendingMode);
      onScrapeComplete(results);
      setKeyword("");
      toast({
        title: isTrendingMode ? "Trend Search Complete" : "Extraction Successful",
        description: `Extracted products for "${keyword}" from ${source.toUpperCase()} ${region.toUpperCase()}. ${isTrendingMode ? 'Prioritized high-volume sellers.' : ''}`,
      });
    } catch (error) {
      toast({
        title: "Extraction Error",
        description: "The search index is currently busy. Please try again in a few moments.",
        variant: "destructive"
      });
    } finally {
      setIsExtracting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1600px]">
      <Collapsible
        open={isOpen}
        onOpenChange={setIsOpen}
        className="rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-200/20 overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-5 bg-slate-50 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <Settings2 className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 tracking-tight">AutoExtract Engine</h3>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Search & Batch Extraction</p>
            </div>
          </div>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm" className="h-9 w-9 p-0 rounded-lg hover:bg-slate-200/50">
              <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
            </Button>
          </CollapsibleTrigger>
        </div>

        <CollapsibleContent>
          <div className="p-5 sm:p-6 space-y-6 animate-in slide-in-from-top-2 duration-300">
            {/* Row 1: Source, Region & Sort */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 border-b border-slate-100 pb-6">
              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Source Platform</Label>
                <Select value={source} onValueChange={setSource}>
                  <SelectTrigger className="h-11 border-slate-200 bg-slate-50/50 rounded-xl font-semibold">
                    <SelectValue placeholder="Select Platform" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daraz">Daraz Marketplace</SelectItem>
                    <SelectItem value="amazon">Amazon Global</SelectItem>
                    <SelectItem value="aliexpress">AliExpress</SelectItem>
                    <SelectItem value="shopee">Shopee</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Marketplace Region</Label>
                <Select value={region} onValueChange={setRegion}>
                  <SelectTrigger className="h-11 border-slate-200 bg-slate-50/50 rounded-xl font-semibold">
                    <SelectValue placeholder="Select Region" />
                  </SelectTrigger>
                  <SelectContent>
                    {source === "daraz" ? (
                      <>
                        <SelectItem value="pk">Pakistan (PK)</SelectItem>
                        <SelectItem value="bd">Bangladesh (BD)</SelectItem>
                        <SelectItem value="lk">Sri Lanka (LK)</SelectItem>
                        <SelectItem value="np">Nepal (NP)</SelectItem>
                        <SelectItem value="mm">Myanmar (MM)</SelectItem>
                      </>
                    ) : (
                      <SelectItem value="global">Global (US/Intl)</SelectItem>
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Sort Engine</Label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="h-11 border-slate-200 bg-slate-50/50 text-sm font-semibold rounded-xl">
                    <div className="flex items-center gap-2">
                      <SortAsc className="h-3.5 w-3.5 text-slate-400" />
                      <SelectValue />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Best Match</SelectItem>
                    <SelectItem value="sales">Top Sellers</SelectItem>
                    <SelectItem value="price_low">Price: Low to High</SelectItem>
                    <SelectItem value="price_high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Row 2: Search */}
            <div className="space-y-2">
              <Label htmlFor="keyword" className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Search Inventory</Label>
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                <Input
                  id="keyword"
                  placeholder="e.g. Mechanical Gaming Keyboard with RGB..."
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="h-12 pl-12 border-slate-200 focus-visible:ring-primary/20 rounded-xl bg-slate-50/30 focus-visible:bg-white transition-all text-sm font-semibold tracking-tight"
                />
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-4 px-4 py-2 bg-primary/5 rounded-xl border border-primary/10">
                <div className="flex items-center gap-2">
                  <Switch 
                    id="trend-mode" 
                    checked={isTrendingMode} 
                    onCheckedChange={setIsTrendingMode}
                  />
                  <Label htmlFor="trend-mode" className="text-[11px] font-bold text-primary cursor-pointer flex items-center gap-1.5 uppercase tracking-tight">
                    <TrendingUp className="h-3.5 w-3.5" />
                    Smart Trend Prioritization
                  </Label>
                </div>
              </div>

              <Button
                onClick={handleStartExtraction}
                disabled={isExtracting}
                className="h-12 px-10 rounded-xl gradient-primary text-white hover:opacity-90 shadow-lg shadow-primary/25 hover:-translate-y-0.5 transition-all duration-300 font-bold text-sm tracking-tight group"
              >
                {isExtracting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ORCHESTRATING...
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Launch Bulk Extraction
                    <ArrowRight className="h-4 w-4 ml-6 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};

export default ScrapeForm;

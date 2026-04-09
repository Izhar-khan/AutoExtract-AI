import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger
} from "@/components/ui/collapsible";
import {
  Search,
  Plus,
  Loader2,
  ChevronDown,
  Settings2,
  Filter,
  ArrowRight
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Product } from "@/components/dashboard/ProductsTable";

// Advanced simulation for keyword-based search extraction
const simulateSearchScrape = async (keyword: string, pages: number): Promise<Product[]> => {
  // SaaS feel: longer delay to simulate "deep scanning"
  const delay = Math.min(1000 + (pages * 800), 5000);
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
    const title = `${keyword} ${template.title} #${Math.floor(Math.random() * 1000)}`;

    results.push({
      id: `extract-${Date.now()}-${i}`,
      title,
      price: template.price,
      variants: template.variants,
      images: template.images,
      description: `High-performance ${keyword.toLowerCase()} solution. Optimised for performance and reliability. Sourced via AutoExtract AI search index.`,
      currency: "USD",
      status: "ready",
    });
  }

  return results;
};

interface ScrapeFormProps {
  onScrapeComplete: (products: Product[]) => void;
}

const ScrapeForm = ({ onScrapeComplete }: ScrapeFormProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const [keyword, setKeyword] = useState("");
  const [pages, setPages] = useState(1);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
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
      const results = await simulateSearchScrape(keyword, pages);
      onScrapeComplete(results);
      setKeyword("");
      toast({
        title: "Extraction Successful",
        description: `Deep-scanned ${pages} pages and extracted ${results.length} unique products for "${keyword}".`,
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
            <div className="h-10 w-10 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-lg">
              <Settings2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight">AutoExtract Engine</h3>
              <p className="text-xs text-slate-500 font-medium tracking-wide">Configure search & high-volume data extraction</p>
            </div>
          </div>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm" className="h-9 w-9 p-0 rounded-lg hover:bg-slate-200/50">
              <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
            </Button>
          </CollapsibleTrigger>
        </div>

        <CollapsibleContent>
          <div className="p-5 sm:p-8 space-y-6 sm:space-y-8 animate-in slide-in-from-top-2 duration-300">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
              {/* Keyword Search */}
              <div className="md:col-span-6 space-y-2">
                <Label htmlFor="keyword" className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest">Search Keyword</Label>
                <div className="relative group">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-slate-900 transition-colors" />
                  <Input
                    id="keyword"
                    placeholder="E.g. Gaming Mouse..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    className="h-11 sm:h-12 pl-10 border-slate-200 focus-visible:ring-slate-400 rounded-xl bg-slate-50/50 focus-visible:bg-white transition-all text-sm font-medium"
                  />
                </div>
              </div>

              {/* Pages Selection */}
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="pages" className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest">Pages</Label>
                <Input
                  id="pages"
                  type="number"
                  min={1}
                  max={50}
                  value={pages}
                  onChange={(e) => setPages(parseInt(e.target.value) || 1)}
                  className="h-11 sm:h-12 border-slate-200 focus-visible:ring-slate-400 rounded-xl bg-slate-50/50 focus-visible:bg-white transition-all text-sm font-medium"
                />
              </div>

              {/* Price Filter */}
              <div className="md:col-span-4 space-y-2">
                <Label className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest">Price Range (USD)</Label>
                <div className="flex items-center gap-2 sm:gap-3">
                  <Input
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="h-11 sm:h-12 border-slate-200 focus-visible:ring-slate-400 rounded-xl bg-slate-50/50 focus-visible:bg-white transition-all text-sm font-medium"
                  />
                  <span className="text-slate-300">&mdash;</span>
                  <Input
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="h-11 sm:h-12 border-slate-200 focus-visible:ring-slate-400 rounded-xl bg-slate-50/50 focus-visible:bg-white transition-all text-sm font-medium"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 w-fit">
                <Filter className="h-3.5 w-3.5 text-slate-400" />
                <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Captcha Bypass Active</span>
              </div>
              
              <Button 
                onClick={handleStartExtraction} 
                disabled={isExtracting}
                className="h-12 sm:h-14 px-8 sm:px-10 rounded-xl bg-slate-900 text-white hover:bg-slate-800 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300 font-bold text-sm tracking-wide group"
              >
                {isExtracting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Deep Scanning Pages...
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Initialize Bulk Extraction
                    <ArrowRight className="h-4 w-4 ml-auto md:ml-6 group-hover:translate-x-1 transition-transform" />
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

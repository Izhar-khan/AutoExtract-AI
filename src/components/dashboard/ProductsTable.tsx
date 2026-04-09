import { useState, useRef, useEffect, useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Image, MoreHorizontal, Search, Filter, Plus, ChevronLeft, ChevronRight, Sparkles, Wand2, Percent, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ImageManager, { ProductImage, generatePlaceholderImages } from "./ImageManager";

export type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  variants: number;
  images: number;
  status: "draft" | "ready" | "exported";
};

export const initialProducts: Product[] = [
  { id: "1", title: "Wireless Bluetooth Earbuds Pro", description: "Premium noise-cancelling earbuds with 30h battery", price: 29.99, currency: "USD", variants: 3, images: 5, status: "ready" },
  { id: "2", title: "Phone Case Ultra Slim", description: "Shockproof transparent case for all models", price: 9.99, currency: "USD", variants: 8, images: 4, status: "draft" },
  { id: "3", title: "LED Desk Lamp Adjustable", description: "Touch control with 5 brightness levels", price: 24.50, currency: "USD", variants: 2, images: 6, status: "exported" },
  { id: "4", title: "Portable Charger 20000mAh", description: "Fast charging power bank with dual USB", price: 19.99, currency: "USD", variants: 1, images: 3, status: "ready" },
  { id: "5", title: "Yoga Mat Premium Non-Slip", description: "Extra thick 6mm exercise mat", price: 34.99, currency: "USD", variants: 5, images: 4, status: "draft" },
  { id: "6", title: "Stainless Steel Water Bottle", description: "Vacuum insulated 750ml bottle", price: 15.99, currency: "USD", variants: 6, images: 3, status: "ready" },
  { id: "7", title: "Wireless Mouse Ergonomic", description: "Silent click, 2.4GHz, rechargeable", price: 12.99, currency: "USD", variants: 3, images: 4, status: "draft" },
  { id: "8", title: "Laptop Stand Aluminum", description: "Adjustable height, foldable, portable", price: 27.99, currency: "USD", variants: 2, images: 5, status: "ready" },
  { id: "9", title: "HDMI Cable 4K 2m", description: "High-speed braided cable with gold connectors", price: 7.99, currency: "USD", variants: 4, images: 2, status: "exported" },
  { id: "10", title: "Webcam HD 1080p", description: "Auto-focus with built-in microphone", price: 22.99, currency: "USD", variants: 1, images: 3, status: "ready" },
  { id: "11", title: "USB-C Hub 7-in-1", description: "HDMI, USB3, SD card, PD charging", price: 32.99, currency: "USD", variants: 2, images: 6, status: "draft" },
  { id: "12", title: "Mechanical Keyboard RGB", description: "Hot-swappable switches, wireless mode", price: 49.99, currency: "USD", variants: 4, images: 5, status: "ready" },
];

const statusStyles: Record<string, string> = {
  draft: "bg-slate-100 text-slate-500 border-slate-200",
  ready: "bg-primary/10 text-primary border-primary/20",
  exported: "bg-slate-900 text-white border-transparent",
};

type EditingCell = { id: string; field: "title" | "description" | "price" } | null;

const ITEMS_PER_PAGE = 8;

const InlineEdit = ({
  value,
  onSave,
  onCancel,
  type = "text",
}: {
  value: string;
  onSave: (v: string) => void;
  onCancel: () => void;
  type?: "text" | "number";
}) => {
  const [draft, setDraft] = useState(value);
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    ref.current?.focus();
    ref.current?.select();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") onSave(draft);
    if (e.key === "Escape") onCancel();
  };

  return (
    <Input
      ref={ref}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onKeyDown={handleKeyDown}
      onBlur={() => onSave(draft)}
      type={type}
      step={type === "number" ? "0.01" : undefined}
      className="h-7 text-sm px-2 min-w-0"
    />
  );
};

interface ProductsTableProps {
  products: Product[];
  onProductsChange: (products: Product[]) => void;
}

const ProductsTable = ({ products, onProductsChange }: ProductsTableProps) => {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<EditingCell>(null);
  const [page, setPage] = useState(1);
  const [imageManagerProduct, setImageManagerProduct] = useState<string | null>(null);
  const [productImages, setProductImages] = useState<Record<string, ProductImage[]>>(() => {
    const map: Record<string, ProductImage[]> = {};
    initialProducts.forEach((p) => {
      map[p.id] = generatePlaceholderImages(p.images);
    });
    return map;
  });
  const { toast } = useToast();

  const filtered = useMemo(
    () => products.filter((p) => p.title.toLowerCase().includes(search.toLowerCase())),
    [products, search]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  // Reset page on search
  useEffect(() => { setPage(1); }, [search]);

  const toggleAll = () => {
    if (selected.size === paginated.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(paginated.map((p) => p.id)));
    }
  };

  const toggle = (id: string) => {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  };

  const saveEdit = (id: string, field: "title" | "description" | "price", value: string) => {
    const updated = products.map((p) => {
      if (p.id !== id) return p;
      if (field === "price") {
        const num = parseFloat(value);
        if (isNaN(num) || num < 0) return p;
        return { ...p, price: num };
      }
      if (!value.trim()) return p;
      return { ...p, [field]: value.trim() };
    });
    onProductsChange(updated);
    setEditing(null);
    toast({ title: "Updated", description: `Product ${field} saved.` });
  };

  const isEditing = (id: string, field: string) =>
    editing?.id === id && editing?.field === field;

  const handleImagesChange = (productId: string, images: ProductImage[]) => {
    setProductImages((prev) => ({ ...prev, [productId]: images }));
    onProductsChange(
      products.map((p) => (p.id === productId ? { ...p, images: images.length } : p))
    );
  };

  const selectExact = (count: number) => {
    const nextIds = filtered.slice(0, count).map(p => p.id);
    setSelected(new Set(nextIds));
    toast({ title: "Selection Updated", description: `Selected the top ${count} items.` });
  };

  const bulkTransform = (type: "seo" | "marketing" | "discount") => {
    toast({ title: "AI Magic in Progress", description: `Applying ${type.toUpperCase()} optimization to ${selected.size} items...` });
    
    // Simulate short delay
    setTimeout(() => {
      const updated = products.map((p) => {
        if (!selected.has(p.id)) return p;
        
        let newTitle = p.title;
        let newDesc = p.description;
        let newPrice = p.price;
        
        if (type === "seo") {
          // Remove common stop words and add trend keywords - simulated
          newTitle = `${p.title} - High Quality Trending ${p.title.split(' ').pop()}`;
          if (newTitle.length > 60) newTitle = newTitle.substring(0, 60);
        } else if (type === "marketing") {
          newDesc = `✨ BEST SELLER ✨ ${p.description}. Satisfaction guaranteed with premium quality. Order now for fast shipping!`;
        } else if (type === "discount") {
          newPrice = Number((p.price * 0.95).toFixed(2));
        }
        
        return { 
          ...p, 
          title: newTitle, 
          description: newDesc, 
          price: newPrice,
          status: "ready" as const 
        };
      });
      
      onProductsChange(updated);
      setSelected(new Set());
      toast({ 
        title: "Magic Complete!", 
        description: `Successfully optimized ${selected.size} items. They are now Ready for Export.` 
      });
    }, 1200);
  };


  const activeProduct = imageManagerProduct ? products.find((p) => p.id === imageManagerProduct) : null;

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="px-6 py-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-slate-50/50 backdrop-blur-sm border-b border-slate-100">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search inventory..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 h-10 border-slate-200 bg-white focus-visible:ring-offset-0 focus-visible:ring-primary/20 transition-all rounded-xl"
          />
        </div>
        <div className="flex items-center gap-3">
          <Button size="sm" className="h-10 w-full sm:w-auto gradient-primary text-primary-foreground hover:opacity-90 shadow-lg shadow-primary/20 font-semibold rounded-xl px-5">
            Export All
          </Button>
        </div>
      </div>

      {/* Bulk actions */}
      {selected.size > 0 && (
        <div className="mx-6 flex items-center justify-between gap-4 text-sm animate-in slide-in-from-top-2 duration-300 rounded-2xl bg-slate-900 text-white px-5 py-3 shadow-2xl">
          <div className="flex items-center gap-4">
            <span className="font-semibold">{selected.size} items selected</span>
            <div className="h-4 w-px bg-white/20" />
            <div className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 text-xs text-primary-foreground bg-primary/20 hover:bg-primary/30 border border-primary/30 rounded-lg">
                    <Wand2 className="mr-1.5 h-3.5 w-3.5" />
                    Magic AI Actions
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56 rounded-xl">
                  <DropdownMenuLabel>AI Optimization</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => bulkTransform("seo")} className="cursor-pointer">
                    <TrendingUp className="mr-2 h-4 w-4 text-primary" />
                    <span>SEO Title Optimizer</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => bulkTransform("marketing")} className="cursor-pointer">
                    <Sparkles className="mr-2 h-4 w-4 text-primary" />
                    <span>Attractive Buyer Copy</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => bulkTransform("discount")} className="cursor-pointer">
                    <Percent className="mr-2 h-4 w-4 text-primary" />
                    <span>Apply 5% Bulk Discount</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Button variant="ghost" size="sm" className="h-8 text-xs text-white hover:bg-white/10 hover:text-white rounded-lg">Make Draft</Button>
              <Button variant="ghost" size="sm" className="h-8 text-xs text-red-400 hover:bg-red-500/10 hover:text-red-400 rounded-lg">Delete</Button>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <span className="text-white/40 text-[10px] uppercase font-bold tracking-widest mr-2">Select:</span>
            {[5, 20, 50].map(count => (
              <button 
                key={count}
                onClick={() => selectExact(count)}
                className="h-7 px-2.5 rounded-md bg-white/5 hover:bg-white/10 text-[10px] font-bold transition-colors border border-white/10"
              >
                {count}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Table */}
      <div className="px-6 pb-6">
        <div className="overflow-x-auto -mx-6 sm:mx-0 rounded-none sm:rounded-xl border-y sm:border border-slate-100 shadow-sm">
          <table className="w-full text-sm min-w-[800px]">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100">
                <th className="w-12 px-4 py-3 text-center">
                  <Checkbox
                    checked={selected.size === paginated.length && paginated.length > 0}
                    onCheckedChange={toggleAll}
                    className="border-slate-300 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                </th>
                <th className="text-left px-4 py-3 font-semibold text-[10px] text-slate-400 uppercase tracking-widest">Product Info</th>
                <th className="text-left px-4 py-3 font-semibold text-[10px] text-slate-400 uppercase tracking-widest">List Price</th>
                <th className="text-center px-4 py-3 font-semibold text-[10px] text-slate-400 uppercase tracking-widest">Stock</th>
                <th className="text-center px-4 py-3 font-semibold text-[10px] text-slate-400 uppercase tracking-widest">Assets</th>
                <th className="text-left px-4 py-3 font-semibold text-[10px] text-slate-400 uppercase tracking-widest">Deployment</th>
                <th className="w-12 px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {paginated.map((product) => {
                const imgs = productImages[product.id] || [];
                const thumb = imgs[0]?.url;
                return (
                  <tr
                    key={product.id}
                    className={`border-b border-border/40 last:border-0 transition-all duration-200 ${selected.has(product.id) ? "bg-primary/[0.03]" : "hover:bg-muted/30"
                      }`}
                  >
                    <td className="p-3">
                      <Checkbox
                        checked={selected.has(product.id)}
                        onCheckedChange={() => toggle(product.id)}
                      />
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setImageManagerProduct(product.id)}
                          className="h-10 w-10 rounded-lg bg-muted/60 flex items-center justify-center flex-shrink-0 overflow-hidden hover:ring-2 hover:ring-primary/30 transition-all"
                          title="Manage images"
                        >
                          {thumb ? (
                            <img src={thumb} alt={product.title} className="h-full w-full object-cover" />
                          ) : (
                            <Image className="h-4 w-4 text-muted-foreground" />
                          )}
                        </button>
                        <div className="min-w-0 space-y-0.5">
                          {isEditing(product.id, "title") ? (
                            <InlineEdit
                              value={product.title}
                              onSave={(v) => saveEdit(product.id, "title", v)}
                              onCancel={() => setEditing(null)}
                            />
                          ) : (
                            <p
                              className="font-bold text-slate-900 truncate cursor-pointer hover:text-primary transition-colors rounded px-1 -mx-1 hover:bg-primary/5 tracking-tight"
                              onClick={() => setEditing({ id: product.id, field: "title" })}
                              title="Click to edit"
                            >
                              {product.title}
                            </p>
                          )}
                          {isEditing(product.id, "description") ? (
                            <InlineEdit
                              value={product.description}
                              onSave={(v) => saveEdit(product.id, "description", v)}
                              onCancel={() => setEditing(null)}
                            />
                          ) : (
                            <p
                              className="text-xs text-muted-foreground truncate max-w-xs cursor-pointer hover:text-foreground transition-colors rounded px-1 -mx-1 hover:bg-primary/5"
                              onClick={() => setEditing({ id: product.id, field: "description" })}
                              title="Click to edit"
                            >
                              {product.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="p-3">
                      {isEditing(product.id, "price") ? (
                        <InlineEdit
                          value={product.price.toString()}
                          onSave={(v) => saveEdit(product.id, "price", v)}
                          onCancel={() => setEditing(null)}
                          type="number"
                        />
                      ) : (
                        <span
                          className="font-medium text-foreground cursor-pointer hover:text-primary transition-colors rounded px-1 -mx-1 hover:bg-primary/5"
                          onClick={() => setEditing({ id: product.id, field: "price" })}
                          title="Click to edit"
                        >
                          ${product.price.toFixed(2)}
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-center text-muted-foreground">{product.variants}</td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => setImageManagerProduct(product.id)}
                        className="text-muted-foreground hover:text-primary transition-colors"
                        title="Manage images"
                      >
                        {imgs.length}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="secondary" className={`${statusStyles[product.status]} text-[10px] font-bold uppercase border px-2 py-0.5 rounded-md`}>
                        {product.status}
                      </Badge>
                    </td>
                    <td className="p-3">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-border/40 bg-muted/20">
          <p className="text-xs text-muted-foreground">
            Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)} of {filtered.length} products
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              disabled={currentPage <= 1}
              onClick={() => setPage(currentPage - 1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Button
                key={p}
                variant={p === currentPage ? "default" : "ghost"}
                size="icon"
                className={`h-8 w-8 text-xs font-medium ${p === currentPage ? "gradient-primary text-primary-foreground shadow-sm" : ""}`}
                onClick={() => setPage(p)}
              >
                {p}
              </Button>
            ))}
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              disabled={currentPage >= totalPages}
              onClick={() => setPage(currentPage + 1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {activeProduct && (
        <ImageManager
          open={!!imageManagerProduct}
          onOpenChange={(open) => !open && setImageManagerProduct(null)}
          images={productImages[activeProduct.id] || []}
          onImagesChange={(imgs) => handleImagesChange(activeProduct.id, imgs)}
          productTitle={activeProduct.title}
        />
      )}
    </div>
  );
};

export default ProductsTable;

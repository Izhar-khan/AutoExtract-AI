import { useState, useEffect } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import ProductsTable, { Product, initialProducts } from "@/components/dashboard/ProductsTable";
import ScrapeForm from "@/components/dashboard/ScrapeForm";

const STORAGE_KEY = "darazdash_inventory";

const Dashboard = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Persistence: Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setProducts(JSON.parse(saved));
      } catch (e) {
        setProducts(initialProducts);
      }
    } else {
      setProducts(initialProducts);
    }
    setIsLoaded(true);
  }, []);

  // Persistence: Sync to localStorage on change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    }
  }, [products, isLoaded]);

  const handleProductsChange = (updatedProducts: Product[]) => {
    setProducts(updatedProducts);
  };

  const handleNewScrape = (newResults: Product[]) => {
    setProducts((prev) => [...newResults, ...prev]);
  };

  if (!isLoaded) return null;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-[#f8fafc]">
        <DashboardSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 flex items-center gap-4 border-b border-border/40 px-6 bg-white/70 backdrop-blur-md sticky top-0 z-30 shadow-sm">
            <SidebarTrigger />
            <div className="h-4 w-px bg-border/60 mx-1" />
            <div className="flex flex-col text-left">
              <h1 className="text-sm font-bold text-foreground tracking-tight">Inventory</h1>
              <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">Product Management</p>
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-8 space-y-8 sm:space-y-10 overflow-auto max-w-[1600px] mx-auto w-full">
            {/* Scrape Form Section */}
            <section className="animate-in fade-in slide-in-from-top-4 duration-700">
              <ScrapeForm onScrapeComplete={handleNewScrape} />
            </section>

            <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-150">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                <div className="text-left">
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Active Products</h2>
                  <p className="text-slate-500 text-sm mt-1">Manage your Daraz listings and inventory synchronization.</p>
                </div>
              </div>

              <div className="rounded-xl sm:rounded-2xl bg-white border border-slate-200/60 shadow-xl shadow-slate-200/40 overflow-hidden">
                <ProductsTable products={products} onProductsChange={handleProductsChange} />
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;

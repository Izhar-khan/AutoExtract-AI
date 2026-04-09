import { Search, PenLine, FileSpreadsheet, Zap, Shield, BarChart3, Layers } from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Keyword Search",
    description: "Simply type a product name. AutoExtract discovers and extracts everything related to your intent across hundreds of products.",
    color: "from-primary/10 to-primary/5",
  },
  {
    icon: Layers,
    title: "Bulk Page Scanning",
    description: "Scan up to 50 pages deep in a single session. Build an entire store inventory in seconds, not hours.",
    color: "from-primary/10 to-primary/5",
  },
  {
    icon: PenLine,
    title: "Instant Inline Editing",
    description: "Refine titles, prices, and descriptions right in our high-density table. Click, type, and go precisely as you want.",
    color: "from-primary/10 to-primary/5",
  },
  {
    icon: FileSpreadsheet,
    title: "One-Click Export",
    description: "Ready-to-publish exports for Daraz, Shopify, and more. All assets and data perfectly formatted and verified.",
    color: "from-primary/10 to-primary/5",
  },
];

const highlights = [
  { icon: Zap, label: "Deep Scanning", desc: "Scan up to 50 pages of search results" },
  { icon: Shield, label: "Captcha Bypass", desc: "Built-in anti-bot protection included" },
  { icon: BarChart3, label: "Price Filtering", desc: "Narrow down by Min/Max price automatically" },
  { icon: Layers, label: "Inventory Sync", desc: "Persists your data across sessions" },
];

const FeaturesSection = () => {
  return (
    <section className="py-16 sm:py-20 relative bg-slate-50/30">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(234_89%_64%/0.03),transparent_70%)]" />
      <div className="container relative mx-auto px-6">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary mb-6">
            Features
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            Everything you need to{" "}
            <span className="text-gradient">manage products</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
            From import to export, streamline your entire product workflow with powerful tools.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative rounded-3xl border border-primary/5 bg-white p-8 sm:p-10 shadow-sm hover:shadow-premium transition-all duration-500 hover:-translate-y-2"
            >
              <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 group-hover:rotate-2 transition-transform duration-300`}>
                <feature.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-medium">{feature.description}</p>
              
              {/* Subtle accent light */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/5 to-transparent rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>

        {/* Highlights bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {highlights.map((h) => (
            <div key={h.label} className="text-center group">
              <div className="h-10 w-10 rounded-xl bg-primary/8 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/15 transition-colors">
                <h.icon className="h-5 w-5 text-primary" />
              </div>
              <p className="text-sm font-medium text-foreground">{h.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{h.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

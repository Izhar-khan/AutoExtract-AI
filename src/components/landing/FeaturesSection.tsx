import { Search, PenLine, FileSpreadsheet, Zap, Shield, BarChart3, Layers } from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Keyword Search",
    description: "Simply type a product name. AutoExtract discovers and extracts everything related to your intent across hundreds of products.",
    color: "from-primary to-[hsl(258,90%,66%)]",
  },
  {
    icon: Layers,
    title: "Bulk Page Scanning",
    description: "Scan up to 50 pages deep in a single session. Build an entire store inventory in seconds, not hours.",
    color: "from-success to-[hsl(170,69%,41%)]",
  },
  {
    icon: PenLine,
    title: "Instant Inline Editing",
    description: "Refine titles, prices, and descriptions right in our high-density table. Click, type, and go precisely as you want.",
    color: "from-warning to-[hsl(20,92%,50%)]",
  },
  {
    icon: FileSpreadsheet,
    title: "One-Click Export",
    description: "Ready-to-publish exports for Daraz, Shopify, and more. All assets and data perfectly formatted and verified.",
    color: "from-primary to-[hsl(200,89%,64%)]",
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
    <section className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(234_89%_64%/0.03),transparent_70%)]" />
      <div className="container relative mx-auto px-6">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary mb-6 uppercase tracking-wider">
            Features
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-5 tracking-tight">
            Everything you need to{" "}
            <span className="text-gradient">manage products</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
            From import to export, streamline your entire product workflow with powerful tools.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-20">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative rounded-2xl border border-border/60 bg-card p-8 shadow-card hover:shadow-elevated transition-all duration-500 hover:-translate-y-1"
            >
              <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2.5">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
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
              <p className="text-sm font-semibold text-foreground">{h.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{h.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    description: "Perfect for new sellers testing the waters",
    features: ["5 Search extractions", "Single page scan", "Daraz export", "Standard support"],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Growth",
    price: "$19",
    period: "/month",
    description: "For active sellers building inventory",
    features: ["Unlimited keyword searches", "Deep page scanning (10 pages)", "Shopify & Daraz export", "Priority support", "Captcha bypass engine"],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Scale",
    price: "$49",
    period: "/month",
    description: "For high-volume drop-shippers & teams",
    features: ["Everything in Growth", "High-volume scanning (50 pages)", "Bulk image manager", "API access", "Dedicated account manager"],
    cta: "Contact Sales",
    popular: false,
  },
];

const PricingSection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-secondary/30" />
      <div className="container relative mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary mb-6 uppercase tracking-wider">
            Pricing
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-5 tracking-tight">
            Simple, <span className="text-gradient">transparent</span> pricing
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Start free, scale as you grow. No hidden fees, cancel anytime.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border p-8 flex flex-col transition-all duration-300 hover:-translate-y-1 ${
                plan.popular
                  ? "border-primary/30 bg-card shadow-premium relative scale-[1.02]"
                  : "border-border/60 bg-card shadow-card hover:shadow-elevated"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 gradient-primary text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                  Most Popular
                </div>
              )}
              <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
              <div className="mt-4 mb-2">
                <span className="text-4xl font-extrabold text-foreground tracking-tight">{plan.price}</span>
                <span className="text-muted-foreground text-sm font-medium">{plan.period}</span>
              </div>
              <p className="text-muted-foreground text-sm mb-8">{plan.description}</p>
              <ul className="space-y-3.5 mb-10 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-sm text-foreground">
                    <div className={`h-5 w-5 rounded-full flex items-center justify-center flex-shrink-0 ${plan.popular ? 'bg-primary/15' : 'bg-success/15'}`}>
                      <Check className={`h-3 w-3 ${plan.popular ? 'text-primary' : 'text-success'}`} />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                className={`h-12 font-semibold transition-all duration-300 ${
                  plan.popular
                    ? "gradient-primary text-primary-foreground hover:opacity-90 shadow-premium hover:scale-[1.02]"
                    : "hover:bg-primary/5 hover:text-primary hover:border-primary/30"
                }`}
                variant={plan.popular ? "default" : "outline"}
                onClick={() => navigate("/dashboard")}
              >
                {plan.cta}
                {plan.popular && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;

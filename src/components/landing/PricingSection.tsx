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
    <section className="py-16 sm:py-20 relative">
      <div className="absolute inset-0 bg-slate-50/50" />
      <div className="container relative mx-auto px-6">
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary mb-6">
            Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-5 tracking-tight">
            Simple, <span className="text-gradient">transparent</span> pricing
          </h2>
          <p className="text-slate-500 text-base sm:text-lg max-w-xl mx-auto font-medium">
            Start free, scale as you grow. No hidden fees, cancel anytime.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl border p-10 flex flex-col transition-all duration-500 hover:-translate-y-2 ${
                plan.popular
                  ? "border-primary bg-white shadow-premium relative scale-[1.05] ring-4 ring-primary/5"
                  : "border-slate-100 bg-white shadow-card hover:bg-slate-50/50"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 gradient-primary text-primary-foreground text-xs font-semibold px-4 py-1.5 rounded-full shadow-lg">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-semibold text-slate-900">{plan.name}</h3>
              <div className="mt-6 mb-3 flex items-baseline gap-1">
                <span className="text-5xl font-bold text-slate-900 tracking-tight">{plan.price}</span>
                <span className="text-slate-500 text-sm font-medium">{plan.period}</span>
              </div>
              <p className="text-slate-500 text-sm mb-10 leading-relaxed font-medium">{plan.description}</p>
              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-slate-600 font-medium leading-tight">
                    <div className="h-5 w-5 rounded-full flex items-center justify-center flex-shrink-0 bg-primary/10">
                      <Check className="h-3 w-3 text-primary" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                className={`h-12 font-medium transition-all duration-300 ${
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

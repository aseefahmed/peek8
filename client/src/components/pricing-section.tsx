import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const plans = [
  {
    name: "Starter",
    price: "$49",
    description: "Perfect for small teams and individual developers",
    features: [
      "100 scans per month",
      "Basic vulnerability detection",
      "7-day scan history",
      "Email support",
      "GitHub integration",
      "Basic compliance reports",
    ],
    cta: "Start Free Trial",
    featured: false,
  },
  {
    name: "Professional",
    price: "$199",
    description: "For growing teams with advanced security needs",
    features: [
      "Unlimited scans",
      "Advanced CVE detection",
      "90-day scan history",
      "Priority support",
      "All CI/CD integrations",
      "Full compliance suite",
      "AI-powered remediation",
      "Team collaboration tools",
      "Custom security policies",
    ],
    cta: "Start Free Trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Tailored solutions for large organizations",
    features: [
      "Unlimited scans",
      "Enterprise-grade CVE detection",
      "Unlimited history",
      "Dedicated support",
      "All integrations + SSO",
      "Custom compliance frameworks",
      "Advanced AI features",
      "Advanced team management",
      "SLA guarantees",
      "On-premise deployment option",
    ],
    cta: "Contact Sales",
    featured: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-20 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight" data-testid="text-pricing-headline">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="text-pricing-description">
            Choose the plan that fits your team's needs. All plans include a 14-day free trial.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative ${
                plan.featured
                  ? "border-primary shadow-xl scale-105 md:scale-110"
                  : ""
              }`}
              data-testid={`card-pricing-${index}`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <CardHeader className={plan.featured ? "pt-8" : ""}>
                <CardTitle className="space-y-3">
                  <div className="text-2xl font-bold" data-testid={`text-plan-name-${index}`}>
                    {plan.name}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold tracking-tight" data-testid={`text-plan-price-${index}`}>
                      {plan.price}
                    </span>
                    {plan.price !== "Custom" && (
                      <span className="text-muted-foreground">/month</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground font-normal" data-testid={`text-plan-description-${index}`}>
                    {plan.description}
                  </p>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <Button
                  className="w-full"
                  variant={plan.featured ? "default" : "outline"}
                  size="lg"
                  data-testid={`button-plan-cta-${index}`}
                >
                  {plan.cta}
                </Button>
                <div className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-start gap-3"
                      data-testid={`feature-${index}-${featureIndex}`}
                    >
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-center text-muted-foreground" data-testid="text-pricing-contact">
          Need a custom plan for your organization?{" "}
          <a href="#" className="text-primary font-semibold hover:underline" data-testid="link-contact-sales">
            Contact our sales team
          </a>
        </p>
      </div>
    </section>
  );
}

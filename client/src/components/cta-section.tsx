import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-background to-background relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-card text-sm font-medium mb-6" data-testid="badge-cta">
          <Sparkles className="h-4 w-4 text-primary" />
          <span>No credit card required</span>
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight" data-testid="text-cta-headline">
          Secure Your Containers Today
        </h2>

        <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto" data-testid="text-cta-description">
          Start scanning in minutes. Connect your registry, run your first scan, 
          and get actionable insights immediately.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button size="lg" className="text-base" data-testid="button-cta-trial">
            Start Free Trial
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="text-base" data-testid="button-cta-demo">
            Schedule a Demo
          </Button>
        </div>

        <p className="text-sm text-muted-foreground" data-testid="text-cta-terms">
          14-day free trial • Cancel anytime • No credit card required
        </p>
      </div>
    </section>
  );
}

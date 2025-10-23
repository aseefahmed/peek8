import { Zap, Database, FileCheck, Puzzle, Brain, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Zap,
    title: "Real-Time Scanning",
    description: "Instant vulnerability detection on every image push. Get immediate feedback in your CI/CD pipeline with sub-minute scan times.",
  },
  {
    icon: Database,
    title: "Comprehensive CVE Database",
    description: "Access to 200,000+ known vulnerabilities with daily updates. Stay protected against the latest security threats.",
  },
  {
    icon: FileCheck,
    title: "Compliance Reports",
    description: "Generate audit-ready reports for SOC2, PCI-DSS, HIPAA, and other compliance standards with one click.",
  },
  {
    icon: Puzzle,
    title: "CI/CD Integration",
    description: "Native plugins for GitHub Actions, GitLab CI, Jenkins, and more. Seamlessly integrate security into your workflow.",
  },
  {
    icon: Brain,
    title: "AI-Powered Remediation",
    description: "Get intelligent fix recommendations ranked by priority. Our AI suggests the most effective patches for your stack.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Share findings, assign vulnerabilities, and track remediation progress. Keep your entire team aligned on security.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-20 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight" data-testid="text-features-headline">
            Everything You Need for{" "}
            <span className="text-primary">Container Security</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="text-features-description">
            Comprehensive vulnerability scanning with powerful features designed for modern DevOps teams
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="hover-elevate transition-all duration-300"
              data-testid={`card-feature-${index}`}
            >
              <CardContent className="p-8 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl md:text-2xl font-semibold" data-testid={`text-feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed" data-testid={`text-feature-description-${index}`}>
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

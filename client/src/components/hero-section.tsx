import { Shield, Play, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiDocker, SiGithub, SiGitlab } from "react-icons/si";
import terminalImage from "@assets/generated_images/Container_scan_terminal_output_c90082b2.png";

export function HeroSection() {
  const scrollToDemo = () => {
    const element = document.getElementById("demo");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-card text-sm font-medium" data-testid="badge-new-feature">
              <Shield className="h-4 w-4 text-primary" />
              <span>Trusted by 5,000+ DevOps teams</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight" data-testid="text-hero-headline">
              Secure Your{" "}
              <span className="text-primary">Docker Containers</span>{" "}
              Before Deployment
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl" data-testid="text-hero-subheadline">
              Detect vulnerabilities in your container images with comprehensive CVE scanning, 
              real-time monitoring, and automated compliance reporting. Ship with confidence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-base" data-testid="button-cta-primary">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-base backdrop-blur-sm" 
                onClick={scrollToDemo}
                data-testid="button-view-demo"
              >
                <Play className="mr-2 h-5 w-5" />
                View Demo
              </Button>
            </div>

            <div className="pt-4">
              <p className="text-sm text-muted-foreground mb-3">Integrates seamlessly with:</p>
              <div className="flex items-center gap-6 flex-wrap">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <SiDocker className="h-6 w-6" />
                  <span className="text-sm font-medium">Docker</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <SiGithub className="h-6 w-6" />
                  <span className="text-sm font-medium">GitHub</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <SiGitlab className="h-6 w-6" />
                  <span className="text-sm font-medium">GitLab</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-lg overflow-hidden border-2 border-primary/20 shadow-2xl bg-card">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
              <img
                src={terminalImage}
                alt="Container vulnerability scan terminal showing CVE detection in progress"
                className="w-full h-auto"
                data-testid="img-hero-terminal"
              />
            </div>
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 blur-3xl rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

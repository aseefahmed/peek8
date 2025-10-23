import { TrendingUp } from "lucide-react";
import dashboardImage from "@assets/generated_images/Security_dashboard_vulnerability_analytics_3d99f6f6.png";

export function StatisticsSection() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-20 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight" data-testid="text-stats-headline">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="text-stats-description">
            Join thousands of teams protecting their infrastructure
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-20">
          <div className="text-center space-y-2" data-testid="stat-images">
            <div className="text-5xl md:text-6xl font-bold text-primary tabular-nums" data-testid="text-stat-images-value">
              10M+
            </div>
            <div className="text-sm md:text-base text-muted-foreground" data-testid="text-stat-images-label">
              Images Scanned
            </div>
          </div>

          <div className="text-center space-y-2" data-testid="stat-accuracy">
            <div className="text-5xl md:text-6xl font-bold text-primary tabular-nums" data-testid="text-stat-accuracy-value">
              99.9%
            </div>
            <div className="text-sm md:text-base text-muted-foreground" data-testid="text-stat-accuracy-label">
              Accuracy Rate
            </div>
          </div>

          <div className="text-center space-y-2" data-testid="stat-scan-time">
            <div className="text-5xl md:text-6xl font-bold text-primary tabular-nums" data-testid="text-stat-scan-time-value">
              15min
            </div>
            <div className="text-sm md:text-base text-muted-foreground" data-testid="text-stat-scan-time-label">
              Average Scan Time
            </div>
          </div>

          <div className="text-center space-y-2" data-testid="stat-monitoring">
            <div className="text-5xl md:text-6xl font-bold text-primary tabular-nums" data-testid="text-stat-monitoring-value">
              24/7
            </div>
            <div className="text-sm md:text-base text-muted-foreground" data-testid="text-stat-monitoring-label">
              Monitoring
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative rounded-lg overflow-hidden border shadow-2xl">
            <img
              src={dashboardImage}
              alt="Security dashboard showing vulnerability analytics with graphs, metrics, and scan results"
              className="w-full h-auto"
              data-testid="img-dashboard-preview"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
          </div>

          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-card border rounded-lg px-6 py-4 shadow-lg flex items-center gap-3 w-auto max-w-sm">
            <div className="h-10 w-10 rounded-full bg-severity-low/20 flex items-center justify-center flex-shrink-0">
              <TrendingUp className="h-5 w-5 text-severity-low" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Security Score Improvement</div>
              <div className="text-2xl font-bold text-severity-low tabular-nums" data-testid="text-improvement">
                +45%
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

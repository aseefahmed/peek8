import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowUp, ArrowDown, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import type { Vulnerability, SeverityLevel, ScanResult } from "@shared/schema";

function getSeverityColor(severity: SeverityLevel): string {
  const colors = {
    CRITICAL: "bg-severity-critical text-white",
    HIGH: "bg-severity-high text-white",
    MEDIUM: "bg-severity-medium text-white",
    LOW: "bg-severity-low text-white",
  };
  return colors[severity];
}

export function DemoSection() {
  const [sortField, setSortField] = useState<keyof Vulnerability>("severity");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  const { data: scanResult, isLoading } = useQuery<ScanResult>({
    queryKey: ["/api/demo-scan"],
  });

  const handleSort = (field: keyof Vulnerability) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const vulnerabilities = scanResult?.vulnerabilities || [];
  const severityOrder = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
  
  const sortedVulnerabilities = [...vulnerabilities].sort((a, b) => {
    let aVal: any = a[sortField];
    let bVal: any = b[sortField];
    
    if (sortField === "severity") {
      aVal = severityOrder[a.severity];
      bVal = severityOrder[b.severity];
    }
    
    if (aVal < bVal) return sortDirection === "asc" ? -1 : 1;
    if (aVal > bVal) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  const stats = {
    total: scanResult?.totalVulnerabilities || 0,
    critical: scanResult?.criticalCount || 0,
    high: scanResult?.highCount || 0,
    medium: scanResult?.mediumCount || 0,
    low: scanResult?.lowCount || 0,
    fixable: vulnerabilities.filter(v => v.fixedVersion !== null).length,
    securityScore: scanResult?.securityScore || 0,
  };

  if (isLoading) {
    return (
      <section id="demo" className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-center min-h-96">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="demo" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-20 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight" data-testid="text-demo-headline">
            See It In Action
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="text-demo-description">
            Explore a sample vulnerability scan report for a Docker image
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
          <Card data-testid="card-stat-total">
            <CardContent className="p-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Total Vulnerabilities</p>
                <p className="text-4xl md:text-5xl font-bold tabular-nums" data-testid="text-stat-total">
                  {stats.total}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-stat-critical">
            <CardContent className="p-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Critical Issues</p>
                <p className="text-4xl md:text-5xl font-bold tabular-nums text-severity-critical" data-testid="text-stat-critical">
                  {stats.critical}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-stat-fixable">
            <CardContent className="p-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Fixable</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-4xl md:text-5xl font-bold tabular-nums" data-testid="text-stat-fixable">
                    {stats.fixable}
                  </p>
                  <p className="text-sm text-muted-foreground">/{stats.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-stat-score">
            <CardContent className="p-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Security Score</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-4xl md:text-5xl font-bold tabular-nums text-primary" data-testid="text-stat-score">
                    {stats.securityScore}
                  </p>
                  <p className="text-sm text-muted-foreground">/100</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl" data-testid="text-scan-result-title">
              Scan Results: {scanResult?.imageName}:{scanResult?.imageTag}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="vulnerabilities" className="w-full">
              <TabsList className="w-full md:w-auto" data-testid="tabs-demo">
                <TabsTrigger value="vulnerabilities" data-testid="tab-vulnerabilities">Vulnerabilities</TabsTrigger>
                <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
                <TabsTrigger value="compliance" data-testid="tab-compliance">Compliance</TabsTrigger>
              </TabsList>

              <TabsContent value="vulnerabilities" className="mt-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th 
                          className="text-left py-3 px-4 text-sm font-semibold cursor-pointer hover-elevate"
                          onClick={() => handleSort("cveId")}
                          data-testid="header-cve"
                        >
                          <div className="flex items-center gap-2">
                            CVE ID
                            {sortField === "cveId" && (
                              sortDirection === "asc" ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />
                            )}
                          </div>
                        </th>
                        <th 
                          className="text-left py-3 px-4 text-sm font-semibold cursor-pointer hover-elevate"
                          onClick={() => handleSort("severity")}
                          data-testid="header-severity"
                        >
                          <div className="flex items-center gap-2">
                            Severity
                            {sortField === "severity" && (
                              sortDirection === "asc" ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />
                            )}
                          </div>
                        </th>
                        <th 
                          className="text-left py-3 px-4 text-sm font-semibold cursor-pointer hover-elevate"
                          onClick={() => handleSort("packageName")}
                          data-testid="header-package"
                        >
                          <div className="flex items-center gap-2">
                            Package
                            {sortField === "packageName" && (
                              sortDirection === "asc" ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />
                            )}
                          </div>
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-semibold">Installed</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold">Fixed In</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedVulnerabilities.map((vuln) => (
                        <tr 
                          key={vuln.id} 
                          className="border-b hover-elevate"
                          data-testid={`row-vulnerability-${vuln.id}`}
                        >
                          <td className="py-4 px-4">
                            <span className="font-mono text-sm" data-testid={`text-cve-${vuln.id}`}>
                              {vuln.cveId}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <Badge 
                              className={`${getSeverityColor(vuln.severity)} font-bold uppercase text-xs`}
                              data-testid={`badge-severity-${vuln.id}`}
                            >
                              {vuln.severity}
                            </Badge>
                          </td>
                          <td className="py-4 px-4">
                            <span className="font-mono text-sm" data-testid={`text-package-${vuln.id}`}>
                              {vuln.packageName}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <span className="font-mono text-sm text-muted-foreground" data-testid={`text-installed-${vuln.id}`}>
                              {vuln.installedVersion}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            {vuln.fixedVersion ? (
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4 text-severity-low" />
                                <span className="font-mono text-sm" data-testid={`text-fixed-${vuln.id}`}>
                                  {vuln.fixedVersion}
                                </span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2">
                                <AlertCircle className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm text-muted-foreground">No fix available</span>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="overview" className="mt-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Severity Distribution</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="h-3 w-3 rounded-full bg-severity-critical"></div>
                          <span className="text-sm">Critical</span>
                        </div>
                        <span className="font-bold tabular-nums">{stats.critical}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="h-3 w-3 rounded-full bg-severity-high"></div>
                          <span className="text-sm">High</span>
                        </div>
                        <span className="font-bold tabular-nums">{stats.high}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="h-3 w-3 rounded-full bg-severity-medium"></div>
                          <span className="text-sm">Medium</span>
                        </div>
                        <span className="font-bold tabular-nums">{stats.medium}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="h-3 w-3 rounded-full bg-severity-low"></div>
                          <span className="text-sm">Low</span>
                        </div>
                        <span className="font-bold tabular-nums">{stats.low}</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Scan Information</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Image</span>
                        <span className="font-mono">nginx:latest</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Scan Date</span>
                        <span>2024-10-23</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Scan Duration</span>
                        <span>12 seconds</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Database Version</span>
                        <span>2024.10.22</span>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="compliance" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-severity-low" />
                      <span className="font-semibold">PCI-DSS 4.0</span>
                    </div>
                    <Badge variant="outline" className="bg-severity-low/10 text-severity-low border-severity-low">Compliant</Badge>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="h-5 w-5 text-severity-high" />
                      <span className="font-semibold">SOC 2 Type II</span>
                    </div>
                    <Badge variant="outline" className="bg-severity-high/10 text-severity-high border-severity-high">1 Issue</Badge>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-severity-low" />
                      <span className="font-semibold">HIPAA</span>
                    </div>
                    <Badge variant="outline" className="bg-severity-low/10 text-severity-low border-severity-low">Compliant</Badge>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

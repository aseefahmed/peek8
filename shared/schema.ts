import { z } from "zod";

export type SeverityLevel = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

export interface Vulnerability {
  id: string;
  cveId: string;
  severity: SeverityLevel;
  packageName: string;
  installedVersion: string;
  fixedVersion: string | null;
  description: string;
  publishedDate: string;
}

export interface ScanResult {
  id: string;
  imageName: string;
  imageTag: string;
  scanDate: string;
  totalVulnerabilities: number;
  criticalCount: number;
  highCount: number;
  mediumCount: number;
  lowCount: number;
  securityScore: number;
  vulnerabilities: Vulnerability[];
}

export interface Statistics {
  totalScans: number;
  totalVulnerabilities: number;
  criticalIssues: number;
  averageScanTime: string;
  securityScoreImprovement: number;
}

export const vulnerabilitySchema = z.object({
  id: z.string(),
  cveId: z.string(),
  severity: z.enum(["CRITICAL", "HIGH", "MEDIUM", "LOW"]),
  packageName: z.string(),
  installedVersion: z.string(),
  fixedVersion: z.string().nullable(),
  description: z.string(),
  publishedDate: z.string(),
});

export const scanResultSchema = z.object({
  id: z.string(),
  imageName: z.string(),
  imageTag: z.string(),
  scanDate: z.string(),
  totalVulnerabilities: z.number(),
  criticalCount: z.number(),
  highCount: z.number(),
  mediumCount: z.number(),
  lowCount: z.number(),
  securityScore: z.number(),
  vulnerabilities: z.array(vulnerabilitySchema),
});

export type InsertVulnerability = z.infer<typeof vulnerabilitySchema>;
export type InsertScanResult = z.infer<typeof scanResultSchema>;

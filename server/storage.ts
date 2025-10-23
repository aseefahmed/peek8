import type { Vulnerability, ScanResult, Statistics, SeverityLevel } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getDemoScanResult(): Promise<ScanResult>;
  getStatistics(): Promise<Statistics>;
}

const mockVulnerabilities: Vulnerability[] = [
  {
    id: "1",
    cveId: "CVE-2024-1234",
    severity: "CRITICAL",
    packageName: "openssl",
    installedVersion: "1.1.1k",
    fixedVersion: "1.1.1w",
    description: "Remote code execution vulnerability in SSL/TLS implementation",
    publishedDate: "2024-01-15",
  },
  {
    id: "2",
    cveId: "CVE-2024-5678",
    severity: "HIGH",
    packageName: "curl",
    installedVersion: "7.68.0",
    fixedVersion: "7.88.0",
    description: "Buffer overflow in HTTP header parsing",
    publishedDate: "2024-02-20",
  },
  {
    id: "3",
    cveId: "CVE-2023-9012",
    severity: "HIGH",
    packageName: "libxml2",
    installedVersion: "2.9.10",
    fixedVersion: "2.11.5",
    description: "XML external entity injection vulnerability",
    publishedDate: "2023-12-10",
  },
  {
    id: "4",
    cveId: "CVE-2024-3456",
    severity: "MEDIUM",
    packageName: "zlib",
    installedVersion: "1.2.11",
    fixedVersion: "1.3.0",
    description: "Memory corruption in decompression routines",
    publishedDate: "2024-03-05",
  },
  {
    id: "5",
    cveId: "CVE-2023-7890",
    severity: "MEDIUM",
    packageName: "libjpeg",
    installedVersion: "9d",
    fixedVersion: "9e",
    description: "Heap-based buffer overflow in JPEG decoder",
    publishedDate: "2023-11-22",
  },
  {
    id: "6",
    cveId: "CVE-2024-2345",
    severity: "LOW",
    packageName: "ncurses",
    installedVersion: "6.1",
    fixedVersion: "6.4",
    description: "Information disclosure through terminal manipulation",
    publishedDate: "2024-01-28",
  },
  {
    id: "7",
    cveId: "CVE-2024-4567",
    severity: "CRITICAL",
    packageName: "nginx",
    installedVersion: "1.18.0",
    fixedVersion: "1.24.0",
    description: "Request smuggling vulnerability in HTTP/2 implementation",
    publishedDate: "2024-04-10",
  },
  {
    id: "8",
    cveId: "CVE-2023-8901",
    severity: "HIGH",
    packageName: "python3",
    installedVersion: "3.8.10",
    fixedVersion: "3.11.6",
    description: "Code injection via pickle deserialization",
    publishedDate: "2023-10-15",
  },
  {
    id: "9",
    cveId: "CVE-2024-6789",
    severity: "MEDIUM",
    packageName: "git",
    installedVersion: "2.25.1",
    fixedVersion: "2.42.0",
    description: "Arbitrary code execution via malicious git hooks",
    publishedDate: "2024-05-20",
  },
  {
    id: "10",
    cveId: "CVE-2023-5432",
    severity: "LOW",
    packageName: "bash",
    installedVersion: "5.0",
    fixedVersion: null,
    description: "Minor shell expansion edge case",
    publishedDate: "2023-09-05",
  },
];

export class MemStorage implements IStorage {
  async getDemoScanResult(): Promise<ScanResult> {
    const criticalCount = mockVulnerabilities.filter(v => v.severity === "CRITICAL").length;
    const highCount = mockVulnerabilities.filter(v => v.severity === "HIGH").length;
    const mediumCount = mockVulnerabilities.filter(v => v.severity === "MEDIUM").length;
    const lowCount = mockVulnerabilities.filter(v => v.severity === "LOW").length;

    return {
      id: randomUUID(),
      imageName: "nginx",
      imageTag: "latest",
      scanDate: new Date().toISOString(),
      totalVulnerabilities: mockVulnerabilities.length,
      criticalCount,
      highCount,
      mediumCount,
      lowCount,
      securityScore: 72,
      vulnerabilities: mockVulnerabilities,
    };
  }

  async getStatistics(): Promise<Statistics> {
    return {
      totalScans: 10247832,
      totalVulnerabilities: 156890,
      criticalIssues: 2341,
      averageScanTime: "15min",
      securityScoreImprovement: 45,
    };
  }
}

export const storage = new MemStorage();

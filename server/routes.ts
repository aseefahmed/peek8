import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/demo-scan", async (req, res) => {
    try {
      const scanResult = await storage.getDemoScanResult();
      res.json(scanResult);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch scan results" });
    }
  });

  app.get("/api/statistics", async (req, res) => {
    try {
      const statistics = await storage.getStatistics();
      res.json(statistics);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch statistics" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

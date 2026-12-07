import { createServer } from "node:http";
import { randomUUID } from "node:crypto";
import { ASSETS, loadConfig } from "./config.js";
import { CoinGeckoClient } from "./coingecko.js";
import { analysePoolData } from "./analyzer.js";
import { deliverWebhook } from "./webhook.js";

const config = loadConfig();
const client = new CoinGeckoClient(config);
const reports = new Map();

function send(res, status, data) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "*" });
  res.end(JSON.stringify(data, null, 2));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => { body += chunk; if (body.length > 10_000) reject(new Error("Request body too large")); });
    req.on("end", () => { try { resolve(body ? JSON.parse(body) : {}); } catch { reject(new Error("Invalid JSON")); } });
    req.on("error", reject);
  });
}
function pruneReports() {
  const cutoff = Date.now() - config.reportRetentionHours * 60 * 60 * 1000;
  for (const [id, report] of reports) if (Date.parse(report.generatedAt) < cutoff) reports.delete(id);
}
const server = createServer(async (req, res) => {
  try {
    if (req.method === "OPTIONS") {
      res.writeHead(204, { "access-control-allow-origin": "*", "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": "content-type" });
      return res.end();
    }
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    if (req.method === "GET" && url.pathname === "/health") {
      return send(res, 200, { service: "ORYN", status: "ok", apiKeyConfigured: Boolean(config.apiKey), webhookConfigured: Boolean(config.webhookUrl) });
    }
    if (req.method === "GET" && url.pathname === "/api/assets") {
      return send(res, 200, Object.values(ASSETS).map(({ key, name, coingeckoId, network, pair, poolAddress }) => ({ key, name, coingeckoId, network, pair, poolAddress })));
    }
    if (req.method === "POST" && url.pathname === "/api/monitor/run") {
      const body = await readBody(req);
      const key = String(body.asset || "nvdax").toLowerCase();
      const asset = ASSETS[key];
      if (!asset) return send(res, 400, { error: "Unknown asset. Use nvdax or paxg." });
      const marketData = await client.getPoolHourlyOhlcv(asset);
      const report = analysePoolData(asset, marketData);
      reports.set(report.reportId, report);
      pruneReports();
      let delivery = { status: "not_attempted", reason: "No event was detected" };
      if (report.event) delivery = await deliverWebhook(report, config);
      return send(res, 200, { report, delivery });
    }
    if (req.method === "GET" && url.pathname.startsWith("/api/reports/")) {
      const id = url.pathname.split("/").pop();
      const report = reports.get(id);
      return report ? send(res, 200, report) : send(res, 404, { error: "Report not found or its 24-hour retention period has expired." });
    }
    if (req.method === "POST" && url.pathname === "/api/webhook/test") {
      const body = await readBody(req);
      const testReport = {
        reportId: `oryn_test_${randomUUID()}`,
        generatedAt: new Date().toISOString(),
        asset: { key: "test", name: "ORYN Webhook Test" },
        period: { from: new Date().toISOString(), to: new Date().toISOString() },
        summary: { changePercent: 0, freshness: "test" },
        event: { type: "webhook_test", severity: "info", movementPercent: 0, rule: "User-triggered delivery test." },
        source: "ORYN test event", attribution: "No market-data values in this test."
      };
      const result = await deliverWebhook(testReport, config);
      return send(res, result.status === "delivered" ? 200 : 502, { delivery: result, message: "Test delivery attempted." });
    }
    return send(res, 404, { error: "Not found" });
  } catch (error) {
    return send(res, 502, { error: error.message || "Unexpected server error" });
  }
});

server.listen(config.port, () => {
  console.log(`ORYN listening on port ${config.port}`);
});

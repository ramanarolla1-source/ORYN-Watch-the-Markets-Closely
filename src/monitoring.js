import { ASSETS, loadConfig } from "./config.js";
import { CoinGeckoClient } from "./coingecko.js";
import { analysePoolData } from "./analyzer.js";
import { deliverWebhook } from "./webhook.js";

export async function runMonitoringCycle({
  assets = Object.keys(ASSETS),
  config = loadConfig(),
  client = new CoinGeckoClient(config),
  analyse = analysePoolData,
  deliver = deliverWebhook
} = {}) {
  const results = [];
  for (const key of assets) {
    const asset = ASSETS[String(key).trim().toLowerCase()];
    if (!asset) {
      results.push({ asset: key, status: "skipped", error: "Unknown asset" });
      continue;
    }
    try {
      const marketData = await client.getPoolHourlyOhlcv(asset);
      const report = analyse(asset, marketData);
      const delivery = report.event
        ? await deliver(report, config)
        : { status: "not_attempted", reason: "No event detected" };
      results.push({ asset: asset.key, status: "completed", report, delivery });
    } catch (error) {
      results.push({ asset: asset.key, status: "failed", error: error.message || "Monitoring failed" });
    }
  }
  return { cycleCompletedAt: new Date().toISOString(), results };
}

import { ASSETS, loadConfig } from "./config.js";
import { CoinGeckoClient } from "./coingecko.js";
import { analysePoolData } from "./analyzer.js";
import { deliverWebhook } from "./webhook.js";

const config = loadConfig();
const client = new CoinGeckoClient(config);
const requested = (process.env.MONITOR_ASSETS || "nvdax,paxg").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);

for (const key of requested) {
  const asset = ASSETS[key];
  if (!asset) {
    console.error(`Skipping unknown asset: ${key}`);
    continue;
  }
  try {
    const data = await client.getPoolHourlyOhlcv(asset);
    const report = analysePoolData(asset, data);
    console.log(JSON.stringify({ report, delivery: report.event ? await deliverWebhook(report, config) : { status: "not_attempted", reason: "No event detected" } }, null, 2));
  } catch (error) {
    console.error(`Monitoring failed for ${key}: ${error.message}`);
    process.exitCode = 1;
  }
}

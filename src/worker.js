import { loadConfig } from "./config.js";
import { runMonitoringCycle } from "./monitoring.js";

const config = loadConfig();
const assets = (process.env.MONITOR_ASSETS || "nvdax,paxg")
  .split(",").map(value => value.trim().toLowerCase()).filter(Boolean);
const intervalMs = config.monitorIntervalMinutes * 60_000;
let stopping = false;
let activeTimer;
let resolveTimer;

function waitForNextCycle() {
  return new Promise(resolve => {
    resolveTimer = resolve;
    activeTimer = setTimeout(() => {
      activeTimer = undefined;
      resolveTimer = undefined;
      resolve();
    }, intervalMs);
  });
}

async function run() {
  console.log(`ORYN worker started; monitoring ${assets.join(", ")} every ${config.monitorIntervalMinutes} minutes.`);
  while (!stopping) {
    const cycle = await runMonitoringCycle({ assets, config });
    for (const result of cycle.results) {
      const summary = {
        asset: result.asset,
        status: result.status,
        reportId: result.report?.reportId,
        event: result.report?.event?.type,
        delivery: result.delivery?.status,
        error: result.error
      };
      console.log(JSON.stringify(summary));
    }
    if (!stopping) await waitForNextCycle();
  }
  console.log("ORYN worker stopped.");
}

function stop(signal) {
  if (stopping) return;
  stopping = true;
  console.log(`Received ${signal}; stopping ORYN worker after the current cycle.`);
  if (activeTimer) clearTimeout(activeTimer);
  activeTimer = undefined;
  if (resolveTimer) resolveTimer();
  resolveTimer = undefined;
}
process.on("SIGINT", () => stop("SIGINT"));
process.on("SIGTERM", () => stop("SIGTERM"));

run().catch(error => {
  console.error("ORYN worker stopped unexpectedly:", error);
  process.exitCode = 1;
});

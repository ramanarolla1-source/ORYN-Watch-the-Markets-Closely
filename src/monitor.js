import { runMonitoringCycle } from "./monitoring.js";

const requested = (process.env.MONITOR_ASSETS || "nvdax,paxg")
  .split(",").map(value => value.trim().toLowerCase()).filter(Boolean);
const cycle = await runMonitoringCycle({ assets: requested });
console.log(JSON.stringify(cycle, null, 2));
if (cycle.results.some(result => result.status === "failed")) process.exitCode = 1;

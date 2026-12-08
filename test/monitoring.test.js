import test from "node:test";
import assert from "node:assert/strict";
import { runMonitoringCycle } from "../src/monitoring.js";

const config = { webhookUrl: "", webhookSecret: "" };
const fakeReport = (key, event = null) => ({
  reportId: `report_${key}`,
  asset: { key },
  event
});

test("runs each configured asset and does not send a webhook without an event", async () => {
  const fetched = [];
  const delivered = [];
  const cycle = await runMonitoringCycle({
    assets: ["nvdax", "paxg"],
    config,
    client: { async getPoolHourlyOhlcv(asset) { fetched.push(asset.key); return { candles: [] }; } },
    analyse: asset => fakeReport(asset.key),
    deliver: async (...args) => { delivered.push(args); return { status: "delivered" }; }
  });
  assert.deepEqual(fetched, ["nvdax", "paxg"]);
  assert.equal(cycle.results.length, 2);
  assert.ok(cycle.results.every(result => result.status === "completed"));
  assert.equal(delivered.length, 0);
});

test("delivers an event report and continues after an asset failure", async () => {
  const delivered = [];
  const cycle = await runMonitoringCycle({
    assets: ["nvdax", "paxg"],
    config,
    client: { async getPoolHourlyOhlcv(asset) {
      if (asset.key === "nvdax") throw new Error("temporary provider error");
      return { candles: [] };
    } },
    analyse: asset => fakeReport(asset.key, { type: "threshold_crossed" }),
    deliver: async report => { delivered.push(report.reportId); return { status: "delivered" }; }
  });
  assert.equal(cycle.results[0].status, "failed");
  assert.equal(cycle.results[1].status, "completed");
  assert.deepEqual(delivered, ["report_paxg"]);
});

test("marks unknown assets as skipped without stopping the cycle", async () => {
  const cycle = await runMonitoringCycle({ assets: ["not-an-asset"], config });
  assert.equal(cycle.results[0].status, "skipped");
});

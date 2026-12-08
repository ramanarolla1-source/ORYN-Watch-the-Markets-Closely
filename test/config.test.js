import test from "node:test";
import assert from "node:assert/strict";
import { loadConfig } from "../src/config.js";

test("uses the configured monitoring interval", () => {
  assert.equal(loadConfig({ MONITOR_INTERVAL_MINUTES: "15" }).monitorIntervalMinutes, 15);
});

test("falls back to a safe default for invalid monitoring intervals", () => {
  assert.equal(loadConfig({ MONITOR_INTERVAL_MINUTES: "invalid" }).monitorIntervalMinutes, 60);
  assert.equal(loadConfig({ MONITOR_INTERVAL_MINUTES: "0" }).monitorIntervalMinutes, 60);
});

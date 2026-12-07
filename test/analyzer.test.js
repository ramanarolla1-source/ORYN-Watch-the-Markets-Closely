import test from "node:test";
import assert from "node:assert/strict";
import { analysePoolData } from "../src/analyzer.js";

const asset = { key: "nvdax", name: "NVIDIA xStock", coingeckoId: "nvidia-xstock", network: "solana", poolAddress: "pool", pair: "NVDAX/USDC", sourceNote: "Test pool" };
const marketData = {
  source: "CoinGecko Onchain API", quoteCurrency: "USD",
  candles: [
    { timestamp: 1_796_000_000, open: 100, high: 103, low: 99, close: 101, volume: 10 },
    { timestamp: 1_796_003_600, open: 101, high: 102, low: 89, close: 90, volume: 12 }
  ]
};

test("calculates period movement and flags a material decline", () => {
  const report = analysePoolData(asset, marketData);
  assert.equal(report.summary.opening, 100);
  assert.equal(report.summary.latest, 90);
  assert.equal(report.summary.changePercent, -10);
  assert.equal(report.event.type, "sharp_decline");
  assert.match(report.methodology, /Pool-specific hourly OHLCV/);
});

test("rejects insufficient candles", () => {
  assert.throws(() => analysePoolData(asset, { candles: [] }), /At least two valid candles/);
});

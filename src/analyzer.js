const pct = (start, end) => start === 0 ? null : ((end - start) / start) * 100;

export function analysePoolData(asset, marketData) {
  const candles = marketData.candles;
  if (!Array.isArray(candles) || candles.length < 2) {
    throw new Error("At least two valid candles are required");
  }
  const first = candles[0];
  const last = candles[candles.length - 1];
  const high = Math.max(...candles.map(c => c.high));
  const low = Math.min(...candles.map(c => c.low));
  const changePct = pct(first.open, last.close);
  const rangePct = pct(low, high);
  const latestTimestamp = last.timestamp;
  const ageMinutes = Math.max(0, (Date.now() / 1000 - latestTimestamp) / 60);
  const freshness = ageMinutes <= 120 ? "fresh" : ageMinutes <= 360 ? "delayed" : "stale";

  // First vertical-slice rule: flag a material absolute movement across the sampled period.
  // This is a transparent demo rule, not a claim of statistically validated anomaly detection.
  const event = Math.abs(changePct ?? 0) >= 3 ? {
    type: changePct < 0 ? "sharp_decline" : "sharp_rise",
    severity: Math.abs(changePct) >= 8 ? "high" : "moderate",
    movementPercent: Number(changePct.toFixed(2)),
    rule: "Absolute first-open to latest-close movement >= 3% over the sampled period."
  } : null;

  return {
    reportId: `oryn_${asset.key}_${Date.now()}`,
    generatedAt: new Date().toISOString(),
    asset: {
      key: asset.key, name: asset.name, coingeckoId: asset.coingeckoId,
      network: asset.network, poolAddress: asset.poolAddress, pair: asset.pair
    },
    source: marketData.source,
    sourceNote: asset.sourceNote,
    quoteCurrency: marketData.quoteCurrency,
    period: { from: new Date(first.timestamp * 1000).toISOString(), to: new Date(last.timestamp * 1000).toISOString() },
    summary: {
      opening: first.open, latest: last.close,
      changePercent: Number((changePct ?? 0).toFixed(2)),
      high, low, rangePercent: Number((rangePct ?? 0).toFixed(2)),
      candleCount: candles.length,
      freshness, latestObservationAgeMinutes: Number(ageMinutes.toFixed(1))
    },
    event,
    methodology: "Pool-specific hourly OHLCV. Change is calculated from first candle open to latest candle close. High/low are observed candle extremes. Volume is not aggregated in this report.",
    limitations: [
      "This is one selected Solana liquidity pool, not the complete Solana or global market.",
      "CoinGecko-reported pool data is not independently verified by ORYN.",
      "Pool price is not proof of the underlying issuer's redemption value or the underlying share/commodity spot price.",
      "A movement flag is an observation, not a causal explanation or trading recommendation."
    ],
    attribution: "Market data provided by CoinGecko."
  };
}

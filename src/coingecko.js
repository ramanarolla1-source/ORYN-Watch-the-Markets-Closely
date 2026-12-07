import { loadConfig } from "./config.js";

export class CoinGeckoClient {
  constructor(config = loadConfig(), fetchImpl = fetch) {
    this.config = config;
    this.fetch = fetchImpl;
  }

  async getPoolHourlyOhlcv(asset, { limit = 168 } = {}) {
    if (!this.config.apiKey) throw new Error("CG_API_KEY is not configured");
    const url = new URL(
      `${this.config.baseUrl}/onchain/networks/${asset.network}/pools/${asset.poolAddress}/ohlcv/hour`
    );
    url.searchParams.set("aggregate", "1");
    url.searchParams.set("limit", String(Math.min(Math.max(limit, 2), 168)));
    url.searchParams.set("currency", "usd");
    url.searchParams.set("token", "base");

    const response = await this.fetch(url, {
      headers: { "x-cg-pro-api-key": this.config.apiKey, accept: "application/json" },
      signal: AbortSignal.timeout(20_000)
    });
    if (!response.ok) {
      const body = await response.text();
      throw new Error(`CoinGecko OHLCV request failed (${response.status}): ${body.slice(0, 300)}`);
    }
    const json = await response.json();
    const rows = json?.data?.attributes?.ohlcv_list;
    if (!Array.isArray(rows) || rows.length < 2) {
      throw new Error("CoinGecko returned no usable pool OHLCV observations");
    }

    const candles = rows.map((row) => {
      if (!Array.isArray(row) || row.length < 6) return null;
      const [timestamp, open, high, low, close, volume] = row.map(Number);
      if (![timestamp, open, high, low, close, volume].every(Number.isFinite)) return null;
      return { timestamp, open, high, low, close, volume };
    }).filter(Boolean).sort((a, b) => a.timestamp - b.timestamp);

    if (candles.length < 2) throw new Error("CoinGecko OHLCV response contained invalid candles");
    return {
      asset: asset.key,
      poolAddress: asset.poolAddress,
      pair: asset.pair,
      quoteCurrency: "USD",
      source: "CoinGecko Onchain API",
      retrievedAt: new Date().toISOString(),
      candles
    };
  }
}

export const ASSETS = {
  nvdax: {
    key: "nvdax",
    name: "NVIDIA xStock",
    coingeckoId: "nvidia-xstock",
    network: "solana",
    poolAddress: "49iMatQtoyabsYAQc8GafVq6aeBFVDxSRH44oiatyyw6",
    pair: "NVDAX/USDC",
    sourceNote: "Selected Raydium CLMM pool; pool-specific data, not all Solana venues."
  },
  paxg: {
    key: "paxg",
    name: "PAX Gold",
    coingeckoId: "pax-gold",
    network: "solana",
    poolAddress: "2yfN16vb3Fmmj7uFYPbfzyvYNAvSxEtNyd1dtXzzPvEx",
    pair: "PAXG/USDC",
    sourceNote: "Selected ZeroFi pool; pool-specific data, not all Solana venues."
  }
};

export function loadConfig(env = process.env) {
  return {
    port: Number(env.PORT || 3000),
    apiKey: env.CG_API_KEY || "",
    baseUrl: (env.CG_BASE_URL || "https://pro-api.coingecko.com/api/v3").replace(/\/$/, ""),
    webhookUrl: env.ORYN_WEBHOOK_URL || "",
    webhookSecret: env.ORYN_WEBHOOK_SECRET || "",
    reportRetentionHours: Number(env.REPORT_RETENTION_HOURS || 24),
    monitorIntervalMinutes: (() => {
      const value = Number(env.MONITOR_INTERVAL_MINUTES || 60);
      return Number.isFinite(value) && value >= 1 ? value : 60;
    })()
  };
}

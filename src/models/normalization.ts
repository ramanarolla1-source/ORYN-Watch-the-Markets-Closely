/**
 * ORYN Normalization and Provenance Models
 * Ensures consistent internal representation with timestamps, quote currencies, units, and freshness status.
 */

export type FreshnessStatus = 'fresh' | 'stale' | 'delayed' | 'unknown';

export interface MarketObservation {
  instrumentId: string;
  provider: string;
  providerIdentifier: string;
  price: number;
  quoteCurrency: string;
  unit: string;
  sourceTimestamp: string;     // ISO 8601 timestamp from provider
  retrievalTimestamp: string;  // ISO 8601 timestamp when ORYN fetched it
  marketVenue?: string;
  volume24h?: number;
  liquidity?: number;
  freshnessStatus: FreshnessStatus;
}

/**
 * Conversion constants for Case B (Gold units)
 */
export const TROY_OUNCE_TO_GRAMS = 31.1034768;

export function normalizePrice(
  price: number,
  fromUnit: string,
  toUnit: string
): { normalizedPrice: number; conversionFactor: number } {
  if (fromUnit === toUnit) {
    return { normalizedPrice: price, conversionFactor: 1 };
  }

  // Fine troy ounce to gram
  if (fromUnit === 'fine_troy_ounce' && toUnit === 'gram') {
    const factor = 1 / TROY_OUNCE_TO_GRAMS;
    return { normalizedPrice: price * factor, conversionFactor: factor };
  }

  // Gram to fine troy ounce
  if (fromUnit === 'gram' && toUnit === 'fine_troy_ounce') {
    const factor = TROY_OUNCE_TO_GRAMS;
    return { normalizedPrice: price * factor, conversionFactor: factor };
  }

  throw new Error(`Unsupported unit conversion from ${fromUnit} to ${toUnit}`);
}

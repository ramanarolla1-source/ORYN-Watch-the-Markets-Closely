/**
 * ORYN Analytics Engine
 * Implements percentage/absolute movement, weekly comparisons, deviation, and anomaly detection.
 */

export interface PriceMovement {
  absoluteChange: number;
  percentageChange: number;
  direction: 'up' | 'down' | 'unchanged';
}

export interface ComparativeAnalysisResult {
  underlyingPrice: number;
  tokenizedPrice: number;
  normalizedTokenizedPrice: number;
  absoluteDeviation: number;
  percentageDeviation: number;
  comparisonTimestamp: string;
}

export class AnalyticsEngine {
  /**
   * Calculate absolute and percentage price movement between baseline and current observation
   */
  static calculateMovement(baselinePrice: number, currentPrice: number): PriceMovement {
    const absoluteChange = currentPrice - baselinePrice;
    const percentageChange = baselinePrice !== 0 ? (absoluteChange / baselinePrice) * 100 : 0;
    
    let direction: 'up' | 'down' | 'unchanged' = 'unchanged';
    if (absoluteChange > 0) direction = 'up';
    else if (absoluteChange < 0) direction = 'down';

    return {
      absoluteChange: Number(absoluteChange.toFixed(4)),
      percentageChange: Number(percentageChange.toFixed(2)),
      direction
    };
  }

  /**
   * Compare underlying reference against tokenized instrument after normalization
   */
  static compareInstruments(
    underlyingPrice: number,
    normalizedTokenizedPrice: number
  ): ComparativeAnalysisResult {
    const absoluteDeviation = normalizedTokenizedPrice - underlyingPrice;
    const percentageDeviation = underlyingPrice !== 0 
      ? (absoluteDeviation / underlyingPrice) * 100 
      : 0;

    return {
      underlyingPrice,
      tokenizedPrice: normalizedTokenizedPrice, // normalized for fair comparison
      normalizedTokenizedPrice,
      absoluteDeviation: Number(absoluteDeviation.toFixed(4)),
      percentageDeviation: Number(percentageDeviation.toFixed(2)),
      comparisonTimestamp: new Date().toISOString()
    };
  }

  /**
   * Automatic anomaly / unusual movement detection rule (e.g. threshold > 3.5% move)
   */
  static detectAnomaly(percentageChange: number, thresholdPercent: number = 3.5): boolean {
    return Math.abs(percentageChange) >= thresholdPercent;
  }
}

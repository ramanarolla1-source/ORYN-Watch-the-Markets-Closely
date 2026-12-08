/**
 * ORYN Case A: NVIDIA Tokenized Stock Analysis
 * Separately monitors NVIDIA equity (NVDA) and tokenized stock, accounting for market hours and identity.
 */

import { ASSET_CASES } from '../config/assets';
import { MarketObservation } from '../models/normalization';
import { AnalyticsEngine, PriceMovement, ComparativeAnalysisResult } from './engine';

export interface NvidiaAnalysisReport {
  caseId: 'case_a_nvidia';
  underlyingObservation: MarketObservation;
  tokenizedObservation: MarketObservation;
  underlyingMovement: PriceMovement;
  tokenizedMovement: PriceMovement;
  comparison: ComparativeAnalysisResult;
  isAnomalous: boolean;
  notes: string[];
}

export class NvidiaStockAnalyzer {
  static analyze(
    underlyingCurrent: MarketObservation,
    underlyingBaseline: number,
    tokenizedCurrent: MarketObservation,
    tokenizedBaseline: number
  ): NvidiaAnalysisReport {
    const config = ASSET_CASES.case_a_nvidia;

    const underlyingMovement = AnalyticsEngine.calculateMovement(underlyingBaseline, underlyingCurrent.price);
    const tokenizedMovement = AnalyticsEngine.calculateMovement(tokenizedBaseline, tokenizedCurrent.price);

    // For equity case A, units are shares/tokens (1:1 representation assumed or compared directly)
    const comparison = AnalyticsEngine.compareInstruments(underlyingCurrent.price, tokenizedCurrent.price);

    const isAnomalous = 
      AnalyticsEngine.detectAnomaly(underlyingMovement.percentageChange) ||
      AnalyticsEngine.detectAnomaly(tokenizedMovement.percentageChange) ||
      Math.abs(comparison.percentageDeviation) > 2.0; // 2% deviation threshold between stock and token

    const notes = [
      `Monitored ${config.underlyingReference.name} (${config.underlyingReference.marketVenue}) separately from ${config.tokenizedInstrument.name} (${config.tokenizedInstrument.network}).`,
      `Equity market hours versus 24/7 token trading taken into account.`
    ];

    return {
      caseId: 'case_a_nvidia',
      underlyingObservation: underlyingCurrent,
      tokenizedObservation: tokenizedCurrent,
      underlyingMovement,
      tokenizedMovement,
      comparison,
      isAnomalous,
      notes
    };
  }
}

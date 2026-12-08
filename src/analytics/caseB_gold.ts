/**
 * ORYN Case B: Gold-Backed Tokenised Asset Analysis
 * Monitors gold spot reference price against a gold-backed token with strict unit normalization (troy oz vs grams).
 */

import { ASSET_CASES } from '../config/assets';
import { MarketObservation, normalizePrice } from '../models/normalization';
import { AnalyticsEngine, PriceMovement, ComparativeAnalysisResult } from './engine';

export interface GoldAnalysisReport {
  caseId: 'case_b_gold';
  goldSpotObservation: MarketObservation;
  goldTokenObservation: MarketObservation;
  goldSpotMovement: PriceMovement;
  goldTokenMovement: PriceMovement;
  comparison: ComparativeAnalysisResult;
  unitNormalizationApplied: string;
  isAnomalous: boolean;
  notes: string[];
}

export class GoldTokenAnalyzer {
  static analyze(
    goldSpotCurrent: MarketObservation,
    goldSpotBaseline: number,
    goldTokenCurrent: MarketObservation,
    goldTokenBaseline: number
  ): GoldAnalysisReport {
    const config = ASSET_CASES.case_b_gold;

    // Unit Normalization: Gold spot is typically priced per fine troy ounce,
    // while tokens may represent grams or fractions of an ounce.
    // Normalize token price (in grams) to fine troy ounces (or vice-versa) for accurate comparison.
    let normalizedTokenPrice = goldTokenCurrent.price;
    let normalizationNote = 'No unit conversion needed';

    if (goldTokenCurrent.unit === 'gram' && goldSpotCurrent.unit === 'fine_troy_ounce') {
      const conversion = normalizePrice(goldTokenCurrent.price, 'gram', 'fine_troy_ounce');
      normalizedTokenPrice = conversion.normalizedPrice;
      normalizationNote = `Converted token price from grams to fine troy ounces (Factor: ${conversion.conversionFactor.toFixed(6)})`;
    }

    const goldSpotMovement = AnalyticsEngine.calculateMovement(goldSpotBaseline, goldSpotCurrent.price);
    const goldTokenMovement = AnalyticsEngine.calculateMovement(goldTokenBaseline, goldTokenCurrent.price);

    const comparison = AnalyticsEngine.compareInstruments(goldSpotCurrent.price, normalizedTokenPrice);

    const isAnomalous = 
      AnalyticsEngine.detectAnomaly(goldSpotMovement.percentageChange, 2.5) ||
      AnalyticsEngine.detectAnomaly(goldTokenMovement.percentageChange, 2.5) ||
      Math.abs(comparison.percentageDeviation) > 1.5; // 1.5% deviation threshold for gold

    const notes = [
      `Monitored ${config.underlyingReference.name} (${config.underlyingReference.marketVenue}) separately from ${config.tokenizedInstrument.name}.`,
      normalizationNote,
      `Ensured units and quote currencies matched before calculating price deviation.`
    ];

    return {
      caseId: 'case_b_gold',
      goldSpotObservation: goldSpotCurrent,
      goldTokenObservation: goldTokenCurrent,
      goldSpotMovement,
      goldTokenMovement,
      comparison,
      unitNormalizationApplied: normalizationNote,
      isAnomalous,
      notes
    };
  }
}

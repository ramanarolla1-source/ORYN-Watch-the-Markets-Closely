/**
 * Unit tests for ORYN Analytics Engine (Case A NVIDIA & Case B Gold)
 */

import { AnalyticsEngine } from '../src/analytics/engine';
import { NvidiaStockAnalyzer } from '../src/analytics/caseA_nvidia';
import { GoldTokenAnalyzer } from '../src/analytics/caseB_gold';
import { MarketObservation } from '../src/models/normalization';

describe('Analytics Engine & Asset Cases', () => {
  test('calculates price movement correctly (up, down, unchanged)', () => {
    const movementUp = AnalyticsEngine.calculateMovement(100, 105);
    expect(movementUp.absoluteChange).toBe(5);
    expect(movementUp.percentageChange).toBe(5);
    expect(movementUp.direction).toBe('up');

    const movementDown = AnalyticsEngine.calculateMovement(100, 95);
    expect(movementDown.absoluteChange).toBe(-5);
    expect(movementDown.percentageChange).toBe(-5);
    expect(movementDown.direction).toBe('down');

    const movementUnchanged = AnalyticsEngine.calculateMovement(100, 100);
    expect(movementUnchanged.absoluteChange).toBe(0);
    expect(movementUnchanged.percentageChange).toBe(0);
    expect(movementUnchanged.direction).toBe('unchanged');
  });

  test('detects anomalies correctly with custom and default thresholds', () => {
    expect(AnalyticsEngine.detectAnomaly(4.0, 3.5)).toBe(true);
    expect(AnalyticsEngine.detectAnomaly(2.0, 3.5)).toBe(false);
    expect(AnalyticsEngine.detectAnomaly(-4.0, 3.5)).toBe(true);
  });

  test('Case A: NVIDIA equity vs tokenized stock analysis with normal and anomalous conditions', () => {
    const nvdaObs: MarketObservation = {
      instrumentId: 'nvda_equity',
      provider: 'CoinGecko',
      providerIdentifier: 'nvidia-stock-reference',
      price: 130.50,
      quoteCurrency: 'USD',
      unit: 'share',
      sourceTimestamp: new Date().toISOString(),
      retrievalTimestamp: new Date().toISOString(),
      freshnessStatus: 'fresh'
    };

    const tokenObs: MarketObservation = {
      instrumentId: 'nvda_tokenized',
      provider: 'CoinGecko',
      providerIdentifier: 'tokenized-nvidia',
      price: 131.00,
      quoteCurrency: 'USD',
      unit: 'token',
      sourceTimestamp: new Date().toISOString(),
      retrievalTimestamp: new Date().toISOString(),
      freshnessStatus: 'fresh'
    };

    const report = NvidiaStockAnalyzer.analyze(nvdaObs, 125.00, tokenObs, 125.00);

    expect(report.caseId).toBe('case_a_nvidia');
    expect(report.underlyingMovement.percentageChange).toBeGreaterThan(0);
    expect(report.comparison.underlyingPrice).toBe(130.50);
    expect(report.notes.length).toBeGreaterThan(0);

    // Test Case A anomaly detection when deviation is high
    const anomalousTokenObs: MarketObservation = {
      ...tokenObs,
      price: 140.00 // >2% deviation from 130.50
    };
    const anomalousReport = NvidiaStockAnalyzer.analyze(nvdaObs, 125.00, anomalousTokenObs, 125.00);
    expect(anomalousReport.isAnomalous).toBe(true);
  });

  test('Case B: Gold spot vs gold-backed token analysis with normalization and anomaly check', () => {
    const goldSpotObs: MarketObservation = {
      instrumentId: 'gold_spot',
      provider: 'CoinGecko',
      providerIdentifier: 'tether-gold',
      price: 2050.00,
      quoteCurrency: 'USD',
      unit: 'fine_troy_ounce',
      sourceTimestamp: new Date().toISOString(),
      retrievalTimestamp: new Date().toISOString(),
      freshnessStatus: 'fresh'
    };

    // 2050 USD / 31.1034768 grams ≈ 65.91 per gram
    const goldTokenObs: MarketObservation = {
      instrumentId: 'gold_tokenized',
      provider: 'CoinGecko',
      providerIdentifier: 'gold-token',
      price: 65.91,
      quoteCurrency: 'USD',
      unit: 'gram',
      sourceTimestamp: new Date().toISOString(),
      retrievalTimestamp: new Date().toISOString(),
      freshnessStatus: 'fresh'
    };

    const report = GoldTokenAnalyzer.analyze(goldSpotObs, 2000.00, goldTokenObs, 64.00);

    expect(report.caseId).toBe('case_b_gold');
    expect(report.unitNormalizationApplied).toContain('Converted token price from grams to fine troy ounces');
    expect(report.comparison.normalizedTokenizedPrice).toBeCloseTo(2049.99, 0);

    // Test Case B anomaly detection when gold spot or token moves significantly
    const movedGoldSpotObs: MarketObservation = {
      ...goldSpotObs,
      price: 2150.00 // >2.5% movement from baseline 2000
    };
    const anomalousGoldReport = GoldTokenAnalyzer.analyze(movedGoldSpotObs, 2000.00, goldTokenObs, 64.00);
    expect(anomalousGoldReport.isAnomalous).toBe(true);
  });
});

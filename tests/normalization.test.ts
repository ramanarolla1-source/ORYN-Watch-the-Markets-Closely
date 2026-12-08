/**
 * Unit tests for ORYN Normalization & Unit Conversions (Case B Gold fine troy oz vs gram)
 */

import { normalizePrice, TROY_OUNCE_TO_GRAMS } from '../src/models/normalization';

describe('Normalization and Unit Conversion', () => {
  test('correctly converts fine troy ounce to grams', () => {
    const troyOuncePrice = 2000; // $2000 per oz
    const conversion = normalizePrice(troyOuncePrice, 'fine_troy_ounce', 'gram');
    
    expect(conversion.conversionFactor).toBeCloseTo(1 / TROY_OUNCE_TO_GRAMS, 6);
    expect(conversion.normalizedPrice).toBeCloseTo(2000 / TROY_OUNCE_TO_GRAMS, 4);
  });

  test('correctly converts grams to fine troy ounces', () => {
    const gramPrice = 64.30; // approx per gram
    const conversion = normalizePrice(gramPrice, 'gram', 'fine_troy_ounce');

    expect(conversion.conversionFactor).toBe(TROY_OUNCE_TO_GRAMS);
    expect(conversion.normalizedPrice).toBeCloseTo(gramPrice * TROY_OUNCE_TO_GRAMS, 4);
  });

  test('handles same unit conversion without changes', () => {
    const price = 150;
    const conversion = normalizePrice(price, 'share', 'share');

    expect(conversion.conversionFactor).toBe(1);
    expect(conversion.normalizedPrice).toBe(150);
  });

  test('handles zero price normalization correctly', () => {
    const conversion = normalizePrice(0, 'fine_troy_ounce', 'gram');
    expect(conversion.normalizedPrice).toBe(0);
    expect(conversion.conversionFactor).toBeCloseTo(1 / TROY_OUNCE_TO_GRAMS, 6);
  });

  test('throws error on unsupported unit conversion', () => {
    expect(() => {
      normalizePrice(100, 'share', 'gram');
    }).toThrow('Unsupported unit conversion from share to gram');
  });
});

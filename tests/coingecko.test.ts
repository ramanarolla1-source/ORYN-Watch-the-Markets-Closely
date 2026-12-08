/**
 * Unit tests for CoinGeckoConnector API key and base URL header logic
 */

import { CoinGeckoConnector } from '../src/connectors/coingecko';

describe('CoinGeckoConnector Header & BaseURL Logic', () => {
  test('uses x-cg-demo-api-key for api.coingecko.com when API key starts with CG-', () => {
    const connector = new CoinGeckoConnector('https://api.coingecko.com/api/v3', 'CG-testdemoapikey123');
    // Access private client headers via any cast
    const headers = (connector as any).client.defaults.headers;
    expect(headers['x-cg-demo-api-key']).toBe('CG-testdemoapikey123');
    expect(headers['x-cg-pro-api-key']).toBeUndefined();
  });

  test('uses x-cg-pro-api-key for pro-api.coingecko.com even when API key starts with CG-', () => {
    const connector = new CoinGeckoConnector('https://pro-api.coingecko.com/api/v3', 'CG-testproapikey123');
    const headers = (connector as any).client.defaults.headers;
    expect(headers['x-cg-pro-api-key']).toBe('CG-testproapikey123');
    expect(headers['x-cg-demo-api-key']).toBeUndefined();
  });

  test('uses x-cg-pro-api-key for api.coingecko.com when API key does not start with CG-', () => {
    const connector = new CoinGeckoConnector('https://api.coingecko.com/api/v3', 'pro_key_abc123');
    const headers = (connector as any).client.defaults.headers;
    expect(headers['x-cg-pro-api-key']).toBe('pro_key_abc123');
    expect(headers['x-cg-demo-api-key']).toBeUndefined();
  });
});

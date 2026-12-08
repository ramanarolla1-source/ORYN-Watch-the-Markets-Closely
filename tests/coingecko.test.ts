/**
 * Unit tests for CoinGeckoConnector API key, base URL, and attribution logic
 */

import { CoinGeckoConnector } from '../src/connectors/coingecko';

describe('CoinGeckoConnector Pro API & Attribution Logic', () => {
  test('always uses pro-api.coingecko.com baseURL and x-cg-pro-api-key header even with CG- prefix', () => {
    const connector = new CoinGeckoConnector('https://api.coingecko.com/api/v3', 'CG-testkey123');
    const clientConfig = (connector as any).client.defaults;
    const headers = clientConfig.headers;
    
    expect(clientConfig.baseURL).toBe('https://pro-api.coingecko.com/api/v3');
    expect(headers['x-cg-pro-api-key']).toBe('CG-testkey123');
    expect(headers['x-cg-demo-api-key']).toBeUndefined();
  });

  test('returns "Data by Coingecko API" for attribution notice', () => {
    const connector = new CoinGeckoConnector();
    expect(connector.getAttributionNotice()).toBe('Data by Coingecko API');
  });
});

/**
 * ORYN CoinGecko Connector
 * Handles retrieving market observations, historical price data, and attribution in accordance with API terms.
 */

import axios, { AxiosInstance } from 'axios';
import { MarketObservation } from '../models/normalization';

export class CoinGeckoConnector {
  private client: AxiosInstance;
  private apiKey?: string;

  constructor(
    baseURL: string = process.env.COINGECKO_API_BASE_URL || 'https://api.coingecko.com/api/v3',
    apiKey?: string
  ) {
    this.apiKey = apiKey || process.env.COINGECKO_API_KEY;
    
    const headers: Record<string, string> = {
      'Accept': 'application/json',
    };

    if (this.apiKey) {
      if (baseURL.includes('pro-api.coingecko.com')) {
        headers['x-cg-pro-api-key'] = this.apiKey;
      } else if (this.apiKey.startsWith('CG-')) {
        headers['x-cg-demo-api-key'] = this.apiKey;
      } else {
        headers['x-cg-pro-api-key'] = this.apiKey;
      }
    }

    this.client = axios.create({
      baseURL,
      headers,
      timeout: 10000,
    });
  }

  /**
   * Retrieve current price observation for a given coin/instrument ID
   */
  async getObservation(
    instrumentId: string,
    coingeckoId: string,
    quoteCurrency: string = 'usd',
    unit: string = 'share'
  ): Promise<MarketObservation> {
    try {
      // Example CoinGecko API call structure (e.g. /simple/price or /coins/{id})
      const response = await this.client.get(`/simple/price`, {
        params: {
          ids: coingeckoId,
          vs_currencies: quoteCurrency,
          include_last_updated_at: true,
          include_market_cap: true,
          include_24hr_vol: true
        }
      });

      const data = response.data[coingeckoId];
      if (!data) {
        throw new Error(`No CoinGecko data found for id: ${coingeckoId}`);
      }

      const price = data[quoteCurrency];
      const sourceTimestamp = data.last_updated_at
        ? new Date(data.last_updated_at * 1000).toISOString()
        : new Date().toISOString();

      const now = new Date().toISOString();

      return {
        instrumentId,
        provider: 'CoinGecko',
        providerIdentifier: coingeckoId,
        price,
        quoteCurrency: quoteCurrency.toUpperCase(),
        unit,
        sourceTimestamp,
        retrievalTimestamp: now,
        volume24h: data[`${quoteCurrency}_24h_vol`],
        freshnessStatus: 'fresh'
      };
    } catch (error: any) {
      console.error(`CoinGecko fetch error for ${coingeckoId}:`, error.message);
      throw error;
    }
  }

  /**
   * Mandatory CoinGecko data attribution string
   */
  getAttributionNotice(): string {
    return 'Data provided by CoinGecko (https://www.coingecko.com). Used under API terms and conditions.';
  }
}

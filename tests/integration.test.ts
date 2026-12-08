/**
 * Integration tests for ORYN Express API Routes
 * Tests /health, /api/monitor/nvidia, /api/monitor/gold, and /api/webhooks/test-dispatch endpoints.
 */

import { app } from '../src/server';
import http from 'http';
import { AddressInfo } from 'net';
import axios from 'axios';

// Mock CoinGeckoConnector to avoid external network calls during integration tests
jest.mock('../src/connectors/coingecko', () => {
  return {
    CoinGeckoConnector: jest.fn().mockImplementation(() => {
      return {
        getObservation: jest.fn().mockImplementation(async (instrumentId, coingeckoId, quoteCurrency, unit) => {
          return {
            instrumentId,
            provider: 'CoinGecko',
            providerIdentifier: coingeckoId,
            price: unit === 'fine_troy_ounce' ? 2050.00 : 130.50,
            quoteCurrency: (quoteCurrency || 'USD').toUpperCase(),
            unit,
            sourceTimestamp: new Date().toISOString(),
            retrievalTimestamp: new Date().toISOString(),
            freshnessStatus: 'fresh'
          };
        }),
        getAttributionNotice: jest.fn().mockReturnValue('Data provided by CoinGecko (Mocked).')
      };
    })
  };
});

// Mock SolanaEvaluationClient to avoid loading ESM dependencies of @solana/web3.js in Jest
jest.mock('../src/solana/client', () => {
  return {
    SolanaEvaluationClient: jest.fn().mockImplementation(() => {
      return {
        submitEvaluationRecord: jest.fn().mockResolvedValue({
          txSignature: '5KmockTxSignature123456789',
          success: true
        })
      };
    })
  };
});

// Mock WebhookDeliveryService to avoid actual HTTP calls during webhook testing
jest.mock('../src/webhook/service', () => {
  return {
    WebhookDeliveryService: {
      deliverWebhook: jest.fn().mockResolvedValue({
        success: true,
        statusCode: 200,
        attempts: 1
      })
    }
  };
});

describe('API Integration Tests', () => {
  let server: http.Server;
  let baseUrl: string;

  beforeAll((done) => {
    server = http.createServer(app);
    server.listen(0, () => {
      const address = server.address() as AddressInfo;
      baseUrl = `http://localhost:${address.port}`;
      done();
    });
  });

  afterAll((done) => {
    server.close(done);
  });

  test('GET /health returns healthy status and attribution', async () => {
    const response = await axios.get(`${baseUrl}/health`);
    expect(response.status).toBe(200);
    expect(response.data.status).toBe('healthy');
    expect(response.data.service).toContain('ORYN Market Monitoring');
    expect(response.data.attribution).toBeDefined();
  });

  test('GET / serves index.html', async () => {
    const response = await axios.get(`${baseUrl}/`);
    expect(response.status).toBe(200);
    expect(response.data).toContain('ORYN');
  });

  test('POST /api/monitor/nvidia returns Case A NVIDIA analysis and report', async () => {
    const response = await axios.post(`${baseUrl}/api/monitor/nvidia`, {
      underlyingBaseline: 125.00,
      tokenizedBaseline: 125.00,
      walletAddress: '5G1...mockWallet'
    });

    expect(response.status).toBe(200);
    expect(response.data.success).toBe(true);
    expect(response.data.case).toContain('NVIDIA');
    expect(response.data.analysis.caseId).toBe('case_a_nvidia');
    expect(response.data.reportId).toBeDefined();
    expect(response.data.reportHash).toBeDefined();
    expect(response.data.solanaRecord).toBeDefined();
  });

  test('POST /api/monitor/gold returns Case B Gold analysis with unit normalization', async () => {
    const response = await axios.post(`${baseUrl}/api/monitor/gold`, {
      goldSpotBaseline: 2000.00,
      goldTokenBaseline: 64.00,
      walletAddress: '5G1...mockWallet'
    });

    expect(response.status).toBe(200);
    expect(response.data.success).toBe(true);
    expect(response.data.case).toContain('Gold');
    expect(response.data.analysis.caseId).toBe('case_b_gold');
    expect(response.data.analysis.unitNormalizationApplied).toBeDefined();
    expect(response.data.reportId).toBeDefined();
    expect(response.data.reportHash).toBeDefined();
  });

  test('POST /api/webhooks/test-dispatch requires endpointUrl', async () => {
    try {
      await axios.post(`${baseUrl}/api/webhooks/test-dispatch`, {});
      fail('Expected 400 error');
    } catch (error: any) {
      expect(error.response.status).toBe(400);
      expect(error.response.data.success).toBe(false);
      expect(error.response.data.error).toContain('endpointUrl is required');
    }
  });

  test('POST /api/webhooks/test-dispatch succeeds when endpointUrl is provided', async () => {
    const response = await axios.post(`${baseUrl}/api/webhooks/test-dispatch`, {
      endpointUrl: 'https://example.com/webhook'
    });

    expect(response.status).toBe(200);
    expect(response.data.success).toBe(true);
    expect(response.data.deliveryResult.success).toBe(true);
    expect(response.data.payloadSent).toBeDefined();
  });
});

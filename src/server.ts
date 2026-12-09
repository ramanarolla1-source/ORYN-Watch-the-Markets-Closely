/**
 * ORYN Core Application Server
 * Exposes REST API endpoints for monitoring Case A (NVIDIA) and Case B (Gold),
 * generating reports, submitting Solana evaluation records, and testing Webhook deliveries.
 */

import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { ASSET_CASES } from './config/assets';
import { CoinGeckoConnector } from './connectors/coingecko';
import { NvidiaStockAnalyzer } from './analytics/caseA_nvidia';
import { GoldTokenAnalyzer } from './analytics/caseB_gold';
import { ReportGenerator } from './reports/generator';
import { SolanaEvaluationClient } from './solana/client';
import { WebhookDeliveryService, WebhookPayload } from './webhook/service';

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static(path.resolve(process.cwd(), 'public')));

const PORT = process.env.PORT || 3000;
const coingecko = new CoinGeckoConnector();
const solanaClient = new SolanaEvaluationClient();

// Root route serving public/index.html
app.get('/', (req: Request, res: Response) => {
  res.sendFile(path.resolve(process.cwd(), 'public', 'index.html'));
});

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    service: 'ORYN Market Monitoring & Webhook Service',
    attribution: coingecko.getAttributionNotice(),
    timestamp: new Date().toISOString()
  });
});

// Case A: NVIDIA Tokenized Stock Analysis & Report Endpoint
app.post('/api/monitor/nvidia', async (req: Request, res: Response) => {
  try {
    const { underlyingBaseline, tokenizedBaseline, walletAddress } = req.body;
    const config = ASSET_CASES.case_a_nvidia;

    // Fetch live or mock observations from CoinGecko
    const underlyingObs = await coingecko.getObservation(
      config.underlyingReference.id,
      config.underlyingReference.coingeckoId,
      config.underlyingReference.quoteCurrency,
      config.underlyingReference.baseUnit
    );

    const tokenizedObs = await coingecko.getObservation(
      config.tokenizedInstrument.id,
      config.tokenizedInstrument.coingeckoId,
      config.tokenizedInstrument.quoteCurrency,
      config.tokenizedInstrument.baseUnit
    );

    const analysis = NvidiaStockAnalyzer.analyze(
      underlyingObs,
      underlyingBaseline || underlyingObs.price * 0.98,
      tokenizedObs,
      tokenizedBaseline || tokenizedObs.price * 0.98
    );

    // Generate off-chain report
    const { report, reportHash } = ReportGenerator.createReport(
      config.caseId,
      `NVIDIA Market Analysis: NVDA Equity vs Tokenized Stock (${analysis.underlyingMovement.percentageChange}% / ${analysis.tokenizedMovement.percentageChange}%)`,
      analysis
    );

    // Submit Solana evaluation record if wallet provided
    let solanaResult = null;
    if (walletAddress) {
      solanaResult = await solanaClient.submitEvaluationRecord({
        reportId: report.reportId,
        assetReference: config.underlyingReference.symbol,
        evaluationTimestamp: report.timestamp,
        walletAddress,
        reportHash
      });
    }

    res.json({
      success: true,
      case: config.title,
      analysis,
      reportId: report.reportId,
      reportHash,
      solanaRecord: solanaResult,
      attribution: report.dataAttribution
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Case B: Gold-Backed Token Analysis with Unit Normalization Endpoint
app.post('/api/monitor/gold', async (req: Request, res: Response) => {
  try {
    const { goldSpotBaseline, goldTokenBaseline, walletAddress } = req.body;
    const config = ASSET_CASES.case_b_gold;

    const goldSpotObs = await coingecko.getObservation(
      config.underlyingReference.id,
      config.underlyingReference.coingeckoId,
      config.underlyingReference.quoteCurrency,
      config.underlyingReference.baseUnit
    );

    const goldTokenObs = await coingecko.getObservation(
      config.tokenizedInstrument.id,
      config.tokenizedInstrument.coingeckoId,
      config.tokenizedInstrument.quoteCurrency,
      config.tokenizedInstrument.baseUnit
    );

    const analysis = GoldTokenAnalyzer.analyze(
      goldSpotObs,
      goldSpotBaseline || goldSpotObs.price * 0.99,
      goldTokenObs,
      goldTokenBaseline || goldTokenObs.price * 0.99
    );

    const { report, reportHash } = ReportGenerator.createReport(
      config.caseId,
      `Gold Market Analysis: Spot (${goldSpotObs.unit}) vs Tokenized (${goldTokenObs.unit}) with Unit Normalization`,
      analysis
    );

    let solanaResult = null;
    if (walletAddress) {
      solanaResult = await solanaClient.submitEvaluationRecord({
        reportId: report.reportId,
        assetReference: config.underlyingReference.symbol,
        evaluationTimestamp: report.timestamp,
        walletAddress,
        reportHash
      });
    }

    res.json({
      success: true,
      case: config.title,
      analysis,
      reportId: report.reportId,
      reportHash,
      solanaRecord: solanaResult,
      attribution: report.dataAttribution
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Webhook Simulation Endpoint
app.post('/api/webhooks/test-dispatch', async (req: Request, res: Response) => {
  try {
    const { endpointUrl } = req.body;
    if (!endpointUrl) {
      return res.status(400).json({ success: false, error: 'endpointUrl is required' });
    }

    const payload: WebhookPayload = {
      specVersion: '1.0.0',
      eventId: `evt_${Date.now()}`,
      eventType: 'market_movement_anomaly',
      severity: 'anomaly',
      assetReference: 'NVDA',
      instrumentId: 'nvda_tokenized',
      measuredMovement: {
        absoluteChange: 12.50,
        percentageChange: 4.25,
        direction: 'up'
      },
      sourceTimestamp: new Date().toISOString(),
      freshnessStatus: 'fresh',
      reportReference: 'oryn-eval-sample-report-id'
    };

    const deliveryResult = await WebhookDeliveryService.deliverWebhook(endpointUrl, payload);

    res.json({
      success: deliveryResult.success,
      deliveryResult,
      payloadSent: payload
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post("/api/webhooks/receiver",(req,res)=>{console.log("Webhook received:",req.body);res.json({received:true,eventId:req.body?.eventId});});
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`ORYN server running on port ${PORT}`);
  });
}

export { app };

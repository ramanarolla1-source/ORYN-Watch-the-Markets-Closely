# ORYN � Watch the Markets Closely

[![Netlify Status](https://api.netlify.com/api/v1/badges/29fb2373-1f6b-4e5e-8945-f939dc1e2050/deploy-status)](https://app.netlify.com/projects/oryn-watch-the-markets-closely/deploys)

**Live MVP:** [https://oryn-watch-the-markets-closely.netlify.app](https://oryn-watch-the-markets-closely.netlify.app)

## Overview
ORYN is a market-monitoring and deterministic evaluation engine built with Node.js, Express, TypeScript, and Netlify Functions. It ingests live market telemetry via the CoinGecko Pro API, normalizes cross-asset pricing units, generates structured evaluation reports, and dispatches verifiable webhook alerts.

## Key Capabilities
- **Live Market Ingestion (CoinGecko Pro):** Real-time spot and historical pricing telemetry for equities/tokenized assets (Case A: NVIDIA) and commodities (Case B: Gold with troy-ounce unit normalization and spread calculation).
- **Deterministic Evaluation & Proof Hashing:** Generates structured evaluation reports and cryptographic proof hashes suitable for verifiable audit trails.
- **Serverless Webhook Dispatch:** End-to-end HTTP webhook delivery with retry tracking (`/api/webhooks/test-dispatch` ? `/api/webhooks/receiver`). Email alerts currently operate in sandbox queue mode (`Queued`) pending per-tenant SMTP/API credentials in production.

## Architecture
- **Frontend:** Vanilla HTML/CSS/JS dashboard served via Netlify CDN (`public/`)
- **Backend / Serverless:** Express API wrapped with `serverless-http` and bundled via `esbuild` (`netlify/functions/api.ts`)
- **Data & Reports:** Ephemeral serverless report generation in `/tmp/data/reports` (local fallback to `./data/reports`)

---

### Watch the Markets Closely.

ORYN is a **subscription-based market-monitoring Webhook service** built for the CoinGecko × Solana Long Tail: Analytics, Data & Media track. It monitors tokenized asset spreads, detects market anomalies, commits cryptographic evaluation hashes to the Solana blockchain, and dispatches signed event webhooks.

---

## Key Features & Architecture

1. **Case A: NVIDIA Listed Equity vs. Tokenized Stock**
   - Monitors NVIDIA equity (`nvda_equity`) separately from tokenized stock (`nvda_tokenized`), accounting for equity market hours vs. 24/7 token trading and price deviation thresholds.
2. **Case B: Gold Spot vs. Gold-Backed Token (Unit Normalization)**
   - Monitors gold spot references (`fine_troy_ounce`) against gold-backed tokens (`gram`), applying precise unit conversion factors ($1 \text{ troy oz} = 31.1034768 \text{ grams}$) before computing price deviations.
3. **Interactive Dark-Mode Web Dashboard**
   - Served directly by Express at `/`, providing live analytics cards, spread tracking, anomaly alerts, Solana transaction hashes, and webhook testing tools.
4. **Solana Evaluation Records**
   - Generates SHA-256 report hashes and submits evaluation proofs to the Solana network.
5. **Signed Webhook Dispatch**
   - Delivers HMAC-SHA256 signed event payloads (`X-ORYN-Signature`) with automatic retry and exponential backoff.

---

## Local Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ramanarolla1-source/ORYN-Watch-the-Markets-Closely.git
   cd ORYN-Watch-the-Markets-Closely
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Copy `.env.example` to `.env` and set your variables:
   ```env
   PORT=3000
   COINGECKO_API_KEY=your_coingecko_api_key_here
   SOLANA_RPC_URL=https://api.devnet.solana.com
   WEBHOOK_SECRET=your_webhook_secret_here
   ```

---

## Running the Application

- **Development Mode (ts-node):**
  ```bash
  npm run dev
  ```
- **Production Build & Start:**
  ```bash
  npm run build
  npm start
  ```
- Access the web dashboard at **`http://localhost:3000`**.

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Serves the ORYN Dark-Mode Web Dashboard |
| `GET` | `/health` | System health check and CoinGecko data attribution notice |
| `POST` | `/api/monitor/nvidia` | Executes Case A (NVIDIA) analysis, report generation, and optional Solana record submission |
| `POST` | `/api/monitor/gold` | Executes Case B (Gold) analysis with fine troy oz to gram unit normalization and Solana submission |
| `POST` | `/api/webhooks/test-dispatch` | Dispatches a signed test webhook event payload to a configured endpoint URL |

---

## Testing

Run unit, model normalization, analytics, and API integration tests:
```bash
npm test
```

---

## CoinGecko Data Attribution
Data provided by [CoinGecko](https://www.coingecko.com). Used under API terms and conditions.

## License
Apache License 2.0. See the [LICENSE](LICENSE) file.

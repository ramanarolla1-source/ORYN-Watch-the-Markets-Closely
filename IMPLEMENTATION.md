# ORYN implementation — first vertical slice

This branch contains the first runnable service slice: CoinGecko Solana pool OHLCV ingestion, transparent period-movement analysis, a report response, and optional signed HTTPS Webhook delivery.

## Run locally

Requirements: Node.js 20 or newer.

1. Copy `.env.example` to `.env`.
2. Put the existing CoinGecko API key in `CG_API_KEY`. Do not commit `.env`.
3. Install no third-party packages; this slice uses Node.js built-ins.
4. Start the API with `npm start`.
5. Check `http://localhost:3000/health`.
6. Run `npm test` for the local analysis tests.

To run a single monitoring pass from the terminal, use `npm run monitor`. It checks the assets listed in `MONITOR_ASSETS`.

## HTTP endpoints

- `GET /health` — service and configuration status; never returns secrets.
- `GET /api/assets` — the two provisional asset/pool configurations.
- `POST /api/monitor/run` with JSON `{"asset":"nvdax"}` or `{"asset":"paxg"}` — fetches 168 hourly pool candles, calculates the report, and attempts Webhook delivery only when the event rule fires.
- `GET /api/reports/:reportId` — retrieves a report held by the running process.
- `POST /api/webhook/test` — sends a user-triggered test payload to the configured endpoint.

## Webhook security

Configure both `ORYN_WEBHOOK_URL` and `ORYN_WEBHOOK_SECRET`. The destination must use HTTPS. ORYN signs `timestamp.body` using HMAC-SHA256 and sends `x-oryn-timestamp`, `x-oryn-signature`, and `x-oryn-delivery-id` headers. The receiver should verify the signature and reject stale timestamps. Never put API keys or private keys in a payload.

A live delivery test sends data to the configured third-party endpoint. Do not configure a destination until its owner has authorised the test.

## Provisional pool configuration

- NVDAX: selected Raydium CLMM NVDAX/USDC pool.
- PAXG: selected ZeroFi PAXG/USDC pool.

These are pool-specific observations, not a complete view of all Solana venues, global markets, or underlying NVIDIA equity/gold reference prices. Asset identities and pool choices remain subject to final product approval.

## Important implementation boundary

This is the first vertical slice, not the finished hackathon product. Current limitations:

- report storage is in process memory and is lost on restart; durable 24-hour retention is not implemented yet;
- the event detector is a simple, explicit 3% period-movement rule for proving the pipeline, not a validated statistical anomaly model;
- `npm run monitor` is a one-shot run, not a background scheduler;
- Webhook retries, durable delivery logs, endpoint ownership verification, subscriber authentication and SSRF-resistant destination validation are not implemented yet;
- subscription/billing and user-configurable endpoint management are not implemented yet;
- Solana wallet connection, on-chain record creation and report-hash verification are not implemented yet;
- comparative underlying-reference analysis is not implemented yet.

The next acceptance gate is to run the CoinGecko connector against the existing API key, verify the returned OHLCV schema, then prove a real Webhook delivery to a receiver the user has authorised. Do not describe any untested integration as complete.

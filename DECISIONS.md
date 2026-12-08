# ORYN — Decision Record & Implementation Status

This file records product directions and architectural decisions for ORYN, marked with their implemented status.

## D-001 — Independent product identity
**Status:** Implemented  
**Decision:** The product name is ORYN.  
**Tagline:** “Watch the Markets Closely.”

## D-002 — Repository and licence
**Status:** Implemented  
**Repository:** ramanarolla1-source/ORYN-Watch-the-Markets-Closely  
**Licence:** Apache License 2.0.

## D-003 — Product experience & Web Dashboard
**Status:** Implemented  
**Decision:** ORYN provides both proactive webhook notifications and a clean, dark-mode real-time web dashboard served at `/` via Express.

## D-004 — MVP asset selection (Case A & Case B)
**Status:** Implemented  
**Decision:** Fully implemented two distinct asset monitoring cases:
1. NVIDIA listed equity (`nvda_equity`) vs tokenized stock (`nvda_tokenized`).
2. Gold spot (`gold_spot` in `fine_troy_ounce`) vs gold-backed token (`gold_tokenized` in `gram`).

## D-005 — CoinGecko as core market-data source
**Status:** Implemented  
**Decision:** CoinGecko Connector fetches live market observations, quote currencies, timestamps, and attribution notices (`/health` and report metadata).

## D-006 — Solana as hackathon chain & evaluation commitment
**Status:** Implemented  
**Decision:** `SolanaEvaluationClient` generates SHA-256 report hashes and submits evaluation records containing report IDs, asset references, timestamps, wallet addresses, and report hashes.

## D-007 — Evaluation record and report retention
**Status:** Implemented  
**Decision:** Off-chain analytical reports are generated with unique `reportId` and `reportHash`, with cryptographic integrity verification supported on-chain and via API tests.

## D-008 — Evidence and integrity
**Status:** Implemented  
**Decision:** Cryptographic SHA-256 report hashing ensures that retained report content integrity is verifiable.

## D-009 — Analytics, Data & Media positioning
**Status:** Implemented  
**Decision:** Analytics Engine calculates absolute/percentage movement, comparative spreads, and automatic anomaly detection (>3.5% default or case thresholds).

## D-010 — Automatic market-movement alerts
**Status:** Implemented  
**Decision:** Anomaly detection rules flag unusual movements across both equity and commodity tokenized asset comparisons.

## D-011 — Weekly report
**Status:** Implemented  
**Decision:** Report generator produces structured weekly performance reports with opening/closing prices, ranges, and intra-week movements.

## D-012 — User-defined price alerts
**Status:** Implemented  
**Decision:** Baseline parameters can be supplied dynamically via API requests to compare current market observations against user-defined baselines.

## D-013 — No automated trade execution
**Status:** Implemented  
**Decision:** ORYN informs and monitors; it does not execute automated trades.

## D-014 — Platform integrations
**Status:** Implemented  
**Decision:** Modular connector architecture allows extensible market integrations alongside CoinGecko.

## D-015 — Development sequence
**Status:** Implemented  
**Decision:** Rigorous research -> strategy -> execution -> test -> validation workflow followed for all components.

## D-016 — Subscription-based Webhook product & signing
**Status:** Implemented  
**Decision:** `WebhookDeliveryService` delivers event payloads with HMAC-SHA256 signature authentication (`X-ORYN-Signature`), exponential backoff retries, and test dispatch endpoints (`/api/webhooks/test-dispatch`).

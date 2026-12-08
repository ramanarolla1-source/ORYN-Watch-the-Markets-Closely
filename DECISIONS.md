# ORYN — Decision Record

This file records product directions and decisions discussed for ORYN. Status labels distinguish selected product direction from technical implementation that remains open.

## D-001 — Independent product identity
**Status:** Selected working identity  
**Decision:** The product name is ORYN.  
**Tagline:** “Watch the Markets Closely.”  
**Note:** Trademark, domain and brand-conflict checks have not yet been completed.

## D-002 — Repository and licence
**Status:** Selected  
**Repository:** ramanarolla1-source/ORYN-Watch-the-Markets-Closely  
**Visibility:** Private during development; public release may be considered when the project is ready for submission.  
**Licence:** Apache License 2.0 selected when creating the repository.  
**Git object hash algorithm:** SHA-256 selected at repository creation.

## D-003 — Product experience
**Status:** Agreed product direction  
**Decision:** ORYN is a proactive monitoring and notification service, not a dashboard-first product. The service monitors user-selected assets and sends useful notifications and readable reports so users do not need to repeatedly search or inspect charts.

## D-004 — MVP asset selection
**Status:** Selected asset categories; exact token instruments pending  
**Decision:** The MVP will cover two distinct asset cases:
1. NVIDIA listed equity (NVDA) and one selected tokenised NVIDIA-stock representation.
2. Gold as the underlying commodity reference and one selected gold-backed tokenised representation.

These are two separate asset cases. In each case, ORYN will monitor the underlying reference and tokenised instrument separately and compare them only after validating identity, units, currency, timestamps and relevant market conditions.

**Open details:** Exact NVIDIA token issuer/product and exact gold-backed token issuer/product, including network, contract and supported venue, remain to be selected after data-coverage checks.

## D-005 — CoinGecko as core market-data source
**Status:** Selected for the Long Tail hackathon build  
**Decision:** CoinGecko is a core input to ORYN's market observations and analytics, not a decorative integration. Exact endpoints, fields, plan entitlements and permitted data uses must be tested and documented. Other sources may supplement CoinGecko where necessary, but must not make it incidental.

## D-006 — Solana as hackathon chain
**Status:** Selected for the Long Tail hackathon implementation  
**Decision:** Solana is an integral part of this build. The product workflow is intended to connect a Solana wallet and create an on-chain evaluation record associated with each generated report.

**Implementation requirement:** Wallet connection, transaction/program integration and on-chain record verification must be working and demonstrated before the README or submission describes them as completed.

## D-007 — Evaluation record and report retention
**Status:** Previously agreed product direction; technical design open  
**Decision:** The intended model is to record each product evaluation on Solana and retain the actual report off-chain for 24 hours. The on-chain record should not contain the full report by default. The on-chain record is not deleted merely because the off-chain report expires.

**Proposed record fields:** report/evaluation identifier, asset reference, timestamp, wallet/public address and report-content hash.

**Open details:** Exact schema, Solana program/account model, canonical report-hash method, privacy implications and transaction costs require design review. Confirm whether 24 hours runs from report generation or another defined boundary.

## D-008 — Evidence and integrity
**Status:** Agreed design principle  
**Decision:** A report hash can help verify that retained report content has not changed. It does not prove that upstream market data, source quality or analysis is factually correct.

## D-009 — Analytics, Data & Media positioning
**Status:** Selected hackathon positioning  
**Decision:** ORYN will demonstrate how market observations become useful insight: comparative analytics, weekly reports, intra-week event explanations, charts and shareable data stories. The demo must show what the numbers mean, not merely display raw prices.

The product remains report- and notification-led. A compact analytical view supports evidence and exploration but does not replace the core product experience.

## D-010 — Automatic market-movement alerts
**Status:** Agreed product direction; detection rules open  
**Decision:** ORYN should identify unusual market movements without requiring a threshold in advance. A sudden steep decline or rise can warrant an alert even if the user did not predict it. A movement is not automatically a buy/sell recommendation.

## D-011 — Weekly report
**Status:** Agreed product direction; schedule open  
**Decision:** Every monitored product should receive a detailed weekly report comparing beginning-of-week and end-of-week status. The report should also show significant intra-week movements so that a sharp move followed by a recovery is not hidden. Week boundary, timezone and delivery time are open.

## D-012 — User-defined price alerts
**Status:** Agreed product direction; trigger semantics open  
**Decision:** After reviewing weekly performance, the user can configure a specific price condition for a selected instrument. ORYN then notifies the user when the condition is met. Exact crossing, repeat and expiry rules remain open.

## D-013 — No automated trade execution
**Status:** Agreed product boundary  
**Decision:** ORYN informs users; users independently decide whether to buy or sell and execute on their chosen platform. ORYN is not an automated trading bot in the proposed MVP.

## D-014 — Platform integrations
**Status:** Agreed working direction  
**Decision:** Binance is the initial reference trading-platform integration, not the exclusive dependency. Future platform integrations remain subject to API access, compatibility, asset mapping and data-use rights. This does not change the requirement that CoinGecko be the core market-data source for the hackathon build.

## D-015 — Development sequence
**Status:** Agreed working approach  
**Decision:** Establish product documentation and agree architecture before implementing application code. Build and validate a narrow end-to-end workflow before expanding features.

## D-016 — Subscription-based Webhook product
**Status:** Agreed product direction; commercial and delivery specifications open  
**Decision:** ORYN is a subscription-based market-monitoring Webhook service, not merely a dashboard or generic notification application. Subscribers select assets/products within a monitoring allowance. ORYN's own monitoring and analytics infrastructure detects relevant market events and pushes evidence-backed payloads to user-configured Webhook endpoints.

The Webhook delivery capability is a core product interface. Readable weekly reports and user-facing notifications explain the market intelligence behind the payloads. CoinGecko supplies market data; ORYN operates its own monitoring, event generation and Webhook delivery infrastructure. ORYN does not rely on CoinGecko Webhooks.

Additional monitored assets require a higher subscription allowance or additional payment. Exact pricing, tiers, billing mechanics, endpoint limits, payload quotas, authentication/signing, retry and duplicate-delivery semantics remain open pending cost and implementation validation.

---

## Open decisions register

1. Exact NVIDIA tokenised-stock issuer/product, network, contract and supported venue.
2. Exact gold-backed token issuer/product, network, contract and supported venue.
3. Gold reference-price source and unit.
4. Exact CoinGecko endpoints, entitlements, rate limits and data-use permissions.
5. Solana wallet standard, program/account model and record schema.
6. Canonical report-hash method and exact 24-hour report expiry semantics.
7. Anomaly detection methodology, observation windows and severity.
8. Weekly reporting period, timezone and delivery time.
9. Notification channel(s) for the first release.
10. Hosting, database, scheduler, queue and operating-cost limits.
11. Webhook payload schema, endpoint authentication/signing, retry, idempotency and delivery-status requirements.
12. Subscription tiers, billing frequency, monitoring allowances, destination limits and payload quotas.

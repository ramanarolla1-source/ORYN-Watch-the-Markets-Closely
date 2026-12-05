# ORYN — Decision Record

This file records product directions and decisions discussed for ORYN. Status labels are intentional: a working direction is not automatically a frozen technical decision.

## D-001 — Independent product identity
**Status:** Selected working identity  
**Decision:** The product name is ORYN.  
**Tagline:** “Watch the Markets Closely.”  
**Note:** Trademark, domain and brand-conflict checks have not yet been completed.

## D-002 — Repository and licence
**Status:** Selected  
**Repository:** ramanarolla1-source/ORYN-Watch-the-Markets-Closely  
**Visibility:** Private during development; public release may be considered after the project is ready.  
**Licence:** Apache License 2.0 selected when creating the repository.  
**Git object hash algorithm:** SHA-256 selected at repository creation.

## D-003 — Product experience
**Status:** Agreed product direction  
**Decision:** ORYN is a proactive monitoring and notification service, not a dashboard-first product. The service monitors user-selected assets and sends useful notifications so users do not need to repeatedly search or inspect charts.

## D-004 — MVP asset selection
**Status:** Selected asset categories; exact token instruments pending  
**Decision:** The MVP will cover two distinct asset cases:
1. NVIDIA listed equity (NVDA) and one selected tokenised NVIDIA-stock representation.
2. Gold as the underlying commodity reference and one selected gold-backed tokenised representation.

These are two separate asset cases, not one underlying asset paired with one token. In each case, ORYN will monitor the underlying reference and tokenised instrument separately and compare them only after validating identity, units, currency, timestamps and relevant market conditions.

**Open details:** Exact NVIDIA token issuer/product and exact gold-backed token issuer/product, including network, contract and supported venue, remain to be selected after data-coverage checks.

## D-005 — Platform neutrality
**Status:** Agreed product principle  
**Decision:** Binance is the initial reference trading-platform integration, not the exclusive dependency. Future platform integrations should use provider-specific connectors and robust asset mapping, subject to API access, compatibility and data-use rights.

## D-006 — Blockchain neutrality
**Status:** Agreed product principle  
**Decision:** ORYN should not be restricted to one blockchain. Solana is the initial implementation context for the previously discussed wallet/evaluation-record workflow, not a permanent product restriction.

## D-007 — Commercial model
**Status:** Agreed direction; pricing open  
**Decision:** Paid monitoring includes a defined number of selected products. Additional monitored products require additional payment or a higher allowance. Exact pricing and plan structure are not set.

## D-008 — Automatic market-movement alerts
**Status:** Agreed product direction; detection rules open  
**Decision:** ORYN should identify unusual market movements without requiring the user to define a threshold in advance. A sudden steep decline or rise can warrant an alert even if the user did not predict it. A movement is not automatically a buy/sell recommendation.

## D-009 — Weekly report
**Status:** Agreed product direction; schedule open  
**Decision:** Every monitored product should receive a detailed weekly report comparing beginning-of-week and end-of-week status. The report should also show significant intra-week movements so that a sharp move followed by a recovery is not hidden. Week boundary, timezone and delivery time are open.

## D-010 — User-defined price alerts
**Status:** Agreed product direction; trigger semantics open  
**Decision:** After reviewing weekly performance, the user can configure a specific price condition for a selected tokenised asset or other supported instrument. ORYN then notifies the user when the condition is met. Exact crossing, repeat and expiry rules remain open.

## D-011 — No automated trade execution
**Status:** Agreed product boundary  
**Decision:** ORYN informs users; users independently decide whether to buy or sell and execute on their chosen platform. ORYN is not an automated trading bot in the proposed MVP.

## D-012 — Solana evaluation record and report retention
**Status:** Previously agreed direction; technical design open  
**Decision:** The intended model is to record each product evaluation on Solana and retain the actual report off-chain for 24 hours. The on-chain record should not contain the full report by default. The on-chain record is not deleted merely because the off-chain report expires.
**Open detail:** Whether the 24-hour period runs from report generation or another defined boundary must be confirmed. Record schema, privacy implications and transaction costs require design review.

## D-013 — Evidence and integrity
**Status:** Agreed design principle  
**Decision:** If a report hash is recorded, it can help verify that the retained report content has not changed. It does not prove that the underlying data, sources or analysis are factually correct.

## D-014 — Development sequence
**Status:** Agreed working approach  
**Decision:** Establish product documentation and agree architecture before implementing application code. Build and validate the narrow end-to-end workflow before expanding features.

---

## Open decisions register
1. Exact NVIDIA tokenised-stock issuer/product, network, contract and supported venue.
2. Exact gold-backed token issuer/product, network, contract and supported venue.
3. Gold reference-price source and unit.
4. Exact CoinGecko and reference-platform endpoints, entitlements and data-use rights.
5. Anomaly detection methodology, observation windows and severity.
6. Weekly reporting period, timezone and delivery time.
7. Notification channel(s) for the first release.
8. User price-alert crossing, repeat and cancellation behaviour.
9. Monitoring allowance, pricing and payment mechanism.
10. Wallet authentication standard and evaluation-record schema.
11. Exact 24-hour report expiry semantics.
12. Hosting, database, scheduler, queue and operating-cost limits.
13. Whether a separate developer-facing Webhook/API is part of the first release or a later product phase.

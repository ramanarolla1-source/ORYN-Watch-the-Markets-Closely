# ORYN — MVP Scope

**Hackathon:** CoinGecko × Solana Long Tail — Analytics, Data & Media  
**Status:** Proposed implementation scope. Asset categories are selected; exact token products and technical details remain open.

## 1. MVP objective

Demonstrate an end-to-end **subscription-based market-monitoring Webhook service** that uses CoinGecko as its core market-data source, turns market observations into useful analytics and readable/shareable reports, pushes event payloads to a configured destination and uses Solana meaningfully to associate an evaluation record with each report.

The product must solve a real monitoring problem. It should not be a static mock-up, a one-off article, a repackaged Builder Kit recipe or a dashboard that merely displays raw prices.

## 2. Selected MVP asset cases

The MVP uses two separate cases.

### Case A — NVIDIA tokenised stock
- Underlying reference: NVIDIA Corporation listed equity (NVDA).
- Tokenised instrument: one NVIDIA-stock tokenised product to be selected.
- Monitor the underlying equity reference and tokenised instrument separately.
- Compare only after confirming economic reference, currency, market hours, timestamps and data freshness.
- Exact issuer, token name/symbol, network, contract and venue remain open.

### Case B — Gold-backed tokenised asset
- Underlying reference: gold spot/reference price with explicit denomination and unit.
- Tokenised instrument: one gold-backed token to be selected.
- Monitor the gold reference and tokenised instrument separately.
- Normalise units before calculating any price deviation or comparison (for example, fine troy ounce versus gram).
- Exact issuer, token name/symbol, network, contract and venue remain open.

The cases provide one tokenised-equity example and one tokenised-commodity example. Their legal structures, backing arrangements, market hours, liquidity and redemption terms must be assessed separately.

## 3. CoinGecko data requirements

CoinGecko data must be a core input to the product's operation and outputs.

Subject to instrument coverage and plan entitlements, the MVP should use CoinGecko for:
- market identification and instrument discovery;
- current and historical price observations;
- market listings and trading activity where available;
- token/on-chain market data such as pools, trades, OHLCV or liquidity where supported and relevant;
- the sourced observations used to calculate changes, ranges, comparisons and report narratives.

For every observation, preserve the provider/instrument identifier, source timestamp, retrieval timestamp, quote currency, units and freshness status where available.

Before freezing an endpoint:
1. Confirm the selected token and underlying reference are covered.
2. Test the exact endpoint and returned fields using the hackathon Analyst access.
3. Confirm historical range, rate limits and WebSocket/REST availability as applicable.
4. Check attribution and data-use terms.
5. Record limitations rather than silently filling gaps with another source.

Other sources may supplement the product, but CoinGecko must remain a meaningful driver of the analytics.

## 4. Analytics and media outputs

The demonstrable outputs should include:

1. **Asset evidence view:** instrument identity, source, price, currency/unit, timestamps and freshness.
2. **Comparative analysis:** underlying reference versus tokenised instrument, only where comparable.
3. **Weekly analysis:** opening/closing values, absolute and percentage movement, high/low and significant intra-week events.
4. **Event explanation:** measured movement, baseline, detection rule and limitations.
5. **Readable/shareable report:** concise narrative and chart with CoinGecko attribution.
6. **Notification:** a concise alert linked to the relevant evidence/report.

A compact analytics view is allowed to make the data story visible, but the product remains monitoring-, report- and notification-led.

## 5. Solana integration — required for this build

Solana must be used in a meaningful, demonstrable way.

The selected product direction is:
- user connects a Solana wallet;
- wallet/public address is associated with the evaluation request;
- ORYN generates a report from sourced CoinGecko observations and documented calculations;
- ORYN retains the full report off-chain for 24 hours;
- ORYN creates an on-chain evaluation record associated with the report;
- the user can inspect the transaction/record and verify the report hash while the report remains available.

Proposed on-chain fields:
- unique report/evaluation identifier;
- asset or instrument reference;
- evaluation timestamp;
- wallet/public address;
- report-content hash.

Final schema must be reviewed for privacy, cost, account model and retrieval requirements. Do not store the full report or sensitive user data on-chain by default. A hash verifies content integrity only; it does not prove the truth of market data or analysis.

Wallet connection and on-chain recording are acceptance requirements for the hackathon build, not optional future enhancements. Do not mark them complete until tested on the selected Solana network.

## 6. Subscription and Webhook monitoring experience

- A subscription allowance defines the number of assets/products a user may monitor.
- Users select assets within that allowance and configure a destination Webhook endpoint.
- ORYN's own monitoring service detects unusual market movements without requiring a user-entered threshold and pushes an evidence-backed event payload to the configured endpoint.
- Weekly report for each selected product, including opening/closing comparison and significant intra-week movements.
- User-configured price conditions, available after report review, also generate event deliveries.
- The payload should identify the instrument, event type, measured change, comparison period, source timestamp, freshness and report/evidence reference.
- Endpoint configuration must address authentication/signing, retries, duplicate suppression and delivery status.
- No automated trade execution.

Subscription prices, tiers, billing, destination limits and payload quotas are not frozen; validate them against actual API and infrastructure costs.

## 7. Explicit non-goals for the hackathon MVP

Unless separately approved, the initial build will not:
- execute buy or sell orders;
- custody user assets or private keys;
- claim guaranteed profitable entry or exit points;
- treat every decline as a buying opportunity or every rise as a selling recommendation;
- build a broad, feature-heavy terminal;
- claim a news item caused a price movement merely because timestamps are close;
- assume a tokenised stock or gold-backed token is identical to its underlying;
- store complete reports or sensitive user information on a public blockchain;
- claim unrestricted rights to redistribute CoinGecko data.

## 8. Quality and reliability requirements

- Validate instrument identity before comparison.
- Validate timestamps, freshness, quote currencies and units.
- Normalise gold units before comparison.
- Account for equity-market hours versus 24/7 token markets.
- Do not treat missing data as zero.
- Do not compare incompatible instruments.
- Show the rule and evidence behind every flagged event.
- Label estimates, missing information and uncertain explanations.
- Attribute CoinGecko data wherever it appears.
- Protect API keys and wallet-related data.
- Make on-chain writes idempotent and prevent duplicate evaluation records.
- Keep the report off-chain and apply the defined 24-hour expiry policy.

## 9. Acceptance gates before submission

The hackathon build should not be considered complete until tests demonstrate:

1. Correct identification of the selected NVIDIA underlying equity and its selected tokenised representation.
2. Correct identification of the gold reference price, unit and selected gold-backed token.
3. Successful ingestion of approved CoinGecko data and timestamp/freshness validation.
4. Analytics calculations with correct units, currencies, market hours and instrument identity.
5. Detection of a defined unusual movement using documented rules.
6. Generation of a readable report with chart, evidence and CoinGecko attribution.
7. A shareable report output that remains understandable outside the application.
8. Successful Solana wallet connection using a supported method.
9. Successful on-chain evaluation record creation and transaction verification on the selected Solana network.
10. Report hash verification against the off-chain report during its 24-hour availability period.
11. Correct handling of stale, missing, delayed or conflicting data.
12. A working end-to-end demo that can be run from README instructions.
13. A user can configure a Webhook destination and receive a real ORYN-generated event payload.
14. The payload contains traceable event evidence and the delivery result is recorded.
15. The subscription/monitoring allowance is visible in the product flow, even if hackathon billing is simulated rather than charged.

## 10. Submission readiness checklist

- [ ] Public GitHub repository.
- [ ] README setup steps.
- [ ] `.env.example` with placeholders and no real credentials.
- [ ] “How CoinGecko API is used” section.
- [ ] “How Solana is used” section.
- [ ] Two to four screenshots or GIFs of the working build.
- [ ] CoinGecko attribution wherever data is shown.
- [ ] Three-minute demo video with clear UX and a data-led story.
- [ ] README explains the clearly separate feature work built from 1 December 2026 onward.
- [ ] No fabricated results, leaked API keys or unsupported data claims.

## 11. Decisions still required

- Exact NVIDIA tokenised-stock issuer/product, network, contract and venue.
- Exact gold-backed token issuer/product, network, contract and venue.
- Gold reference-price source and unit.
- Exact CoinGecko endpoints, entitlements, rate limits and data-use permissions.
- Solana wallet standard, program/transaction model and record schema.
- Exact 24-hour report expiry semantics.
- Detection windows, statistical rules and alert severity.
- Weekly reporting period timezone, start/end and delivery time.
- Webhook payload schema, endpoint authentication/signing, retry and duplicate-delivery policy.
- Subscription tiers, billing frequency, monitoring allowance, destination limits and payload quotas.
- Hosting, persistence, scheduling and operating-cost limits.

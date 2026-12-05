# ORYN — MVP Scope

**Status:** Proposed scope for implementation planning. Asset categories are selected; exact token products and technical details remain open.

## 1. MVP objective
Demonstrate that ORYN can monitor two different real-world/tokenised asset cases, detect meaningful market developments, and deliver useful notifications without requiring the user to continuously inspect a dashboard.

## 2. Selected MVP asset cases

The MVP uses two separate cases. It is not a single underlying RWA with one corresponding token.

### Case A — NVIDIA tokenised stock
- Underlying reference: NVIDIA Corporation listed equity (NVDA).
- Tokenised instrument: one NVIDIA-stock tokenised product to be selected.
- Monitor the underlying equity reference and tokenised instrument separately.
- Compare their price behaviour only after confirming the instrument's economic reference, currency, market hours and timestamps.
- Exact issuer, token name/symbol, network, contract and venue remain open.

### Case B — Gold-backed tokenised asset
- Underlying reference: gold spot/reference price with an explicit denomination and unit.
- Tokenised instrument: one gold-backed token to be selected.
- Monitor the gold reference and tokenised instrument separately.
- Normalise units before calculating any price deviation or comparison (for example, fine troy ounce versus gram).
- Exact issuer, token name/symbol, network, contract and venue remain open.

The selected cases provide one tokenised-equity example and one tokenised-commodity example. Their legal structures, backing arrangements, market hours, liquidity and redemption terms must be assessed separately.

## 3. Data integrations
- CoinGecko as the initial core market-data source.
- Binance as the initial reference trading-platform data integration, not an exclusive dependency.
- Provider-specific connectors should be separable so that additional platforms can be considered later.
- Data availability, endpoint entitlements, rate limits, attribution and redistribution rights must be checked before implementation or public release.
- The exact token products must be chosen only after confirming that their identity, market data and relevant contract/network information can be reliably retrieved.

## 4. Notifications
1. Automatic alerts for unusual market movements, without a user-entered threshold.
2. Weekly report for each monitored product, including opening/closing comparison and significant intra-week movements.
3. User-configured price alerts, available after the user has had the opportunity to review the weekly report.

## 5. Commercial model
- Paid monitoring allowance with a defined number of selected products.
- Additional monitored products require additional payment or a higher allowance.
- Exact prices, allowance sizes and payment provider are not yet specified.

## 6. Solana-related direction
- Wallet connection is intended as an access/identity mechanism; the application must never request seed phrases or private keys.
- The previously discussed design calls for an on-chain record for each product evaluation and off-chain retention of the corresponding report for 24 hours.
- The on-chain record should not contain the full private report by default.
- The exact record schema, transaction model, report retrieval and expiry semantics require a separate technical decision.
- Blockchain neutrality remains a product principle; Solana is the initial chain context, not an exclusive future dependency.

## 7. Explicit non-goals for the initial MVP
Unless separately approved, the initial MVP will not:
- Execute buy or sell orders.
- Custody user assets or private keys.
- Claim to guarantee profitable entry or exit points.
- Treat every price decline as a buying opportunity or every rise as a selling recommendation.
- Build a broad, feature-heavy analytics dashboard.
- Claim that a news item caused a price movement merely because their timestamps are close.
- Assume that a tokenised stock or gold-backed token is identical to the underlying equity or commodity.
- Depend exclusively on Binance or Solana as permanent integrations.
- Store complete reports or sensitive user information on a public blockchain.

## 8. Quality and reliability requirements
- Validate data freshness and timestamps before comparing prices.
- Do not treat missing data as zero.
- Avoid comparisons between instruments that are not demonstrably comparable.
- Preserve the distinction between underlying reference price and tokenised-instrument price.
- Validate the issuer, contract/network, venue and instrument identity; ticker-symbol equality alone is insufficient.
- Normalise gold units before comparison.
- Account for different equity-market hours and 24/7 token trading when comparing NVIDIA reference and token prices.
- Suppress duplicate alerts and define repeat-alert behaviour.
- Include enough context in a notification to explain the event.
- Label estimates, missing information and uncertain explanations.
- Protect API keys and wallet-related data.
- Record notification and evaluation events for diagnostics and auditability where appropriate.

## 9. Acceptance gates before MVP completion
The MVP should not be considered complete until a test demonstrates:
1. Correct identification of the selected NVIDIA underlying equity and its selected tokenised representation.
2. Correct identification of the gold reference price, unit and selected gold-backed token.
3. Successful ingestion and timestamp/freshness validation from the approved sources.
4. Valid comparisons that account for units, currencies, market hours and instrument identity.
5. Detection of a defined unusual movement using documented rules.
6. Delivery of an immediate notification with an understandable explanation.
7. Generation and delivery of weekly reports with correct period boundaries and calculations.
8. Creation, triggering, modification and cancellation of a user-defined price alert.
9. Correct handling of stale, missing, delayed or conflicting data.
10. Correct application of monitoring allowances.
11. If included in the release, successful wallet connection, on-chain evaluation recording and 24-hour off-chain report retention.

## 10. Decisions still required
- Exact NVIDIA tokenised-stock issuer/product, network, contract and supported venue.
- Exact gold-backed token issuer/product, network, contract and supported venue.
- Gold reference-price source and unit.
- Exact CoinGecko and reference-platform endpoints and permissions.
- Detection windows, statistical rules and alert severity.
- Weekly reporting period timezone, start/end and delivery time.
- Notification channels.
- Price-alert crossing and repeat semantics.
- Subscription and payment mechanics.
- Solana record format and report expiry semantics.
- Hosting, persistence, scheduling and operational cost limits.

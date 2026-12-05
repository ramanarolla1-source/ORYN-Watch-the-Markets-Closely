# ORYN — MVP Scope

**Status:** Proposed scope for implementation planning. Not all technical details are frozen.

## 1. MVP objective
Demonstrate that ORYN can monitor a narrowly defined underlying RWA and its tokenised representation, detect meaningful market developments, and deliver useful notifications without requiring the user to continuously inspect a dashboard.

## 2. Included in the initial MVP direction

### Asset coverage
- One underlying real-world asset.
- One corresponding tokenised representation.
- Explicit mapping between the underlying instrument and the tokenised instrument.
- Separate price and market status for each instrument.
- Mapping must consider more than ticker symbols: issuer, instrument identity, token/network/contract and trading venue where applicable.

### Data integrations
- CoinGecko as the initial core market-data source.
- Binance as the initial reference trading-platform data integration.
- Provider-specific connectors should be separable so that additional platforms can be considered later.
- Data availability, endpoint entitlements, rate limits, attribution and redistribution rights must be checked before implementation or public release.

### Notifications
1. Automatic alerts for unusual market movements, without requiring a user-entered threshold.
2. Weekly report for every selected monitored asset, including opening/closing comparison and significant movements during the week.
3. User-configured price alerts, available after the user has had the opportunity to review the weekly report.

### Commercial model
- Paid monitoring allowance with a defined number of assets.
- Additional monitored assets require additional payment or a higher plan.
- Exact prices, allowance sizes and payment provider are not yet specified.

### Solana-related direction
- Wallet connection is intended as an access/identity mechanism; the application must never request seed phrases or private keys.
- The previously discussed design calls for an on-chain record for each product evaluation and off-chain retention of the corresponding report for 24 hours.
- The on-chain record should not contain the full private report by default.
- The exact record schema, transaction model, report retrieval and expiry semantics require a separate technical decision.
- Blockchain neutrality remains a product principle; Solana is the initial chain context, not an exclusive future dependency.

## 3. Explicit non-goals for the initial MVP
Unless separately approved, the initial MVP will not:
- Execute buy or sell orders.
- Custody user assets or private keys.
- Claim to guarantee profitable entry or exit points.
- Treat every price decline as a buying opportunity or every rise as a selling recommendation.
- Build a broad, feature-heavy analytics dashboard.
- Claim that a news item caused a price movement merely because their timestamps are close.
- Assume that a tokenised asset is economically or legally identical to its underlying asset.
- Depend exclusively on Binance or Solana as permanent integrations.
- Store complete reports or sensitive user information on a public blockchain.

## 4. Quality and reliability requirements
- Validate data freshness and timestamps before comparing prices.
- Do not treat missing data as zero.
- Avoid comparisons between instruments that are not demonstrably comparable.
- Preserve the distinction between underlying-asset price and tokenised-asset price.
- Suppress duplicate alerts and define repeat-alert behaviour.
- Include enough context in a notification to explain the event.
- Label estimates, missing information and uncertain explanations.
- Protect API keys and wallet-related data.
- Record notification and evaluation events for diagnostics and auditability where appropriate.

## 5. Acceptance gates before MVP completion
The MVP should not be considered complete until a test demonstrates:
1. Correct identification of the selected underlying asset and tokenised representation.
2. Successful ingestion and timestamp/freshness validation from the approved sources.
3. Detection of a defined unusual movement using documented rules.
4. Delivery of an immediate notification with an understandable explanation.
5. Generation and delivery of a weekly report with correct period boundaries and calculations.
6. Creation, triggering, modification and cancellation of a user-defined price alert.
7. Correct handling of stale, missing, delayed or conflicting data.
8. Correct application of monitoring allowances.
9. If included in the release, successful wallet connection, on-chain evaluation recording and 24-hour off-chain report retention.

## 6. Decisions still required
- First underlying asset and tokenised representation.
- Exact API endpoints and permissions.
- Detection windows, statistical rules and alert severity.
- Weekly reporting period timezone, start/end and delivery time.
- Notification channels.
- Price-alert crossing and repeat semantics.
- Subscription and payment mechanics.
- Solana record format and report expiry semantics.
- Hosting, persistence, scheduling and operational cost limits.

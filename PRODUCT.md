# ORYN — Product Direction

**Working brand:** ORYN  
**Tagline:** Watch the Markets Closely.  
**Status:** Product direction established; implementation details remain open.

## 1. The problem
Users who want to follow selected assets often have to repeatedly open applications, search for instruments, inspect prices and charts, compare information and decide whether something deserves attention. A dashboard can present information, but it still leaves much of the monitoring and interpretation work to the user.

ORYN's purpose is to perform ongoing monitoring for the user and proactively deliver concise, useful information when market conditions warrant attention.

## 2. Product proposition
ORYN is a paid, personalised monitoring and notification service for selected real-world and tokenised assets. Users choose what they want monitored. ORYN watches those selections, identifies notable developments and delivers notifications and periodic reports.

The product is not intended to be an automated trading system. It informs the user; the user independently decides whether to act and where to execute a trade.

## 3. Core user journey
1. **Select:** the user chooses the assets to monitor.
2. **Monitor:** ORYN obtains relevant market data from supported sources.
3. **Detect:** ORYN identifies unusual price behaviour or other approved conditions.
4. **Notify:** ORYN sends an immediate, understandable notification when an event warrants attention.
5. **Review:** the user receives a detailed weekly report for each selected asset.
6. **Personalise:** after reviewing the report, the user may set specific price conditions.
7. **Continue:** ORYN monitors the selected assets and sends alerts when those user-defined conditions are met.

## 4. Notification model

### 4.1 Automatic market alerts
Users should not need to predict every event by entering a price threshold. ORYN should detect unusual movements using contextual measures such as recent averages, percentage changes over defined intervals, historical volatility and relevant comparison data.

A price decline or rise is an observation, not automatically a buying or selling recommendation. Notifications should explain what was observed and why it was flagged. Where news is available, it may be presented as a possible related development, without asserting causation unless supported.

### 4.2 Weekly asset report
For each monitored asset, ORYN should provide a detailed beginning-of-week and end-of-week comparison. The report should also capture important events during the week so that a sharp fall followed by a recovery is not hidden by the closing price.

Proposed report elements:
- Opening and closing reference prices and timestamps.
- Absolute and percentage change.
- Weekly high and low.
- Significant rises or falls during the week.
- Comparison with an appropriate recent average or historical range.
- Relevant news or developments, where reliable information is available.
- Clear separation between the underlying asset and its tokenised representation.

The reporting week, timezone, delivery time and reference-price methodology are open implementation decisions.

### 4.3 User-defined price alerts
After reviewing a report, users may configure a price condition for a selected instrument, for example, notify when a tokenised asset reaches or falls below a specified price. The exact trigger semantics, crossing behaviour, repeat notifications and alert limits must be specified.

The price of a tokenised representation must not be confused with the price of its underlying asset. The user must be able to understand which instrument the alert applies to.

## 5. Commercial model
The proposed model charges for a defined monitoring allowance. Users can monitor a specified number of selected assets under their paid plan; additional monitored assets require additional payment or a higher allowance.

The value being sold is ongoing monitoring and notification, not merely repeated searches or access to a dashboard. Pricing, billing periods, plan limits, cancellation and payment-provider choices remain open.

## 6. Initial scope and expansion
The initial development exercise is limited to one underlying RWA and one corresponding tokenised representation. CoinGecko is the initial core market-data source. Binance is the first reference trading-platform integration because its public data interfaces can support an initial demonstration.

Binance is not the exclusive platform dependency. The product direction is to support additional trading platforms through separate connectors and carefully verified asset mappings, subject to API access, technical compatibility and data-use rights.

The long-term product should remain blockchain-agnostic. Solana is an initial implementation context for wallet connection and evaluation records, not a permanent restriction on supported chains.

## 7. User experience principles
- Notifications are the primary delivery experience; a dashboard must not become the centre of the product.
- Keep configuration understandable and minimal.
- Explain why an alert was sent.
- Show timestamps, source and data freshness.
- Avoid excessive or duplicate notifications.
- Do not present uncertain data or possible explanations as established facts.
- Do not execute trades or imply guaranteed outcomes.

## 8. Open product questions
- Which underlying asset and tokenised representation will be used in the first end-to-end build?
- Which exact CoinGecko and trading-platform endpoints are available and permitted?
- What detection rules and severity levels should trigger automatic alerts?
- What is the reporting-week boundary and delivery schedule?
- Which notification channels are included in the first release?
- How will monitoring allowances and additional assets be priced?
- What is the exact role of wallet authentication and on-chain evaluation records in the initial user journey?
- How will the 24-hour off-chain report retention period be measured and enforced?

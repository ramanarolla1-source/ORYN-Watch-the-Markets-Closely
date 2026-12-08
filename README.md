# ORYN
### Watch the Markets Closely.

ORYN is a **subscription-based market-monitoring Webhook service** built for the CoinGecko × Solana Long Tail: Analytics, Data & Media track.

Users subscribe to monitor a selected number of assets. ORYN watches those assets in the background, analyses CoinGecko market data and proactively delivers evidence-backed market events to the user's configured Webhook endpoint and supported notification destinations. It also produces weekly analytical reports and user-configured price alerts. The value is that users do not have to repeatedly search charts or keep checking dashboards.

> **The product promise:** market data should explain what is happening, why it deserves attention, and what changed—not merely display another price.

## Hackathon focus

This build is centred on two tokenised-asset research cases:

- **NVIDIA tokenised stock:** compare NVIDIA Corporation's listed equity reference with one selected tokenised NVIDIA-stock instrument.
- **Gold-backed tokenised asset:** compare a defined gold reference price and unit with one selected gold-backed token.

These are two separate asset cases. They are not one underlying asset paired with one token. Exact token products, issuers, contracts and supported markets will be selected only after identity and CoinGecko data-coverage checks.

The two cases let ORYN demonstrate how one monitoring and analytics workflow handles different asset structures: tokenised equity and tokenised commodity. Comparisons will account for instrument identity, quote currency, units, timestamps, market hours and data freshness.

## What users get

1. **Background monitoring:** users select assets for ORYN to monitor.
2. **Automatic market-event detection:** ORYN flags notable rises, falls and unusual behaviour without requiring users to predefine every threshold.
3. **Explainable analytics:** each event includes the observed movement, comparison period, reference data, timestamps and the rule that caused it to be flagged.
4. **Weekly asset reports:** opening and closing performance, weekly range and significant intra-week movements—including sharp moves followed by recoveries.
5. **Shareable market insight:** concise report outputs designed to be read and shared, with charts and clear data attribution.
6. **Personal price conditions:** after reviewing a report, users can configure a specific price condition and receive an alert when it is met.

ORYN does not execute trades or make automatic buy/sell decisions. It informs; the user decides independently.

## Subscription and Webhook delivery

ORYN is offered as a subscription-based monitoring service. A subscription includes an allowance for a defined number of monitored assets/products; monitoring additional assets requires a higher allowance or additional payment. Exact prices, tiers and billing mechanics remain to be validated against data-provider and infrastructure costs.

Users configure a destination endpoint to receive ORYN event payloads. ORYN's own monitoring and event-delivery infrastructure evaluates market observations and sends notifications; CoinGecko is the market-data source, not the Webhook delivery service. Payloads should include the asset/instrument identity, event type, measured movement, observation period, source timestamp, data-freshness status and a report/evidence reference. Delivery must support secure endpoint configuration, authentication/signing, retries, duplicate suppression and delivery status.

The Webhook is a core product interface, not a passing technical integration. The user-facing reports and notification experience explain the data behind each event; the Webhook makes the same intelligence actionable in the user's own systems.

## CoinGecko API: how the data drives ORYN

CoinGecko is the core market-data provider for this build, not a decorative or optional integration.

Subject to verification of the selected instruments and API entitlements, ORYN will use CoinGecko data to:

- identify and retrieve market data for the selected underlying references and tokenised instruments;
- obtain current and historical prices for comparisons and weekly performance;
- inspect available market listings and trading activity to provide context for tokenised-instrument pricing;
- use relevant on-chain token, pool, trade or OHLCV data where the selected asset and endpoint support it;
- calculate price changes, ranges, deviations and notable movement summaries from sourced observations.

The application will retain source identifiers, timestamps, quote currencies and freshness information alongside observations. It will not invent missing values or treat a token ticker as proof that two instruments are equivalent.

**Data attribution:** CoinGecko data will be attributed wherever it is displayed or used in report outputs, in accordance with the CoinGecko attribution guide and API terms. API access does not automatically grant unrestricted redistribution rights; those rights and the applicable plan limits must be checked before public or paid distribution.

## Solana: how the application uses the chain

Solana is an integral part of the hackathon implementation.

The intended user and report-verification flow is:

1. A user connects a Solana wallet to identify the account requesting an evaluation.
2. ORYN generates an asset evaluation using the selected CoinGecko observations and its documented analytics rules.
3. ORYN stores the full report off-chain for the agreed 24-hour access period.
4. ORYN creates a corresponding Solana on-chain evaluation record containing a report identifier, asset reference, timestamp, wallet/public address and report-content hash, subject to final schema and privacy review.
5. The user can use the on-chain record to verify the integrity of the report retrieved during its availability period.

The report itself and sensitive user information will not be placed on-chain by default. A hash can help establish that report content has not changed; it does not prove that upstream market data or the analysis is factually true. ORYN will never request or store wallet seed phrases or private keys.

**Implementation status:** this repository currently records the product and architecture direction. Wallet connection, Solana transaction/program integration and report retrieval must be implemented and tested before they are described as working features in the final submission.

## Analytics, Data & Media demonstration

The demo should make the insight visible, not bury it behind a technical architecture tour.

The planned three-minute story:

1. **Choose an asset case:** NVIDIA tokenised stock or gold-backed token.
2. **Show the evidence:** display the CoinGecko-sourced observations, source timestamps, units and instrument identities.
3. **Explain the movement:** show the calculated weekly change, range and significant intra-week events; distinguish observations from possible explanations.
4. **Read the output:** generate a concise, shareable asset report with a chart and clear CoinGecko attribution.
5. **Show the Solana connection:** connect a Solana wallet and create or inspect the on-chain record associated with the report.
6. **Show the Webhook value:** demonstrate an ORYN-generated event delivered to a configured endpoint, then show the readable report and how a subscription controls the number of monitored assets.

The visual interface may include charts and an analytics view for the demonstration, but ORYN remains notification- and report-led rather than dashboard-first.

## Reliability and user safeguards

- Validate instrument identity before comparing underlying and tokenised prices.
- Show quote currency, denomination, source timestamp and data freshness.
- Normalise gold units before making comparisons.
- Account for equity-market hours versus 24/7 token markets.
- Separate observed facts from possible explanations; do not imply causation without evidence.
- Treat rises and falls as information, not automatic trading recommendations.
- Do not fabricate values or silently replace missing data.
- Protect API keys; keep them out of source control and provide only placeholder variables in `.env.example`.

## Current implementation status

This is a working product specification and architecture repository. A feature is not complete merely because it appears in this README. The implementation, tests, screenshots/GIFs and live demo must be added and verified before submission.

## Documentation

- [Product direction](PRODUCT.md)
- [MVP scope](MVP_SCOPE.md)
- [Architecture proposal](ARCHITECTURE.md)
- [Decision record](DECISIONS.md)

## Hackathon submission checklist

- [ ] Working application and public GitHub repository.
- [ ] README setup instructions and `.env.example` with placeholders only.
- [ ] Clear **How CoinGecko API is used** section.
- [ ] Clear **How Solana is used** section, backed by working integration.
- [ ] Two to four screenshots or GIFs of the working product.
- [ ] CoinGecko attribution wherever its data is shown.
- [ ] Three-minute demo video showing usefulness, data insight, UX and Solana use.
- [ ] Explain the new feature work built from 1 December 2026 onward.
- [ ] Verify API entitlements, rate limits, attribution and data-use permissions.

## License

This repository includes the Apache License 2.0. See the LICENSE file.

# ORYN — Product Direction

**Brand:** ORYN  
**Tagline:** Watch the Markets Closely.  
**Hackathon:** CoinGecko × Solana Long Tail — Analytics, Data & Media  
**Status:** Product direction established; implementation details remain open.

## 1. The problem

People who follow tokenised assets often have to search across market pages, charts and sources, compare prices and decide whether a movement deserves attention. Raw prices alone do not explain the scale, timing or context of a change.

ORYN performs ongoing monitoring and turns sourced market observations into understandable analysis, reports and notifications. It helps users see what changed and why the movement may deserve attention, without requiring them to continuously inspect dashboards.

## 2. Product proposition

ORYN is a **subscription-based market-monitoring Webhook service** for selected real-world and tokenised assets. Users choose what they want monitored within their subscription allowance. ORYN uses CoinGecko as its core market-data source, identifies notable developments and proactively pushes evidence-backed events to user-configured Webhook endpoints. It also prepares clear analytical outputs, recurring weekly reports and user-facing notifications.

The Analytics, Data & Media expression of ORYN is not simply a price-alert screen. Its outputs should be useful to read, understand and share: asset comparisons, weekly performance reports, event summaries and appropriately attributed charts.

ORYN is not an automated trading system. It informs; the user independently decides whether to act and where to execute a trade.

## 3. Core user journey

1. **Subscribe:** the user selects a monitoring allowance that determines how many assets/products can be monitored.
2. **Select:** the user chooses the asset cases and instruments to monitor within that allowance.
3. **Configure delivery:** the user registers a destination Webhook endpoint and its delivery/security settings.
4. **Connect:** the user connects a Solana wallet for account identification and the report-record workflow.
5. **Observe:** ORYN obtains relevant market observations through CoinGecko.
6. **Analyse:** ORYN validates instrument identity and data quality, then calculates changes, ranges, comparisons and unusual movements.
7. **Deliver:** ORYN pushes evidence-backed event payloads to the configured endpoint and creates a readable report, recording its report reference on Solana.
8. **Review and personalise:** the user reviews weekly reports and may set a specific price condition.

## 4. Initial MVP asset cases

The MVP demonstrates two distinct asset cases. They are not one underlying asset and one tokenised version of that same asset.

### 4.1 NVIDIA tokenised stock

- Underlying reference: NVIDIA Corporation's listed common stock (NVDA).
- Tokenised instrument: one selected tokenised representation that references NVIDIA stock.
- ORYN will monitor the underlying equity reference and tokenised instrument separately.
- Comparative analysis must account for the instrument's economic reference, currency, market hours, timestamps, liquidity and data freshness.
- The issuer, exact token product, network/contract and supported venue are not yet selected.

### 4.2 Gold-backed tokenised asset

- Underlying reference: a clearly defined gold spot/reference price and unit.
- Tokenised instrument: one selected gold-backed token.
- ORYN will monitor the gold reference and tokenised instrument separately.
- Comparative analysis must normalise denomination, such as fine troy ounces versus grams, and identify the token's issuer and stated backing.
- The issuer, exact token product, network/contract and supported venue are not yet selected.

These cases test the same monitoring and analytics workflow against tokenised equity and tokenised commodity structures. Their legal and economic characteristics must not be treated as interchangeable.

## 5. Data and analytics outputs

CoinGecko must drive the product's core observations and calculations. Exact endpoints and fields will be selected after the instruments are confirmed and API access is tested.

### 5.1 Market observations

For each supported instrument, retain as available:

- instrument identity and CoinGecko identifier;
- price and quote currency;
- observation timestamp and retrieval timestamp;
- market/listing context;
- available volume, liquidity, pool or trading-activity measures;
- source and data-freshness status.

Do not infer instrument equivalence from ticker similarity. Do not substitute missing values with zero.

### 5.2 Comparative analytics

For each selected asset case, ORYN should present:

- underlying reference price and tokenised-instrument price separately;
- absolute and percentage movement over the selected period;
- opening/closing values and timestamps;
- weekly high and low;
- significant intra-week rises and falls;
- relevant deviation between reference and tokenised market prices, only where units, currencies and instruments are comparable;
- liquidity/market-activity context where reliable data is available.

A deviation is an observed market relationship, not automatically an arbitrage opportunity or evidence of mispricing.

### 5.3 Automatic market-event detection

Users should not need to predict every event by entering a price threshold. ORYN should identify unusual movements using documented contextual measures such as percentage changes over defined intervals, recent averages, historical ranges and volatility where the data supports them.

Every flagged event should show:
- what changed;
- over which period;
- the measured value or percentage;
- the comparison baseline;
- the observation/source timestamps;
- the rule that triggered the event;
- data-quality or freshness limitations.

A price decline or rise is an observation, not a buying or selling recommendation. News or external context may be shown as a possible related development, but temporal proximity alone does not establish causation.

### 5.4 Weekly asset report

For each monitored product, ORYN should create a readable report comparing beginning- and end-of-week status and capturing important intra-week events, so a sharp fall followed by a recovery is not hidden by the closing price.

Proposed report elements:
- opening and closing reference prices and timestamps;
- absolute and percentage change;
- weekly high and low;
- significant intra-week movements;
- comparison with a suitable recent average or historical range;
- tokenised-instrument and underlying-reference comparison;
- liquidity/market-activity context where supported;
- concise evidence-led interpretation;
- charts and source attribution.

The reporting week, timezone, delivery time and reference-price methodology remain open implementation decisions.

### 5.5 Shareable data stories

Reports should be understandable outside the application. The product should support concise summaries and charts that communicate the key observation, period, comparison and limitations. Any narrative must be traceable to the underlying observations and must not claim unsupported causes.

A report generator or report view is part of the tool; a one-off article or video without a working application is not the product.

### 5.6 User-defined price alerts

After reviewing a report, users may configure a price condition for a selected instrument. The alert must identify whether it applies to the underlying reference or the tokenised instrument. Trigger crossing, repeat and expiry semantics remain open.

## 6. Solana integration

Solana is an integral part of the hackathon implementation, not a passing reference.

The intended workflow is:
- connect a Solana wallet using a supported wallet standard;
- use a signing challenge or equivalent safe mechanism where authentication is required;
- create an on-chain evaluation record associated with the generated report;
- retain the actual report off-chain for the agreed 24-hour period;
- allow the user to inspect the record and retrieve/verify the report while it is available.

The proposed record contains a report identifier, asset reference, timestamp, wallet/public address and report-content hash, subject to final schema and privacy review. The report itself and sensitive user information are not stored on-chain by default. A hash supports integrity checking, not proof of factual truth.

The application must never request or store wallet seed phrases or private keys. The exact Solana program/transaction approach, account model, transaction costs and report-expiry semantics require implementation and testing.

## 7. Analytics, Data & Media user experience

The main product experience remains proactive monitoring and readable reports, not a dashboard that users must constantly inspect.

For the hackathon demonstration, the interface should make the analytical work immediately visible:
- selected asset and instrument identities;
- CoinGecko-sourced observations and timestamps;
- comparative price chart with explicit units/currencies;
- weekly movement and intra-week event markers;
- short explanation of the event and detection rule;
- shareable report output with CoinGecko attribution;
- Solana wallet and evaluation-record status.

A compact analytical view is appropriate for evidence and exploration. It should support the report/notification experience rather than replace it.

## 8. Subscription and Webhook service model

ORYN is a subscription-based service. A subscription provides a defined monitoring allowance measured by the number of selected assets/products. Additional monitored assets require a higher allowance or additional payment. This gives users a clear relationship between subscription cost and monitoring coverage.

The Webhook delivery service is part of ORYN's core product proposition: ORYN monitors and analyses market activity, then pushes event payloads to destinations configured by the subscriber. The service should also provide readable weekly reports and user-facing notifications so the intelligence is understandable, not just machine-delivered.

Pricing, tiers, billing frequency, payload limits, retry policy, destination limits and payment provider remain open until API and infrastructure costs are tested.

Hackathon access to CoinGecko data is for the hackathon project and is subject to the sponsor's access terms. It must not be treated as permission to resell raw CoinGecko data or bypass plan limits.

## 9. Security, reliability and data rights

- Keep CoinGecko credentials server-side where applicable and out of source control.
- Attribute CoinGecko data wherever shown, following its attribution guide.
- Verify endpoint entitlements, rate limits and permitted data use.
- Validate data freshness, timestamps, units and quote currencies.
- Do not treat missing data as zero.
- Keep the full report off-chain.
- Never collect seed phrases or private keys.
- Separate observed facts from interpretation and possible explanations.
- Prevent duplicate notifications and evaluation records.
- Do not imply that API access automatically grants rights to redistribute data in paid reports.

## 10. Open product questions

- Which exact NVIDIA tokenised-stock product and issuer will be selected?
- Which exact gold-backed token and issuer will be selected?
- Which reference-price source and unit will be used for gold?
- Which CoinGecko endpoints and fields are available for each selected instrument?
- What Solana program/transaction model and wallet standard will be implemented?
- What are the report-record schema and 24-hour expiry semantics?
- What detection rules and severity levels should trigger automatic alerts?
- What is the reporting-week boundary, timezone and delivery time?
- Which notification channels are included in the first release?
- What Webhook payload schema, endpoint authentication, signing, retry and duplicate-delivery policy will be supported?
- What subscription tiers, monitoring allowances, billing periods and destination limits will be offered?
- What API data-use rights apply to displayed and shareable reports?

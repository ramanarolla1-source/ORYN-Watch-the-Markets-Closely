# ORYN
### Watch the Markets Closely.

ORYN is an independent, platform- and blockchain-agnostic market-monitoring service. It monitors user-selected assets, identifies significant market developments, and delivers timely notifications and periodic reports so users do not have to keep checking dashboards.

## Product direction
ORYN is designed around proactive monitoring and useful notifications, rather than a dashboard-first experience.

### Proposed user journey
1. A user selects the assets they want ORYN to monitor.
2. ORYN monitors relevant market data and identifies unusual movements.
3. ORYN sends immediate notifications when detection rules identify an event worth attention.
4. ORYN sends a detailed weekly report for each monitored asset.
5. After reviewing the report, the user may configure personal price alerts.
6. ORYN continues monitoring and notifies the user when those conditions are met.

## Initial MVP assets
The MVP will use two distinct asset cases:

- **NVIDIA (NVDA):** the underlying listed equity and a selected tokenised NVIDIA-stock representation.
- **Gold:** the underlying gold reference price and a selected tokenised gold representation.

These are two separate asset cases, not one underlying asset paired with a single token. Each case will compare its underlying reference with its own tokenised representation. The specific token issuers, products, contracts/networks and supported venues remain to be selected after data-coverage and identity checks.

## Initial MVP direction
- CoinGecko as the initial core market-data source.
- Binance as the initial reference trading-platform integration, not an exclusive dependency.
- Paid monitoring capacity based on a defined number of selected products, with additional monitored products priced separately.
- Automatic alerts for unusual market movements, without requiring users to define thresholds in advance.
- A detailed weekly report for each selected product, comparing beginning- and end-of-week status and showing significant intra-week movements.
- Optional user-defined price alerts, which can be configured after reviewing the weekly report.

## Product principles
- **User attention is valuable:** ORYN should monitor in the background and notify only when information deserves attention.
- **Evidence before interpretation:** distinguish observed market data from possible explanations or interpretations.
- **No automatic trading:** ORYN informs; the user decides and executes independently.
- **Correct asset identity:** distinguish an underlying asset from its tokenised representation, issuer, network, contract and trading venue.
- **Platform and chain neutrality:** integrations should be replaceable or extendable; Binance and Solana are initial implementation choices, not permanent product restrictions.
- **Reliable notifications:** freshness checks, duplicate suppression, clear timestamps and transparent limitations are essential.
- **Privacy and security:** never request or store wallet seed phrases or private keys.

## Current status
ORYN is at the product-definition and architecture-planning stage. This repository is the working source of truth for approved decisions, open questions and implementation progress. Documents labelled proposed or pending are not frozen technical decisions.

## Documentation
- [Product direction](PRODUCT.md)
- [MVP scope](MVP_SCOPE.md)
- [Architecture proposal](ARCHITECTURE.md)
- [Decision record](DECISIONS.md)

## License
This repository includes the Apache License 2.0. See the LICENSE file.

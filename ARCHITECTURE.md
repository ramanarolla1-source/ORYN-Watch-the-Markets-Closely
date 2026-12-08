# ORYN — Proposed Architecture

**Hackathon:** CoinGecko × Solana Long Tail — Analytics, Data & Media  
**Status:** Proposed architecture for implementation. This document describes intended responsibilities, not completed integrations.

## 1. Architecture objectives

- Make CoinGecko the core source for market observations used by ORYN.
- Turn sourced observations into traceable analytics, readable reports and notifications.
- Operate a subscription-based monitoring service that delivers event payloads to user-configured Webhook endpoints.
- Implement a meaningful Solana wallet and on-chain evaluation-record workflow.
- Distinguish underlying assets from their tokenised representations.
- Support automatic anomaly alerts, weekly reports and user-defined price alerts.
- Minimise unnecessary infrastructure and operating cost in the first release.
- Keep full report content off-chain and associate it with a durable Solana record.

## 2. Proposed logical flow

    Subscription and asset selection
              |
     Webhook destination setup
              |
       Solana wallet connection
              |
       Evaluation request
              |
    CoinGecko data connectors
              |
       Data validation
              |
     Instrument identity map
              |
     Normalised observations
              |
       Analytics engine
        /      |       \
   Event     Weekly    Comparative
  detection  reports   analysis
        \      |       /
        Report and insight generator
              |
       Off-chain report store
              |
      Report hash calculation
              |
      Solana evaluation record
              |
    Report view / shareable output
              |
    Webhook event delivery
              |
   Weekly report / user notice

The diagram shows logical responsibilities. It does not require each box to be a separately deployed service.

## 3. Main components

### 3.1 CoinGecko connector

CoinGecko is the primary market-data connector for this hackathon build. It should:
- retrieve the selected asset and token market observations;
- retrieve historical price data for period comparisons;
- retrieve market/listing activity where available;
- use relevant token, pool, trade, OHLCV or liquidity endpoints where supported by the selected instruments and plan;
- handle authentication, rate limits, pagination, errors and provider-specific response schemas.

Do not assume every endpoint or field is available for every token. Verify coverage and entitlements before selecting the exact data contract.

### 3.2 Optional reference connectors

A separate connector may retrieve a reference value not available or not sufficiently represented in CoinGecko, where required for a valid comparison. Such data must be identified as a supplemental source, not silently attributed to CoinGecko.

The CoinGecko observations must remain central to the product's market analytics. Additional APIs or infrastructure are permitted, but must not make CoinGecko incidental.

### 3.3 Normalisation and provenance

Convert provider responses into a consistent internal representation while retaining:
- source/provider and provider identifier;
- asset/instrument identity;
- observation timestamp and retrieval timestamp;
- price and quote currency;
- denomination/unit;
- market/pool/venue context where available;
- freshness and data-quality status.

Never silently merge incompatible units, currencies or instruments. Missing values remain missing; they are not zero.

### 3.4 Instrument identity and mapping

Maintain explicit relationships between:
- underlying asset/instrument;
- issuer and tokenised product;
- token/network/contract;
- CoinGecko identifier;
- trading venue and market pair;
- quote currency and denomination.

Ticker-symbol equality alone is insufficient. The NVIDIA equity and its tokenised representation are distinct instruments. The gold reference and gold-backed token are also distinct instruments.

### 3.5 Observation store

Store the minimum observations needed for anomaly detection, weekly comparisons, user price alerts, report generation and later report verification. Each stored observation should retain provenance and timestamps.

Retention, database and hosting technology remain open implementation decisions.

### 3.6 Analytics engine

Implement separate, testable logic for:
- percentage and absolute movement;
- opening/closing comparisons;
- weekly high/low;
- intra-week event detection;
- reference-versus-tokenised price deviation where instruments are comparable;
- volume/liquidity or market-activity context where supported;
- automatic unusual-movement detection;
- user-configured price conditions.

The engine should produce traceable calculations and identify the input observations and rule that caused an event. It must not turn an alert into an unsupported buy/sell recommendation.

### 3.7 Report and insight generator

Generate a report that can be read and shared outside the application. Each report should include:
- selected instrument identities;
- reporting period and timestamps;
- sourced observations and calculation summaries;
- chart(s) where useful;
- explanation of notable movements;
- data-quality limitations;
- CoinGecko attribution wherever CoinGecko data appears.

Narrative text must be grounded in the calculated evidence. A possible external explanation must not be presented as a proven cause without supporting evidence.

### 3.8 Solana wallet and evaluation workflow

Solana is the on-chain environment for this hackathon implementation.

The intended workflow:
1. Connect a supported Solana wallet.
2. Associate the public wallet address with the evaluation request.
3. Generate the report off-chain from validated market observations.
4. Calculate a deterministic hash of the report content using a documented canonicalisation method.
5. Submit an evaluation record to Solana.
6. retain the transaction signature and record identifier with the report metadata;
7. allow the user to inspect the on-chain record and verify the report hash while the report remains available.

Never request or store seed phrases or private keys. Use a supported wallet adapter and transaction-signing flow; the user's wallet signs transactions. The application must not custody funds or keys.

### 3.9 On-chain record and off-chain report

Proposed on-chain record fields:
- unique report/evaluation identifier;
- asset/instrument reference;
- evaluation timestamp;
- wallet/public address;
- report-content hash.

The exact program/account model and storage layout require implementation review. Avoid placing the full report, personal data or unnecessary market payloads on-chain.

Store the actual report off-chain for 24 hours. Preserve the on-chain record after the report expires. Define whether the expiry period runs from report generation or another boundary before implementation.

A matching hash demonstrates that the retrieved report matches the content committed by the record, assuming canonicalisation and hash handling are correct. It does not establish that the market data or analysis was true.

### 3.10 Subscription and monitoring service

Maintain each subscriber's monitoring allowance and enforce the permitted number of selected assets/products. Track subscription status and usage. Pricing, billing provider, tiers and allowance rules remain open until actual provider and infrastructure costs are known.

### 3.11 Webhook event-delivery service

ORYN operates its own event-delivery infrastructure; it does not depend on CoinGecko sending Webhooks. When the analytics engine identifies an event, create a versioned payload containing:
- event and schema version identifiers;
- asset/instrument identity;
- event type and severity;
- measured movement, comparison period and baseline;
- observation/source timestamp and freshness status;
- report/evidence reference and relevant provenance.

Deliver the payload to the subscriber's configured endpoint. The implementation must address endpoint validation, secret management, request signing or authentication, timeouts, retries with backoff, duplicate suppression/idempotency, delivery logs and endpoint disablement after repeated failures. Do not expose CoinGecko API credentials or wallet secrets in payloads.

### 3.12 User notification service

Provide a readable notification or report link alongside machine-readable Webhook delivery. Include instrument identity, event time, source/freshness information, observed change and the relevant report/evidence reference. Avoid duplicate notices and record delivery status.

## 4. Security, reliability and data rights

- Keep CoinGecko credentials server-side where applicable and out of source control.
- Provide an `.env.example` with placeholder values only.
- Attribute CoinGecko data wherever displayed or included in reports.
- Review API terms, access limits and redistribution permissions.
- Never collect or store wallet seed phrases or private keys.
- Validate external data, timestamps, units and freshness.
- Make Solana writes idempotent and avoid duplicate evaluation records.
- Keep sensitive report content off-chain.
- Use safe transaction construction and let the connected wallet sign.
- Apply request limits, caching and cost controls.
- Label uncertainty and missing information.

## 5. Implementation decisions still open

No programming language, framework, database, scheduler, hosting provider, billing provider, Webhook delivery library, wallet library or Solana program framework is frozen by this document.

Select these only after testing the CoinGecko endpoints for the chosen assets, validating the Solana transaction flow, estimating operating costs and confirming the user's development environment.

# ORYN — Proposed Architecture

**Status:** Conceptual architecture for discussion. This is not an approved implementation design.

## 1. Architecture objectives
- Keep ORYN independent of any single blockchain or trading platform.
- Separate data providers from the market-analysis and notification logic.
- Distinguish an underlying RWA from its tokenised representation.
- Support automatic anomaly alerts, weekly reports and user-defined price alerts.
- Minimise unnecessary infrastructure and operating cost in the first release.
- Keep sensitive report content off-chain; use an on-chain record only for the agreed proof/traceability purpose.

## 2. Proposed logical flow

    CoinGecko connector       Trading-platform connector
             |                           |
             +-------------+-------------+
                           |
                   Data normalisation
                           |
                     Asset identity
                           |
                Market observation store
                           |
             +-------------+-------------+
             |             |             |
         Anomaly         Weekly       User price
         detection       reporting      rules
             |             |             |
             +-------------+-------------+
                           |
                  Notification service
                           |
                 User notification channel

    Wallet connection / evaluation workflow
                           |
                  Evaluation record service
                           |
                    Blockchain adapter
                           |
                   Solana (initial chain)

    Report service --> Off-chain report storage --> 24-hour expiry policy

The diagram shows logical responsibilities, not a decision to use particular technologies or deploy each box as a separate service.

## 3. Main components

### 3.1 Provider connectors
Provider-specific modules retrieve market data from CoinGecko and the initial reference trading platform. Each connector should handle authentication, rate limits, errors, timestamps and provider-specific schemas.

### 3.2 Normalisation
Convert provider responses into a consistent internal representation while retaining source identity, retrieval time, source timestamp, quote currency and relevant raw evidence. Never silently merge incompatible units or instruments.

### 3.3 Asset identity and mapping
Maintain explicit relationships between:
- Underlying asset/instrument.
- Issuer and tokenised product.
- Token/network/contract, where applicable.
- Trading-platform listing and market pair.
- Quote currency and denomination.

Ticker-symbol equality alone is insufficient to establish equivalence.

### 3.4 Market observation and history
Store the minimum observations needed for anomaly detection, weekly comparisons, user price alerts and report reconstruction. Retention periods and storage technology are open decisions.

### 3.5 Detection and reporting
Implement separate, testable logic for:
- Automatic unusual-movement detection.
- Weekly opening/closing and intra-week reporting.
- User-configured price conditions.

The analysis should identify observations and explain the rule that fired. It should not turn an alert into an unsupported buy/sell recommendation.

### 3.6 Notification service
Deliver notifications through the channel(s) selected for the MVP. Include instrument identity, event time, source/freshness information, observed change and concise explanation. Provide duplicate suppression, retry handling and delivery records.

### 3.7 Wallet and evaluation records
If retained in the MVP, wallet authentication should use a safe signing challenge and server-side verification appropriate to the selected wallet standard. The application must never request private keys or seed phrases.

An evaluation record may contain a report identifier, wallet/public address, instrument reference, timestamp and report-content hash, subject to privacy and schema review. A hash can support integrity checking; it does not prove that upstream market data or analysis is true.

### 3.8 Off-chain report storage
Store the actual report off-chain for the agreed 24-hour period. Preserve a stable snapshot during that period; a later evaluation should create a new report rather than overwrite the earlier one. Define whether expiry means 24 hours after generation or another boundary before implementation.

### 3.9 Blockchain adapter
Keep blockchain-specific operations behind an adapter so that future chain support does not require rewriting market monitoring and notification logic. Solana is the initial chain context only.

## 4. Security, reliability and data rights
- Keep provider credentials server-side and out of source control.
- Do not collect wallet seed phrases or private keys.
- Validate all external data and handle stale, missing and conflicting responses.
- Use HTTPS and appropriate authentication/authorisation for APIs.
- Apply rate limits and cost controls.
- Make retries idempotent; prevent duplicate notifications and duplicate evaluation records.
- Review provider terms, attribution and commercial redistribution permissions.
- Do not assume that API access automatically grants rights to redistribute data in paid reports.

## 5. Technology decisions not yet made
No programming language, framework, database, queue, scheduler, hosting provider, notification vendor, wallet library or smart-contract framework is frozen by this document.

These choices should follow from a verified MVP workflow, API access tests, cost estimates and the user's development environment.

# QuantPulse — Buyer Brief

## One-line summary

QuantPulse is a TypeScript/React paper-trading and risk-simulation application with deterministic pre-trade checks, simulated order lifecycle handling, risk controls, audit views, and strategy backtesting.

## Potential acquirer fit

- Fintech product studios seeking a starting codebase for a simulator.
- Trading education providers who want a controlled paper-trading teaching environment.
- Software agencies building internal prototypes for clients.
- Developers researching risk-gated simulated execution workflows.

These are potential buyer categories, not confirmed leads or customer relationships.

## Asset inventory

- React 19 + TypeScript + Vite frontend.
- Domain modules for market-data simulation, indicators, strategy evaluation, risk checks, paper execution, order lifecycle, kill switch, audit events, and backtesting.
- Optional server-side Gemini advisory endpoint, disabled by default until the operator explicitly enables it after reviewing API abuse controls and spend limits.
- GitHub Actions CI workflow and smoke-test suites.
- Vercel deployment currently linked to the repository.

## Demonstrable capabilities

A buyer can inspect the UI and code for:
1. Synthetic instrument and OHLCV data generation.
2. Market-data validation and stale-data flags.
3. Deterministic risk-gate evaluation.
4. Paper-only order execution boundary.
5. Order lifecycle and paper execution ledger.
6. Simulated backtesting with modeled costs.
7. Audit and kill-switch views.

## Explicit exclusions

- No live broker or exchange order routing.
- No verified real-time market data feed.
- No performance or profitability claim.
- No paying customers or revenue claim.
- No hosted multi-tenant database, persistent account system, or production user authentication.
- No claim of regulatory approval or investment-advice capability.

## Suggested acquisition model

The repository can be evaluated as a source-code asset or used as the starting point for a larger product. Any sale should include a fresh verification report, dependency-license inventory, third-party asset review, and a written IP assignment / asset-transfer agreement. Do not transfer API keys, personal accounts, or secrets as part of the source-code package.

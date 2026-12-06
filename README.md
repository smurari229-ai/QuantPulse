# QuantPulse — Paper Trading & Risk Simulation

QuantPulse is a TypeScript/React research application for exploring simulated market workflows, deterministic pre-trade risk checks, paper-order lifecycle handling, risk controls, and strategy backtesting.

> **Product truth and safety:** QuantPulse is a simulation/research product, not a broker, exchange, investment adviser, or live trading system. It currently uses generated synthetic/demo market and news data. It does not provide live NSE/broker connectivity, verified real-time market feeds, live order routing, or guaranteed returns. Paper fills and backtest results are simulations and are not evidence of trading profitability.

## What is implemented

- React + TypeScript web application with portfolio, market, strategy, paper-order, risk, audit, and settings views.
- Deterministic pre-trade risk checks and configurable risk limits.
- Paper-only execution boundary, order lifecycle state machine, paper execution ledger, and reconciliation checks.
- Kill-switch and execution-safety controls.
- Technical indicators and synthetic market-data validation.
- Backtesting with modeled spread, slippage, and transaction costs.
- Optional Gemini advisory endpoint; AI output is advisory only and never authorizes an order.
- TypeScript and engine smoke-test suites wired into GitHub Actions.
- Dependabot update configuration, CodeQL analysis, and a pull-request workflow that audits the full npm dependency tree are included on the sale-readiness branch; their first successful runs must be verified.

## Important current limitations

- Market and news data are synthetic/demo fixtures; no live data provider is integrated.
- Live broker adapter is deliberately blocked; no real order submission or cancellation is implemented.
- The current application state is client-side/in-memory. Persistent multi-user accounts, hosted database storage, tenant isolation, and production-grade user management are not implemented.
- No paying customers, revenue, or verified performance results are claimed.
- No commercial/open-source license has yet been selected. Third-party dependency licenses remain separate and must be reviewed before transfer or redistribution.
- A reproducible npm lockfile is not yet committed; clean npm ci verification remains blocked until one is generated and tested.

## Requirements

- Node.js 22 or newer
- npm
- Optional GEMINI_API_KEY for the server-side Gemini advisory endpoint

## Local development

~~~bash
npm install
npm run dev
~~~

Vite serves the app on port 3000.

## Verification

~~~bash
npm run lint
npm test
npm run build
npm audit --omit=dev --audit-level=high
~~~

The existing CI workflow runs TypeScript checking, a production dependency audit, engine smoke tests, and a production build. New security workflows are being introduced on the sale-readiness branch. A passing CI run verifies only the checks actually executed; it does not establish financial performance, regulatory compliance, or complete production readiness.

## Environment

Set GEMINI_API_KEY only as a server-side environment variable when enabling the optional AI advisory endpoint. Never prefix it with VITE_, commit it, or expose it to browser code. Without the key, the optional Gemini endpoint is unavailable; deterministic risk controls remain separate from the AI advisory layer.

See .env.example, SECURITY.md, docs/BUYER_BRIEF.md, docs/DEMO_SCRIPT.md, docs/RELEASE_CHECKLIST.md, and docs/SALE_READINESS.md.

## Commercial positioning

Potential asset for a fintech developer, trading-education platform, or software agency seeking a paper-trading and risk-simulation codebase. Any acquisition claim should be supported by a fresh build/test report, deployment review, dependency-license review, and written intellectual-property transfer agreement. No buyer, sale, revenue, or valuation is guaranteed.

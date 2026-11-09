# QuantPulse

QuantPulse is a paper-trading and risk-management application for exploring market-analysis workflows, deterministic pre-trade risk checks, simulated order execution, and backtesting.

> **Important:** QuantPulse is a simulation and research tool. It is not a broker, exchange, investment adviser, or live trading system. It does not claim live NSE/broker connectivity, real-time market feeds, or guaranteed returns. Market data shown by the current application includes synthetic/demo data. Paper fills and backtest results are simulations and may not reflect real execution.

## Current scope

- Portfolio and simulated paper-order workflows
- Deterministic pre-trade risk gates and configurable risk limits
- Kill-switch and execution-safety controls
- Technical indicators and market-analysis views
- Backtesting with modeled spread, slippage, and transaction costs
- Optional Gemini-powered advisory analysis through a server-side API route
- Smoke tests for risk, market-data validation, paper execution, and backtesting

## Requirements

- Node.js 22 or newer
- npm
- Optional: a Gemini API key for the server-side AI advisory endpoint

## Local development

```bash
npm install
npm run dev
```

The Vite development server is configured for port 3000.

## Verification

```bash
npm run lint
npm test
npm run build
```

The CI workflow runs TypeScript checking, a production dependency audit, engine smoke tests, and a production build.

## Environment

Set `GEMINI_API_KEY` as a server-side environment variable only when enabling the optional Gemini advisory endpoint. Do not prefix it with `VITE_`, commit it, or expose it to browser code.

If the key is absent or the AI provider fails, AI advisory functionality is unavailable; deterministic risk controls remain separate from the AI advisory layer. AI output is not an order authorization.

## Safety and limitations

- Execution mode is paper/simulation only; live broker order routing is not enabled.
- The AI component is advisory only. The deterministic risk engine is the execution gate for simulated orders.
- Passing tests does not establish financial performance, profitability, regulatory compliance, or production readiness.
- Before any public commercial release, verify deployment configuration, browser/mobile behavior, accessibility, data-source provenance, security controls, and all user-facing claims.

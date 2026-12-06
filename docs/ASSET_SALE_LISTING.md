# QuantPulse — Source-Code Asset Listing

> **Asset type:** Early-stage paper-trading and risk-simulation software source code  
> **Status:** Preview deployed; sale-readiness pull request open and unmerged  
> **Last updated:** 2026-12-06  
> **Repository:** https://github.com/smurari229-ai/QuantPulse  
> **Preview:** https://quant-pulse-6cfvumt70-earnal-hub.vercel.app

## Short description

QuantPulse is a browser-based trading-workbench prototype focused on paper execution, portfolio/risk monitoring, strategy exploration, backtesting workflows, and safety-control demonstrations. The repository includes a React/Vite dashboard, TypeScript simulation and risk modules, smoke tests, build automation, and buyer/release documentation.

It is offered as an **early-stage source-code asset**, not as a profitable trading system, regulated financial product, or production-ready multi-tenant SaaS.

## Implemented areas

The current codebase includes:
- Dashboard views for market overview, portfolio, risk monitoring, strategy status, paper trading, orders/history, backtesting, news/events, AI advisory UI, settings, audit logs, safety/kill-switch demonstrations, and testing/failure simulation.
- Paper-execution ledger and risk-gate logic with smoke-test coverage for order lifecycle, fill handling, cancellation, broker-ID collision, reconciliation, stale data, limits, malformed inputs, and emergency-stop behavior.
- Lazy-loaded dashboard views and compact mobile navigation.
- Synthetic/demo market and news fixtures with provenance disclosure.
- Optional Gemini advisory API route, explicitly disabled by default unless the operator opts in using server-side configuration.
- CI, CodeQL workflow, full dependency audit, CycloneDX SBOM artifact, Dependabot configuration, and security/release documentation.

## Important limitations — disclose before any sale

1. Market/news content is synthetic/demo fixture data; no verified live exchange feed is included.
2. Execution is simulation/paper-only. No live broker SDK, live order routing, or live-money execution is included; broker adapter remains fail-closed.
3. Application state is primarily client-side/in-memory. Durable multi-user persistence, tenant isolation, and hosted production authentication are not represented as complete.
4. Gemini advisory is optional and disabled by default. It is not a trade authorization system. Do not enable on a public deployment until production-grade rate limiting, abuse controls, and spend limits exist.
5. There are no verified paying customers, revenue, profitability, retention, or trading-performance claims.
6. No regulatory, exchange, broker, or financial-services approval is claimed.
7. A commercial license and complete third-party dependency/IP redistribution review have not yet been selected/completed.
8. Manual browser/device, keyboard/accessibility, CSP/security-header, and legal ownership reviews remain release gates.
9. Branch protection is not enabled; the sale-readiness changes remain in an open draft PR and have not been merged to main.

## Verification snapshot

The latest documented reviewed PR head is `31b8aaddd5fcc6019899fe81f0bf391c4761ded4`:
- QuantPulse CI: success (TypeScript check, runtime dependency audit, engine smoke tests, production build).
- Full Dependency Audit: success; CycloneDX SBOM generated and uploaded as a temporary workflow artifact.
- CodeQL: pending at the last verification; do not represent it as passed.
- Vercel preview for that exact commit: READY.
- The Vercel build output showed both smoke-test suites passing and 17 lazy-loaded view chunks. The build also emitted npm configuration/install-script warnings; they did not fail the build.

These checks are evidence of the workflows that ran, not a security certification, legal opinion, or validation of trading performance.

## What a buyer receives — subject to written agreement

Potential transfer scope can include the repository source code, documentation, test suite, CI/security workflow configuration, and handover notes. The parties must explicitly agree on:
- Which repository/branches/commits are included.
- Whether any domain, Vercel project, deployment, or third-party account is included (none is promised by this listing).
- Whether the transfer is an asset sale, license, or other arrangement.
- Commercial usage, modification, redistribution, exclusivity, warranties, support, and liability terms.
- A verified inventory of third-party dependencies, licenses, assets, and contributor/IP ownership.
- Secure transfer of any credentials only if genuinely needed and only through a separate secure process; secrets must never be placed in this repository or listing.

No ownership transfer, license grant, exclusivity, or account transfer occurs merely because someone reads this listing.

## Buyer due-diligence checklist

Before payment or transfer:
- Review the exact commit and complete PR diff.
- Run the repository's documented install, lint, test, and production-build commands independently.
- Review the generated SBOM and each dependency's license obligations.
- Verify source-code authorship, contributor permissions, and ownership of images/fonts/assets.
- Review security posture, API exposure, secrets handling, and deployment configuration.
- Test the preview on desktop and mobile, including keyboard/accessibility behavior.
- Agree on the transfer scope and legal terms in writing.
- Use a payment/escrow method with clear release conditions and a written bill of sale/license.

## Suggested public listing copy

**QuantPulse — Paper Trading & Risk Simulation Dashboard (Source Code)**

A React + TypeScript trading-workbench prototype featuring paper execution, risk-gate simulations, portfolio and strategy dashboards, backtesting workflows, safety-control demonstrations, smoke tests, CI, dependency auditing, and a CycloneDX SBOM workflow.

Includes source code and technical documentation. Uses synthetic/demo market data and simulation-only execution. No live broker integration, live market feed, customer revenue, profitability, or regulatory approval is claimed. Suitable for a developer or team seeking a foundation to review, extend, and productize.

**Sale terms:** To be negotiated after technical, IP, and dependency-license due diligence. No fixed valuation or revenue multiple is represented here.

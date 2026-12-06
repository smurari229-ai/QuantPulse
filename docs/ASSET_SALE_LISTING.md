# QuantPulse — Source-Code Asset Listing

> **Asset type:** Early-stage paper-trading and risk-simulation software source code  
> **Status:** Preview deployed; sale-readiness pull request open, Draft and unmerged  
> **Last updated:** 2026-12-06  
> **Repository:** https://github.com/smurari229-ai/QuantPulse  
> **Preview:** https://quant-pulse-3dc37hek5-earnal-hub.vercel.app  
> **PR:** https://github.com/smurari229-ai/QuantPulse/pull/3

## Short description

QuantPulse is a browser-based trading-workbench prototype focused on paper execution, portfolio/risk monitoring, strategy exploration, backtesting workflows, and safety-control demonstrations. The repository includes a React/Vite dashboard, TypeScript simulation and risk modules, smoke tests, build automation, and buyer/release documentation.

It is offered as an **early-stage source-code asset**, not as a profitable trading system, regulated financial product, or production-ready multi-tenant SaaS.

## Implemented areas

- Dashboard views for market overview, portfolio, risk monitoring, strategy status, paper trading, orders/history, backtesting, news/events, AI advisory UI, settings, audit logs, safety/kill-switch demonstrations, and testing/failure simulation.
- Paper-execution ledger and risk-gate logic with smoke-test coverage for order lifecycle, fill handling, cancellation, broker-ID collision, reconciliation, stale data, limits, malformed inputs, and emergency-stop behavior.
- Lazy-loaded dashboard views and compact mobile navigation.
- Synthetic/demo market and news fixtures with provenance disclosure.
- Optional Gemini advisory API route, explicitly disabled by default unless the operator opts in using server-side configuration.
- CI, CodeQL workflow, full dependency audit, CycloneDX SBOM artifact, Dependabot configuration, security/release documentation.

## Verification snapshot — exact candidate

Latest branch head: `5a91c63f92e912b5d85a7fa4dbeb6095d62eb3d3` on `sale-readiness-2026-12-06`; PR #3 is Draft and unmerged. The latest Vercel preview is READY for this exact head.

- QuantPulse CI: PASS — https://github.com/smurari229-ai/QuantPulse/actions/runs/47617439799
- Full Dependency Audit + CycloneDX SBOM: PASS — https://github.com/smurari229-ai/QuantPulse/actions/runs/47617439811
- CodeQL JavaScript/TypeScript: PASS — https://github.com/smurari229-ai/QuantPulse/actions/runs/47617439842
- Vercel preview for this exact latest head is READY: https://quant-pulse-6jlpb50ad-earnal-hub.vercel.app
- Prior remote HTTP checks returned homepage 200, main JS 200, stylesheet 200, and AI endpoint GET 405 with Allow: POST.
- Configured CSP, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, and Permissions-Policy headers were observed. Browser-level CSP validation remains outstanding.
- Detailed evidence and manual tests are in `docs/MANUAL_QA_RUNBOOK.md`.

These are workflow/deployment observations, not a security certification, legal opinion, or validation of trading performance.

## Important limitations — disclose before any sale

1. Market/news content is synthetic/demo fixture data; no verified live exchange feed is included.
2. Execution is simulation/paper-only. No live broker SDK, live order routing, or live-money execution is included; broker adapter remains fail-closed.
3. Application state is primarily client-side/in-memory. Durable multi-user persistence, tenant isolation, and hosted production authentication are not represented as complete.
4. Gemini advisory is optional and disabled by default. It is not a trade authorization system. Do not enable on a public deployment until production-grade rate limiting, abuse controls, and spend limits exist.
5. There are no verified paying customers, revenue, profitability, retention, or trading-performance claims.
6. No regulatory, exchange, broker, or financial-services approval is claimed.
7. A commercial license has not been selected; complete third-party dependency, asset redistribution, contributor ownership, and IP transfer reviews are outstanding.
8. Manual interactive desktop/mobile, keyboard/accessibility, and legal ownership reviews remain release gates. HTTP header observation is not browser-level CSP validation.
9. GitHub main branch protection is NOT ENABLED / NOT VERIFIED. Sale-readiness changes remain in an open Draft PR and have not been merged to main.

## What a buyer may receive — subject to written agreement

Potential transfer scope can include the repository source code, documentation, test suite, CI/security workflow configuration, and handover notes. The parties must explicitly agree on:

- Exact repository, branches, commits, and included files.
- Whether any domain, Vercel project, deployment, or third-party account is included (none is promised here).
- Whether the transaction is an asset sale, license, or another arrangement.
- Commercial usage, modification, redistribution, exclusivity, warranties, support, and liability terms.
- Verified inventory of third-party dependencies, licenses, assets, and contributor/IP ownership.
- Secure credential rotation and transfer only where genuinely needed; never place secrets in this repository or listing.

No ownership transfer, license grant, exclusivity, or account transfer occurs merely because someone reads this listing.

## Buyer due-diligence checklist

- Review the exact commit and complete PR diff.
- Independently run documented install, lint, test, and production-build commands.
- Review the generated SBOM and each dependency's license obligations.
- Verify source-code authorship, contributor permissions, and ownership/redistribution rights for images, fonts, and other assets.
- Review security posture, API exposure, secrets handling, and deployment configuration.
- Test the preview on desktop and mobile, including keyboard/accessibility behavior.
- Agree on transfer scope and legal terms in writing.
- Use a payment/escrow method with clear release conditions and a written bill of sale/license.

## Suggested public listing copy

**QuantPulse — Paper Trading & Risk Simulation Dashboard (Source Code)**

A React + TypeScript trading-workbench prototype featuring paper execution, risk-gate simulations, portfolio and strategy dashboards, backtesting workflows, safety-control demonstrations, smoke tests, CI, dependency auditing, and a CycloneDX SBOM workflow.

Includes source code and technical documentation. Uses synthetic/demo market data and simulation-only execution. No live broker integration, live market feed, customer revenue, profitability, or regulatory approval is claimed. Suitable for a developer or team seeking a foundation to review, extend, and productize.

**Sale terms:** To be negotiated after technical, IP, and dependency-license due diligence. No fixed valuation or revenue multiple is represented here.

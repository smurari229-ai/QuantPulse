# QuantPulse Release Checklist

This checklist is a release gate, not a claim that the gates have passed. Mark each item only after attaching current evidence.

## A. Source and ownership

- [ ] Confirm repository ownership and contributor rights.
- [ ] Review every dependency license and record attribution obligations.
- [ ] Review images, fonts, icons, sample data, and other assets for redistribution rights.
- [ ] Choose a commercial/open-source license only after the owner makes an informed decision and obtains any required legal advice.
- [ ] Do not add a permissive license merely to make the repository appear sale-ready.
- [ ] Remove secrets, personal data, local configuration, and private customer data from the buyer package.
- [ ] Prepare an asset-transfer / IP assignment agreement with qualified legal review.

## B. Reproducible build

- [ ] Generate and commit the npm lockfile using the selected supported Node/npm toolchain.
- [ ] Confirm clean install using npm ci.
- [ ] Run npm run lint.
- [ ] Run npm test.
- [ ] Run npm run build.
- [ ] Run a full dependency audit, including development/build dependencies.
- [ ] Generate an SBOM and archive it with the release evidence.
- [ ] Record Node and npm versions and the exact commit SHA.

## C. Application security

- [ ] Review all API routes for method, input-size, schema, and abuse controls.
- [ ] Confirm API keys are server-side only and absent from browser bundles, Git history, logs, and buyer artifacts.
- [ ] Review rate limiting and denial-of-service exposure for public API routes.
- [ ] Validate CSP and all security headers against actual browser network behavior.
- [ ] Review authentication, authorization, session handling, and tenant isolation before enabling multiple users.
- [ ] Review data retention, backup, restore, and deletion behavior if persistence is added.
- [ ] Review CodeQL and dependency-review results; triage findings rather than suppressing them.
- [ ] Verify Vercel environment variables without exposing secret values.

## D. Product behavior and financial safety

- [ ] Verify synthetic/demo data is visibly labelled in every relevant view.
- [ ] Confirm no UI or API path can route a real order.
- [ ] Test risk-gate boundary conditions and malformed inputs.
- [ ] Test paper order lifecycle, duplicate events, partial fills, cancellation, and reconciliation.
- [ ] Validate backtest assumptions, fees, spread, slippage, timestamps, and out-of-sample methodology.
- [ ] Confirm AI output is advisory only and cannot bypass deterministic risk checks.
- [ ] Do not claim profitability, regulatory approval, live market data, or broker connectivity without independent evidence.

## E. Browser and operational verification

- [ ] Manual desktop browser test.
- [ ] Manual Android/mobile browser test.
- [ ] Keyboard and accessibility review.
- [ ] Verify responsive layouts, charts, tables, and empty/error/loading states.
- [ ] Verify deployment health, runtime logs, and rollback path.
- [ ] Capture current screenshots and a short walkthrough from the exact release candidate.
- [ ] Confirm the production deployment is built from the reviewed release commit.

## F. Release and handover

- [ ] All required CI checks pass on the exact release commit.
- [ ] All high/critical security findings are resolved or explicitly accepted with documented rationale.
- [ ] Create a tagged release only after the above gates are complete.
- [ ] Package source, setup instructions, SBOM, license notices, test report, and known limitations.
- [ ] Transfer only agreed assets; never transfer personal GitHub/Vercel credentials or API secrets.
- [ ] Rotate any secrets after a handover.

## Current status

The repository must remain labelled as a development/source-code asset until the applicable release gates above have current evidence. A successful build or deployment alone does not make it production-ready or sale-complete.

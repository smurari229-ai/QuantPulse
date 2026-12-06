# QuantPulse Manual QA Runbook

## Candidate under test

- Branch: `sale-readiness-2026-12-06`
- Latest verified branch head at this report: `5a91c63f92e912b5d85a7fa4dbeb6095d62eb3d3`
- Latest Vercel preview for this exact head: https://quant-pulse-3dc37hek5-earnal-hub.vercel.app (READY)
- Previous application-code candidate: `3bdb12e29cda79b2b4c0b1cf5a1e727ad4f3b19e`; subsequent commits refreshed documentation only.
- PR: https://github.com/smurari229-ai/QuantPulse/pull/3 (Draft; unmerged)
- Production main remains `41f28044021cbb30b86050fef551a19642e7839d`; this work did not change it.

## Automated evidence on the exact candidate

| Check | Result | Evidence |
|---|---|---|
| QuantPulse CI | PASS on latest head `5a91c63f92e912b5d85a7fa4dbeb6095d62eb3d3` | https://github.com/smurari229-ai/QuantPulse/actions/runs/47617439799 |
| Full Dependency Audit + CycloneDX SBOM | PASS on latest head `5a91c63f92e912b5d85a7fa4dbeb6095d62eb3d3` | https://github.com/smurari229-ai/QuantPulse/actions/runs/47617439811 |
| CodeQL JavaScript/TypeScript | PASS on latest head `5a91c63f92e912b5d85a7fa4dbeb6095d62eb3d3` | https://github.com/smurari229-ai/QuantPulse/actions/runs/47617439842 |

CodeQL's JavaScript/TypeScript analysis job and all listed steps completed successfully. CI covers clean lockfile install, TypeScript check, smoke tests, and production build. Dependency Audit installs with `npm ci --ignore-scripts`, audits production and development dependencies, generates a CycloneDX SBOM, and uploads a temporary workflow artifact. SBOM license metadata is an inventory aid, not legal approval.

## Latest preview HTTP checks

- Exact-head preview https://quant-pulse-3dc37hek5-earnal-hub.vercel.app: homepage `/` returned HTTP 200.
- `/api/ai-decision` with GET returned HTTP 405 and `Allow: POST`, as expected for the POST-only route.
- Security headers observed: Content-Security-Policy, Strict-Transport-Security, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, and Permissions-Policy.
- Main JavaScript and stylesheet HTTP 200 checks were previously completed on the earlier preview candidate; they have not been independently rechecked on this exact-head preview.
- `/api/ai-decision` with GET: HTTP 405 and `Allow: POST`, as expected for a POST-only route.
- Response headers observed: Content-Security-Policy, Strict-Transport-Security, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy.
- Gemini advisory default-disabled POST behavior is covered by the automated paper-execution smoke test. No live POST was sent during remote HTTP verification.

## Manual tests — NOT RUN; require a human interactive browser/device

Do not mark these complete from CI or HTTP fetches alone.

- [ ] Desktop Chrome and Firefox: initial render, all 17 navigation views, charts, tables, empty/loading/error states.
- [ ] Android Chrome: narrow and wide viewport; mobile section selector, scrolling, table/chart overflow.
- [ ] Keyboard-only: visible focus, logical tab order, select controls, dialogs, buttons.
- [ ] Accessibility spot check: screen-reader labels/headings/status announcements and color contrast.
- [ ] Browser console/network: CSP violations, failed chunks, uncaught exceptions, unexpected third-party requests.
- [ ] Synthetic/demo labels visible in market and news views.
- [ ] All order actions PAPER-only; live broker adapter fails closed.
- [ ] Kill switch and manual reset safeguards.
- [ ] AI advisory UI says advisory only; API remains disabled by default.
- [ ] Capture dated screenshots and a short walkthrough from this exact candidate.

## Security caveats

The deployed HTTP response showed configured security headers. This is not a complete browser security assessment. Browser CSP behavior, third-party script compatibility, API abuse resistance, authentication/session controls, and client-side behavior remain unverified. The strict `script-src 'self'` CSP blocks Vercel's optional injected `vercel.live` preview feedback script; do not weaken CSP solely to enable that nonessential widget without a security review.

The platform response also included `Access-Control-Allow-Origin: *`. Keep the Gemini endpoint disabled until authentication/abuse controls, rate limits, and spend limits are designed and tested. No live POST request was performed during HTTP verification.

## Remaining access / human gates

- GitHub branch protection for `main`: NOT ENABLED / NOT VERIFIED. The connected integration could not verify the branch-protection endpoint and exposes no branch-protection write action. In GitHub repository Settings → Branches, add a rule for `main`, require pull requests, and require checks `QuantPulse CI`, `Dependency Audit`, and `CodeQL`.
- Manual desktop/mobile/accessibility tests: NOT RUN.
- Legal/IP, contributor ownership, asset redistribution, and dependency-license obligation review: NOT RUN. SBOM is not legal approval.
- Commercial license: NOT SELECTED. Do not add a license until ownership and intended rights are reviewed.
- No release tag, production promotion, or PR merge has been performed.

## Safe handoff

Offer only as an early-stage paper-trading/risk-simulation source-code asset. Do not represent it as live trading, live market data, profitable, regulated, or production-ready multi-tenant SaaS. Keep PR #3 Draft and production main unchanged until the applicable human/legal release gates are resolved.

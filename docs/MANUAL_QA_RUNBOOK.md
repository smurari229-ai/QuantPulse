# QuantPulse Manual QA Runbook

## Candidate under test

- Branch: `sale-readiness-2026-12-06`
- Verified commit: `0679bb1df42e4d9571bae85a9842c5691af5d79d`
- Preview: https://quant-pulse-68edggw1u-earnal-hub.vercel.app
- Production main was not changed by this work.

## Automated evidence on the exact commit

| Check | Result | Evidence |
|---|---|---|
| QuantPulse CI | PASS | https://github.com/smurari229-ai/QuantPulse/actions/runs/47616195477 |
| Full Dependency Audit + CycloneDX SBOM | PASS | https://github.com/smurari229-ai/QuantPulse/actions/runs/47616195495 |
| CodeQL | PASS | https://github.com/smurari229-ai/QuantPulse/actions/runs/47616195456 |
| Vercel preview | READY | https://quant-pulse-68edggw1u-earnal-hub.vercel.app |

CI includes `npm ci`, TypeScript checking, production dependency audit, both smoke-test suites, and production build. The dependency workflow audits development and production dependencies and uploads a CycloneDX SBOM artifact.

## Remote HTTP checks completed

Checked against the preview deployment:
- `/`: HTTP 200; HTML title and metadata correctly describe paper trading/risk simulation and disclose synthetic demo data.
- Main JavaScript bundle: HTTP 200; content type `application/javascript`.
- Main stylesheet: HTTP 200; content type `text/css`.
- `/api/ai-decision` using GET: HTTP 405 with `Allow: POST`, as intended.
- Security response headers observed: Content-Security-Policy, Strict-Transport-Security, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy.
- The Gemini advisory endpoint's default-disabled POST behavior is covered by the automated paper-execution smoke test. A live POST was not issued in this remote HTTP check.

## Manual tests still required

These checks require a real interactive browser/device and must not be marked passed based only on HTTP fetches or CI:
- [ ] Open the preview in desktop Chrome/Firefox and verify initial render, all 17 navigation views, charts, tables, and empty/loading/error states.
- [ ] Open on Android Chrome at narrow and wide viewport widths; verify mobile section selector, scrolling, tables, and chart overflow.
- [ ] Keyboard-only navigation: visible focus, logical tab order, select controls, dialogs, and buttons.
- [ ] Screen-reader/accessibility spot check for labels, headings, status announcements, and color contrast.
- [ ] Browser console/network review for CSP violations, failed chunks, uncaught exceptions, and unexpected third-party requests.
- [ ] Confirm demo/synthetic labels remain visible in market/news views.
- [ ] Confirm all order actions remain PAPER-only and the live broker adapter fails closed.
- [ ] Confirm kill switch behavior and manual reset safeguards.
- [ ] Confirm the AI advisory UI explains that it is advisory only and the API remains disabled by default.
- [ ] Capture dated screenshots and a short walkthrough from this exact candidate.

## Security interpretation and caveats

The configured CSP and security headers were observed in the deployed HTTP response. This is not a complete browser security assessment: CSP violation behavior, third-party script compatibility, API abuse resistance, auth/session controls, and browser-side behavior still require manual review. Vercel adds a preview feedback script from `vercel.live`; the current strict `script-src 'self'` policy does not allow that external script. This may suppress the optional preview feedback widget; it does not affect the bundled application assets. Do not weaken CSP solely to enable a nonessential preview widget without a security review.

The platform response also includes `Access-Control-Allow-Origin: *`. The Gemini endpoint must remain disabled until authentication/abuse controls, rate limits, and spend limits have been reviewed. No live POST request to the AI endpoint was performed.

## Blocked / not completed by remote automation

- GitHub branch protection: NOT ENABLED / NOT VERIFIED. The connected GitHub integration returned HTTP 403 for the branch-protection endpoint and exposes no write action for configuring rules. Repository metadata says the connected identity has admin permission, but the integration itself does not have the required endpoint access. Configure in GitHub repository Settings → Branches → Add branch protection rule for `main`, requiring pull requests and the CI, Dependency Audit, and CodeQL checks.
- Manual interactive desktop/mobile/accessibility testing: NOT RUN by this remote HTTP/build workflow.
- Legal/IP and dependency-license obligation review: NOT RUN; an SBOM is an inventory aid, not legal approval.
- No release tag, production promotion, or PR merge was performed.

## Safe handoff rule

Keep PR #3 as Draft and keep production main unchanged until the manual tests, branch protection, license/IP review, and buyer transfer terms are addressed. Do not represent the application as live trading, live market data, revenue-generating, regulated, or production-ready multi-tenant SaaS.

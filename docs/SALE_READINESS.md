# QuantPulse — Sale Readiness and Known Limitations

Last reviewed: 2026-12-06

## Current candidate and verification

- Repository: https://github.com/smurari229-ai/QuantPulse
- Default branch: `main`
- Last verified production main SHA: `41f28044021cbb30b86050fef551a19642e7839d`
- Sale-readiness branch: `sale-readiness-2026-12-06`
- Latest branch head at this review: `5a91c63f92e912b5d85a7fa4dbeb6095d62eb3d3`
- Previous application-code candidate: `3bdb12e29cda79b2b4c0b1cf5a1e727ad4f3b19e` (subsequent commits were documentation-only)
- PR #3: https://github.com/smurari229-ai/QuantPulse/pull/3 — open, Draft, unmerged.
- Latest Vercel preview for exact latest head: https://quant-pulse-3dc37hek5-earnal-hub.vercel.app — READY.
- No production promotion, main-branch update, release tag, or PR merge was performed.

### Exact candidate automated checks

| Workflow | Result | Run |
|---|---|---|
| QuantPulse CI | PASS on latest head `5a91c63f92e912b5d85a7fa4dbeb6095d62eb3d3` | https://github.com/smurari229-ai/QuantPulse/actions/runs/47617439799 |
| Dependency Audit + CycloneDX SBOM | PASS on latest head `5a91c63f92e912b5d85a7fa4dbeb6095d62eb3d3` | https://github.com/smurari229-ai/QuantPulse/actions/runs/47617439811 |
| CodeQL JavaScript/TypeScript | PASS on latest head `5a91c63f92e912b5d85a7fa4dbeb6095d62eb3d3` | https://github.com/smurari229-ai/QuantPulse/actions/runs/47617439842 |

CodeQL's JavaScript/TypeScript analysis job and all listed steps completed successfully. CI checks lockfile installation, TypeScript, smoke tests, and production build. The dependency workflow installs with `npm ci --ignore-scripts`, audits development and production dependencies, generates a CycloneDX SBOM, and uploads a temporary artifact. The SBOM is an inventory aid; it is not legal review of license obligations.

### Latest preview HTTP evidence

- Exact-head preview https://quant-pulse-3dc37hek5-earnal-hub.vercel.app: homepage HTTP 200.
- `GET /api/ai-decision` returns HTTP 405 with `Allow: POST`, as expected.
- Configured CSP, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, and Permissions-Policy headers were observed.
- Main JavaScript and CSS asset HTTP 200 checks were collected on the earlier preview candidate and have not been independently repeated for this exact-head preview.
- `GET /api/ai-decision` returns HTTP 405 with `Allow: POST`, as expected.
- CSP, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, and Permissions-Policy headers were observed.
- Strict `script-src 'self'` blocks Vercel's optional injected `vercel.live` feedback script. Do not weaken CSP merely to restore that optional preview widget.
- The platform response also included `Access-Control-Allow-Origin: *`. Keep the optional Gemini advisory endpoint disabled until authentication/abuse controls, rate limiting, and spend limits are reviewed and implemented.
- No live POST was sent to the AI endpoint during remote HTTP verification; default-disabled behavior is covered by the automated smoke test.

## Product limitations — must be disclosed

1. Market data is synthetic/demo data, not a live exchange feed.
2. News and event data are illustrative fixtures, not a verified news feed.
3. The live broker adapter is intentionally blocked; no live broker SDK, credentials, network submission, or order routing is included.
4. Application state is primarily client-side/in-memory; durable multi-user persistence, tenant isolation, and complete hosted authentication are not implemented.
5. Optional Gemini advisory is disabled by default unless explicitly enabled with server-side configuration. AI output is advisory, not execution authorization.
6. No paying customers, revenue, user retention, verified performance, or profitability results are claimed.
7. No regulatory, legal, broker, exchange, or financial-services approval is claimed.

## Remaining release gates — not falsely marked complete

### Human interactive QA
- Manual desktop browser test: NOT RUN.
- Manual Android/mobile test: NOT RUN.
- Keyboard and accessibility review: NOT RUN.
- Browser console/network and interactive CSP validation: NOT RUN.
- Dated screenshots and walkthrough from this exact candidate: NOT CAPTURED.
See `docs/MANUAL_QA_RUNBOOK.md` for the test-by-test checklist.

### Source ownership, license, and commercial transfer
- Repository ownership and contributor rights: NOT LEGALLY VERIFIED.
- Third-party dependency license obligations and asset redistribution rights: NOT LEGALLY REVIEWED. SBOM license metadata is not legal approval.
- Commercial license: NOT SELECTED. No LICENSE file is added because doing so without verified ownership and an informed grant of rights would be unsafe.
- IP assignment / asset purchase terms: NOT PREPARED OR LEGALLY REVIEWED.
- Remove/verify secrets and private material in the final buyer package before transfer.
- Do not transfer personal GitHub/Vercel credentials. Rotate any project secrets after a legitimate handover.

### GitHub branch protection
- `main` branch protection: NOT ENABLED / NOT VERIFIED.
- The connected integration could not verify the branch-protection endpoint and exposes no branch-protection write action.
- Manual setting: GitHub repository → Settings → Branches → Add branch protection rule for `main`; require a pull request before merging and require `QuantPulse CI`, `Dependency Audit`, and `CodeQL` checks. Confirm the saved rule afterward.

### Product/operational work
- Keep Gemini advisory disabled on public deployments until production-grade rate limiting, abuse controls, authentication/authorization, and spend limits exist.
- Durable persistence, authentication, tenant isolation, backups, and monitoring are not included; build them only if the buyer's intended product requires hosted multi-user SaaS.
- Create a tagged release only after the applicable human/legal gates are complete.

## Security and maintenance controls added on the sale-readiness branch

- Weekly Dependabot configuration for npm and GitHub Actions.
- CodeQL JavaScript/TypeScript workflow for pull requests, main pushes, schedule, and manual dispatch.
- Full dependency audit workflow with CycloneDX SBOM artifact.
- Gemini advisory API disabled by default; automated smoke test covers default-off behavior.
- SECURITY.md, PR template, release checklist, manual QA runbook, buyer brief, demo script, sale-readiness notes, and asset sale listing.
- Lazy-loaded dashboard views and compact mobile navigation.

These are engineering controls and documentation, not security certification or legal approval.

## Commercial transfer checklist

Before accepting payment or transferring any asset:
- Verify repository ownership and all contributor permissions.
- Review third-party dependency and asset licenses.
- Verify the exact transfer commit and clean buyer package; remove credentials, personal data, and private configuration.
- Agree in writing on source, domains, deployment, account, support, warranty, exclusivity, and liability scope.
- Have an asset purchase/IP assignment or license agreement reviewed by a qualified professional.
- Transfer only agreed assets; never transfer personal account credentials.
- Rotate relevant secrets after handover.

## Release status

**DEVELOPMENT / EARLY-STAGE SOURCE-CODE ASSET — NOT VERIFIED AS PRODUCTION-READY OR SALE-COMPLETE.**

A successful CI run and READY preview are useful technical evidence, but they do not replace manual QA, legal/IP review, branch protection, or buyer due diligence.

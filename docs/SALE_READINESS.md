# Sale Readiness and Known Limitations

Last reviewed: 2026-12-06

## Current verified repository facts

- Default branch: main.
- Latest inspected main commit: 41f28044021cbb30b86050fef551a19642e7839d.
- Latest inspected main GitHub Actions run: completed successfully.
- Vercel project: quant-pulse, linked to smurari229-ai/QuantPulse.
- Latest inspected production deployment: READY, built from main commit 41f28044021cbb30b86050fef551a19642e7839d.
- Draft PR #3 targets main from sale-readiness-2026-12-06. It is open and has not been merged.
- No GitHub Releases were present at the time of the initial review.
- No repository LICENSE file was present at the time of the initial review.
- No package lockfile is present in the inspected sale-readiness branch.
- All eight branches returned by the GitHub branch listing, including main and the sale-readiness branch, reported protected=false. Branch protection is therefore NOT ENABLED according to the available branch listing.

These are point-in-time observations, not a guarantee that future builds or deployments will pass.

## Product limitations that must be disclosed

1. Market data is generated synthetic/demo data, not a live exchange feed.
2. News and event data are illustrative fixtures, not a verified news feed.
3. The live broker adapter is intentionally blocked and contains no live broker SDK, credentials, network submission, or order routing.
4. The application uses client-side/in-memory state; durable multi-user persistence and tenant isolation are not implemented.
5. The optional Gemini advisory endpoint requires a server-side GEMINI_API_KEY. AI output is not an execution authorization.
6. No paying customers, revenue, user retention, verified performance, or profitability results are claimed.
7. No regulatory, legal, or financial-services approval is claimed.

## Security and engineering controls added on sale-readiness branch

- Dependabot weekly update configuration for npm dependencies and GitHub Actions.
- CodeQL JavaScript/TypeScript workflow for main-branch pushes, pull requests, weekly scheduled analysis, and manual dispatch.
- Full npm dependency audit workflow for pull requests targeting main; generates an ephemeral lockfile without running package scripts and audits production plus development dependencies.
- SECURITY.md with safe, private vulnerability-reporting guidance.
- Pull request template covering verification, data provenance, trading safety, deployment impact, and rollback.
- RELEASE_CHECKLIST.md covering source ownership, reproducible builds, security, financial safety, browser verification, and commercial handover.

These files are committed, but the newly introduced workflows must complete their first runs successfully before being counted as verified controls. Workflow configuration is not equivalent to a completed security scan.

## Remaining work before calling this production-ready or sale-complete

- Generate and commit a reproducible package-lock.json using the chosen Node/npm toolchain.
- Run a clean npm ci install, typecheck, smoke tests, production build, and full dependency/security audit from the final sale branch.
- Generate an SBOM and review all dependency licenses.
- Confirm repository ownership, contributor rights, asset redistribution rights, and IP transfer terms.
- Choose a commercial license only after the owner makes an informed decision and obtains appropriate legal advice; do not invent or assume a license.
- Perform manual browser, Android/mobile, keyboard, and accessibility testing.
- Validate CSP and security headers against actual deployed browser behavior.
- Review the public Gemini API route for abuse/rate-limit exposure before enabling the key in a public deployment.
- Verify Vercel environment variables without exposing secret values; remove unused secrets where appropriate.
- Add durable persistence, authentication, tenant isolation, backups, and operational monitoring only if the intended buyer requires a hosted multi-user SaaS.
- Optimize the approximately 505.51 kB minified JavaScript chunk reported by the earlier preview build.
- Capture original screenshots and a short walkthrough from the exact release candidate.
- Enable main-branch protection and require passing checks before allowing direct merges, if repository settings permit.
- Create a tagged release only after all applicable release gates are complete.

## Commercial transfer checklist

- Confirm repository and contributor ownership.
- Review dependency and asset licenses.
- Remove credentials, personal data, and private configuration from the transfer archive.
- Prepare an asset purchase / IP assignment agreement with professional legal review.
- Transfer source code, documentation, deployment instructions, and agreed domain/assets.
- Rotate all secrets after any handover.
- Do not transfer personal GitHub or Vercel account credentials.

## Release status

Current status: **DEVELOPMENT / SOURCE-CODE ASSET — NOT VERIFIED AS PRODUCTION-READY OR SALE-COMPLETE**.

A successful CI run and a READY Vercel deployment do not replace the remaining checks above.

## Initial sale-readiness branch verification (2026-12-06)

- Draft PR: https://github.com/smurari229-ai/QuantPulse/pull/3
- Branch: sale-readiness-2026-12-06
- Commit cc62d2963201dcce2ac361688586e40f2259153d had a successful GitHub Actions run. Steps passed: dependency install, TypeScript check, production dependency audit, engine smoke tests, and production build.
- Vercel preview deployment was READY for commit 5eee75140c4474cacf04f2e251e4837ecdd2cdab.
- The later inspected preview deployment was READY for commit cc62d2963201dcce2ac361688586e40f2259153d.
- Earlier preview URL returned HTTP 200 and served the corrected Paper Trading & Risk Simulation page metadata.
- Production URL returned HTTP 200 but remained on the main-branch version while PR #3 was unmerged.
- Earlier Vercel runtime error aggregation for the inspected 7-day window reported no runtime errors. A 30-minute production runtime-log query returned no matching error/fatal logs.
- Vercel Security Review findings endpoint returned 404 in the earlier connection, so a Vercel Security Review scan was NOT VERIFIED.
- The earlier preview build reported a JavaScript bundle chunk of approximately 505.51 kB minified, slightly above Vite's 500 kB warning threshold.
- Branch listing showed all returned branches with protected=false.

## Current handoff status

PR #3 remains a draft and must not be merged solely because the older CI run passed. New security workflow runs, lockfile generation, dependency and IP review, manual browser/mobile checks, CSP validation, API abuse controls, bundle optimization, and release checklist evidence remain outstanding. Production main and production environment variables have not been changed by this work.

# Sale Readiness and Known Limitations

Last reviewed: 2026-12-06

## Current verified repository facts

- Default branch: main.
- Latest inspected main commit: 41f28044021cbb30b86050fef551a19642e7839d.
- Latest inspected main GitHub Actions run: completed successfully.
- Vercel project: quant-pulse, linked to smurari229-ai/QuantPulse.
- Latest inspected production deployment: READY, built from main commit 41f28044021cbb30b86050fef551a19642e7839d.
- Draft PR #3 targets main from sale-readiness-2026-12-06. It is open and has not been merged; latest inspected head at this report update is 0679bb1df42e4d9571bae85a9842c5691af5d79d.
- No GitHub Releases were present at the time of the initial review.
- No repository LICENSE file was present at the time of the initial review.
- A package-lock.json is committed on the sale-readiness branch; the latest CI run verifies it with npm ci.
- Earlier branch listing showed protected=false for all returned branches. A fresh branch-protection endpoint check returned HTTP 403 for the connected integration; branch protection remains NOT VERIFIED / NOT ENABLED and must be configured in GitHub repository settings.

These are point-in-time observations, not a guarantee that future builds or deployments will pass.

## Product limitations that must be disclosed

1. Market data is generated synthetic/demo data, not a live exchange feed.
2. News and event data are illustrative fixtures, not a verified news feed.
3. The live broker adapter is intentionally blocked and contains no live broker SDK, credentials, network submission, or order routing.
4. The application uses client-side/in-memory state; durable multi-user persistence and tenant isolation are not implemented.
5. The optional Gemini advisory endpoint is disabled by default unless AI_ADVISORY_ENABLED=true and a server-side GEMINI_API_KEY are set. AI output is not an execution authorization.
6. No paying customers, revenue, user retention, verified performance, or profitability results are claimed.
7. No regulatory, legal, or financial-services approval is claimed.

## Security and engineering controls added on sale-readiness branch

- Dependabot weekly update configuration for npm dependencies and GitHub Actions.
- CodeQL JavaScript/TypeScript workflow for main-branch pushes, pull requests, weekly scheduled analysis, and manual dispatch.
- Read-only full npm dependency audit workflow for pull requests targeting main; installs the committed lockfile with npm ci --ignore-scripts, audits production plus development dependencies, generates a CycloneDX SBOM, and uploads it as a 30-day workflow artifact.
- Gemini advisory API is disabled by default unless AI_ADVISORY_ENABLED=true is explicitly set alongside a server-side GEMINI_API_KEY. A smoke test verifies the default-disabled response.
- SECURITY.md with safe, private vulnerability-reporting guidance.
- Pull request template covering verification, data provenance, trading safety, deployment impact, and rollback.
- RELEASE_CHECKLIST.md covering source ownership, reproducible builds, security, financial safety, browser verification, and commercial handover.

These files are committed. On latest PR head 0679bb1df42e4d9571bae85a9842c5691af5d79d, QuantPulse CI passed (run 47616195477), Full Dependency Audit passed and generated/uploaded a CycloneDX SBOM (run 47616195495), and CodeQL passed (run 47616195456). The dependency audit covers production and development dependencies. The SBOM is a 30-day workflow artifact; license metadata is not a legal review of obligations. Workflow success is not a complete security certification.

## Remaining work before calling this production-ready or sale-complete

- Verify CodeQL completes successfully on the latest PR head and retain its exact run URL/SHA as release evidence.
- Run typecheck, smoke tests, production build, and full dependency/security audit from the final sale branch.
- Review the generated SBOM's license metadata and verify the license obligations/redistribution rights with qualified review; attach the SBOM to the final tagged release (the current CI artifact expires after 30 days).
- Confirm repository ownership, contributor rights, asset redistribution rights, and IP transfer terms.
- Choose a commercial license only after the owner makes an informed decision and obtains appropriate legal advice; do not invent or assume a license.
- Perform manual interactive browser, Android/mobile, keyboard, and accessibility testing (NOT RUN by remote HTTP/build checks; see docs/MANUAL_QA_RUNBOOK.md).
- Validate CSP and security headers against actual browser behavior. The configured headers were observed in the deployed preview HTTP response, but CSP violation behavior and interactive browser behavior remain NOT RUN.
- Add a production-grade rate limit/abuse-control layer for the Gemini API route before enabling AI_ADVISORY_ENABLED=true on any public deployment. It is disabled by default and has a smoke test for the default-off behavior.
- Verify Vercel environment variables without exposing secret values; remove unused secrets where appropriate.
- Add durable persistence, authentication, tenant isolation, backups, and operational monitoring only if the intended buyer requires a hosted multi-user SaaS.
- The main JavaScript bundle was reduced from 505.51 kB to 293.85 kB by lazy-loading all 17 dashboard views; verified on Vercel preview commit 9de0df98ca7f84d9472dd36d502b9653b80459ff. Individual view chunks are below 27 kB in that build. The same preview includes compact mobile navigation for all 17 views.
- The UI header/sidebar now use accurate paper-simulator wording instead of unsupported institutional-grade labels.
- Capture original screenshots and a short walkthrough from the exact release candidate.
- Enable main-branch protection and require pull requests plus passing CI, Dependency Audit, and CodeQL checks. The connected GitHub integration cannot access/write branch-protection settings (HTTP 403); configure manually in GitHub Settings → Branches.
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
- The initial preview build reported a 505.51 kB main JavaScript bundle. Lazy-loading all 17 views reduced the main bundle to 292.12 kB on commit 32ede6c1e85def79d618a21506422ae0db8e0ce0; individual view chunks were all below 27 kB in that build.
- Branch listing showed all returned branches with protected=false.

## Latest verification addendum — 2026-12-06

Latest candidate commit: `0679bb1df42e4d9571bae85a9842c5691af5d79d`.

- QuantPulse CI: PASS — https://github.com/smurari229-ai/QuantPulse/actions/runs/47616195477
- Full Dependency Audit + CycloneDX SBOM: PASS — https://github.com/smurari229-ai/QuantPulse/actions/runs/47616195495
- CodeQL: PASS — https://github.com/smurari229-ai/QuantPulse/actions/runs/47616195456
- Vercel preview: READY — https://quant-pulse-68edggw1u-earnal-hub.vercel.app
- Preview HTTP checks: homepage 200, main JS 200, CSS 200, Gemini endpoint GET 405 with Allow: POST.
- Deployed HTTP response includes configured CSP, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, and Permissions-Policy headers. This is a header-presence check, not full browser security validation.
- Added `docs/MANUAL_QA_RUNBOOK.md` documenting exact evidence and uncompleted manual checks.
- Branch protection is NOT ENABLED / NOT VERIFIED. Connected integration receives 403 on branch-protection endpoint and cannot configure it.
- Manual interactive desktop/mobile/accessibility testing, legal/IP review, dependency-license obligation review, and API abuse/rate-limit review remain outstanding.

## Current handoff status

PR #3 remains Draft and unmerged. Production main and production environment variables remain unchanged. Keep Gemini advisory disabled on public deployments until abuse controls and spend limits are implemented. Keep the product described as a synthetic-data paper-trading/risk-simulation source-code asset, not as a live trading service, revenue-generating business, or production-ready multi-tenant SaaS. Do not create a release tag, promote production, or transfer IP/accounts until manual QA, branch protection, legal/IP, and buyer agreement gates are addressed.

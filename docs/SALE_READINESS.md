# Sale Readiness and Known Limitations

Last reviewed: 2026-12-06

## Current verified repository facts

- Default branch: main.
- Latest inspected main commit: 41f28044021cbb30b86050fef551a19642e7839d.
- Latest inspected GitHub Actions run for that commit: completed successfully.
- Vercel project: quant-pulse, linked to smurari229-ai/QuantPulse.
- Latest inspected production deployment: READY, built from main commit 41f28044021cbb30b86050fef551a19642e7839d.
- No open pull requests were present at the time of review.
- No GitHub Releases were present at the time of review.
- No repository LICENSE file was present at the time of review.
- No package lockfile was present in the inspected repository tree.

These are point-in-time observations, not a guarantee that future builds or deployments will pass.

## Product limitations that must be disclosed

1. Market data is generated synthetic/demo data, not a live exchange feed.
2. News and event data are illustrative fixtures, not a verified news feed.
3. The live broker adapter is intentionally blocked and contains no live broker SDK, credentials, network submission, or order routing.
4. The application uses client-side/in-memory state; durable multi-user persistence and tenant isolation are not implemented.
5. The optional Gemini advisory endpoint requires a server-side GEMINI_API_KEY. AI output is not an execution authorization.
6. No paying customers, revenue, user retention, verified performance, or profitability results are claimed.
7. No regulatory, legal, or financial-services approval is claimed.

## Remaining work before calling this production-ready

- Run a fresh clean install, typecheck, smoke tests, production build, and dependency/security audit from the proposed sale branch.
- Add and verify a reproducible package lockfile before switching CI to npm ci.
- Review all dependencies and their licenses; generate a software bill of materials.
- Decide the intended commercial license and obtain legal review of IP ownership and transfer terms.
- Verify all images, fonts, icons, data, and other assets have redistribution rights.
- Perform manual browser, mobile, keyboard, and accessibility testing.
- Review CSP and security headers against actual deployed runtime behavior.
- Verify Vercel environment variables and remove any unused secrets; do not expose secrets in the buyer package.
- Add durable persistence, authentication, tenant isolation, backups, and operational monitoring if the intended buyer expects a multi-user hosted SaaS.
- Capture original screenshots and a short product walkthrough from the real running deployment.
- Create a tagged release only after all release gates are complete.

## Commercial transfer checklist

- Confirm repository and contributor ownership.
- Review dependency and asset licenses.
- Remove credentials, personal data, and private configuration from the transfer archive.
- Prepare an asset purchase / IP assignment agreement with professional legal review.
- Transfer source code, documentation, deployment instructions, and agreed domain/assets.
- Rotate all secrets after any handover.
- Do not transfer personal GitHub or Vercel account credentials.

## Release status

Current status: **DEVELOPMENT ASSET — NOT YET VERIFIED AS PRODUCTION-READY OR SALE-COMPLETE**.

A successful CI run and a READY Vercel deployment do not replace the remaining checks above.

# Security Policy

## Scope

QuantPulse is a research and paper-trading simulation application. It is not a broker or live trading system. Do not submit real credentials, API keys, personal financial information, or live brokerage account details in issues or pull requests.

## Reporting a vulnerability

Please use GitHub's private vulnerability reporting / Security Advisory workflow for this repository if it is enabled. If private reporting is unavailable, contact the repository owner through the GitHub profile and request a private channel. Do not publish exploit details, secrets, or personal data in a public issue.

Include:
- A concise description of the affected component and impact.
- Reproduction steps using synthetic/test data only.
- The affected commit or release, if known.
- A suggested mitigation, if available.

## Response expectations

There is no guaranteed response-time SLA. The maintainer should acknowledge the report, validate it in a safe environment, and coordinate a fix and disclosure timeline with the reporter.

## Safe testing boundaries

- Do not test against real broker accounts, exchanges, or third-party services without authorization.
- Do not attempt to access another user's data.
- Do not use real funds or enable live order routing.
- Do not include credentials or tokens in reports.

## Supported security posture

A passing CI run or a READY deployment is not a security certification. Security review, dependency review, secret handling, browser testing, and operational controls must be evaluated separately before a hosted multi-user launch.

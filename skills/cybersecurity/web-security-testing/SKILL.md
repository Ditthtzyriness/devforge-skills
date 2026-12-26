---
name: web-security-testing
description: Plan authorized, scoped web application security tests and verify remediation. Use for staging assessments and internal audits on assets with explicit permission.
license: MIT
---
# Authorized web security testing

## Preconditions
Obtain written authorization, target allowlist, test window, permitted techniques, rate limits, data-handling rules, emergency contact and stop conditions. If scope is unclear, stop and ask.

## Workflow
1. Confirm exact hostnames, IPs, accounts and excluded systems. Do not expand scope through discovered links or redirects.
2. Establish a low-impact baseline: application behavior, authentication flow, roles, exposed endpoints and security headers.
3. Build a test matrix for access control, input handling, session security, configuration, file handling and business logic.
4. Use test accounts and synthetic data. Prefer passive inspection before active probes.
5. Rate-limit requests and monitor service health. Stop if instability, unexpected data exposure or out-of-scope access occurs.
6. Record reproducible evidence with timestamps and sanitized requests/responses.
7. Validate remediation using the same safe test case and add regression coverage.
8. Deliver an executive summary, technical findings, scope limitations and prioritized fixes.

## Safety boundaries
Testing must remain authorized and non-destructive. Do not bypass payment, exfiltrate data, persist access, evade monitoring, deploy malware or test unrelated public systems. Denial-of-service testing requires separate explicit authorization and a safe plan.

## Reporting
Separate confirmed findings from hypotheses. Include affected asset, preconditions, impact, minimal proof, remediation and retest result. Remove tokens, personal data and session identifiers.

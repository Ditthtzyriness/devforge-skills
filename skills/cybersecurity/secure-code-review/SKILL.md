---
name: secure-code-review
description: Find and prioritize security weaknesses in source code defensively. Use during pull requests, security audits or application hardening.
license: MIT
---
# Secure code review

## Scope
Review code and systems the user owns or is explicitly authorized to assess. Focus on prevention, evidence and remediation.

## Workflow
1. Establish scope, data sensitivity, trust boundaries, deployment context and threat actors.
2. Trace untrusted input through parsing, validation, authorization, business logic, storage and output.
3. Review identity: authentication, session lifecycle, authorization checks, object ownership and privilege boundaries.
4. Check common weakness classes: injection, path traversal, SSRF, XSS, CSRF, insecure deserialization, access-control failures, cryptographic misuse and unsafe file handling.
5. Inspect secrets management, logging, dependency versions, build pipeline and default configuration.
6. Validate findings with safe, minimal evidence in a controlled environment. Do not access real user data or cause disruption.
7. Rate severity using exploitability, preconditions, impact and exposure—not keyword matches alone.
8. Recommend root-cause fixes, regression tests and defense-in-depth controls.

## Finding template
**Title / Severity / Affected component / Preconditions / Evidence / Impact / Remediation / Regression test.**

## Guardrails
Do not provide credential theft, stealth, persistence, destructive payloads or instructions to compromise third-party targets. Never reproduce secrets found in source; report location safely and recommend rotation.

## Verification
Confirm the fix closes the root cause, not only one payload. Add negative tests and verify authorization at the server-side trust boundary.

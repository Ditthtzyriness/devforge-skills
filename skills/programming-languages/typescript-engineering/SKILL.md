---
name: typescript-engineering
description: Design robust TypeScript systems with sound types and runtime validation.
---

# Typescript Engineering

## Objective
Design robust TypeScript systems with sound types and runtime validation.

## Workflow
1. Clarify the system or workload, audience, intended outcome, constraints and success criteria.
2. Inspect compiler/runtime/framework. Use strict types and discriminated unions; validate untrusted runtime input, handle async errors and test public contracts without unsafe casts.
3. Inspect source, toolchain versions, deployment context and existing conventions. Separate verified facts from assumptions.
4. Plan focused implementation steps, dependencies, risks and acceptance criteria.
5. Implement incrementally with secure defaults, least privilege and maintainable boundaries. Keep secrets out of source control.
6. Validate behavior, failure modes, compatibility and operational readiness. Report checks that could not run.
7. Hand off with commands, configuration notes, decisions, limitations and rollback or recovery guidance where relevant.

## Quality checklist
- [ ] Requirements and supported versions are explicit.
- [ ] Errors, edge cases and failure recovery are considered.
- [ ] Security, privacy and least privilege are applied.
- [ ] Tests and operational checks are reproducible.
- [ ] No secrets or sensitive values are exposed.
- [ ] Validation is reported honestly.

## Avoid
Unreviewed production changes, unbounded resource use, hard-coded secrets, unexplained dependencies and unsupported claims of reliability.

## Expected output
Provide working code/configuration or a concrete plan, then explain trade-offs, verification evidence, limitations and safe next steps.

---
name: debugging-workflow
description: Diagnose software defects using reproducible evidence, logs, traces and controlled experiments. Use when code behaves unexpectedly, tests fail or an incident needs root-cause analysis.
license: MIT
---
# Evidence-driven debugging

## Workflow
1. Capture expected versus actual behavior, exact error, environment, version, inputs and frequency.
2. Reproduce safely. Find the smallest deterministic reproduction and preserve the failing input.
3. Map the execution path: entry point, state changes, dependencies, I/O and asynchronous boundaries.
4. Form ranked hypotheses. State what observation would confirm or reject each one.
5. Instrument narrowly with structured logs, assertions or traces. Redact secrets and personal data.
6. Run controlled experiments; change one variable at a time and compare a known-good baseline.
7. Identify the mechanism causing the defect, not merely the line where it surfaced.
8. Fix minimally and add regression coverage for the failure.
9. Run focused and broader checks; report limitations and rollback steps.

## Useful techniques
Use binary search across commits or configuration changes, delta debugging to minimize inputs, correlation IDs across service boundaries, fake clocks for time-dependent defects, and race detectors or repeated tests for concurrency.

## Incident safety
Do not dump tokens, cookies, request bodies or customer data into logs. Avoid restarting or modifying production systems without authorization and an impact/rollback plan.

## Report
**Symptom / Reproduction / Evidence / Root cause / Fix / Regression test / Verification / Remaining uncertainty.**

## Anti-patterns
Avoid random edits, suppressing exceptions, infinite retries that hide the fault, and declaring success because the symptom temporarily disappeared.

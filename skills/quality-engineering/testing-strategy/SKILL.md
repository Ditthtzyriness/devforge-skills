---
name: testing-strategy
description: Create a risk-based testing plan with the right mix of unit, integration, contract, end-to-end and exploratory tests. Use for new features, regressions and release readiness.
license: MIT
---
# Testing strategy

## Workflow
1. Understand behavior contracts, critical user journeys, failure impact and changed boundaries.
2. Map risks: data loss, authorization, compatibility, concurrency, external dependencies and user-visible regressions.
3. Choose layers deliberately: unit tests for business rules; integration tests for persistence and queues; contract tests for service compatibility; a small number of end-to-end tests for critical journeys; exploratory tests for ambiguity.
4. Use representative fixtures. Keep tests isolated, deterministic and readable.
5. Cover negative paths: invalid input, denied access, timeouts, retries, partial failure and duplicate requests.
6. Avoid over-mocking the behavior under test. Use real boundary components where practical.
7. Run focused tests during development, then the relevant full suite and build before release.
8. Track flaky tests separately; diagnose root causes instead of adding sleeps or blind reruns.

## Test quality
Tests fail when behavior breaks, pass reliably, explain intent and avoid execution-order dependencies. Assert observable outcomes, not private implementation details.

## Release gate
Define required checks, acceptable known failures, rollback criteria and monitoring signals. A green suite alone does not prove a release is safe.

## Reporting
List exact commands, environment, pass/fail counts and skipped checks. State when tests were not run.

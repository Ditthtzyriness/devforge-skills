---
name: backend-api-engineering
description: Design, implement and validate reliable HTTP APIs and backend services with clear contracts, authorization and resilience. Use for REST endpoints and service work.
license: MIT
---
# Backend and API engineering

## Workflow
1. Inspect service structure, runtime, routing, middleware, persistence, deployment and API conventions.
2. Define the contract: resources, methods, status codes, validation, pagination, filtering, errors and compatibility.
3. Authenticate the caller, then authorize the requested action against the specific resource. Deny by default.
4. Validate untrusted input at the boundary; enforce size, type and range limits.
5. Keep business rules in cohesive domain/service functions rather than transport handlers.
6. Use transactions for invariants. Design idempotency for retryable writes and prevent duplicate side effects.
7. Apply timeouts, bounded retries with jitter, rate limits and backpressure to dependency calls.
8. Emit structured logs, metrics and traces with correlation IDs; redact secrets and personal data.
9. Document the contract and test success, validation, authorization, concurrency and dependency failure.

## API checklist
Stable error codes; explicit pagination limits and deterministic ordering; no mass assignment of privileged fields; CORS is not authorization; no secrets or stack traces in responses; payload limits; migration plan for breaking changes.

## Verification
Run contract tests, integration tests against realistic dependencies, schema validation and load tests for critical paths. Confirm logs are useful without leaking sensitive data.

## Anti-patterns
Avoid returning 200 for every outcome, trusting client-supplied ownership, unbounded queries, hidden retries and duplicated business logic across routes.

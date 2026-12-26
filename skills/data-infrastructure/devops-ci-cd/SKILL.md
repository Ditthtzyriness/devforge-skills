---
name: devops-ci-cd
description: Build secure, repeatable CI/CD and deployment workflows with controlled permissions, artifact integrity and rollback. Use when setting up or improving delivery pipelines.
license: MIT
---
# DevOps and CI/CD

## Workflow
1. Map source control, build system, environments, deployment targets, secrets, approvals and rollback mechanisms.
2. Define stages: format/lint, static analysis, tests, build, artifact validation, security checks and deployment.
3. Pin action/tool versions where practical and minimize third-party workflow permissions.
4. Use short-lived identity or platform-native secret stores. Never echo secrets or place them in artifacts.
5. Build once and promote the same immutable artifact through environments.
6. Add environment protection, approvals and deployment concurrency controls for production.
7. Use health checks, progressive rollout and explicit rollback or roll-forward procedures.
8. Capture deployment metadata, logs and release provenance.
9. Test the pipeline with a safe non-production deployment and document operational ownership.

## Security
Use least-privilege tokens, read-only permissions by default, protected branches, dependency review, artifact integrity, secret scanning and trusted action sources.

## Reliability
Require reproducible builds, bounded retries, clear failure output, correct caching, migration compatibility and tested rollback.

## Anti-patterns
Do not deploy every branch to production, use mutable untrusted action references, store secrets in repository files or assume a green build proves runtime health.

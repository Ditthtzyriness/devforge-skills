---
name: kubernetes-operations
description: Operate Kubernetes workloads with safe deployment and recovery.
---

# Kubernetes Operations

## Objective
Operate Kubernetes workloads with safe deployment and recovery.

## Workflow
1. Clarify the system or workload, audience, intended outcome, constraints and success criteria.
2. Define resource requests, probes, disruption budgets and rollout strategy. Apply least privilege and network policies. Validate manifests, observe health, test rollback and avoid unapproved cluster-wide changes.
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

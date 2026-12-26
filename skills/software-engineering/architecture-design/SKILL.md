---
name: architecture-design
description: Design and evaluate maintainable software architecture using explicit constraints, boundaries, quality attributes and trade-offs. Use when starting a system, splitting a monolith or reviewing a major technical direction.
license: MIT
metadata:
  author: Ditthtzyriness
  version: "0.1.0"
---

# Architecture design

## Outcome
A design that satisfies known requirements while making trade-offs, risks and operating costs visible.

## Workflow
1. **Discover the system.** Inspect repository structure, entry points, deployment model, dependencies, data stores and existing conventions before proposing a redesign.
2. **Clarify constraints.** Record users, use cases, scale assumptions, latency/availability needs, privacy, compliance, team skills, budget and deadline. Mark unknowns.
3. **Define quality attributes.** Turn vague goals such as “fast” or “scalable” into measurable scenarios and acceptance thresholds.
4. **Map boundaries.** Identify domain responsibilities, data ownership, public interfaces, trust boundaries and failure domains. Prefer cohesive modules.
5. **Compare options.** Evaluate at least two viable approaches against complexity, operability, migration cost, reversibility and lock-in.
6. **Design failure behavior.** Specify timeouts, bounded retries with jitter, idempotency, backpressure, graceful degradation and recovery.
7. **Plan evolution.** Define a thin vertical slice, migration sequence, compatibility strategy and rollback path.
8. **Record decisions.** Write an ADR with context, decision, alternatives, consequences and revisit triggers.

## Deliverables
- Context or component diagram when it clarifies boundaries.
- Key interfaces and data ownership.
- ADRs for consequential decisions.
- Risks, assumptions and measurable acceptance criteria.

## Review checklist
- Does each module own one coherent capability?
- Are dependencies directed and manageable?
- Are network and persistence boundaries explicit?
- Are security and privacy requirements represented?
- Can components be tested and operated through realistic failure modes?
- Is the design simpler than the problem it solves?

## Anti-patterns
Do not introduce microservices, queues, caches, event sourcing or abstractions merely because they are fashionable. Avoid diagrams that omit ownership, failure modes or real interfaces.

## Example
For a small inventory API, begin with a modular monolith and relational database. Define product and stock invariants, transactional update boundaries, authorization rules and API contracts. Split services only when independent scaling, ownership or deployment needs justify the operational cost.

## Verification
Validate the design with a small end-to-end slice, architecture tests where useful, threat modeling and an operational runbook. State which assumptions remain unverified.

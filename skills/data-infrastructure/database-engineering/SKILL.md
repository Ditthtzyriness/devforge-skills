---
name: database-engineering
description: Design and maintain databases with integrity, predictable queries, safe migrations and operational recovery. Use for schema changes, slow queries or data-model decisions.
license: MIT
---
# Database engineering

## Workflow
1. Identify engine/version, schema, data volume, access patterns, consistency needs and backup/restore process.
2. Model entities and invariants before choosing indexes. Define ownership, uniqueness, nullability and deletion semantics.
3. Write representative queries and inspect query plans with realistic cardinality.
4. Add indexes based on measured access patterns; account for write amplification and storage cost.
5. Design migrations for the actual deployment sequence. Prefer expand-migrate-contract for rolling deployments.
6. Backfill in bounded batches with checkpoints, observability and restart safety.
7. Use transactions and appropriate isolation for invariants; understand lock scope and deadlocks.
8. Test rollback or forward-recovery on representative data.
9. Verify backups can be restored; a successful backup job alone does not prove recoverability.

## Safety
Never run destructive production migrations without explicit authorization, verified backup, impact assessment and recovery plan. Parameterize queries; never concatenate untrusted input into SQL. Avoid logging personal data or credentials. Set statement and connection timeouts where appropriate.

## Review checklist
Constraints enforce invariants; indexes match query patterns; migrations are compatible with old and new application versions; pagination is stable; retention and deletion rules are explicit.

## Deliverables
Schema change, migration plan, test evidence, query-plan notes and recovery instructions.

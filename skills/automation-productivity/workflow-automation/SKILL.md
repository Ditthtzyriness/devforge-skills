---
name: workflow-automation
description: Automate repeatable workflows while preserving observability and human control.
---

# Workflow Automation

## Objective
Automate repeatable workflows while preserving observability and human control.

## Workflow
1. Clarify the outcome, stakeholders, scope, context, constraints and success criteria.
2. Map triggers, inputs, permissions and failure impact. Define idempotency, validation, retries, rate limits, audit trail and manual fallback. Require approval for irreversible actions.
3. Inspect relevant records, systems and existing procedures. Distinguish confirmed facts from assumptions and protect confidential information.
4. Plan reversible steps, dependencies, risks, approvals and acceptance criteria.
5. Execute with least privilege, clear ownership and an auditable trail. Pause before irreversible or external actions.
6. Validate results, exceptions, recovery paths and policy constraints. Escalate specialist legal, financial or security decisions when required.
7. Hand off with decisions, evidence, unresolved risks, owners and next steps.

## Quality checklist
- [ ] Scope, roles and approval boundaries are explicit.
- [ ] Inputs and assumptions are documented.
- [ ] Privacy, access controls and data minimization are applied.
- [ ] Failure handling and manual recovery are defined.
- [ ] Risks and uncertainty are communicated clearly.
- [ ] No external action is claimed unless it actually happened.

## Avoid
Exposing credentials or personal data, making unsupported legal/financial assurances, performing destructive actions without approval, and hiding uncertainty.

## Expected output
Provide a usable workflow, model, analysis or plan, with assumptions, validation evidence, limitations and clear next steps.

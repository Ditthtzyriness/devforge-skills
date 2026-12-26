---
name: refactoring-safe
description: Improve code structure while preserving externally observable behavior. Use when simplifying complex modules, reducing duplication, improving naming or preparing code for new features.
license: MIT
---
# Safe refactoring

## Workflow
1. Identify behavior contracts: public APIs, side effects, persistence, ordering, errors and compatibility.
2. Inspect callers and tests. Add characterization tests around undocumented behavior before structural changes.
3. Establish a baseline: focused test results, relevant metrics and current interfaces.
4. Choose one small transformation: extract function, rename, isolate dependency, remove duplication or clarify state ownership.
5. Make the change without mixing unrelated feature work.
6. Run focused tests after each meaningful step and inspect the diff for accidental behavior changes.
7. Repeat only while each step remains understandable and reversible.
8. Remove obsolete code only after proving it is unused and checking compatibility.

## Guardrails
Preserve contracts unless a breaking change is intended. Keep database migrations and deployments compatible across rollout order. Do not change security checks or error handling as incidental cleanup. Avoid abstractions that merely relocate complexity.

## Example
To simplify a large handler, first test current status codes and response shapes. Extract pure validation logic, test it independently, then extract orchestration. Keep the HTTP contract unchanged throughout.

## Verification
Run unit, integration and contract tests appropriate to the boundary. Compare important outputs or metrics before and after. Document intentional behavior changes separately.

## Completion criteria
The code is easier to understand, tests pass, public behavior remains stable and the diff is focused enough to review.

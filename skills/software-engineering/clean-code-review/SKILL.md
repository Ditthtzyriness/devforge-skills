---
name: clean-code-review
description: Review code changes for correctness, security, maintainability and consistency. Use for pull-request review, pre-merge audits or focused code-quality assessment.
license: MIT
---
# Clean code review

## Workflow
1. Read the task, acceptance criteria and diff. Inspect surrounding code and callers; do not review a snippet without context when the repository is available.
2. Establish conventions from nearby files, formatters, linters and tests.
3. Trace changed data and control flow from inputs to side effects. Check nullability, bounds, errors, concurrency and resource lifecycle.
4. Prioritize correctness and security, then data integrity, performance, maintainability and style.
5. For each finding, identify the exact location, triggering condition, impact and concrete fix. Avoid speculative findings.
6. Run focused tests and static checks when available. Never claim a check ran if it did not.
7. Summarize scope, checks performed and remaining risks.

## Finding format
- **Severity:** blocker / high / medium / low.
- **Location:** file and line/range.
- **Condition:** reproducible scenario.
- **Impact:** user, data or operational consequence.
- **Recommendation:** smallest practical correction.

## Inspect carefully
Input validation; authentication versus authorization; secret handling; transaction boundaries; async cancellation and race conditions; API compatibility; migration safety; resource cleanup; unbounded work; tests for success and failure paths.

## Avoid
Do not report formatting preferences as bugs. Do not rewrite the whole change during review. Do not invent vulnerabilities without a credible path and impact. Distinguish confirmed defects from questions and suggestions.

## Final checklist
Every finding is actionable, non-duplicative and tied to changed behavior. State exact test commands and actual outcomes. If no issue is found, say no actionable issue was identified—not that the code is guaranteed bug-free.

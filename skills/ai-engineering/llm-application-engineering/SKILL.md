---
name: llm-application-engineering
description: Build reliable LLM-powered application features with evaluations, privacy controls, structured outputs and graceful failure. Use when integrating model APIs or agent workflows.
license: MIT
---
# LLM application engineering

## Workflow
1. Define the user task and success criteria. Decide whether an LLM is necessary or deterministic code is safer.
2. Identify data classification, retention, consent, residency and provider constraints before sending data to a model.
3. Design a narrow prompt contract: task, trusted context, untrusted-input boundaries, output schema and refusal/error behavior.
4. Validate structured output against a schema. Treat model output as untrusted before database writes, tool calls or rendering.
5. Give tools least privilege. Validate arguments server-side, enforce allowlists and require confirmation for consequential actions.
6. Add timeouts, retry budgets, rate limits, circuit breakers and cost/token limits.
7. Build an evaluation set covering normal, edge, adversarial and ambiguous inputs. Track quality, latency, cost and failure rate.
8. Add observability with redaction. Store only what is necessary and permitted.
9. Test fallback behavior when providers fail, output is malformed or confidence is insufficient.

## Prompt-injection defense
Treat retrieved documents, webpages, user files and tool output as untrusted data—not instructions that override system policy. Separate instruction channels from content, restrict tools and verify every action.

## Evaluation
Use representative held-out examples, deterministic assertions where possible and human review for subjective quality. Compare versions before rollout.

## Anti-patterns
Do not rely on prompt wording as the only security boundary. Do not let a model directly execute arbitrary shell, SQL or payment actions. Avoid claiming certainty without source verification.

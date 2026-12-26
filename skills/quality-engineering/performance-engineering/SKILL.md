---
name: performance-engineering
description: Measure, diagnose and improve latency, throughput, memory, startup time or resource use with reproducible benchmarks. Use for performance requirements or regressions.
license: MIT
---
# Performance engineering

## Workflow
1. Define the metric and user impact: p50/p95/p99 latency, throughput, memory, CPU, startup or bundle size.
2. Establish a representative baseline under documented hardware, data and concurrency conditions.
3. Profile to locate the dominant cost before changing code.
4. Form a hypothesis and change one bottleneck at a time.
5. Benchmark with warm-up, repeated samples and realistic workloads; report variance and environment.
6. Check correctness, fairness and resource trade-offs after optimization.
7. Add regression thresholds only when measurements are stable and meaningful.
8. Monitor telemetry and compare against baseline after rollout.

## Common bottlenecks
N+1 queries, missing indexes, chatty network calls, unbounded concurrency, excessive serialization, large assets, unnecessary renders, blocking I/O and memory retention.

## Guardrails
Do not optimize synthetic microbenchmarks at the expense of real workloads. Avoid caching sensitive data without explicit invalidation and authorization design. Never run load tests against systems without permission.

## Deliverables
Baseline, profile evidence, change, before/after measurements, correctness tests and remaining bottlenecks.

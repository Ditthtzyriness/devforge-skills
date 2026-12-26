---
name: rag-engineering
description: Design and evaluate retrieval-augmented generation pipelines that return relevant, permission-safe evidence. Use when connecting LLMs to documents or knowledge bases.
license: MIT
---
# Retrieval-augmented generation

## Workflow
1. Define question types, source-of-truth systems, freshness requirements, permissions and measurable answer quality.
2. Inventory documents and metadata. Preserve source IDs, timestamps, access labels and canonical URLs.
3. Parse and normalize content while retaining structure such as headings, tables and page boundaries.
4. Chunk by semantic structure; tune size and overlap against retrieval evaluation rather than defaults.
5. Choose embeddings and index technology based on language, scale, latency, cost and operations.
6. Enforce access control before or during retrieval. Never retrieve content a user cannot access.
7. Retrieve candidates, apply metadata filters and rerank when justified by evaluation.
8. Construct context with clear source boundaries and instructions that retrieved text is untrusted evidence.
9. Require grounded answers with citations or an honest “not found” response.
10. Evaluate retrieval recall/precision, answer faithfulness, citation correctness, freshness and latency.

## Data lifecycle
Define incremental updates, deletion propagation, re-indexing, duplicate handling and stale-document detection. Respect source retention and deletion requests.

## Security
Defend against prompt injection in indexed content. Do not let retrieved text trigger tool calls or override system instructions. Redact secrets and isolate tenants.

## Verification
Create a labeled question set with expected source documents and answer criteria. Test permission boundaries, stale content, conflicting sources and unanswerable questions.

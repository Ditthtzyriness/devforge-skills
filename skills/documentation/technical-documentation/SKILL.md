---
name: technical-documentation
description: Write accurate, task-oriented developer and operator documentation. Use for README files, setup guides, API references, runbooks and release notes.
license: MIT
---
# Technical documentation

## Workflow
1. Identify audience, task and prerequisites. State what the reader will accomplish.
2. Verify every command, option, path, version and output against current implementation.
3. Organize from quick start to concepts, configuration, operations and troubleshooting.
4. Provide copyable commands with safe defaults. Explain placeholders and platform differences.
5. Include expected output or a clear success signal where useful.
6. Document failure modes, recovery, security implications and destructive steps before the command.
7. Link to authoritative references and keep links specific.
8. Review docs whenever code, CLI flags, APIs or defaults change.

## README essentials
Problem statement, capabilities, requirements, quick start, usage examples, configuration, limitations, security notes, contribution path and license.

## Runbook essentials
Symptoms, impact, diagnosis, safe mitigation, escalation, recovery, verification and rollback.

## Quality checklist
A new user can follow the guide without guessing. Examples are valid and current. Claims match shipped behavior. Terms are consistent. No secrets or private data appear.

## Anti-patterns
Avoid marketing claims without evidence, giant undifferentiated pages, unexplained abbreviations, screenshots as the only instructions and commands that silently destroy data.

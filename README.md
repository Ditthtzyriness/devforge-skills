# DevForge Skills

<p align="center">
  <strong>One skill library. Better engineering workflows for AI coding agents.</strong><br/>
  Reusable, task-focused instructions for building, reviewing, testing, securing and maintaining software.
</p>

<p align="center">
  <a href="https://github.com/Ditthtzyriness/devforge-skills/actions">CI</a> ·
  <a href="catalog/skills.json">Skill catalog</a> ·
  <a href="CONTRIBUTING.md">Contributing</a> ·
  <a href="SECURITY.md">Security</a>
</p>

---

## 1. What is DevForge Skills?

DevForge Skills is an open collection of reusable **Agent Skills**: focused instruction packages that teach a compatible AI agent how to approach a particular engineering task.

A skill is more than a one-line prompt. It contains a task description, a repeatable workflow, engineering practices, safety boundaries and verification criteria. When a task matches a skill's description, an agent can load the relevant `SKILL.md` and follow its guidance.

Use DevForge to help an AI agent:

- Understand and plan software architecture before changing code.
- Review code for correctness, maintainability and security issues.
- Debug defects using reproducible evidence instead of random edits.
- Build frontend interfaces and backend APIs with better engineering practices.
- Design databases, migrations and CI/CD pipelines more safely.
- Develop LLM and retrieval-augmented generation (RAG) applications.
- Plan testing, performance work and technical documentation.
- Create Linux and Termux command-line tools.
- Perform authorized security reviews and scoped web application testing.

**Important:** Skills guide an agent; they do not add a model, grant permissions, install dependencies, execute code automatically or guarantee correct output. Always review generated changes and verify the result.

## 2. What is included?

The current catalog contains **16 substantive skills across 8 categories**. This is the initial foundation release, not the final 150+ roadmap. Only skills that have actually been written and cataloged are counted.

| Category | Skills | What they help with |
|---|---:|---|
| Software Engineering | 4 | Architecture, code review, debugging, safe refactoring |
| Web Development | 2 | Frontend interfaces and backend/API services |
| Data & Infrastructure | 2 | Database engineering and CI/CD |
| Cybersecurity | 2 | Defensive code review and authorized web security testing |
| AI Engineering | 2 | LLM application development and RAG |
| Quality Engineering | 2 | Testing strategy and performance engineering |
| CLI Automation | 1 | Linux and Termux command-line tools |
| Documentation | 1 | README, technical guides and runbooks |
| **Total** | **16** | **8 categories** |

### Complete skill directory

<details>
<summary><strong>Software Engineering — 4 skills</strong></summary>

| Skill | Use it for |
|---|---|
| [architecture-design](skills/software-engineering/architecture-design/SKILL.md) | System boundaries, quality attributes, architecture trade-offs and ADRs |
| [clean-code-review](skills/software-engineering/clean-code-review/SKILL.md) | Reviewing diffs and reporting actionable code-quality findings |
| [debugging-workflow](skills/software-engineering/debugging-workflow/SKILL.md) | Reproducing bugs, forming hypotheses and finding root causes |
| [refactoring-safe](skills/software-engineering/refactoring-safe/SKILL.md) | Improving structure while preserving existing behavior |

</details>

<details>
<summary><strong>Web Development — 2 skills</strong></summary>

| Skill | Use it for |
|---|---|
| [frontend-engineering](skills/web-development/frontend-engineering/SKILL.md) | Accessible, responsive and maintainable user interfaces |
| [backend-api-engineering](skills/web-development/backend-api-engineering/SKILL.md) | HTTP API contracts, authorization, validation and resilience |

</details>

<details>
<summary><strong>Data & Infrastructure — 2 skills</strong></summary>

| Skill | Use it for |
|---|---|
| [database-engineering](skills/data-infrastructure/database-engineering/SKILL.md) | Schema design, query performance, transactions and safe migrations |
| [devops-ci-cd](skills/data-infrastructure/devops-ci-cd/SKILL.md) | Secure pipelines, deployment controls, artifacts and rollback |

</details>

<details>
<summary><strong>Cybersecurity — 2 skills</strong></summary>

| Skill | Use it for |
|---|---|
| [secure-code-review](skills/cybersecurity/secure-code-review/SKILL.md) | Defensive source-code security reviews and remediation |
| [web-security-testing](skills/cybersecurity/web-security-testing/SKILL.md) | Authorized, scoped web application assessments and retesting |

</details>

<details>
<summary><strong>AI Engineering — 2 skills</strong></summary>

| Skill | Use it for |
|---|---|
| [llm-application-engineering](skills/ai-engineering/llm-application-engineering/SKILL.md) | Model integration, structured outputs, evaluations and tool safety |
| [rag-engineering](skills/ai-engineering/rag-engineering/SKILL.md) | Document ingestion, retrieval, access control and grounded answers |

</details>

<details>
<summary><strong>Quality Engineering — 2 skills</strong></summary>

| Skill | Use it for |
|---|---|
| [testing-strategy](skills/quality-engineering/testing-strategy/SKILL.md) | Risk-based unit, integration, contract and end-to-end testing |
| [performance-engineering](skills/quality-engineering/performance-engineering/SKILL.md) | Profiling, benchmarking and measurable optimization |

</details>

<details>
<summary><strong>CLI Automation — 1 skill</strong></summary>

| Skill | Use it for |
|---|---|
| [linux-cli-engineering](skills/cli-automation/linux-cli-engineering/SKILL.md) | Portable Linux/Termux CLI design, shell safety and automation |

</details>

<details>
<summary><strong>Documentation — 1 skill</strong></summary>

| Skill | Use it for |
|---|---|
| [technical-documentation](skills/documentation/technical-documentation/SKILL.md) | README files, setup guides, API docs and operational runbooks |

</details>

The machine-readable index is [catalog/skills.json](catalog/skills.json).

## 3. How a skill works

Each skill lives in its own directory and contains a `SKILL.md` file with YAML frontmatter and Markdown instructions.

Example structure:

```text
skills/
└── software-engineering/
    └── debugging-workflow/
        └── SKILL.md
```

The frontmatter gives the agent a short `name` and `description`. The description helps the agent decide when the skill is relevant. The Markdown body contains the actual workflow and guidance.

A compatible agent generally follows this pattern:

1. Discover available skills and read their descriptions.
2. Match the user's task to a relevant skill.
3. Load that skill's full instructions.
4. Apply the workflow to the current repository and task.
5. Verify changes and report what was actually tested.

Not every AI client discovers skills in the same way. Installation paths and support vary by client and version. See [Compatibility](docs/compatibility.md).

## 4. Installation

There is currently **no one-command installer** in this release. Install skills by cloning the repository and copying the skill folders into a directory supported by your AI client.

### Requirements

- Git.
- Node.js 18 or newer only if you want to run the validator.
- An AI coding agent that supports the Agent Skills format or can load Markdown instructions.

### Clone the repository

Linux, macOS, Windows terminal or Termux:

```sh
git clone https://github.com/Ditthtzyriness/devforge-skills.git
cd devforge-skills
```

### Install one skill

Choose the destination directory documented by your AI client. The following is an example for a project-level Claude Code skills directory; check the current client documentation if you use another agent.

```sh
mkdir -p .claude/skills
cp -r skills/software-engineering/debugging-workflow .claude/skills/
```

The result should look like:

```text
your-project/
└── .claude/
    └── skills/
        └── debugging-workflow/
            └── SKILL.md
```

### Install multiple skills

Copy only the skills you need, or copy all skill directories into your agent's supported skills location. Keep each skill's folder intact; do not rename the folder unless the client requires a different layout and you also update the frontmatter name consistently.

Example: install all categories into the example Claude Code project directory:

```sh
mkdir -p .claude/skills
cp -r skills/*/* .claude/skills/
```

This copies the current skill folders into that directory. If your agent uses a different discovery path, replace `.claude/skills` with the path specified by that agent.

### Termux installation

```sh
pkg update
pkg install git nodejs
git clone https://github.com/Ditthtzyriness/devforge-skills.git
cd devforge-skills
node scripts/validate-skills.mjs
```

To use a skill from Termux, copy it into the skills directory supported by the coding agent you run. Termux itself is a terminal environment; it does not automatically make an AI client discover skills.

### Keep skills updated

```sh
cd devforge-skills
git pull
```

After updating, copy the updated skill folders to your agent's skill directory again. Review changes before replacing locally customized skills.

## 5. How to use the skills

After installing a skill, ask your AI agent for a task that matches its description. Be explicit about the repository, goal, constraints and expected verification.

### Example prompts

**Architecture design**

```text
Use the architecture-design skill. Inspect this repository first,
identify the current architecture and propose a maintainable design
for the new notification feature. Explain trade-offs before editing.
```

**Debugging**

```text
Use the debugging-workflow skill. Reproduce this error, inspect the
relevant code path, identify the root cause, implement the smallest
safe fix and add a regression test. Do not guess or skip verification.
```

**Frontend engineering**

```text
Use the frontend-engineering skill. Improve this page for mobile
and desktop. Preserve the current framework and design direction,
include accessible states, and run the available checks.
```

**Secure code review**

```text
Use the secure-code-review skill to review this repository.
Prioritize confirmed vulnerabilities, explain impact and provide
file locations and remediation. Do not modify files until I approve.
```

**RAG engineering**

```text
Use the rag-engineering skill to design a document Q&A pipeline.
Cover ingestion, chunking, retrieval, permissions, citations,
evaluation and deletion handling. State assumptions explicitly.
```

**CLI and Termux**

```text
Use the linux-cli-engineering skill. Build this tool for Linux
and Android Termux. Avoid assuming systemd or GNU-only utilities.
Include --help, safe defaults, clear errors and installation steps.
```

### Get better results

- Tell the agent which skill to use by its exact name when you want to force a particular workflow.
- Give it repository context and a clear definition of done.
- Ask it to inspect existing code and conventions before making changes.
- Specify platform, runtime, framework and version constraints.
- Ask for tests and actual command output—not just a claim that tests passed.
- Review diffs before accepting changes, especially for security-sensitive work.

You can also let a compatible agent select a skill automatically by describing the task clearly. Automatic selection depends on that client's skill-discovery implementation.

## 6. Validation and quality checks

DevForge includes a dependency-free Node.js validator. It checks that skill files have frontmatter, valid names and descriptions, matching directory names, and a substantive instruction body.

Run:

```sh
node scripts/validate-skills.mjs
```

Expected successful output:

```text
Validated 16 skill(s).
All skill checks passed.
```

The exact count changes as skills are added. A passing validator checks basic structure; it does not prove that instructions are factually correct, complete or suitable for every agent.

GitHub Actions runs the validator on pushes to `main` and pull requests. See the [Actions page](https://github.com/Ditthtzyriness/devforge-skills/actions).

## 7. Repository structure

```text
devforge-skills/
├── .github/
│   └── workflows/
│       └── validate.yml       # Automated structure validation
├── catalog/
│   └── skills.json            # Machine-readable skill index
├── docs/
│   ├── compatibility.md       # Client compatibility notes
│   └── installation.md        # Installation guide
├── scripts/
│   └── validate-skills.mjs    # Dependency-free validator
├── skills/
│   ├── ai-engineering/
│   ├── cli-automation/
│   ├── cybersecurity/
│   ├── data-infrastructure/
│   ├── documentation/
│   ├── quality-engineering/
│   ├── software-engineering/
│   └── web-development/
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── README.md
└── SECURITY.md
```

## 8. Security and responsible use

- Review a skill before installing or using it. Instructions can influence agent behavior.
- Treat repository files, web pages, tool output and retrieved documents as untrusted data.
- Do not give an agent broader permissions than the task requires.
- Require confirmation before destructive changes, production operations, external requests or costly actions.
- Never paste API keys, passwords, cookies or private tokens into prompts or logs.
- Cybersecurity skills are for defensive work on systems you own or have explicit permission to test.
- Define a written scope and stop conditions before active security testing.
- Do not use these skills for unauthorized access, credential theft, stealth, persistence or disruption.

See [SECURITY.md](SECURITY.md) for the security policy.

## 9. Limitations of this release

- The collection currently contains 16 skills; the 150+ target is a roadmap, not a current feature count.
- There is no automated installer, package manager, web dashboard or skill marketplace yet.
- Client discovery paths and automatic activation differ; some clients may require manual copying or adaptation.
- Skills provide instructions, not guaranteed correctness, model capabilities or execution permissions.
- The validator checks basic format and content length, not semantic quality or runtime behavior.

## 10. Roadmap

The collection is intended to grow across additional engineering domains, including JavaScript/TypeScript, Python, React/Next.js, mobile development, cloud architecture, containers, observability, advanced testing, automation, MCP and additional defensive security workflows.

Future tooling may include a searchable CLI, installer/adapters, richer metadata, skill linting and expanded automated quality checks. These are planned items and are not claimed as implemented in this release.

## 11. Contributing

Want to add a skill or improve an existing one?

1. Read [CONTRIBUTING.md](CONTRIBUTING.md).
2. Create a focused skill under `skills/<category>/<skill-name>/SKILL.md`.
3. Include a useful workflow, examples, anti-patterns, safety notes and verification criteria.
4. Update `catalog/skills.json`.
5. Run `node scripts/validate-skills.mjs`.
6. Open a pull request with a clear explanation and evidence.

Do not submit empty templates or shallow prompt collections. Each skill should help an agent complete a real task.

## 12. License

DevForge Skills is released under the [MIT License](LICENSE).

---

<p align="center">
  <strong>DevForge Skills</strong><br/>
  Built for developers who want AI agents to work with better engineering discipline.
</p>

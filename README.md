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

The current catalog contains **76 substantive skills across 20 categories**. This is the initial foundation release, not the final 150+ roadmap. Only skills that have actually been written and cataloged are counted.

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
| **Total** | **76** | **20 categories** |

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



### Additional all-in-one skill categories

The expanded library now includes these additional domains:

<details>
<summary><strong>Creative Media — 8 skills</strong></summary>

- [video-generation](skills/creative-media/video-generation/SKILL.md) — Plan AI text-to-video and image-to-video workflows with shot continuity and render validation.
- [cinematic-prompting](skills/creative-media/cinematic-prompting/SKILL.md) — Write cinematic prompts using camera grammar, lighting, composition and visual continuity.
- [storyboard-design](skills/creative-media/storyboard-design/SKILL.md) — Convert scripts and concepts into production-ready storyboards and shot lists.
- [video-editing](skills/creative-media/video-editing/SKILL.md) — Plan and review edits for pacing, continuity, clarity and delivery quality.
- [motion-graphics](skills/creative-media/motion-graphics/SKILL.md) — Design purposeful motion graphics, titles and animated explainers.
- [character-consistency](skills/creative-media/character-consistency/SKILL.md) — Maintain recognizable characters across generated images and video scenes.
- [audio-production](skills/creative-media/audio-production/SKILL.md) — Plan dialogue, voice-over, music and sound design for clear media.
- [short-form-content](skills/creative-media/short-form-content/SKILL.md) — Create platform-native vertical videos for Reels, Shorts and TikTok.

</details>

<details>
<summary><strong>Design Product — 6 skills</strong></summary>

- [ui-ux-design](skills/design-product/ui-ux-design/SKILL.md) — Research user needs and design usable end-to-end digital experiences.
- [design-systems](skills/design-product/design-systems/SKILL.md) — Create scalable design systems with tokens, components and governance.
- [brand-identity](skills/design-product/brand-identity/SKILL.md) — Build coherent brand identity systems across touchpoints.
- [graphic-design](skills/design-product/graphic-design/SKILL.md) — Create clear visual communication for editorial, social and marketing assets.
- [accessibility-audit](skills/design-product/accessibility-audit/SKILL.md) — Audit digital products against practical accessibility requirements.
- [prototyping](skills/design-product/prototyping/SKILL.md) — Turn product ideas into testable interactive prototypes.

</details>

<details>
<summary><strong>Business Growth — 7 skills</strong></summary>

- [product-management](skills/business-growth/product-management/SKILL.md) — Manage product discovery, prioritization and delivery around measurable outcomes.
- [market-research](skills/business-growth/market-research/SKILL.md) — Conduct structured market and competitor research with evidence controls.
- [seo-strategy](skills/business-growth/seo-strategy/SKILL.md) — Plan ethical search optimization around intent and useful content.
- [content-strategy](skills/business-growth/content-strategy/SKILL.md) — Build editorial systems aligned with audience needs and business goals.
- [copywriting](skills/business-growth/copywriting/SKILL.md) — Write persuasive, clear copy grounded in audience insight and verifiable claims.
- [sales-enablement](skills/business-growth/sales-enablement/SKILL.md) — Create ethical sales materials and repeatable discovery workflows.
- [customer-support-operations](skills/business-growth/customer-support-operations/SKILL.md) — Design consistent support workflows that resolve customer issues.

</details>

<details>
<summary><strong>Data Analytics — 5 skills</strong></summary>

- [data-analysis](skills/data-analytics/data-analysis/SKILL.md) — Analyze datasets with reproducible methods and decision-focused conclusions.
- [data-visualization](skills/data-analytics/data-visualization/SKILL.md) — Design charts and dashboards that communicate accurate insights.
- [spreadsheet-engineering](skills/data-analytics/spreadsheet-engineering/SKILL.md) — Build reliable spreadsheets for analysis, operations and planning.
- [business-intelligence](skills/data-analytics/business-intelligence/SKILL.md) — Design trusted metrics, semantic layers and decision dashboards.
- [data-engineering](skills/data-analytics/data-engineering/SKILL.md) — Build dependable data pipelines from ingestion to governed datasets.

</details>

<details>
<summary><strong>Mobile Development — 4 skills</strong></summary>

- [android-development](skills/mobile-development/android-development/SKILL.md) — Build maintainable Android applications with lifecycle-aware UX.
- [ios-development](skills/mobile-development/ios-development/SKILL.md) — Build native iOS applications with platform conventions and lifecycle resilience.
- [react-native-development](skills/mobile-development/react-native-development/SKILL.md) — Develop cross-platform React Native apps with reliable native integration.
- [flutter-development](skills/mobile-development/flutter-development/SKILL.md) — Build Flutter applications with maintainable widget architecture.

</details>

<details>
<summary><strong>Cloud Platform — 6 skills</strong></summary>

- [cloud-architecture](skills/cloud-platform/cloud-architecture/SKILL.md) — Design secure, resilient and cost-aware cloud systems.
- [container-engineering](skills/cloud-platform/container-engineering/SKILL.md) — Create secure and reproducible container images and workflows.
- [kubernetes-operations](skills/cloud-platform/kubernetes-operations/SKILL.md) — Operate Kubernetes workloads with safe deployment and recovery.
- [infrastructure-as-code](skills/cloud-platform/infrastructure-as-code/SKILL.md) — Manage infrastructure through reviewable and repeatable code.
- [observability-engineering](skills/cloud-platform/observability-engineering/SKILL.md) — Instrument systems to detect, understand and resolve failures.
- [site-reliability-engineering](skills/cloud-platform/site-reliability-engineering/SKILL.md) — Improve service reliability through measurable operational practices.

</details>

<details>
<summary><strong>Programming Languages — 5 skills</strong></summary>

- [python-engineering](skills/programming-languages/python-engineering/SKILL.md) — Build idiomatic, typed and tested Python applications and packages.
- [typescript-engineering](skills/programming-languages/typescript-engineering/SKILL.md) — Design robust TypeScript systems with sound types and runtime validation.
- [go-engineering](skills/programming-languages/go-engineering/SKILL.md) — Build simple, concurrent and observable Go services and tools.
- [rust-engineering](skills/programming-languages/rust-engineering/SKILL.md) — Develop memory-safe Rust applications with clear ownership and error boundaries.
- [java-engineering](skills/programming-languages/java-engineering/SKILL.md) — Build maintainable Java services with predictable runtime behavior.

</details>

<details>
<summary><strong>Writing Communication — 5 skills</strong></summary>

- [technical-writing](skills/writing-communication/technical-writing/SKILL.md) — Produce accurate documentation for technical and non-technical readers.
- [creative-writing](skills/writing-communication/creative-writing/SKILL.md) — Develop original narrative writing with coherent voice and structure.
- [presentation-design](skills/writing-communication/presentation-design/SKILL.md) — Create persuasive presentations that support a clear audience decision.
- [professional-communication](skills/writing-communication/professional-communication/SKILL.md) — Draft clear workplace messages, emails and stakeholder updates.
- [resume-career](skills/writing-communication/resume-career/SKILL.md) — Improve resumes, portfolios and interview preparation using real evidence.

</details>

<details>
<summary><strong>Education Research — 4 skills</strong></summary>

- [learning-design](skills/education-research/learning-design/SKILL.md) — Design structured learning paths and practice that build durable understanding.
- [research-synthesis](skills/education-research/research-synthesis/SKILL.md) — Synthesize sources into traceable, balanced research briefs.
- [fact-checking](skills/education-research/fact-checking/SKILL.md) — Verify factual claims and identify misleading or unsupported statements.
- [language-learning](skills/education-research/language-learning/SKILL.md) — Create practical language-learning activities with feedback and progression.

</details>

<details>
<summary><strong>Automation Productivity — 4 skills</strong></summary>

- [workflow-automation](skills/automation-productivity/workflow-automation/SKILL.md) — Automate repeatable workflows while preserving observability and human control.
- [project-management](skills/automation-productivity/project-management/SKILL.md) — Plan delivery with clear scope, ownership, dependencies and risk visibility.
- [knowledge-management](skills/automation-productivity/knowledge-management/SKILL.md) — Organize team knowledge so information remains findable and current.
- [no-code-automation](skills/automation-productivity/no-code-automation/SKILL.md) — Design reliable low-code integrations without hidden operational risk.

</details>

<details>
<summary><strong>Finance Operations — 3 skills</strong></summary>

- [financial-modeling](skills/finance-operations/financial-modeling/SKILL.md) — Build transparent scenario models for planning and decision support.
- [budget-planning](skills/finance-operations/budget-planning/SKILL.md) — Create practical budgets and cash-flow plans with explicit assumptions.
- [operations-management](skills/finance-operations/operations-management/SKILL.md) — Improve repeatable business operations and service delivery.

</details>

<details>
<summary><strong>Privacy Governance — 3 skills</strong></summary>

- [privacy-engineering](skills/privacy-governance/privacy-engineering/SKILL.md) — Build privacy protections into product data flows and operations.
- [threat-modeling](skills/privacy-governance/threat-modeling/SKILL.md) — Identify and prioritize security threats before implementation or release.
- [incident-response](skills/privacy-governance/incident-response/SKILL.md) — Coordinate safe, evidence-preserving responses to security or service incidents.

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

DevForge includes a dependency-free Node.js CLI for searching, inspecting, installing, updating, removing and validating skills. Manual copying remains available too.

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

## DevForge CLI

The repository includes a dependency-free CLI (Node.js 18+) to manage the full collection.

```sh
# Run directly from the cloned repository
node bin/devforge.mjs list
node bin/devforge.mjs search video
node bin/devforge.mjs info video-generation

# Install one skill or the complete collection
node bin/devforge.mjs install video-generation --target claude
node bin/devforge.mjs install --all --target agents

# Refresh or remove installed skills
node bin/devforge.mjs update --target claude
node bin/devforge.mjs remove video-generation --target claude

# Validate the bundled collection
node bin/devforge.mjs validate
```

Target aliases: `agents`/`codex` use `.agents/skills`, `claude` uses `.claude/skills`, and `cursor` uses `.cursor/skills`. A custom path can also be supplied. The `update` command overwrites installed copies, so back up local edits first. See [CLI installation and command reference](docs/installation.md).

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

- The collection currently contains 76 skills across 20 categories.
- There is no web dashboard or skill marketplace yet. The CLI is a local skill manager; it does not grant AI clients new capabilities.
- Client discovery paths and automatic activation differ; some clients may require manual copying or adaptation.
- Skills provide instructions, not guaranteed correctness, model capabilities or execution permissions.
- The validator checks basic format and content length, not semantic quality or runtime behavior.

## 10. Roadmap

The collection is intended to grow across additional engineering domains, including JavaScript/TypeScript, Python, React/Next.js, mobile development, cloud architecture, containers, observability, advanced testing, automation, MCP and additional defensive security workflows.

Future tooling may include richer client adapters, a web catalog, skill linting and expanded automated quality checks.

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

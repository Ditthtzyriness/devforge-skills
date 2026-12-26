# Contributing

## Add a skill
1. Choose a focused task with a clear activation condition.
2. Create `skills/<category>/<skill-name>/SKILL.md`.
3. Add YAML frontmatter with required `name` and `description`.
4. Include a workflow, decision points, validation, failure modes and a concrete example.
5. Move lengthy reference material into a local `references/` directory.
6. Run `node scripts/validate-skills.mjs`.
7. Update `catalog/skills.json` and README index.

## Quality bar
A skill must provide actionable steps, inspect evidence before acting, state assumptions, include security and destructive-action considerations, define verification, and avoid generic filler. Cite authoritative references when relevant.

## Pull requests
Describe the user problem, workflow changes, validation performed and known limitations. Do not include secrets, personal data, weaponized exploit details or unrelated generated files.

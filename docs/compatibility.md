# Compatibility

Skills use the portable folder-based Agent Skills convention: each directory contains `SKILL.md` with YAML frontmatter and Markdown instructions.

The format does not define where a client stores skills or how it discovers them. Client behavior can change by version.

- **Claude Code:** consult Anthropic's current skills documentation for discovery and project/user scope.
- **Codex:** consult current Codex documentation for supported skills locations.
- **Gemini CLI:** consult current Gemini CLI documentation for its supported skill or extension mechanism.
- **Other agents:** use a client that supports the Agent Skills folder convention or adapt the instructions manually.

Keep standard `name` and `description` fields intact. Do not assume a vendor-specific path or optional metadata field is universal.

---
name: linux-cli-engineering
description: Create robust Linux and Termux command-line tools and scripts with safe defaults, clear UX and portable behavior. Use for developer tools, installers and operational utilities.
license: MIT
---
# Linux and Termux CLI engineering

## Workflow
1. Inspect target OS, shell, architecture, runtime versions and package manager. Do not assume GNU utilities on Android/Termux.
2. Define commands, flags, defaults, exit codes, output formats and non-interactive behavior.
3. Separate command parsing, domain logic, I/O and configuration.
4. Validate paths, numeric ranges and user input. Quote shell variables and handle filenames containing spaces.
5. Support `--help`, `--version`, clear errors, predictable exit codes and machine-readable output when useful.
6. Keep configuration explicit. Never embed secrets in source; use protected user configuration or OS secret stores when credentials are unavoidable.
7. Make destructive actions opt-in, show the target and provide dry-run where feasible.
8. Handle signals, temporary files, child processes and cleanup safely.
9. Test on the actual target environment, including missing dependencies, permission failures and interrupted execution.

## Portability
Detect capabilities rather than relying only on distro names. Document differences between Termux, Debian-like Linux and macOS. Avoid assuming systemd, GNU sed or root access.

## Security
Avoid `eval`, unsafe command construction and downloading then executing remote scripts without inspection and integrity verification.

## Verification
Run relevant linting, unit tests, CLI smoke tests and a clean-install test on supported environments.

# Installation

DevForge Skills uses the portable folder-based Agent Skills format. Discovery directories vary by client and version; check the current client documentation.

## Manual installation
```sh
git clone https://github.com/Ditthtzyriness/devforge-skills.git
cd devforge-skills
node scripts/validate-skills.mjs
```

Copy complete skill folders—not just their names—into a directory scanned by your agent. Refresh or restart the agent if it caches discovery.

## Linux and Termux
Install Git and Node.js 18 or newer using your platform's package manager. The validator has no third-party runtime dependencies.

Termux:
```sh
pkg update
pkg install git nodejs
git clone https://github.com/Ditthtzyriness/devforge-skills.git
cd devforge-skills
node scripts/validate-skills.mjs
```

Read each skill before installing it. Review bundled scripts separately. Never blindly execute unknown scripts with elevated privileges.

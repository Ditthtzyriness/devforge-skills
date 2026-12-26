#!/usr/bin/env node
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../skills/", import.meta.url));
const repoRoot = fileURLToPath(new URL("../", import.meta.url));
const errors = [];
let count = 0;

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.name === "SKILL.md") await validate(full);
  }
}
async function validate(file) {
  count++;
  const rel = relative(repoRoot, file);
  const text = await readFile(file, "utf8");
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!match) return errors.push(`${rel}: missing YAML frontmatter`);
  const front = match[1];
  const name = front.match(/^name:\s*([a-z0-9-]+)\s*$/m)?.[1];
  const description = front.match(/^description:\s*(.+)$/m)?.[1]?.trim();
  if (!name || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || name.length > 64)
    errors.push(`${rel}: invalid or missing name`);
  if (!description || description.length > 1024)
    errors.push(`${rel}: invalid or missing description`);
  if (name && name !== file.split("/").at(-2))
    errors.push(`${rel}: name must match parent directory`);
  if (text.slice(match[0].length).trim().length < 300)
    errors.push(`${rel}: body too short; add actionable workflow guidance`);
}
try {
  await walk(root);
} catch (error) {
  console.error(`Unable to scan skills: ${error.message}`);
  process.exit(2);
}
console.log(`Validated ${count} skill(s).`);
if (errors.length) {
  errors.forEach(error => console.error(`✗ ${error}`));
  process.exit(1);
}
console.log("All skill checks passed.");

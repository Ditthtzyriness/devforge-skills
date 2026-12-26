import { access, cp, mkdir, readFile, readdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const catalogFile = path.join(root, "catalog", "skills.json");
const skillsRoot = path.join(root, "skills");
const aliases = { agents: ".agents/skills", codex: ".agents/skills", claude: ".claude/skills", cursor: ".cursor/skills" };
export async function loadCatalog() {
  const data = JSON.parse(await readFile(catalogFile, "utf8"));
  if (!Array.isArray(data.skills)) throw new Error("Invalid skills catalog.");
  return data;
}
export function resolveTarget(target, cwd = process.cwd()) {
  if (!target) throw new Error("Missing --target.");
  return path.resolve(cwd, aliases[target.toLowerCase()] || target);
}
export async function listSkills(options = {}) {
  const data = await loadCatalog();
  return data.skills.filter(item => !options.category || item.category === options.category);
}
export async function searchSkills(query) {
  const term = String(query || "").trim().toLowerCase();
  if (!term) throw new Error("Provide a search query.");
  return (await listSkills()).filter(item => (item.name + " " + item.category + " " + item.description).toLowerCase().includes(term));
}
export async function getSkill(name) {
  const item = (await listSkills()).find(skill => skill.name === name);
  if (!item) throw new Error("Skill not found: " + name);
  return item;
}
function sourceFor(skill) {
  const file = path.resolve(root, skill.path);
  if (!file.startsWith(skillsRoot + path.sep)) throw new Error("Unsafe catalog path: " + skill.name);
  return path.dirname(file);
}
export async function installSkills(names, target, options = {}) {
  const catalog = await loadCatalog();
  const chosen = names.includes("--all") ? catalog.skills : await Promise.all(names.map(getSkill));
  if (!chosen.length) throw new Error("No skills selected.");
  const dest = resolveTarget(target);
  await mkdir(dest, { recursive: true });
  const installed = [];
  for (const skill of chosen) {
    const out = path.join(dest, skill.name);
    if (!out.startsWith(dest + path.sep)) throw new Error("Invalid install destination.");
    try {
      await access(out);
      if (!options.force) throw new Error(skill.name + " already exists. Use --force or update.");
    } catch (error) { if (error.code !== "ENOENT") throw error; }
    if (options.force) await rm(out, { recursive: true, force: true });
    await cp(sourceFor(skill), out, { recursive: true, errorOnExist: true, force: false });
    installed.push(skill.name);
  }
  return { destination: dest, installed };
}
export async function removeSkills(names, target) {
  const catalog = await loadCatalog();
  const chosen = names.includes("--all") ? catalog.skills : await Promise.all(names.map(getSkill));
  const dest = resolveTarget(target);
  const removed = [];
  for (const skill of chosen) {
    const out = path.join(dest, skill.name);
    if (!out.startsWith(dest + path.sep)) throw new Error("Invalid removal destination.");
    await rm(out, { recursive: true, force: true });
    removed.push(skill.name);
  }
  return { destination: dest, removed };
}
export async function validateCollection() {
  const catalog = await loadCatalog(), errors = [], indexed = new Set(catalog.skills.map(item => item.path));
  let count = 0;
  for (const skill of catalog.skills) {
    count++;
    const file = path.resolve(root, skill.path);
    if (!file.startsWith(skillsRoot + path.sep)) { errors.push(skill.name + ": unsafe path"); continue; }
    try {
      const body = await readFile(file, "utf8");
      const front = body.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
      const name = front && front[1].match(/^name:\s*([a-z0-9-]+)\s*$/m);
      const desc = front && front[1].match(/^description:\s*(.+)$/m);
      if (!front) errors.push(skill.name + ": missing frontmatter");
      if (!name || name[1] !== skill.name) errors.push(skill.name + ": frontmatter name mismatch");
      if (!desc || desc[1].trim().length > 1024) errors.push(skill.name + ": invalid description");
      if (body.slice(front ? front[0].length : 0).trim().length < 300) errors.push(skill.name + ": body too short");
    } catch { errors.push(skill.name + ": missing file " + skill.path); }
  }
  if (indexed.size !== catalog.skills.length) errors.push("duplicate paths in catalog");
  if (catalog.skillCount !== catalog.skills.length) errors.push("skillCount does not match catalog");
  const actual = [];
  async function walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) await walk(full);
      else if (entry.name === "SKILL.md") actual.push(path.relative(root, full).split(path.sep).join("/"));
    }
  }
  await walk(skillsRoot);
  for (const file of actual) if (!indexed.has(file)) errors.push(file + ": not indexed in catalog");
  return { count, errors };
}

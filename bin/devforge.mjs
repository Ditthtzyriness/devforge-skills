#!/usr/bin/env node
import { getSkill, installSkills, listSkills, loadCatalog, removeSkills, searchSkills, validateCollection } from "../lib/skills.mjs";
const version = "0.3.0";
const help = [
"DevForge CLI v" + version, "Manage the DevForge Agent Skills collection.", "",
"Usage:",
"  devforge list [--category <name>] [--json]",
"  devforge search <query>",
"  devforge info <skill-name>",
"  devforge install <skill-name|--all> --target <agents|claude|cursor|path> [--force]",
"  devforge update --target <agents|claude|cursor|path>",
"  devforge remove <skill-name|--all> --target <agents|claude|cursor|path>",
"  devforge validate", "  devforge categories", "  devforge --version", "",
"Aliases: agents/codex=.agents/skills, claude=.claude/skills, cursor=.cursor/skills.",
"Custom target paths are resolved from the current working directory.", "",
"Examples:",
"  devforge search video",
"  devforge install video-generation --target claude",
"  devforge install --all --target agents",
"  devforge update --target claude",
"  devforge validate"
].join("\n");
function option(args, key) {
  const i = args.indexOf(key);
  if (i < 0) return undefined;
  if (!args[i + 1] || args[i + 1].startsWith("--")) throw new Error(key + " requires a value.");
  return args[i + 1];
}
function positional(args) {
  return args.filter((value, i) => (value === "--all" || !value.startsWith("--")) && args[i - 1] !== "--target" && args[i - 1] !== "--category");
}
function show(items) {
  if (!items.length) { console.log("No matching skills found."); return; }
  for (const item of items) console.log("- " + item.name + " [" + item.category + "]\n  " + item.description);
  console.log("\n" + items.length + " skill(s)");
}
async function main() {
  const args = process.argv.slice(2), command = args.shift() || "help";
  if (["help", "--help", "-h"].includes(command)) return console.log(help);
  if (["--version", "-v"].includes(command)) return console.log(version);
  if (command === "list") {
    const items = await listSkills({ category: option(args, "--category") });
    return args.includes("--json") ? console.log(JSON.stringify(items, null, 2)) : show(items);
  }
  if (command === "categories") {
    const data = await loadCatalog();
    for (const category of data.categories) console.log(category + ": " + data.skills.filter(item => item.category === category).length);
    return console.log("\n" + data.skills.length + " skills across " + data.categories.length + " categories");
  }
  if (command === "search") return show(await searchSkills(args.filter(x => !x.startsWith("--")).join(" ")));
  if (command === "info") {
    const name = positional(args)[0];
    if (!name) throw new Error("Usage: devforge info <skill-name>");
    const item = await getSkill(name);
    return console.log(item.name + "\nCategory: " + item.category + "\nDescription: " + item.description + "\nSource: " + item.path);
  }
  if (command === "validate") {
    const result = await validateCollection();
    console.log("Validated " + result.count + " skill(s).");
    if (result.errors.length) { result.errors.forEach(x => console.error("✗ " + x)); process.exitCode = 1; }
    else console.log("All skill checks passed.");
    return;
  }
  if (["install", "update", "remove"].includes(command)) {
    const target = option(args, "--target");
    if (!target) throw new Error(command + " requires --target.");
    const names = command === "update" ? ["--all"] : positional(args);
    if (!names.length) throw new Error("Specify a skill name or --all.");
    if (command === "remove") {
      const result = await removeSkills(names, target);
      return console.log("Removed " + result.removed.length + " skill(s) from " + result.destination);
    }
    const result = await installSkills(names, target, { force: command === "update" || args.includes("--force") });
    console.log((command === "update" ? "Updated " : "Installed ") + result.installed.length + " skill(s) in " + result.destination);
    result.installed.forEach(name => console.log("  ✓ " + name));
    return;
  }
  throw new Error("Unknown command: " + command + "\n\n" + help);
}
main().catch(error => { console.error("Error: " + error.message); process.exitCode = 1; });

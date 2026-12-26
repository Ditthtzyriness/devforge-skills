import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { getSkill, installSkills, listSkills, removeSkills, resolveTarget, searchSkills, validateCollection } from "../lib/skills.mjs";
test("catalog contains 76 unique skills", async () => {
  const skills = await listSkills();
  assert.equal(skills.length, 76);
  assert.equal(new Set(skills.map(x => x.name)).size, 76);
});
test("search finds video skills", async () => assert.ok((await searchSkills("video")).some(x => x.name === "video-generation")));
test("unknown skill is rejected", async () => assert.rejects(() => getSkill("unknown-skill"), /Skill not found/));
test("target aliases resolve", () => {
  assert.equal(resolveTarget("claude", "/tmp/project"), path.join("/tmp/project", ".claude/skills"));
  assert.equal(resolveTarget("agents", "/tmp/project"), path.join("/tmp/project", ".agents/skills"));
});
test("install prevents overwrite unless forced and remove works", async () => {
  const cwd = await mkdtemp(path.join(os.tmpdir(), "devforge-"));
  const old = process.cwd();
  try {
    process.chdir(cwd);
    const target = path.join(cwd, "skills");
    await installSkills(["video-generation"], target);
    assert.match(await readFile(path.join(target, "video-generation", "SKILL.md"), "utf8"), /video-generation/);
    await assert.rejects(() => installSkills(["video-generation"], target), /already exists/);
    await installSkills(["video-generation"], target, { force: true });
    assert.deepEqual((await removeSkills(["video-generation"], target)).removed, ["video-generation"]);
  } finally { process.chdir(old); await rm(cwd, { recursive: true, force: true }); }
});
test("collection validates", async () => {
  const result = await validateCollection();
  assert.equal(result.count, 76);
  assert.deepEqual(result.errors, []);
});

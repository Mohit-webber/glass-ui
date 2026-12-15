#!/usr/bin/env node
// Glass — Cross-AI Runtime Installer (zero deps, Node 18+)
// Usage: node scripts/install.mjs --target antigravity|claude|cursor|agents|all [--global] [--cwd <dir>] [--dry-run]

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

// [1] Skill metadata & CLI flags
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const NAME = "glass";
const argv = process.argv.slice(2);
const flag = (k, def) => (argv.includes(k) ? argv[argv.indexOf(k) + 1] : def);
const target = (flag("--target", "agents") || "agents").toLowerCase();
const isGlobal = argv.includes("--global") || argv.includes("-g");
const dryRun = argv.includes("--dry-run");
const cwd = path.resolve(flag("--cwd", process.cwd()));

// [2] Target agent directory map
const home = os.homedir();
const destMap = {
  antigravity: isGlobal ? path.join(home, ".gemini", "config", "skills", NAME) : path.join(cwd, ".agents", "skills", NAME),
  claude: path.join(isGlobal ? home : cwd, ".claude", "skills", NAME),
  cursor: path.join(isGlobal ? home : cwd, ".cursor", "skills", NAME),
  agents: path.join(isGlobal ? home : cwd, ".agents", "skills", NAME)
};
const dests = target === "all" ? [...new Set(Object.values(destMap))] : destMap[target] ? [destMap[target]] : null;
if (!dests) { console.error(JSON.stringify({ ok: false, error: `Unknown --target "${target}"` })); process.exit(1); }

// [3] Copy only lean runtime files (SKILL.md, references/*.md, audit scripts)
const files = [
  "SKILL.md", "scripts/audit-static.mjs", "scripts/audit-dom.mjs", "scripts/fetch-media.mjs",
  ...fs.readdirSync(path.join(ROOT, "references")).filter((f) => f.endsWith(".md")).sort().map((f) => path.join("references", f))
];
if (!dryRun) {
  for (const d of dests) {
    for (const rel of files) {
      const dst = path.join(d, rel);
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.copyFileSync(path.join(ROOT, rel), dst);
    }
  }
}
console.log(JSON.stringify({ ok: true, skill: NAME, dryRun, fileCount: files.length, installedTo: dests }, null, 2));

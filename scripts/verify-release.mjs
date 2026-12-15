#!/usr/bin/env node
// Glass — Automated Release Verification Suite (zero deps, Node 18+)

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const run = (rel, args = []) => JSON.parse(execFileSync(process.execPath, [path.join(ROOT, rel), ...args], { encoding: "utf8", timeout: 15000 }));

// [1] Validate frontmatter, reference links, dist/PROMPT_LITE.md, dist/GLASS_FULL.md & token budgets
const build = run("scripts/build-lite.mjs");
assert.equal(build.ok, true);
assert.ok(fs.existsSync(path.join(ROOT, "dist", "PROMPT_LITE.md")));
assert.ok(fs.existsSync(path.join(ROOT, "dist", "GLASS_FULL.md")));

// [2] Enforce zero external dependencies across core scripts
for (const rel of ["scripts/audit-static.mjs", "scripts/fetch-media.mjs", "scripts/build-lite.mjs", "scripts/install.mjs", "scripts/verify-release.mjs"]) {
  for (const m of fs.readFileSync(path.join(ROOT, rel), "utf8").matchAll(/^\s*import\s+[^'"]+from\s+['"]([^'"]+)['"]/gm)) {
    assert.ok(m[1].startsWith("node:"), `${rel} imports external package: ${m[1]}`);
  }
}

// [3] Verify static audit detection, DOM graceful skip & cross-AI install
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "glass-verify-"));
try {
  const slop = path.join(tmp, "slop.tsx");
  fs.writeFileSync(slop, `import * as THREE from 'three';\nexport default () => <div className="from-indigo-500 to-purple-600 border shadow-2xl backdrop-blur-lg transition-all duration-700 ease-in rounded-sm rounded-md rounded-lg rounded-xl rounded-2xl"><h1>✨ Seamlessly unlock the power</h1><table><tbody><tr><td>100</td></tr></tbody></table></div>;\n`);
  const slopRes = run("scripts/audit-static.mjs", [slop]);
  assert.ok(slopRes.totalFindings >= 10 && slopRes.findings["sensory-gate-check"] && slopRes.findings["cue-stacking"] && slopRes.findings["transition-all"]);

  const clean = path.join(tmp, "clean.html");
  fs.writeFileSync(clean, `<!doctype html><html lang="en"><head><style>body{margin:0;color:#111;background:#fff}.box{display:flex;border:1px solid #ddd;border-radius:6px}@media (prefers-reduced-motion:reduce){*{transition:none}}</style></head><body><main class="box"><h1>Ledger</h1><table style="font-variant-numeric:tabular-nums"><tbody><tr><td>$100</td></tr></tbody></table></main></body></html>`);
  const cleanRes = run("scripts/audit-static.mjs", [clean]);
  assert.equal(cleanRes.totalFindings, 0);
  assert.deepEqual(cleanRes.stack, []);

  const domRes = run("scripts/audit-dom.mjs", ["http://127.0.0.1:59998"]);
  assert.equal(domRes.status, "skipped");

  const proj = path.join(tmp, "proj");
  fs.mkdirSync(proj, { recursive: true });
  const inst = run("scripts/install.mjs", ["--target", "all", "--cwd", proj]);
  assert.equal(inst.installedTo.length, 3);
  for (const d of inst.installedTo) {
    assert.ok(fs.existsSync(path.join(d, "SKILL.md")));
    assert.equal(fs.readdirSync(path.join(d, "references")).filter((f) => f.endsWith(".md")).length, 10);
  }

  const mediaHelp = run("scripts/fetch-media.mjs", ["--help"]);
  assert.ok(Array.isArray(mediaHelp.providers) && mediaHelp.providers.length === 3);

  console.log(JSON.stringify({
    ok: true,
    suite: "glass-v1.7.0-release",
    results: { budgets: build.budgets, zeroExternalDeps: "PASS", staticAudit: { slopHits: slopRes.totalFindings, cleanHits: 0 }, domFallback: domRes.reason, mediaFetcher: "PASS", crossAiInstall: { targets: 3, files: inst.fileCount } }
  }, null, 2));
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}

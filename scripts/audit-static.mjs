#!/usr/bin/env node
// Glass — Tier 0 Static Forensic Audit (zero external deps, Node 18+)
// Usage: node scripts/audit-static.mjs [target-dir-or-file]

import fs from "node:fs";
import path from "node:path";

// [1] Scan boundaries & objective slop/physics patterns
const IGNORE = new Set(["node_modules", ".git", ".next", ".nuxt", ".svelte-kit", ".astro", "dist", "build", "out", "coverage", ".turbo", ".cache", ".vercel", "vendor"]);
const EXTS = new Set([".html", ".htm", ".css", ".scss", ".sass", ".js", ".jsx", ".ts", ".tsx", ".mjs", ".vue", ".svelte", ".astro", ".mdx"]);
const CLICHE_RE = /\b(seamlessly|elevate your|empower your|unlock the power|next-gen|supercharge your|game-changing|revolutionize your|cutting-edge solutions?|solutions for your business|crafted with passion|jane doe|john doe|lorem ipsum)\b/gi;
const EMOJI_RE = /[✨🚀🔥⚡💡]/;
const SENSORY_RE = /(from\s+['"](?:three|@react-three\/[^'"]+)['"]|getContext\(\s*['"]webgl2?['"]\s*\)|new\s+(?:window\.)?(?:webkit)?AudioContext\b)/;

// [2] Recursive file walker (skips build artifacts, symlinks, minified & >512KB files)
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isSymbolicLink()) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!IGNORE.has(e.name)) walk(p, out); }
    else if (e.isFile() && EXTS.has(path.extname(e.name).toLowerCase()) && !/\.min\.(?:js|css)$/.test(e.name)) {
      if (fs.statSync(p).size <= 512 * 1024) out.push(p);
    }
  }
  return out;
}

// [3] Stack auto-detector (guides optional stack reference loading)
function detectStack(root, files) {
  const s = new Set();
  const pkgFile = path.join(root, "package.json");
  if (fs.existsSync(pkgFile)) {
    try {
      const p = JSON.parse(fs.readFileSync(pkgFile, "utf8"));
      const d = { ...p.dependencies, ...p.devDependencies };
      if (d.tailwindcss || d["@tailwindcss/vite"] || d["@tailwindcss/postcss"]) s.add("tailwind");
      if (d.react || d["react-dom"]) s.add("react");
      if (d.next) s.add("next");
      if (d.vite) s.add("vite");
      if (d["framer-motion"] || d.motion) s.add("motion");
      if (d.gsap) s.add("gsap");
    } catch {}
  }
  if (files.some((f) => /\.[jt]sx$/.test(f))) s.add("react");
  if (fs.existsSync(path.join(root, "tailwind.config.js")) || fs.existsSync(path.join(root, "tailwind.config.ts"))) s.add("tailwind");
  return [...s];
}

// [4] Compact finding recorder (caps to 3 samples/rule to keep output <= 600 tokens)
const hit = (map, id, sev, loc, note) => {
  const b = (map[id] ??= { sev, count: 0, samples: [] });
  b.count++;
  if (b.samples.length < 3) b.samples.push(note ? `${loc} (${note})` : loc);
};

// [5] Main static audit runner
const root = path.resolve(process.argv[2] || ".");
if (!fs.existsSync(root)) { console.log(JSON.stringify({ status: "error", message: `Path not found: ${root}` })); process.exit(1); }

const isFile = fs.statSync(root).isFile();
const files = isFile ? [root] : walk(root);
const base = isFile ? path.dirname(root) : root;
const stack = detectStack(base, files);

const hits = {}, radii = new Set(), fonts = new Set();
let hasMotion = false, hasReduced = false, hasTw = false;

for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  const rel = path.relative(base, file).replace(/\\/g, "/");

  if (/\b(?:prefers-reduced-motion|motion-reduce:|useReducedMotion)\b/.test(text)) hasReduced = true;
  if (/\b(?:transition-|animate-)|@keyframes|\btransition\s*:/.test(text)) hasMotion = true;
  if (/@tailwind\b|@import\s+['"]tailwindcss['"]|class(?:Name)?\s*=\s*["'`][^"'`]*\b(?:px-\d|py-\d|gap-\d|bg-[a-z]+-\d{2,3}|text-[a-z]+-\d{2,3}|rounded-(?:sm|md|lg|xl|2xl))\b/.test(text)) hasTw = true;

  // File-level checks: table tabular-nums, unhyphenated justify, multi-line CSS cue stacking, font declarations
  if (/<table\b|<tbody\b/i.test(text) && !/\btabular-nums\b/.test(text)) hit(hits, "missing-tabular-nums", "warn", rel, "table lacks tabular-nums");
  if (/text-align\s*:\s*justify\b/i.test(text) && !/hyphens\s*:\s*auto\b/i.test(text)) hit(hits, "justify-no-hyphens", "warn", rel, "justify without hyphens:auto");
  for (const b of text.matchAll(/\{([^{}]{10,800})\}/g)) {
    if (/\bborder\s*:/.test(b[1]) && /\bbox-shadow\s*:/.test(b[1]) && /\bbackdrop-filter\s*:\s*blur/i.test(b[1])) {
      hit(hits, "cue-stacking", "high", `${rel}:${text.slice(0, b.index).split(/\r?\n/).length}`, "css border+shadow+blur");
    }
  }
  for (const m of text.matchAll(/fonts\.googleapis\.com\/css2?\?[^"'`\s)]+/g)) {
    for (const f of m[0].matchAll(/family=([A-Za-z0-9+_ -]+)/g)) {
      const n = f[1].split(":")[0].replace(/\+/g, " ").trim();
      if (n && !/mono|code|courier/i.test(n)) fonts.add(n);
    }
  }
  for (const m of text.matchAll(/import\s*\{([^}]+)\}\s*from\s*['"]next\/font\/google['"]|@font-face\s*\{[^}]*font-family\s*:\s*['"]?([^'";}\n]+)/gi)) {
    const raw = (m[1] || m[2] || "").split(",").map((x) => x.trim().split(/\s+as\s+/)[0]);
    raw.filter((n) => n && !/mono|code/i.test(n)).forEach((n) => fonts.add(n));
  }

  // Line-level checks: motion physics, Tailwind cue stacking, gradients, radii, copy & sensory gates
  text.split(/\r?\n/).forEach((line, idx) => {
    const loc = `${rel}:${idx + 1}`;
    if (/\btransition-all\b|transition\s*:\s*all\b/i.test(line)) hit(hits, "transition-all", "high", loc);
    if (/\bease-in\b(?!-out)/.test(line)) hit(hits, "ease-in-ui", "warn", loc);
    if (/\bduration-(?:500|700|1000)\b/.test(line) || /transition[^;]*\b(?:[5-9]\d{2}ms|[1-9](?:\.\d+)?s)\b/i.test(line)) hit(hits, "slow-ui-motion", "warn", loc);

    const bdr = /\bborder(?:-\w+)?\b/.test(line) && !/\bborder-(?:0|none)\b/.test(line);
    if (bdr && (/\bshadow-(?:lg|xl|2xl)\b/.test(line) && /\bbackdrop-blur/.test(line) || /\bshadow-(?:xl|2xl)\b/.test(line) && /\bbg-(?:gradient|linear)-to-/.test(line))) {
      hit(hits, "cue-stacking", "high", loc, "border+shadow+blur/gradient");
    }
    if (/box-shadow\s*:(?!.*inset)[^;]*rgba\(\s*255\s*,\s*255\s*,\s*255/i.test(line)) hit(hits, "dark-white-glow", "warn", loc, "white drop shadow");
    if (/\bfrom-(?:indigo|purple|violet)-\d+\b/.test(line) && /\bto-(?:purple|pink|cyan|blue|fuchsia|indigo)-\d+\b/.test(line)) hit(hits, "default-slop-gradient", "warn", loc);

    for (const m of line.matchAll(/\brounded-(?:xs|sm|md|lg|xl|2xl|3xl|\[[^\]]+\])\b/g)) radii.add(m[0]);
    for (const m of line.matchAll(/border-radius\s*:\s*([0-9.]+(?:px|rem))/gi)) {
      const v = m[1].toLowerCase();
      if (!["0px", "0rem", "9999px", "999px"].includes(v)) radii.add(v);
    }

    CLICHE_RE.lastIndex = 0;
    const cl = CLICHE_RE.exec(line);
    if (cl) hit(hits, "copy-cliche", "warn", loc, cl[1].toLowerCase());
    if (/<(?:h[1-6]|button|a|span|p|li|div|strong|em|label)\b/i.test(line) && EMOJI_RE.test(line)) hit(hits, "emoji-chrome", "warn", loc);
    const sn = SENSORY_RE.exec(line);
    if (sn) hit(hits, "sensory-gate-check", "info", loc, sn[1].slice(0, 28));
  });
}

// [6] Repo-wide summary checks & compact JSON output
if (hasTw && !stack.includes("tailwind")) stack.push("tailwind");
if (hasMotion && !hasReduced) hits["missing-reduced-motion"] = { sev: "high", count: 1, samples: ["repo lacks prefers-reduced-motion / motion-reduce"] };
if (radii.size > 4) hits["radius-scatter"] = { sev: "warn", count: radii.size, samples: [...radii].slice(0, 6) };
if (fonts.size > 2) hits["font-proliferation"] = { sev: "warn", count: fonts.size, samples: [...fonts].slice(0, 4) };

const totalFindings = Object.values(hits).reduce((sum, v) => sum + v.count, 0);
console.log(JSON.stringify({ status: "ok", tier: "static-0", filesScanned: files.length, stack, totalFindings, findings: hits }));

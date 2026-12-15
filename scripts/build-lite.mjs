#!/usr/bin/env node
// Glass — Browser-Chat & Gemini-Gem Compiler + Token Budget Gate (zero deps, Node 18+)
// Emits dist/PROMPT_LITE.md (<=950 tok) + dist/GLASS_FULL.md (1-file Gemini Gem bundle)
// and enforces agentskills.io frontmatter + ceilings.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// [1] Paths, strict ceilings & conservative token estimator
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BUDGETS = { frontmatter: 90, skillBody: 1200, referenceMax: 900, promptLite: 950, typicalRunMax: 3500 };
const tokens = (s) => Math.max(Math.ceil(s.length / 4), Math.ceil((s.trim() ? s.trim().split(/\s+/).length : 0) * 1.35));

// [2] Standalone browser-chat prompt source (<= 950 tokens — engineered for identical craft on ANY AI)
const PROMPT_LITE = `# Glass v1.8 (Universal Anti-Slop Edition — Works on Every AI)

Act as a principal design engineer. Never repeat one template, clutter Pass 1, use generic gradients, or default to serifs.

## 1. Mandatory Visible Pre-Code Spec (Print 6 Lines BEFORE Any Code!)
Print this exact 6-line contract first; every line of your HTML/CSS/JSX MUST obey it:
- **Topology:** Pick 1 Hero (\`T1–T8\`) + distinct Sec 2 & Sec 3 grids (\`Sec 1 != Sec 2 != Sec 3\`; ban back-to-back 3-card rows).
- **Surface:** 90% neutral ladder (ground/surface/ink) + **1** surgical CTA accent — **ZERO** decorative bg/button gradients. Alternate light/dark bands for rhythm.
- **Type (Serif Quarantine):** Verified Google Fonts non-serif (\`Bricolage Grotesque\`, \`Plus Jakarta Sans\`, \`Syne\`, \`Barlow Condensed\`, \`Archivo\`, \`Unbounded\`, \`Outfit\`, \`Hanken Grotesk\`, \`Manrope\`) or Fontshare CDN (\`Clash Display\`, \`Satoshi\`, \`Switzer\`). Compress display (\`lh 0.88–1.08\`, \`ls -0.03/-0.05em\`); relax body (\`lh 1.55–1.65\`). **BAN serifs** (\`Cormorant\`, \`Playfair\`, \`Instrument Serif\`, \`Newsreader\`) on SaaS, tech, hardware, modern cafés, agencies, and youth brands unless requested.
- **Geometry:** Lock **1** radius family (\`0–2px\` | \`6–8px\` | \`16–24px\`) + hairline ring-borders (\`box-shadow: 0 0 0 1px rgba(...)\`), never thick gray borders + heavy shadows.
- **Hero Cap:** List the \`<= 3\` visible hero groups (\`Nav\` + \`Title/1-CTA\` + \`1 Focal Anchor\`) keeping \`>= 45%\` empty whitespace.
- **Cut Before Coding:** Name 3 clutter items deleted before emitting code (hero stat chips, logo walls, photo badges, nested boxes).

## 2. Concrete Hero Topologies (Pick by Product Soul)
- \`T1 Masthead+Strip\` *(apparel/retail)*: 1px nav -> \`100vw\` giant sans wordmark -> meta rule -> 4-col frameless photo strip.
- \`T2 Bottom-Pinned\` *(studios/agencies)*: Open canvas, centered 3-line thesis, \`16vw\` wordmark flush bottom.
- \`T3 Object-Over-Type\` *(hardware/watches/fashion)*: Edge-to-edge display behind centered cutout + 4-corner specs (\`>=60%\` whitespace).
- \`T4 Pinboard\` *(creative/editorial)*: Centered H1 + 1 CTA surrounded by 3–4 uneven staggered plates on open ground.
- \`T5 50/50 Split+Spec\` *(food/DTC)*: Left 50% full-bleed photo; right 50% bold condensed title + 1px spec grid + bottom CTA.
- \`T6 Swiss Bands\` *(events/media)*: Chromatic ground split by 1px horizontal rules + low-left giant display + low-right inset photo.
- \`T7 Full-Bleed\` *(interiors/hospitality ONLY)*: Edge-to-edge photo + subtle nav + low-left H1.
- \`T8 Pro Instrument\` *(SaaS/fintech/docs)*: Hairline nav + immediate workspace/ledger (\`tabular-nums\`), zero poster theater.

## 3. Reject-Before-Emit Gate, Auto-Photos & Physics
- **Reject-Before-Emit:** Before writing code, reject & fix any draft with >3 hero groups, gradient buttons, unrequested serif, nested cards, eyebrows, two-tone H1s, dual hero buttons, botsplaining (*seamlessly, elevate, empower, unlock, next-gen*), or prompt parroting.
- **Auto-Photos & Polish:** On photo brands, generate/fetch real photos (zero text in image)—**NEVER draw fake SVG scenes** or macOS chrome. On Polish, emit a 5-line Deletion Manifest and replace AI fonts (\`Inter\`, \`Space Grotesk\`, \`Roboto\`, \`Poppins\`, \`DM Sans\`), cliché palettes (obsidian+gold, slate+violet), and boilerplate shells in one pass keeping all routes/logic.
- **Physics:** APCA body \`|Lc|>=75\`, controls \`>=45\`; \`font-synthesis: none\`, \`>=16px\` body, \`tabular-nums\`; \`<=5\` nav routes, \`>=44px\` mobile targets; custom \`ease-out\` (\`<300ms\`), ban \`ease-in\` & \`transition: all\`, \`prefers-reduced-motion\`, default-OFF WebGL/Audio.
`;

// [3] Compile dist/PROMPT_LITE.md + dist/GLASS_FULL.md (1-file Gemini Gem / ChatGPT Knowledge bundle)
fs.mkdirSync(path.join(ROOT, "dist"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "dist", "PROMPT_LITE.md"), PROMPT_LITE, "utf8");

const errors = [];
const fm = fs.readFileSync(path.join(ROOT, "SKILL.md"), "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
if (!fm) { console.error(JSON.stringify({ ok: false, errors: ["Missing YAML frontmatter"] })); process.exit(1); }

const [, fmText, bodyText] = fm;
const refFiles = fs.readdirSync(path.join(ROOT, "references")).filter((f) => f.endsWith(".md")).sort();
const fullBundle = [
  "# Glass v1.8 — Full Reference Bundle (Single-File Edition for Gemini Gems, Claude Projects & Custom GPTs)",
  "",
  "> Upload ONLY this single `.md` file (or `PROMPT_LITE.md`) in browser AI apps. Do not upload `scripts/*.mjs`—those are local Node.js CLI tools for coding agents.",
  "",
  bodyText.trim(),
  ...refFiles.map((f) => `\n---\n\n<!-- references/${f} -->\n\n${fs.readFileSync(path.join(ROOT, "references", f), "utf8").trim()}`)
].join("\n") + "\n";
fs.writeFileSync(path.join(ROOT, "dist", "GLASS_FULL.md"), fullBundle, "utf8");

const skillName = fmText.match(/^name:\s*(.+)$/m)?.[1].trim() || "";
const skillDesc = fmText.match(/^description:\s*(.+)$/m)?.[1].trim() || "";
if (!/^[a-z0-9-]+$/.test(skillName) || skillName.length > 64) errors.push(`Invalid skill name: ${skillName}`);
if (!skillDesc || skillDesc.length > 1024) errors.push(`Invalid description length: ${skillDesc.length}`);
for (const m of bodyText.matchAll(/\(references\/([^)]+)\)/g)) {
  if (!fs.existsSync(path.join(ROOT, "references", m[1]))) errors.push(`Broken link: references/${m[1]}`);
}

// [4] Measure & enforce every token ceiling
const fmT = tokens(fmText), bodyT = tokens(bodyText), liteT = tokens(PROMPT_LITE), fullT = tokens(fullBundle);
const refs = Object.fromEntries(
  refFiles.map((f) => [f, tokens(fs.readFileSync(path.join(ROOT, "references", f), "utf8"))])
);
if (fmT > BUDGETS.frontmatter) errors.push(`frontmatter ${fmT} > ${BUDGETS.frontmatter}`);
if (bodyT > BUDGETS.skillBody) errors.push(`skillBody ${bodyT} > ${BUDGETS.skillBody}`);
if (liteT > BUDGETS.promptLite) errors.push(`promptLite ${liteT} > ${BUDGETS.promptLite}`);
for (const [f, t] of Object.entries(refs)) if (t > BUDGETS.referenceMax) errors.push(`references/${f} ${t} > ${BUDGETS.referenceMax}`);

const worstRun = bodyT + Object.values(refs).sort((a, b) => b - a).slice(0, 2).reduce((a, b) => a + b, 0) + 600;
if (worstRun > BUDGETS.typicalRunMax) errors.push(`worstRun ${worstRun} > ${BUDGETS.typicalRunMax}`);

console.log(JSON.stringify({
  ok: errors.length === 0,
  skill: skillName,
  budgets: {
    frontmatter: `${fmT} / ${BUDGETS.frontmatter}`,
    skillBody: `${bodyT} / ${BUDGETS.skillBody}`,
    promptLite: `${liteT} / ${BUDGETS.promptLite}`,
    glassFullBundle: fullT,
    worstTypicalRunWithStaticAudit: `${worstRun} / ${BUDGETS.typicalRunMax}`
  },
  references: refs,
  errors
}, null, 2));
if (errors.length) process.exit(1);

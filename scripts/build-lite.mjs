#!/usr/bin/env node
// Glass — Browser-Chat Compiler & Token Budget Gate (zero deps, Node 18+)
// Emits dist/PROMPT_LITE.md and enforces agentskills.io frontmatter + ceilings.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// [1] Paths, strict ceilings & conservative token estimator
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BUDGETS = { frontmatter: 90, skillBody: 1200, referenceMax: 900, promptLite: 950, typicalRunMax: 3500 };
const tokens = (s) => Math.max(Math.ceil(s.length / 4), Math.ceil((s.trim() ? s.trim().split(/\s+/).length : 0) * 1.35));

// [2] Standalone browser-chat prompt source (<= 950 tokens)
const PROMPT_LITE = `# Glass (Lite Edition for Web Chat)

Act as a senior design engineer. Never copy templates, fixed card counts, or trendy clichés. Analyze the product first, strip AI slop, and build strictly in that product's voice.

## 1. Lock Product Context First (4 Lines)
- **Product & Goal:** What it does + primary user task.
- **Emotion & Tone:** 2–3 words for how it should feel.
- **Usage Cadence:** quick-impression | occasional-task | hours-daily.
- **Brand & Media:** Polarity/palette to keep + real photo/3D vs. UI/text-only.

**Guardrails & Assets:** In Clean-Start, offer one quick skippable prompt for optional product images or custom font files (\`.woff2/.ttf/.otf\`) before building; in Polish, keep real brand polarity (never turn a local service, docs, or B2B tool into a dark agency clone), **but replace default AI fonts (Inter, Space Grotesk, Roboto, Poppins, IBM Plex Mono), cliché palettes (obsidian+gold, slate+violet), and boilerplate hero shells** unless custom brand fonts are supplied. Without real photo/3D, carry craft via typography, proportion, and custom SVGs. Default-OFF: no WebGL shaders or Web Audio SFX unless requested and justified. Never blindly ban light mode or dense tables.

## 2. Mode Execution
- **Polish Existing UI:** Emit a 5–8 line **Deletion Manifest** stripping loud slop and "clean AI slop" (reflexive 2-col boxed hero + 3-pipe stats, eyebrow above H1, two-tone H1s, boxed photo cards, default AI fonts/cliché palettes); rebuild layout, type, and color into a product-fit voice in one pass while preserving all routes/logic.
- **Build From Scratch:** (1) **Layout & Brand World first:** reject the industry's #1 color/font cliché; pick a 2-color OKLCH world + 1 spot accent, a modern topology (edge-to-edge split, full-bleed canvas, monumental wordmark, broadsheet grid, tactile index, or direct workspace), and varied non-repeating section rhythms while locking 4 page-wide harmony constants (spacing, palette, geometry, type voice). (2) **Visuals second:** contemporary foundry type (Satoshi, Switzer, General Sans, Geist, Bricolage, Clash Display, Cormorant, Fraunces). (3) **Deletion test:** cut any flourish whose removal breaks nothing functional or emotional.

## 3. Perceptual Physics, UX & Anti-Slop Checks
- **Color (APCA + OKLCH):** Body |Lc| >= 75 (long-form >= 90); secondary >= 60; large/controls >= 45. Use \`oklch()\` with brand-tinted neutrals (\`C 0.008–0.022\`), inverse area-to-chroma balance, no chromostereopsis (red on blue/green), and icon/text paired with status color.
- **Typography:** \`font-synthesis: none\`, \`font-optical-sizing: auto\`, skip >=2 weights (\`700\` over \`400\`), \`>=16px\` body/input floor, tighten >=32px tracking, \`tabular-nums\` on tables/KPIs, real quotes/en/em dashes, no centered >2-line prose or narrow justify.
- **UX & Forms:** Single-column fixed-width forms, persistent labels (never placeholder-only), radios for 2–4 options (dropdown for 5+), switches for instant settings, visible nav for <=5 routes, \`>=44px\` mobile targets, Undo over modals (object-named verbs when irreversible), shadows strictly on clickable items (never inputs/disabled/white dark glows).
- **Copy & Motion:** Cut botsplaining (*seamlessly, elevate, empower, unlock, next-gen*), *Jane Doe*, emoji chrome. Custom \`ease-out\` (<300ms), ban \`ease-in\` & \`transition: all\`, \`prefers-reduced-motion\`, \`0ms\` on high-freq shortcuts, static viewport edges.
- **1% Craft & Earned Effects:** Ban eyebrows above H1, two-tone H1 splits, and boxed photo cards with status dots; bleed photos cleanly. Earned clean refractive glass (\`backdrop-filter: blur(12px)\` + 1px rim, ZERO heavy shadow stacking, Lc>=60) or geometric \`clip-path\`/\`mask-image\` allowed sparingly over rich media—never on boring utility tables.
`;

// [3] Compile dist/PROMPT_LITE.md & validate SKILL.md frontmatter + links
fs.mkdirSync(path.join(ROOT, "dist"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "dist", "PROMPT_LITE.md"), PROMPT_LITE, "utf8");

const errors = [];
const fm = fs.readFileSync(path.join(ROOT, "SKILL.md"), "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
if (!fm) { console.error(JSON.stringify({ ok: false, errors: ["Missing YAML frontmatter"] })); process.exit(1); }

const [, fmText, bodyText] = fm;
const skillName = fmText.match(/^name:\s*(.+)$/m)?.[1].trim() || "";
const skillDesc = fmText.match(/^description:\s*(.+)$/m)?.[1].trim() || "";
if (!/^[a-z0-9-]+$/.test(skillName) || skillName.length > 64) errors.push(`Invalid skill name: ${skillName}`);
if (!skillDesc || skillDesc.length > 1024) errors.push(`Invalid description length: ${skillDesc.length}`);
for (const m of bodyText.matchAll(/\(references\/([^)]+)\)/g)) {
  if (!fs.existsSync(path.join(ROOT, "references", m[1]))) errors.push(`Broken link: references/${m[1]}`);
}

// [4] Measure & enforce every token ceiling
const fmT = tokens(fmText), bodyT = tokens(bodyText), liteT = tokens(PROMPT_LITE);
const refs = Object.fromEntries(
  fs.readdirSync(path.join(ROOT, "references")).filter((f) => f.endsWith(".md")).sort()
    .map((f) => [f, tokens(fs.readFileSync(path.join(ROOT, "references", f), "utf8"))])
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
  budgets: { frontmatter: `${fmT} / ${BUDGETS.frontmatter}`, skillBody: `${bodyT} / ${BUDGETS.skillBody}`, promptLite: `${liteT} / ${BUDGETS.promptLite}`, worstTypicalRunWithStaticAudit: `${worstRun} / ${BUDGETS.typicalRunMax}` },
  references: refs,
  errors
}, null, 2));
if (errors.length) process.exit(1);

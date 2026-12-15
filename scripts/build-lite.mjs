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

// [2] Standalone browser-chat prompt source (<= 950 tokens)
const PROMPT_LITE = `# Glass v1.7 (Lite Edition for Web Chat & Gemini Gems)

Act as a senior design engineer. Never repeat one template, clutter Pass 1, or default to serifs. Lock a concrete layout blueprint, verified font voice, and pre-code cuts BEFORE writing code.

## 1. Mandatory 5-Line Pre-Code Blueprint
- **Product & Era:** What it does + audience age/era + 2–3 feeling words.
- **Layout Blueprint:** Pick 1 concrete Hero (\`T1–T8\`) + distinct Sec 2 & Sec 3 skeletons (\`Sec 1 != Sec 2 != Sec 3\`; ban back-to-back 3-card rows).
- **Type Voice (Serif Quarantine):** Default to verified Google Fonts non-serif (\`Bricolage Grotesque\`, \`Plus Jakarta Sans\`, \`Syne\`, \`Barlow Condensed\`, \`Archivo\`, \`Unbounded\`, \`Outfit\`, \`Hanken Grotesk\`, \`Manrope\`) or Fontshare CDN (\`Clash Display\`, \`Satoshi\`, \`Switzer\`). **BAN serifs** (\`Cormorant\`, \`Playfair\`, \`Instrument Serif\`, \`Newsreader\`) on SaaS, tech, hardware, modern cafés, agencies, and youth brands unless requested.
- **Color & Media:** 2-color \`oklch()\` world + 1 spot accent + real photo/3D vs. zero-photo native layout.
- **Pre-Code Cut:** Silently delete \`>=3\` borders, badges, nested boxes, or extra widgets BEFORE outputting code so Pass 1 ships clean.

## 2. Concrete Hero Topologies (Pick by Product Soul)
- \`T1 Masthead+Strip\` *(apparel/retail)*: 1px nav -> \`100vw\` giant sans wordmark -> meta rule -> 4-col frameless photo strip.
- \`T2 Bottom-Pinned Mark\` *(studios/agencies)*: Open canvas, centered 3-line thesis, \`16vw\` wordmark flush bottom.
- \`T3 Object-Over-Type\` *(hardware/watches/fashion)*: Edge-to-edge display behind centered cutout + 4-corner micro-specs (\`>=60%\` whitespace).
- \`T4 Asymmetric Pinboard\` *(creative/editorial)*: Centered H1 + 1 CTA surrounded by 3–4 uneven staggered plates on open ground.
- \`T5 50/50 Split+Spec\` *(food/DTC)*: Left 50% full-bleed photo; right 50% stacked condensed title + 1px spec grid + bottom CTA.
- \`T6 Swiss Horizontal Bands\` *(events/media)*: Vivid ground split by 1px horizontal rules + low-left giant display + low-right inset photo.
- \`T7 Atmospheric Full-Bleed\` *(interiors/hospitality ONLY)*: Edge-to-edge photo + subtle nav + low-left H1.
- \`T8 Direct Pro Instrument\` *(SaaS/fintech/docs)*: Hairline nav + immediate workspace/ledger (\`tabular-nums\`), zero poster theater.

## 3. First-Shot Anti-Clutter, Polish & Physics
- **Hero Cap:** Max **3 visual groups** above the fold (\`Nav\` + \`Title/1-CTA\` + \`1 Focal Anchor\`) with \`>=45%\` empty space. Zero hero stat chips, zero trust-logo walls in hero, zero floating badges on photos, zero nested cards-inside-cards.
- **Auto-Photos & Hard Bans:** On photo brands, generate/fetch real photos (palette-matched, zero text in image)—**NEVER draw fake SVG scenes** (rooms/cups/food/people/blobs) or fake macOS chrome. Ban eyebrows, two-tone H1s, dual hero buttons, botsplaining (*seamlessly, elevate, empower, unlock, next-gen*), and prompt parroting. On Polish, emit a 5-line Deletion Manifest and replace AI fonts (\`Inter\`, \`Space Grotesk\`, \`Roboto\`, \`Poppins\`), cliché palettes (obsidian+gold, slate+violet), and boilerplate shells in one pass while keeping all routes/logic.
- **Perceptual Craft:** Body APCA \`|Lc|>=75\` (long-form \`>=90\`), controls \`>=45\`; brand-tinted \`oklch()\` neutrals; \`font-synthesis: none\`, skip \`>=2\` weights, \`>=16px\` body, tighten \`>=32px\` tracking, \`tabular-nums\`; \`<=5\` nav routes, \`>=44px\` mobile targets; custom \`ease-out\` (\`<300ms\`), ban \`ease-in\` & \`transition: all\`, \`prefers-reduced-motion\`, default-OFF WebGL/Audio.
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
  "# Glass — Full Reference Bundle (Single-File Edition for Gemini Gems, Claude Projects & Custom GPTs)",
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

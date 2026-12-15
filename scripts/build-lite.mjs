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

Act as a senior design engineer. Never copy templates, card counts, or clichés. Analyze the product, audience age/era, and goal first—strip AI slop and build in that product's voice.

## 1. Lock Product Context First (4 Lines)
- **Product & Goal:** What it does + primary user task.
- **Audience & Tone:** Age/era + 2–3 words for how it should feel.
- **Usage Cadence:** quick-impression | occasional-task | hours-daily.
- **Brand & Media:** Color world/polarity + real photo/3D vs. type-only.

**Hard Guardrails & Auto-Photos:** On photo-driven brands (food, hospitality, fashion, hardware, editorial), actively add real photos—use your native image-gen tool (specify lighting, palette, negative space, zero text) or \`fetch-media.mjs\`, or ask once for photos. Without photos, use a zero-photo native style (*Diagonal Poster*, *Modular Matrix*, *Pro Instrument*)—**NEVER draw fake SVG scenes** (vector rooms, windows, cups, food, people, blobs), fake macOS chrome, or squished multi-page SVGs. Vary nav architecture (top bar / vertical spine / bottom dock / bracketed index / floating pill) & focal anchor per product—never repeat one travertine+glass house style! Ban two-tone H1s, eyebrows, dual hero buttons, and prompt parroting ("SNAP SPOTS"). On Polish, keep utility polarity, **but replace AI-default fonts (Inter, Space Grotesk, Roboto, Poppins, IBM Plex Mono), cliché palettes (obsidian+gold, slate+violet), and boilerplate shells** unless custom fonts exist. Default-OFF: no WebGL/Web Audio unless requested & justified.

## 2. Mode Execution
- **Polish Existing UI:** Emit a 5–8 line **Deletion Manifest** stripping loud slop and "clean AI slop" (boxed 2-col hero + 3-pipe stats, eyebrows, two-tone H1s, boxed photo cards, AI-default fonts/palettes); rebuild layout, type, and color in one pass while keeping all routes/logic.
- **Build From Scratch:** (1) **Pick 1 of 8 Visual Grammars by product soul** (*Diagonal Chromatic Poster*, *Playful Tactile Pop*, *Ice-Silver Industrial Showroom*, *Modular Cyber Matrix*, *Swiss Macro Precision*, *Stark 50/50 Lookbook*, *Atmospheric Architectural*, or *Daylight/Graphite Pro Instrument*); calibrate to audience era (16–35 luxury != 1990s wine menus), pick a 2-color OKLCH world + 1 spot accent, and alternate section rhythms locking 4 harmony constants. (2) **Type:** modern foundries (Clash Display, Switzer, Satoshi, Syne, Bricolage, Barlow Condensed, Cormorant). (3) **Deletion test:** cut unmotivated flourishes.

## 3. Perceptual Physics, UX & Anti-Slop Checks
- **Color (APCA + OKLCH):** Body |Lc| >= 75 (long-form >= 90); secondary >= 60; large/controls >= 45. Brand-tinted \`oklch()\` neutrals (\`C 0.008–0.022\`), inverse area-to-chroma, no chromostereopsis, icon/text paired with status color.
- **Typography:** \`font-synthesis: none\`, \`font-optical-sizing: auto\`, skip >=2 weights, \`>=16px\` body/input, tighten >=32px tracking, \`tabular-nums\` on numbers, real quotes/dashes, no centered >2-line prose.
- **UX & Forms:** Single-column fixed-width forms, persistent labels, radios for 2–4 options (dropdown 5+), switches for instant settings, visible nav <=5 routes, \`>=44px\` mobile targets, Undo over modals, shadows strictly on clickable items.
- **Copy & Motion:** Cut botsplaining (*seamlessly, elevate, empower, unlock, next-gen*), *Jane Doe*, emoji chrome. Custom \`ease-out\` (<300ms), ban \`ease-in\` & \`transition: all\`, \`prefers-reduced-motion\`, \`0ms\` on high-freq shortcuts, static viewport edges.
- **1% Craft & Earned Effects:** Bleed real photos cleanly. Earned clean glass (\`backdrop-filter: blur(12px)\` + 1px rim, ZERO heavy shadow stacking, Lc>=60) or \`clip-path\`/\`mask-image\` sparingly over rich media—never on boring utility tables.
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

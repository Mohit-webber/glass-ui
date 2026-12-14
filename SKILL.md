---
name: glass
description: Eliminates AI UI slop and builds product-authentic web interfaces. Use when polishing existing web apps or building new websites/apps from scratch (HTML/CSS, Tailwind, React, Next.js, Vite). Not for backend APIs, databases, or non-UI code.
---

# Glass — Product-First Craft & Anti-Slop Protocol

Never copy reference layouts, fixed card counts, or preset color/font clichés. Analyze the product, visitor goal, and emotional register first—then strip AI tells and build strictly in that product's voice.

## 1. Lock Product Context & Optional Assets (Mandatory Pre-Edit)
```text
Product & Goal:  <what it does + primary user task>
Emotion & Tone:  <2-3 words: what the user should feel>
Usage Cadence:   <quick-impression | occasional-task | hours-daily>
Brand & Media:   <chromatic world / polarity to keep + real photo/3D vs. UI/text-only>
```
- **Asset & Font Intake:** In **Clean-Start**, ask once (skippable): *"Drop real brand images or font files (`.woff2`/`.ttf`/`.otf`)—or say **continue** for modern web fonts + crisp SVG/type craft."* In **Polish**, keep real assets; replace placeholder/stock slop.
- **Guardrails:** Keep genuine brand polarity (never turn a local service, docs, or B2B tool into a dark agency clone), **but on AI-slop polish never preserve default AI fonts (`Inter`, `Space Grotesk`, `Roboto`, `Poppins`, `DM Sans`, `IBM Plex Mono`), cliché palettes (obsidian+gold, slate+violet), or boilerplate hero/card shells**—rebuild into a product-fit voice unless custom brand fonts/tokens exist. **Sensory Gate (Default-Off):** No WebGL shaders or Web Audio SFX unless requested & justified (block SFX on reading, forms, daily tools). Never blindly ban light mode or dense tables.

## 2. Mode Execution

### Mode A — Surgical Polish (Existing Software)
1. **Audit first:** Run `node <skill-dir>/scripts/audit-static.mjs <dir>`. If live URL + Playwright exist, run `node <skill-dir>/scripts/audit-dom.mjs <url>` (skips in `<1s` if absent; never auto-install). Without shell, audit via [references/forensics.md](references/forensics.md).
2. **Deletion Manifest (5–8 lines pre-edit):** List loud slop (stacked border+shadow+blur, purple gradients, rainbow icons, `transition: all`, botsplaining) and "clean AI slop" (reflexive 2-col boxed hero + 3-pipe stats, eyebrows above H1, two-tone H1s, boxed photo cards + status dots, recycled `Inter+Mono`).
3. **One surgical rebuild pass:** Execute deletions first; swap AI-default fonts, cliché palettes, and boilerplate shells via [references/brand-systems.md](references/brand-systems.md) + [references/art-direction.md](references/art-direction.md) (keep custom `@font-face`/user fonts only), then rebuild hierarchy, APCA contrast, and ergonomics—keeping all routes, state, props, handlers, and tests intact.

### Mode B — Clean-Start (From Scratch)
1. **Layout & Brand World first:** Read [references/layout-first.md](references/layout-first.md) + [references/brand-systems.md](references/brand-systems.md). Pick a distinct color world, modern type voice, and non-AI topology (edge-to-edge split, full-bleed canvas, monumental wordmark, broadsheet grid, tactile index, or direct workspace) with varied section rhythms.
2. **Visuals second:** Apply coherent shape language, 2-color OKLCH surfaces (1 framing cue/box), calibrated type, and earned glass/masks passing the Deletion Test.

## 3. On-Demand References (Load Max 2 Per Run)
| Need | File |
| :--- | :--- |
| Color variety, type voices, harmony & clean effects | [references/brand-systems.md](references/brand-systems.md) |
| Modern topologies, assets & 1% tactile finish | [references/art-direction.md](references/art-direction.md) |
| Forms, controls, nav & cognitive load | [references/ux-ergonomics.md](references/ux-ergonomics.md) |
| APCA/OKLCH optics, micro-type & surfaces | [references/craft-physics.md](references/craft-physics.md) |
| Loud + clean AI-slop checklist | [references/forensics.md](references/forensics.md) |
| Clean-Start layout planning | [references/layout-first.md](references/layout-first.md) |
| Botsplaining & empty-state rewrites | [references/copy-restraint.md](references/copy-restraint.md) |
| Tailwind hygiene *(if Tailwind)* | [references/stack-tailwind.md](references/stack-tailwind.md) |
| React/Next/Vite safety *(if React)* | [references/stack-react.md](references/stack-react.md) |
| Motion easing & Frequency-Zero *(if warranted)* | [references/motion-physics.md](references/motion-physics.md) |

## 4. Token-Smart QA & 5-Point Visual Squint Critique
1. Re-run `audit-static.mjs` (and `audit-dom.mjs --shots <dir>` if live) for zero APCA, `390px`/`1440px` overflow, ergonomics, cue-stacking, or motion regressions.
2. **Squint Critique (≤ 2 viewport shots):** Inspect desktop + mobile on *(a) Focal Weight, (b) Varied Pacing, (c) Type & Color Originality, (d) 1% Tactile Finish, (e) Product Inevitability*. Fix ONLY the **top 3 weakest pixels**, then re-verify.

---
name: glass
description: Eliminates AI UI slop and builds product-authentic web interfaces. Use when polishing existing web apps or building new websites/apps from scratch (HTML/CSS, Tailwind, React, Next.js, Vite). Not for backend APIs, databases, or non-UI code.
---

# Glass — Product-First Craft & Anti-Slop Protocol

Never copy reference layouts, card counts, or clichés. Analyze the product, audience age/era, goal, and emotional register first—then strip AI tells and build in that product's voice.

## 1. Product Context Lock & Hard Bans (Mandatory Pre-Edit)
```text
Product & Goal:  <what it does + primary user task>
Audience & Tone: <age/era + 2-3 words for what users feel>
Usage Cadence:   <quick-impression | occasional-task | hours-daily>
Brand & Media:   <color world/polarity + real photo/3D vs. type-only>
```
- **Media & Format Rule:** On Clean-Start, ask once (skippable) for real photos or `.woff2`/`.ttf` fonts. **NEVER draw fake SVG scenes** (vector rooms, windows, cups, food, people, blobs) posing as photos, **NEVER draw fake macOS browser chrome**, and never squish multi-page sites into one tiny SVG. For "UI image/showcase" requests, build **real full-viewport HTML/CSS** (screenshot via browser if needed). Without photos on photo-driven brands (café, hotel, fashion), use an image-gen tool if available or stay purely typographic/architectural.
- **Hard Bans:** No two-tone half-colored `<h1>`s, no eyebrow lines above `<h1>`, no dual competing hero buttons, and **no prompt parroting** (never turn brief words into cheesy nav labels like `"SNAP SPOTS"`). Keep genuine polarity on utilities (never turn clinics, docs, or B2B tools into dark agency clones), **but on AI-slop polish replace default AI fonts (`Inter`, `Space Grotesk`, `Roboto`, `Poppins`, `DM Sans`, `IBM Plex Mono`), cliché palettes (obsidian+gold, slate+violet), and boilerplate hero shells** unless custom brand fonts exist. **Sensory Gate (Default-Off):** No WebGL or Web Audio unless requested & justified (block SFX on reading/forms/daily tools).

## 2. Dual-Mode Execution

### Mode A — Surgical Polish (Existing Software)
1. **Audit:** Run `node <skill-dir>/scripts/audit-static.mjs <dir>` (+ `audit-dom.mjs <url>` if live + Playwright; skips `<1s`). No shell → [forensics.md](references/forensics.md).
2. **Deletion Manifest (5–8 lines):** List loud slop (stacked cues, purple gradients, `transition: all`, botsplaining) and clean AI slop (boxed 2-col hero + 3-pipe stats, eyebrows, two-tone H1s, boxed photo cards + dots, default AI fonts).
3. **One surgical rebuild:** Delete slop first; swap AI-default fonts, cliché palettes, and boilerplate shells via [brand-systems.md](references/brand-systems.md) + [art-direction.md](references/art-direction.md) (keep custom `@font-face`/user fonts only), then rebuild hierarchy, APCA contrast, and ergonomics—preserving routes, state, props, handlers, and tests.

### Mode B — Clean-Start (From Scratch)
1. **Route by product type (max 2 refs):**
   - **Brand / landing / editorial / hospitality:** Load [art-direction.md](references/art-direction.md) + [brand-systems.md](references/brand-systems.md). Lock modern topology, audience-era 2-color OKLCH world, contemporary type, and varied section rhythms.
   - **App / SaaS / docs / utility:** Load [layout-first.md](references/layout-first.md) + [ux-ergonomics.md](references/ux-ergonomics.md). Lock layout/workflow before styling.
2. **Visuals second:** Apply coherent shape language, 1 cue/box, calibrated type, and earned glass/masks passing the Deletion Test.

## 3. On-Demand References (Max 2 Per Run)
| Need | File |
| :--- | :--- |
| Topologies, photo/SVG bans & 1% craft | [art-direction.md](references/art-direction.md) |
| Color worlds, era fit, type, harmony & effects | [brand-systems.md](references/brand-systems.md) |
| Forms, controls, nav & cognitive load | [ux-ergonomics.md](references/ux-ergonomics.md) |
| APCA/OKLCH optics, micro-type & surfaces | [craft-physics.md](references/craft-physics.md) |
| Loud + clean AI-slop checklist | [forensics.md](references/forensics.md) |
| Utility/app layout-first planning | [layout-first.md](references/layout-first.md) |
| Copy restraint & anti-parroting | [copy-restraint.md](references/copy-restraint.md) |
| Tailwind hygiene *(if Tailwind)* | [stack-tailwind.md](references/stack-tailwind.md) |
| React/Next/Vite safety *(if React)* | [stack-react.md](references/stack-react.md) |
| Motion easing & Frequency-Zero *(if warranted)* | [motion-physics.md](references/motion-physics.md) |

## 4. QA & 5-Point Squint Critique
1. Re-run `audit-static.mjs` (+ `audit-dom.mjs --shots <dir>` if live) for zero APCA, `390px`/`1440px` overflow, cue-stack, or motion regressions.
2. **Squint Critique (≤ 2 shots):** Check desktop + mobile on *(a) Focal Weight, (b) Pacing, (c) Era Fit, (d) 1% Finish, (e) Product Inevitability*. Fix ONLY the **top 3 weakest pixels**, then re-verify.

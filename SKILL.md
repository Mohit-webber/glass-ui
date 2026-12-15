---
name: glass
description: Eliminates AI UI slop and builds product-authentic web interfaces. Use when polishing existing web apps or building new websites/apps from scratch (HTML/CSS, Tailwind, React, Next.js, Vite). Not for backend APIs, databases, or non-UI code.
---

# Glass — Product-First Craft & Anti-Slop Protocol

Never copy layouts, card counts, or one house style. Analyze product, audience age/era, goal, and emotion first—then build strictly in that product's world.

## 1. Context Lock, Auto-Photos & Anti-Uniformity (Pre-Edit)
```text
Product & Goal:  <what it does + primary user task>
Audience & Tone: <age/era + 2-3 words for feeling>
Visual Grammar:  <1 of 8 styles + nav type + focal anchor — never repeat one look>
Brand & Media:   <2-color OKLCH world + photo tier>
```
- **3-Tier Auto-Photo Protocol (Real Media, Never Clip-Art):**
  1. **User/Repo Media:** Use real project assets first (allow optional photo/font drops on Clean-Start).
  2. **Proactive Generation / Fetch:** On photo-driven brands (hospitality, food, fashion, hardware, editorial), **actively add real photos**—use host image-gen (matching palette & text negative space, zero text in image), or run `node <skill-dir>/scripts/fetch-media.mjs "<query>" --orientation landscape|portrait --download ./assets/media` (never invent Unsplash URLs).
  3. **Zero-Photo Fallback:** Without photos, pick a zero-photo grammar (*Diagonal Poster*, *Cyber Matrix*, *Pro Instrument*)—**NEVER draw fake SVG scenes** (rooms/windows/cups/food/people/blobs), macOS chrome, or squished multi-page SVGs. For "UI image" prompts, build real full-viewport HTML/CSS.
- **Hard Bans:** Vary nav & anchor per product—never repeat travertine + glass pill + low-left H1. Ban two-tone H1s, eyebrows, dual hero buttons, and **prompt parroting** (`"SNAP SPOTS"`). Keep utility polarity on tools/clinics/docs, **but on AI-slop polish replace AI fonts (`Inter`, `Space Grotesk`, `Roboto`, `Poppins`, `DM Sans`, `IBM Plex Mono`), cliché palettes (obsidian+gold, slate+violet), and boilerplate shells** unless custom fonts exist. **Sensory Gate (Default-Off):** No WebGL/Web Audio unless requested & justified.

## 2. Dual-Mode Execution

### Mode A — Surgical Polish (Existing Software)
1. **Audit:** Run `node <skill-dir>/scripts/audit-static.mjs <dir>` (+ `audit-dom.mjs <url>` if live + Playwright; skips `<1s`). No shell → [forensics.md](references/forensics.md).
2. **Deletion Manifest (5–8 lines):** List loud slop (stacked cues, purple gradients, `transition: all`, botsplaining) and clean AI slop (boxed 2-col hero + 3-pipe stats, eyebrows, two-tone H1s, boxed photo cards, AI fonts).
3. **One surgical rebuild:** Delete slop first; swap AI fonts, cliché palettes, and boilerplate shells via [brand-systems.md](references/brand-systems.md) + [art-direction.md](references/art-direction.md) (keep custom `@font-face`/user fonts only), then fix hierarchy, APCA contrast, and ergonomics—preserving routes, state, props, handlers, and tests.

### Mode B — Clean-Start (From Scratch)
1. **Route (max 2 refs):**
   - **Brand / landing / editorial / e-commerce / hospitality:** Load [brand-systems.md](references/brand-systems.md) + [art-direction.md](references/art-direction.md). Pick 1 of **8 Visual Grammars**, source real photos via 3-Tier Protocol, and alternate section rhythms.
   - **App / SaaS / docs / utility:** Load [layout-first.md](references/layout-first.md) + [ux-ergonomics.md](references/ux-ergonomics.md). Lock layout/workflow before styling.
2. **Visuals second:** Apply coherent shape language, 1 cue/box, calibrated type, and earned effects passing the Deletion Test.

## 3. On-Demand References (Max 2 Per Run)
| Need | File |
| :--- | :--- |
| 8 grammars, 5 diversity axes & effects | [brand-systems.md](references/brand-systems.md) |
| Topologies, photo art-direction & 1% craft | [art-direction.md](references/art-direction.md) |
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
2. **Squint Critique (≤ 2 shots):** Check desktop + mobile on *(a) Focal Weight, (b) Pacing, (c) Anti-Uniformity & Era Fit, (d) 1% Finish, (e) Inevitability*. Fix ONLY the **top 3 weakest pixels**, then re-verify.

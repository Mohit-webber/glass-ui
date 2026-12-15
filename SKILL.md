---
name: glass
description: Eliminates AI UI slop and builds product-authentic web interfaces. Use when polishing existing web apps or building new websites/apps from scratch (HTML/CSS, Tailwind, React, Next.js, Vite). Not for backend APIs, databases, or non-UI code.
---

# Glass — Product-First Craft & Anti-Slop Protocol

Never repeat one layout, clutter Pass 1, or default to serifs. Lock a distinct blueprint, verified font voice, and pre-code cuts before coding.

## 1. Pre-Code Blueprint Lock (5 Lines)
```text
Product & Era:    <goal + audience age/era + 2-3 feeling words>
Layout Blueprint: <1 of T1-T8 + distinct Sec 2 & Sec 3 — Sec 1 != Sec 2 != Sec 3>
Type Voice:       <Google Fonts verified Sans/Grotesk/Condensed — SERIF QUARANTINED>
Color & Media:    <2-color OKLCH world + 1 spot accent + photo tier>
Pre-Code Cut:     <3 clutter items deleted BEFORE coding so Pass 1 ships clean>
```
- **8 Topologies (Ban 2-col hero + 3-card rows):** `T1 Masthead+Strip` *(100vw wordmark+strip)* | `T2 Bottom-Pinned` *(centered thesis+16vw bottom mark)* | `T3 Object-Over-Type` *(display behind cutout+4-corner specs)* | `T4 Pinboard` *(centered H1+staggered plates)* | `T5 50/50 Split+Spec` *(photo left+1px spec right)* | `T6 Swiss Bands` *(1px rows+low-left type+inset photo)* | `T7 Full-Bleed` *(interiors/hospitality ONLY)* | `T8 Pro Instrument` *(immediate workspace/ledger)*.
- **First-Shot Anti-Clutter Cap:** Max **3 hero groups** (`Nav` + `Title/1-CTA` + `1 Anchor`) and **`>= 45%` whitespace**. Zero hero stat chips, zero hero logo walls, zero floating badges on photos, zero nested cards.
- **Serif Quarantine:** Default to Google Fonts non-serif (`Bricolage Grotesque`, `Plus Jakarta Sans`, `Syne`, `Barlow Condensed`, `Archivo`, `Unbounded`, `Outfit`, `Hanken Grotesk`, `Manrope`) or Fontshare CDN (`Clash Display`/`Satoshi`/`Switzer`). **BAN serifs** (`Cormorant`, `Playfair`, `Instrument Serif`, `Newsreader`) on SaaS, tech, hardware, modern cafés, agencies, and youth brands unless requested.
- **3-Tier Auto-Photos:** (1) User/repo media first; (2) Photo brands: generate/fetch real photos (`fetch-media.mjs` or image-gen, palette-matched, zero text); (3) No photos: `T1`/`T2`/`T6`/`T8`—**NEVER draw fake SVG scenes** or macOS chrome.
- **Hard Bans:** Eyebrows above `<h1>`, two-tone H1s, dual hero buttons, prompt parroting. On polish, swap AI fonts (`Inter`, `Space Grotesk`, `Roboto`, `Poppins`, `DM Sans`, `IBM Plex Mono`), cliché palettes (obsidian+gold, slate+violet), and boilerplate shells unless custom fonts exist. **Sensory Gate:** Default-OFF WebGL/Web Audio.

## 2. Dual-Mode Execution
- **Mode A — Surgical Polish:** Run `node <skill-dir>/scripts/audit-static.mjs <dir>` (+ `audit-dom.mjs <url>` if live + Playwright; skips `<1s`). No shell → [forensics.md](references/forensics.md). Emit a 5–8 line **Deletion Manifest**; rebuild layout, type, and color in **one pass** via [brand-systems.md](references/brand-systems.md) + [art-direction.md](references/art-direction.md) preserving all routes, state, props, handlers, and tests.
- **Mode B — Clean-Start:** Load max 2 refs: Brand/landing/commerce → [brand-systems.md](references/brand-systems.md) + [art-direction.md](references/art-direction.md); App/SaaS/docs → [layout-first.md](references/layout-first.md) + [ux-ergonomics.md](references/ux-ergonomics.md). Enforce the 5-Line Blueprint + Anti-Clutter Ceiling before styling.

## 3. On-Demand References (Max 2 Per Run)
| Need | File |
| :--- | :--- |
| Topologies `T1–T8`, Serif Quarantine & effects | [brand-systems.md](references/brand-systems.md) |
| CSS Grid skeletons, anti-clutter & 1% finish | [art-direction.md](references/art-direction.md) |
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
2. **Squint Critique (≤ 2 shots):** Check desktop + mobile for *(a) Zero clutter & `>=45%` breathing room, (b) Non-template layout, (c) Era-fit non-serif/type voice, (d) 1% finish, (e) Inevitability*. Fix ONLY the **top 3 weakest pixels**, then re-verify.

# Art Direction: CSS Blueprints, First-Shot Anti-Clutter & 1% Craft

Never output the statistical AI skeleton (`[2-col hero] -> [3-col icon cards] -> [3-col pricing]`) or ship cluttered first drafts expecting a second prompt to clean them up.

## 1. Concrete CSS Skeletons (Never Repeat Adjacent Topologies!)
Pick 1 Hero (`T1–T8`), then **strictly alternate** downstream grids (`Sec 2 != Sec 3 != Sec 4`):
- **T1 (Masthead+Strip):** `grid-template-rows: auto auto auto 1fr; min-height: 100svh;` — `clamp(4rem,16vw,15rem)` wordmark → `1px` border-y 3-col meta → `repeat(4,1fr)` frameless strip.
- **T2 (Bottom-Pinned):** `grid-template-rows: auto 1fr auto; min-height: 100svh;` — minimal nav → centered `<=38ch` thesis → flush-bottom `16vw` wordmark (`line-height: 0.84`).
- **T3 (Object-Over-Type):** `place-items: center; min-height: 100svh;` — giant background display (`z:1`) + centered cutout (`z:2`) + 4-corner `11px` mono specs (`z:3`).
- **T4 (Asymmetric Pinboard):** `12-col` grid with uneven spans (`col 1-3` top-left, `col 10-12` upper-right, `col 4-9` dead-center H1 + 1 CTA, `col 2-4` lower-left), stacking cleanly on `390px`.
- **T5 (50/50 Split+Spec):** `grid-template-columns: 1fr 1fr; min-height: 100svh;` — edge-bleed `object-fit: cover` left; right column bold title top + `1px` 2×2 spec grid + full-width bottom CTA.
- **T6 (Swiss Bands):** 3–4 full-bleed rows divided by `1px solid currentColor`; bottom band `7fr 5fr` (giant display left, inset photo right).
- **Downstream Variety (Ban Back-to-Back 3-Card Grids!):** Alternate *Numbered Hairline Index* (`border-t` rows `01 | Title | 1-line proof | ->`, zero boxes), *Sticky Asymmetric Narrative* (`5fr 7fr`), *Full-Bleed Interlude*, and *Spec Ledger* (`tabular-nums` table).

## 2. First-Shot Anti-Clutter Law (Pass 1 = Final Quality)
- **Hero Cap (`100svh`):** Max **3 visual groups** (`Nav`, `Copy/1-CTA`, `Focal Anchor`), keeping **`>= 45%` open whitespace**.
- **Pre-Code Deletion Checklist (Run Silently Before Output):**
  - Cut floating stat chips, rating pills, or notification badges overlaid on hero images.
  - Cut trust-logo strips inside the hero (move below fold only if real).
  - Cut nested containers (card inside bordered box inside tinted wrapper → max 1 surface cue).
  - Cut decorative icons above every heading and filler sub-captions under short titles.
  - Keep `column-gap > row-gap`, `margin-block: 1.75em 0.45em` on headings, and static viewport edges.

## 3. Real Media & 1% Finish
- **Auto-Photos:** Generate palette-matched plates with text negative space (zero text in image), or run `node <skill-dir>/scripts/fetch-media.mjs "<2-3 nouns>" --orientation landscape|portrait --download ./assets/media`. Never invent Unsplash URLs or draw fake SVG rooms/food/people/chrome.
- **1% Finish:** `text-wrap: balance`, `text-wrap: pretty`, brand-tinted `::selection`, `focus-visible` rings, `:active` `scale(0.98)`, `font-synthesis: none`.

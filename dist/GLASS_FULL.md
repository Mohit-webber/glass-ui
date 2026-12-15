# Glass — Full Reference Bundle (Single-File Edition for Gemini Gems, Claude Projects & Custom GPTs)

> Upload ONLY this single `.md` file (or `PROMPT_LITE.md`) in browser AI apps. Do not upload `scripts/*.mjs`—those are local Node.js CLI tools for coding agents.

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

---

<!-- references/art-direction.md -->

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

---

<!-- references/brand-systems.md -->

# Brand Systems: 8 Concrete Topologies, Serif Quarantine & Harmony

Never repeat one house style (travertine + glass pill, serif + cream, or 2-col hero + 3 cards). Pick 1 topology from product soul and lock a verified font.

## 1. The 8 Structurally Distinct Topologies (`T1–T8`)
1. **T1 — Masthead + Edge Strip** *(apparel/retail)*: Hairline nav → `100vw` uppercase sans wordmark → `1px` meta rule → 4-col frameless photo strip (`0` card boxes, `0` hero buttons).
2. **T2 — Bottom-Pinned Mark** *(studios/agencies)*: Atmospheric canvas, quiet 3-line centered thesis, colossal `16–18vw` wordmark pinned flush bottom.
3. **T3 — Object-Over-Type** *(hardware/watches/audio/fashion)*: Edge-to-edge display behind centered cutout/portrait + 4-corner micro-specs (`>= 60%` open space).
4. **T4 — Asymmetric Pinboard** *(creative/editorial)*: Vast open ground, centered H1 + 1 CTA, 3–4 uneven staggered plates (`grid-area` offsets)—zero symmetry.
5. **T5 — 50/50 Split + Spec Grid** *(food/drinks/DTC)*: Left `50%` full-bleed photo; right `50%` bold condensed display top + `1px` ruled spec cells + full-width bottom CTA.
6. **T6 — Swiss Horizontal Bands** *(events/film/launches)*: Chromatic ground split by `1px` horizontal rules; low-left giant grotesk + low-right inset photo.
7. **T7 — Atmospheric Full-Bleed** *(strictly interiors/architecture/hospitality)*: Full-bleed photo, subtle nav or clean glass pill, low-left H1, numbered hairline ledger below.
8. **T8 — Daylight/Graphite Pro Instrument** *(SaaS/fintech/docs)*: Crisp paper (`#F6F4EF`) or calibrated graphite, hairline nav, immediate `tabular-nums` workspace—zero poster theater.

## 2. Serif Quarantine & Verified Type Matrix
Suggesting un-hosted font names causes silent fallback to `Cormorant`/`Playfair`. Use verified fonts:
- **SERIF QUARANTINE:** Serifs (`Cormorant Garamond`, `Newsreader`, `Fraunces`, `Instrument Serif`) ONLY for heritage print, literature, wine, or classical hospitality. **BANNED** on SaaS, fintech, hardware, agencies, modern cafés (16–35), e-commerce, and startups unless requested.
- **Google Fonts Verified (Default ~80% of Builds):**
  - *Neo-Grotesk / Studio:* `Bricolage Grotesque`, `Plus Jakarta Sans`, `Syne`, `Outfit`
  - *Condensed / Poster / DTC:* `Barlow Condensed`, `Archivo`, `Big Shoulders Display`, `Unbounded`, `Oswald`
  - *Technical / SaaS:* `Hanken Grotesk`, `Manrope`, `DM Mono`, `JetBrains Mono`
  - *Tactile Consumer Pop:* `Bricolage Grotesque`, `Fredoka`, `Rubik`
- **Fontshare CDN (Only with explicit `api.fontshare.com/v2/css?f[]=...`):** `Clash Display`, `Satoshi`, `Switzer`, `General Sans`, `Cabinet Grotesk`.
- **Replace AI Defaults on Polish:** Swap `Inter`, `Space Grotesk`, `Roboto`, `Poppins`, `DM Sans`, `IBM Plex Mono` unless custom brand fonts exist.

## 3. Harmony & Earned Effects
- Lock (1) spacing rhythm, (2) 2-color OKLCH ramp + 1 spot accent, (3) 1 `geometry_voice` (`0px`, `6–10px`, or organic pills), and (4) 1 type voice across all sections—while strictly varying section topologies down the scroll.
- Clean refractive glass (`blur(12px)` + `1px` rim, zero heavy shadow stack) ONLY over photos in `T7`; razor `1px` rules in `T1`/`T5`/`T6`/`T8`. Zero glass on boring tools.

---

<!-- references/copy-restraint.md -->

# Copy Restraint & Anti-Botsplaining

Visual craft collapses instantly if the interface sounds like a generic LLM wrapper. Audit and tighten copy alongside layout.

## 1. Banned AI Cliché Clusters (Rewrite Immediately)
Cut empty statistical filler and replace with verifiable specifics:
- **Hollow verbs:** *seamlessly, elevate, empower, unlock, supercharge, revolutionize, streamline, leverage, unleash, transform, reimagine*.
- **Hollow labels:** *next-gen, cutting-edge, game-changing, world-class, bespoke, holistic, intuitive, robust, solutions for your business, crafted with passion*.
- **Fake placeholders:** *Jane Doe, John Doe, Acme Corp, TechFlow, Lorem ipsum*—use realistic domain-accurate sample data.

## 2. The Concrete-Noun Rewrite Rule
Replace abstract benefits with concrete user outcomes, numbers, or domain terms:
- *Slop:* `"Seamlessly streamline your invoicing workflow with AI-powered precision."`
- *Craft:* `"Send GST-ready invoices and export monthly ledgers to CSV in two clicks."`
- *Slop:* `"Elevate your dental experience with cutting-edge care."`
- *Craft:* `"Same-day emergency visits, digital X-rays, and transparent upfront pricing."`

## 3. Eliminate "Botsplaining" & Chrome Clutter
- **Empty states:** Never write cheerful pep-talks or drop cartoon badges. State what is missing in 1 crisp line + 1 direct button (*"No invoices yet."* + `[Create invoice]`).
- **Labels & buttons:** Use direct action verbs (*"Save changes"*, *"Export CSV"*, *"Book visit"*), not vague marketing slogans (*"Get started on your journey"*).
- **Eyebrows & badges:** At most **1** eyebrow/status pill per page—never stack tiny all-caps micro-tags or sparkle emojis (`✨`, `🚀`, `⚡`) above every section heading.
- **Error & helper text:** State what went wrong and how to fix it in plain language, placed immediately next to the affected control.
- **No Prompt Parroting:** Never turn the user's descriptive brief adjectives (`luxury`, `nobility`, `aesthetic`, `snaps`, `modern`) into literal navbar links or slogans (e.g. `"SNAP SPOTS"`, `"POURED TO BE PHOTOGRAPHED"`, `"Luxury Aesthetic Coffee"`). Luxury and photogenic appeal come from restraint and real domain nouns (`House`, `Menu`, `Spaces`, `Salon`, `Reserve`), never announcing themselves.
- **Voice fit:** Match the user's real domain. A local hardware supplier, medical clinic, or B2B ledger should sound plain-spoken, honest, and respectful of the reader's time—never like a VC launch thread.

---

<!-- references/craft-physics.md -->

# Universal Perceptual Physics: Color Optics, Typography & Surfaces

Style-agnostic perceptual rules—never prescribe a house style, card count, or fixed aesthetic.

## 1. APCA Luminance & OKLCH Color Optics
- **APCA targets:** Long-form reading `|Lc| >= 90`; standard body `|Lc| >= 75`; secondary labels/table headers `|Lc| >= 60`; large display (`>= 24px` bold / `>= 36px`) & controls `|Lc| >= 45`.
- **OKLCH & inverse area-to-chroma:** Author tokens in `oklch()` so equal `L` yields uniform visual weight across hues. Balance painted area inversely to chroma: dominant ground (`60%+`, `C <= 0.025`), structural surfaces (`30%`, `C <= 0.06`), focal CTA (`<= 10%`, `C >= 0.14`).
- **Tinted neutrals & hue-shifted ramps:** Replace lifeless `#808080` mid-grays with subtle brand-biased neutrals (`C = 0.008–0.022`). Curve tonal ramps slightly warmer in highlights and cooler in shadows; recalibrate mid-tones across light vs. dark surrounds (simultaneous contrast) and step elevation tiers by `delta-L >= 0.05` for glare/uncalibrated displays.
- **Chromostereopsis & CVD guard:** Never abut two high-chroma (`C > 0.12`) spectrally distant hues (`delta-H > 110deg`, e.g. vivid red on blue/green). Never encode status by hue alone—shift success teal-ward / danger warm-red (`delta-L >= 0.18`) and pair with an icon or text label. Avoid raw `#FFF` on `#000` halation.

## 2. Optical Typography & Micro-Typesetting
Never ban valid fonts (calibrated `Inter Variable` with `cv01`/`ss03` is elite craft). Enforce optical mechanics:
- **True cuts & weight-skipping:** Set `font-synthesis: none` and `font-optical-sizing: auto`. Skip >= 2 weight steps (`700` over `400`, never `500` over `400`); ban weight `< 400` below `16px`; enforce `>= 16px` body/input floor; align mixed-size inline text with `align-items: baseline`.
- **Leading coupled to measure:** Wider columns need taller leading (`1.55–1.65`); narrow cards/display need tighter leading (`1.0–1.25`); multi-line all-caps sit solid (`0.95–1.05`). Set `line-height: 0` on `sup`/`sub` so inline markers never break vertical rhythm.
- **Tracking & alignment:** Tighten `>= 32px` display (`-0.02em` to `-0.04em`), slightly open `<= 12px`/uppercase labels (`+0.01em` to `+0.06em`), **never track out lowercase prose**. Ban centered multi-line paragraphs (`> 2` lines) and unhyphenated narrow `text-align: justify` ("rivers").
- **Data, pairing & punctuation:** Apply `tabular-nums` to tables/prices/KPIs; pair anchor-first by clear contrast (never two similar sans-serifs) normalizing x-height (`font-size-adjust`); use real quotes (`“ ” ‘ ’`), en dashes (`–`) for ranges, em dashes (`—`, never `--`), `hanging-punctuation`, and `text-underline-offset` clearing descenders.

## 3. Shape Coherence, One-Cue Surfaces & Daily Fatigue
- Derive **one** consistent geometry voice from product emotion (`sharp 0–2px`, `chamfered`, `crisp-utility 4–8px`, `soft-tactile 14–28px`, or `hard-stroke` for personal indie tools only).
- **One-Cue Surface Rule:** Frame containers with at most **one** cue (border *or* tonal shift *or* subtle interactive shadow)—never stack border + heavy shadow + `backdrop-blur` + gradient.
- **Media reality & daily fatigue:** Without real photo/3D, carry craft via typography, proportion, real UI, and custom SVGs. Keep `hours-daily` canvases quiet; compact data tables are craft when scanning hundreds of rows.

---

<!-- references/forensics.md -->

# Slop Forensics & Deletion Manifest

## 1. Loud Generic AI Slop (Strip on Sight)
- **Layout:** Centered hero + equal 3-card icon grid; nested cards; uniform padding erasing grouping; `✨ Introducing` pill badges.
- **Typography:** Flat `h1/body` (`< 1.6x`); untrimmed `0` tracking on `>= 32px` headings; proportional digits in tables/KPIs; prose `> 85ch`.
- **Color & Surface:** Default indigo/purple/cyan gradients; competing rainbow icon tiles; border + heavy shadow + `backdrop-blur` + gradient stacked on one box; `> 3` arbitrary radii; muddy mid-grey text.
- **Copy & Motion:** Botsplaining (*seamlessly, elevate, empower, unlock, next-gen, solutions for your business*), *Jane Doe*, emoji chrome, `transition: all`, `ease-in` UI triggers, hover `scale(1.05)` zooms, `scale(0)` pop-ins.

## 2. "Clean AI Slop" & Fancy-Slop Tells (Block Equally Hard!)
Cleaning up colors while keeping the same statistical layout still reads as AI. Strip these subtle AI tells too:
- **The AI Hero Skeleton:** Reflexive `Left: [mono eyebrow -> H1 -> paragraph -> 2 buttons -> 3 vertical-pipe stats]` + `Right: [bordered photo/mockup card]` repeated across every landing page.
- **Micro-chrome crutches:** All-caps mono eyebrow lines directly above `<h1>`; two-tone accent-colored half-headlines (*"Master X with [gold]Y[/gold]"*); boxed photo cards with glowing status-dot caption bars; gratuitous `1px` divider lines between stats; the same `Inter + IBM Plex Mono` stack on every brand.
- **Editorial & agency costumes:** Knee-jerk Instrument Serif + random italic word on utilities; repainting plain light businesses into dark glass + film grain; forced bento grids for linear copy; neon daily-tool rows destroying semantic status.

## 3. Deletion Manifest (5–8 Lines Pre-Edit)
```text
DELETION MANIFEST:
- Break skeleton: <replace 2-col boxed hero + 3-pipe stats with product-fit modern topology>
- Strip chrome: <eyebrow pill/line above H1, two-tone H1 split, boxed photo border, status dot, glass overlays>
- Cut copy: <cliché tagline + retail star widgets + emoji chrome>
- Fix motion & physics: <remove transition-all/ease-in/hover zooms; add reduced-motion>
```
Apply deletions first in one pass. Every kept element must pass: *"What functional clarity, spatial feedback, or product feeling breaks if deleted?"*

---

<!-- references/layout-first.md -->

# Clean-Start: Layout-First Architecture Protocol

When building from scratch, **design the structure before touching colors, fonts, shadows, or motion.** Weak layout dressed up with styling is how fancy slop is born.

## Step 1 — Define the Real Content & Primary Path
Before sketching grids, answer in plain notes:
1. **What must be immediately clear above the fold?** (For a service: what you do + direct contact/booking action. For a tool: the active workspace/data. For a product: sharp concrete claim + proof + primary CTA. For docs: title, summary, navigation.)
2. **What is the single primary user action**, and what secondary paths support it without competing?
3. **What real data, copy, and media exist?** Design strictly for actual content lengths—never invent 3 fake feature blocks just to fill a 3-column row.

## Step 2 — Plan Hierarchy, Grouping & Density (Pure Structure)
Map the page or workspace skeleton with **zero visual decoration**:
- **Grouping by proximity, not boxes:** Related items stay tightly spaced (`4–12px`); distinct groups separate with deliberate breathing room (`24–64px+`). Only add a container border/fill when proximity alone cannot clarify boundaries.
- **Density matches usage cadence:**
  - High-frequency tools/catalogs: compact scannable rows, persistent navigation, immediate filters, zero scroll theater.
  - Reading/docs: comfortable single reading column (`55–72ch`), clear heading anchors, predictable sidebar/TOC.
  - Brand/product stories: varied section pacing (alternate wide focal moments with tighter proof/detail bands so the page breathes instead of repeating identical stacked grids).
- **Anti-symmetry check:** Never repeat the same multi-column card template back-to-back. Let content structure dictate layout (lists for sequential steps, tables for comparisons, split rows for cause/effect, single-column prose for narrative).

## Step 3 — Responsive Collapse Plan (`1440px` <-> `390px`)
Decide how every zone adapts to mobile *before* styling:
- Primary action and core navigation stay effortless on `390px` with `0px` horizontal overflow.
- Complex tables either prioritize key columns, stack cleanly, or scroll inside an explicit bordered overflow container.
- Interactive targets remain thumb-comfortable (`>= 40–44px` hit area on touch).

## Step 4 — Layer Product-Matched Visual Craft
Only after Steps 1–3 hold together as a plain grayscale wireframe:
1. Apply the coherent **shape language** matching the product's emotional register.
2. Build the **luminance surface ladder** + single primary accent hue + semantic states.
3. Calibrate **typography** (scale jump, optical tracking, `tabular-nums`, line-height).
4. Add only **earned micro-interactions** that pass the Deletion Test.

---

<!-- references/motion-physics.md -->

# Motion Physics & Frequency-Zero Restraint

Load **only** when interactive transitions, state choreography, or scroll motion genuinely serve the product. Motion is spatial feedback—never decoration.

## 1. Easing Curves (Physical Intuition)
- **Entrances & exits (user-triggered):** Use punchy custom `ease-out` (e.g., `cubic-bezier(0.22, 1, 0.36, 1)` or `cubic-bezier(0.16, 1, 0.3, 1)`). Starting fast makes the interface feel instant.
- **Ban `ease-in` on UI triggers:** Slow starts create physical perceived lag the exact millisecond a user clicks or hovers.
- **On-screen repositioning / morphing:** Use crisp `ease-in-out` (`cubic-bezier(0.45, 0, 0.55, 1)`) or a well-damped spring (minimal overshoot; avoid bouncy cartoon springs on serious tools).

## 2. Distance-Scaled Timing (`< 300ms` UI Rule)
- **Button press / active micro-feedback:** `100–150ms` (subtle tactile `scale(0.97–0.98)` on `:active`).
- **Tooltips & small popovers:** `125–180ms`.
- **Dropdowns, selects, menus:** `150–240ms`.
- **Modals, drawers, sheets (longer travel):** `220–340ms` enter; exits **20–30% faster** than entrances.
- **Object permanence:** Never animate from `scale(0)`—enter from `scale(0.94–0.97)` + `opacity: 0` so elements feel physically present.

## 3. Interruptibility, GPU Safety & Frequency-Zero Rule
- **Frequency-Zero Rule (Critical):** High-frequency actions repeated dozens/hundreds of times per hour—`⌘K` command palettes, keyboard list navigation, table row selection, rapid tab switching, subsequent tooltips inside an open group—must run at **`0ms` instant response**.
- **Interruptible by default:** Reversing a toggle mid-transition (e.g., pressing `Escape` while a drawer opens) must redirect smoothly without snapping or locking input.
- **GPU properties only:** Animate `transform` and `opacity` only. Ban `transition: all` and layout-thrashing properties (`width`, `height`, `top`, `left`, `margin`).
- **Reduced motion (mandatory):** Always include `@media (prefers-reduced-motion: reduce)` (or `useReducedMotion()` in Motion/Framer) that removes spatial travel and retains instant state/opacity clarity.
- **Scroll choreography (product/express only):** Never trap text behind unrevealed `opacity: 0` scroll triggers if JS fails or user scrolls fast; one-shot entrances on full-viewport sections (`toggleActions: "play none none none"`).

## 4. V1 Hard Sensory Disqualifiers (WebGL & Web Audio)
- **WebGL / Three.js / GLSL:** Default-off in V1. Never add animated shader backgrounds or 3D canvases as wallpaper masking weak layout or copy.
- **Web Audio UI SFX:** Default-off in V1. Permanently disqualified on reading-heavy, form-heavy, or high-frequency productivity apps where repeated clicks cause fatigue.

---

<!-- references/stack-react.md -->

# Stack Module: Surgical React / Next.js / Vite Refactor Safety

Load when polishing or building React, Next.js, or Vite apps. In Retouch mode, **working logic is sacred**.

## 1. Zero-Breakage Refactor Boundaries
Before modifying any component:
- **Preserve public contracts:** Keep component names, exported symbols, prop interfaces, event handlers (`onClick`, `onChange`, `onSubmit`), refs, `data-testid` attributes, and form `name`/`id` bindings intact.
- **Preserve state & routing:** Never rewrite data fetching, hooks, context providers, URL routes, or validation logic while fixing UI craft unless a bug directly breaks layout or accessibility.
- **Minimal localized diffs:** Fix shared design tokens (`globals.css` / theme variables) and layout primitives first so improvements cascade cleanly without rewriting 40 files needlessly.

## 2. Structural Anti-Slop Refactoring in JSX
- **Flatten wrapper div soup:** Unwrap redundant `<Card><CardContent><div className="p-4 border ...">` nesting when plain semantic layout (`<section>`, `<ul className="divide-y">`, CSS Grid) produces cleaner hierarchy.
- **Semantic HTML & accessibility:** Keep real `<button>` for actions, `<a>`/`<Link>` for navigation, proper heading ladder (`h1` -> `h2` -> `h3` without skipping levels for visual size), `<label htmlFor>` on inputs, and `aria-label` on icon-only controls.
- **Real state coverage:** Ensure `loading`, `empty`, `error`, and `disabled` states inherit the same calm restraint as the happy path—no layout jump when skeletons swap to content, no botsplaining empty states.

## 3. Next.js & Vite Craft Hygiene
- **Fonts:** Load at most 1–2 purposeful families via `next/font` or local `@font-face` with `display: 'swap'` and CSS variables; remove unused Google Font `<link>` tags left behind by AI scaffolding.
- **Hydration & SSR safety:** Never read `window`/`matchMedia` during initial render; avoid flicker-inducing JS layout hacks where pure CSS Grid/Flex/Container Queries solve the layout natively.
- **Images & media:** Set explicit `width`/`height` or `aspect-*` ratios to prevent Cumulative Layout Shift (CLS). Never render giant decorative inline SVG blobs or unoptimized placeholder images.
- **Verification:** After surgical edits, confirm TypeScript/build (`tsc --noEmit` or project build script) and existing tests still pass cleanly.

---

<!-- references/stack-tailwind.md -->

# Stack Module: Tailwind CSS Hygiene

Load only when Tailwind CSS is present. Keep utility usage tokenized, consistent, and free of default-kit slop.

## 1. Token Discipline Over Arbitrary Scatter
- Centralize surfaces, ink tiers, border colors, and primary accent as CSS custom properties (`@theme` in Tailwind v4 or `tailwind.config` theme tokens in v3)—avoid scattering raw hexes (`bg-[#1a1c23]`) across JSX.
- Pick **1–2 consistent radius tokens** matching the product's geometry voice (e.g., `rounded-none`/`rounded-xs` for sharp, `rounded-md` for crisp utility, `rounded-2xl` for soft tactile) plus `rounded-full` strictly for circular avatars/toggles. Never mix `rounded`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, and `rounded-3xl` randomly across sibling cards.

## 2. Strip Default Tailwind AI Clichés
- **Ban default purple/indigo gradient soup:** Remove unmotivated `bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500` or `from-purple-600 to-blue-600` hero/button defaults unless it is an explicit brand color.
- **Ban cue stacking on one element:** Never combine `border` + `shadow-xl`/`shadow-2xl` + `backdrop-blur-*` on standard cards. Choose one framing cue:
  - Hairline border (`border border-neutral-200` / `dark:border-white/10`), **or**
  - Subtle tonal surface shift (`bg-neutral-50` on `bg-white`), **or**
  - Calibrated subtle elevation (`shadow-xs` / `shadow-sm`).
- **Fix muddy muted text:** Check Tailwind's `text-gray-400` / `text-slate-400` on light backgrounds and `text-neutral-500` on dark backgrounds—they frequently fail APCA `Lc 60/75`. Step ink tokens explicitly to meet APCA targets.

## 3. Built-In Craft Utilities to Enforce
- **Numeric alignment:** Always add `tabular-nums` to table cells, currency values, percentages, dates, and KPI counters.
- **Optical typography:** Pair large display headings (`text-4xl`+) with tight tracking (`tracking-tight` / `-tracking-[0.03em]`) and `leading-[1.05]`–`leading-[1.15]`; cap reading blocks with `max-w-prose` (`65ch`).
- **Safe transitions:** Replace every `transition-all` with explicit GPU-safe properties (`transition-colors`, `transition-opacity`, `transition-transform`) + crisp timing (`duration-150 ease-out`) + `motion-reduce:transition-none`.
- **Keyboard focus:** Preserve visible, high-contrast `focus-visible:outline-2 focus-visible:outline-offset-2` states on every interactive control; never strip `outline-none` without a clear replacement.

---

<!-- references/ux-ergonomics.md -->

# UI/UX Ergonomics: Interaction, Forms, Navigation & States

Distilled engineering laws for usable, low-friction software—applied without imposing a preset visual style.

## 1. Interaction Architecture & Cognitive Load
- **Default-first utility:** Never gate launch behind splash theater or config pickers. Infer the 95% default state and render immediate utility with a 1-click override.
- **Cognitive > Visual > Motor load & 4-item chunks:** Don't overcrowd screens just to save one click. Group nav links, filter chips, pricing tiers, and card metadata into `<= 4` items per chunk.
- **Zero mental math:** Pre-compute decision values (countdowns, totals, deltas) and strip internal database/route IDs from user tables; surface alerts inline at the point of decision.
- **Undo over confirmation:** Execute reversible actions immediately with Undo. Reserve confirmation modals strictly for irreversible/billing actions, name the exact target object, and never use ambiguous pairs (`[Keep plan]` / `[Cancel subscription]`, never `[Cancel]` / `[Yes]`).
- **Mainstream isolation:** Keep primary screens focused on the core repetitive task; tuck rare edge cases into secondary links.

## 2. Form Ergonomics & Control Semantics
- **Control-to-cardinality matrix:**
  - `2–4` single-select options -> visible radio group (never a `<select>` dropdown).
  - `5+` single-select options -> scrollable/searchable dropdown.
  - Multi-select committed via Submit -> checkboxes.
  - Instant-apply setting (no Submit) -> toggle switch.
  - Approximate range -> slider paired with numeric input.
- **Form geometry & labels:** Single-column fixed `max-width` container (never fluid full-width stretches); persistent visible labels (never placeholder-only); size fields to expected data length (narrow ZIP/CVC/expiry); chunk `5+` fields into spaced groups or steps.
- **Validation & optional cues:** Mark only minority optional fields (`(optional)`) instead of red `*` on every field; validate inline on blur/completion and **never wipe filled fields on server error**.

## 3. Navigation, Touch Targets & Interactive Elevation
- **Visible-first nav:** Keep navigation persistently visible for `<= 5` core routes (never bury 3–5 main routes in a hamburger drawer); cap desktop top nav at `<= 7` items.
- **Tab-bar parity & touch floor:** Label either 100% or 0% of bottom-bar icons (never mixed); give mobile interactive targets `>= 44x44px` hit areas (`60px+` bottom bars with `env(safe-area-inset-bottom)`), bind clickable `<label>`s to radios/checkboxes, place the primary advancing CTA on the right in button pairs, and omit `Back` on step 1.
- **Interactive-only elevation:** Reserve subtle hue-tinted shadows (`5–10%` opacity, never harsh `#000`) strictly for clickable elements. Never put drop shadows on disabled controls, static prose, or standard form inputs; never invert dark-mode shadows into white glows.

## 4. Card Scent, Media Scrims & State Completeness
- Put only click/skip decision signals on cards—enforce `line-clamp`/ellipsis truncation and missing-image fallbacks so uneven data never breaks grid rhythm.
- Always place a directional gradient scrim behind text overlaid on photography.
- Engineer every interactive state cleanly: `default`, `hover`, `active`, `focus-visible`, `disabled`, `loading`, `error` (with a concrete fix), and 1-line actionable `empty` states.

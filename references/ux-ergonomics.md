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

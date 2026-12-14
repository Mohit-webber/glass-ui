# Art Direction: Modern Topologies, Contemporary Type & 1% Craft

Never default to the same 2-column AI hero skeleton, boxed cards, or recycled `Inter + Mono` combo. Match composition and voice to the product's world.

## 1. Six Modern Compositional Topologies (Choose by Product, Never Default to Boxed 2-Col)
1. **Edge-to-Edge Full-Height Split (`100svh`):** One half (`45–50vw`) is a quiet color/ink plane with generous middle negative space and bottom-anchored typography + single CTA; the other half bleeds clean photography straight to the viewport edge—zero outer card border.
2. **Full-Bleed Cinematic Canvas (`100svh`):** Edge-to-edge atmosphere/photo with a calm directional veil; single-tone monumental headline anchored low-left or off-center; quiet floating corner nav—no boxy top bar.
3. **Monumental Wordmark + Offset Manifesto:** Oversized edge-to-edge display typography spanning top or bottom edge, 60%+ intentional breathing void, and one offset positioning block aligned to a strict grid track.
4. **Broadsheet Editorial Grid:** Asymmetric staggered imagery and text columns with `column-gap > row-gap`, sticky context rails (`4fr / 8fr`), and varied band cadence—zero equal-card repeats.
5. **Tactile Index / Direct Artifact Entry:** Oversized title directly above interactive folder tabs, directory rows, or live workspace—zero marketing filler.
6. **Direct Utilitarian Workspace (`tool` / `read` / `service`):** Immediate utility on screen 1 (symmetrical `~62ch` prose for reading; compact tables/forms for daily tools).

**Spatial Laws:** Ban reflexive eyebrows above `<h1>` and two-tone half-colored headlines (use ONE unified ink color + scale/line-breaks for drama). Keep `column-gap > row-gap`, `margin-block: 1.75em 0.45em` on headings, and viewport edges strictly static (`animation: none`).

## 2. Contemporary Type Voices & User Assets
- **User-supplied fonts:** Wire dropped `.woff2`/`.ttf`/`.otf` via `@font-face` (`font-display: swap`) or `next/font/local`.
- **Break the `Inter + IBM Plex Mono` habit:** Prefer **single-family scale dominance** (`4x–6x` display-to-body jump) or 1 purposeful contemporary pairing from modern foundries (Fontshare: `Satoshi`, `Switzer`, `General Sans`, `Clash Display`, `Cabinet Grotesk`, `Boska`; Google: `Geist`, `Bricolage Grotesque`, `Syne`, `Instrument Sans`, `Cormorant Garamond`, `Fraunces`, `Plus Jakarta Sans`, `Barlow Condensed`). Use monospace *only* when data/code genuinely earns it—never as decorative chrome.
- **Photography:** Bleed cleanly to edges or grid tracks (no boxed photo cards with status dots); angle human gaze toward the headline/CTA; add subtle directional scrims behind overlaid text; unify mixed photo sets via subtle duotone (`grayscale(1)` + multiply tint).

## 3. The 1% Tactile Finish
- `text-wrap: balance` on headings, `text-wrap: pretty` on prose, brand-tinted `::selection`, `focus-visible` rings, `:active` `scale(0.98)`.
- Subtle dark-mode top inner edge (`inset 0 1px 0 rgba(255,255,255,0.06)`) on elevated panels; subtly warm/cool light canvases (`#F7F6F2`) lifting `#FFFFFF` controls; custom `1.5px`-stroke SVG marks/schematics when `media = none`.
- On `hours-daily` tools and local services, express craft through proportion, typography, and calm clarity—never poster theater.

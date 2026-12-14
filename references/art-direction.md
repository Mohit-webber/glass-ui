# Art Direction: Modern Topologies, Contemporary Type & 1% Craft

Never default to the same 2-column AI hero skeleton, boxed cards, or recycled `Inter + Mono`. Match composition and voice to the product's world.

## 1. Six Modern Compositional Topologies (Never Default to Boxed 2-Col)
1. **Edge-to-Edge Full-Height Split (`100svh`):** One half (`45–50vw`) is a quiet color/ink plane with middle negative space and bottom-anchored typography + single CTA; the other half bleeds clean photography to the viewport edge—zero outer card border.
2. **Full-Bleed Cinematic Canvas (`100svh`):** Edge-to-edge photo with calm directional scrim; single-tone monumental headline anchored low-left or off-center; quiet floating nav—no boxy top bar.
3. **Monumental Wordmark + Offset Manifesto:** Oversized edge-to-edge display typography, 60%+ breathing void, and one offset positioning block aligned to a strict grid track.
4. **Broadsheet Editorial Grid:** Asymmetric staggered imagery and copy with `column-gap > row-gap`, sticky context rails (`4fr / 8fr`), and varied band cadence—zero equal-card repeats.
5. **Tactile Index / Direct Entry:** Oversized title directly above interactive tabs, directory rows, or live workspace—zero marketing filler.
6. **Direct Utilitarian Workspace (`tool` / `read` / `service`):** Immediate utility on screen 1 (`~62ch` prose for reading; compact tables/forms for daily tools).

**Spatial Laws:** Ban eyebrows above `<h1>`, dual competing hero buttons, and two-tone half-colored headlines (use ONE ink color + scale/line-breaks). Keep `column-gap > row-gap`, `margin-block: 1.75em 0.45em` on headings, and static viewport edges (`animation: none`).

## 2. Contemporary Type, Real Media & Strict Anti-Clip-Art Ban
- **User fonts:** Wire dropped `.woff2`/`.ttf`/`.otf` via `@font-face` (`font-display: swap`) or `next/font/local`.
- **Break `Inter + IBM Plex Mono`:** Prefer **single-family scale dominance** (`4x–6x` display-to-body) or 1 modern pairing (Fontshare: `Satoshi`, `Switzer`, `General Sans`, `Clash Display`, `Cabinet Grotesk`, `Boska`; Google: `Geist`, `Bricolage Grotesque`, `Syne`, `Instrument Sans`, `Cormorant Garamond`, `Fraunces`, `Barlow Condensed`). Use mono *only* for real specs/code.
- **Photography & Anti-Clip-Art Rule:** Bleed real photos cleanly (no boxed cards + status dots); angle gaze toward headline/CTA; add directional scrims behind overlaid text. **STRICT BAN:** Never draw fake SVG scenes (vector windows, rooms, cups, food, people, blobs) to fake photos, and never render fake macOS browser chrome or squished multi-page SVG strips—SVG is strictly for `1.5px` UI icons, minimal geometric marks, or real technical schematics.

## 3. The 1% Tactile Finish
- `text-wrap: balance` on headings, `text-wrap: pretty` on prose, brand-tinted `::selection`, `focus-visible` rings, `:active` `scale(0.98)`.
- Subtle dark-mode top inner hairline (`inset 0 1px 0 rgba(255,255,255,0.06)`) on elevated panels; subtly tinted light canvases (`#F7F6F2`) lifting `#FFFFFF` controls. On `hours-daily` tools and local services, express craft through proportion, typography, and clarity—never poster theater.

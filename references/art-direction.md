# Art Direction: Topologies, Art-Directed Photography & 1% Craft

Never default to the same 2-column AI hero skeleton—and never repeat the same "travertine + floating glass pill + low-left H1" look across unrelated brands.

## 1. Diverse Hero & Section Topologies (Match Product World)
1. **Diagonal Chromatic Split (`100svh`):** Bold angled `clip-path` color planes framing a diagonal photography slit, giant condensed display flipping contrast across seams, vertical spine nav (`0px` corners).
2. **Playful Chromatic Stage (`100svh`):** Vivid daylight ground + smooth organic SVG/CSS wave contour + chunky left display type + tilted real product cutouts floating right.
3. **Industrial Showroom (`100svh`):** Frost-silver daylight field + giant low-contrast ghost wordmark behind centered isolated hardware + micro-spec hairline header + quiet low-left caption.
4. **Modular Exposed Grid (`100svh`):** Viewport-filling rounded-cell matrix revealing visual subject behind seams + bottom-docked nav + live telemetry side rail.
5. **Centered Macro / 50-50 Dual Split (`100svh`):** Dead-center macro photography with bracketed `[01]` nav + bottom-center anodized CTA, OR razor 50/50 split planes with centered seam monogram.
6. **Edge-to-Edge Split / Full-Bleed Canvas (`100svh`):** Reserved strictly for interiors, architecture, hospitality, or editorial storytelling—never every brand.
7. **Direct Utilitarian Workspace (`tool` / `read` / `service`):** Immediate utility on screen 1 (`~62ch` prose; compact tables/forms).

**Spatial Laws:** Ban eyebrows above `<h1>`, dual competing hero buttons, and two-tone half-colored headlines (except deliberate seam color inversions on Diagonal Poster #1). Keep `column-gap > row-gap`, `margin-block: 1.75em 0.45em` on headings, and static viewport edges.

## 2. Art-Directed Photography & Anti-Clip-Art Protocol
- **Proactive Photo Art Direction (when image-gen tool exists):** On photo-driven brands, generate 1–3 cohesive images matching the locked palette, lighting direction, and exact aspect ratio. Specify: *(a) camera/medium (medium-format studio, macro lens, architectural daylight), (b) clean negative space where text will sit, (c) zero text/logos/watermarks inside the image*.
- **Verified Stock Fetch (when no image-gen tool exists):** Run `node <skill-dir>/scripts/fetch-media.mjs "<2-3 concrete nouns>" --orientation landscape|portrait --download ./assets/media` and inspect/verify before wiring. Never invent Unsplash URLs from memory.
- **Photography & Anti-Clip-Art Ban:** Bleed real photos cleanly (no boxed cards + status dots); add calm directional scrims only behind overlaid text. **STRICT BAN:** Never draw fake SVG scenes (vector rooms, windows, cups, food, people, blobs) to fake photography, and never render fake macOS browser chrome or squished multi-page SVG strips—SVG is strictly for `1.5px` UI icons, geometric marks, organic background wave contours, or technical schematics.

## 3. The 1% Tactile Finish
- `text-wrap: balance` on headings, `text-wrap: pretty` on prose, brand-tinted `::selection`, `focus-visible` rings, `:active` `scale(0.98)`, `font-synthesis: none`.
- Match material finish to grammar: razor `1px` hairlines on Industrial/Poster/Swiss; subtle elevated paper cards on Daylight SaaS; quiet `inset 0 1px 0 rgba(255,255,255,0.06)` on calibrated dark tools.

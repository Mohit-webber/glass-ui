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

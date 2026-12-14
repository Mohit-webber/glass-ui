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

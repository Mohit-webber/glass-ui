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

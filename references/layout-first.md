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

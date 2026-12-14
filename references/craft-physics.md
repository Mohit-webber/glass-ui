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

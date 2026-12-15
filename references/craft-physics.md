# Universal Perceptual Physics: Color Optics, Ring-Depth & Type Compression

Style-agnostic perceptual invariants distilled from real production design systems (Apple, Linear, Vercel, Stripe, Wise, Airbnb, Claude, Ferrari)—never a fixed template.

## 1. 90% Neutral Ladder, APCA & Zero-Gradient Discipline
- **90% Neutral + 1 Surgical Accent:** Elite sites spend `>= 90%` of viewport area on a calibrated neutral ladder (e.g. cool stone `#FFFFFF -> #F5F5F7 -> #EBEBEB`, warm paper `#F6F4EF -> #FAF9F5 -> #E8E6DC`, or native obsidian `#08090A -> #0F1011 -> #191A1B`) punctuated by **ONE surgical CTA/active accent** (`<= 10%` area). **Ban decorative background/button gradients**—create scroll drama via photography and binary light/dark section alternation.
- **APCA targets:** Long-form reading `|Lc| >= 90`; body `|Lc| >= 75`; secondary labels `|Lc| >= 60`; display (`>= 36px`) & controls `|Lc| >= 45`.
- **OKLCH tinted neutrals & CVD guard:** Tint neutrals subtly toward brand hue (`C = 0.008–0.022`); never raw `#808080` or harsh `#FFF` on `#000` halation (`#F7F8F8` on `#08090A` or `#171717` on `#FFFFFF`). Step elevation by `delta-L >= 0.05`. Never abut opposing high-chroma hues (`delta-H > 110deg`) or encode status by hue alone.

## 2. Display Compression, Weight Personality & Micro-Typesetting
- **Compress display, relax prose:** Large display (`>= 40px`) MUST compress tightly (`line-height: 0.88–1.08`, `letter-spacing: -0.03em to -0.05em`) while body prose breathes (`line-height: 1.55–1.65`, `letter-spacing: normal`). Never leave `h1` at generic `lh: 1.3; ls: 0`.
- **Intentional weight voice:** Vary weight by brand soul—whispered authority (`300` display), engineered precision (`500–600`), or stamped billboard (`800–900`). Set `font-synthesis: none`, `font-optical-sizing: auto`, skip `>= 2` weights for contrast, enforce `>= 16px` body/input, align inline text by `baseline`.
- **Data & punctuation:** Apply `tabular-nums` to all tables/prices/KPIs; open `<= 12px` uppercase tracking (`+0.04em–0.08em`), never track out lowercase prose; ban centered `> 2`-line paragraphs and unhyphenated `justify`; use real quotes (`“ ”`), en/em dashes (`–`, `—`), and clean `text-underline-offset`.

## 3. Shadow-as-Border, One-Cue Surfaces & Radius Discipline
- **Shadow-as-border:** Prefer zero-blur hairline rings (`box-shadow: 0 0 0 1px rgba(0,0,0,0.08)` light / `1px solid rgba(255,255,255,0.08)` dark) over thick default gray borders. When elevating interactive cards, stack tight ring + soft brand-tinted ambient lift (`0 0 0 1px rgba(0,0,0,0.05), 0 4px 12px -4px rgba(15,23,42,0.08)`).
- **One-Cue Surface & One Radius Family:** Frame boxes with max **1 cue** (ring *or* tonal shift *or* subtle lift—never border + heavy shadow + blur + gradient). Lock **1 radius family** per brand (`0–2px` precision | `6–8px` instrument | `16–24px` warm tactile | `9999px` pill CTAs). Keep `hours-daily` tools quiet and scannable.

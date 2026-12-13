# DESIGN.md: Platinum Tints & Customs

Direction: **the bay on Maidstone Road.** Whitewashed block walls, a blue tiled floor, "DASH CAMS" painted on the wall in blue. The page is light and cool (platinum, not cream), with the floor's blue as the one accent and a dark navy sheet for the reviews.
Facts live in SPEC.md.

## 1. Colour

| Token | Value | Use |
|---|---|---|
| `--paper` | `#EEF0F3` | page background |
| `--paper-2` | `#E2E5EA` | raised surfaces on light |
| `--ink` | `#0C1322` | text, the review sheet |
| `--ink-dim` | `#4A5163` | secondary on paper (≥ 7:1) |
| `--line` | `#C9CED6` | hairlines on paper |
| `--on-ink-dim` | `#A9B0BE` | secondary on ink (≥ 7:1) |
| `--accent` | `#1F4FD8` | floor-tile blue: links, numbers, buttons (white text on it ≈ 6.5:1) |

No gradients except photo scrims. No purple even though the ambient photos are purple.

## 2. Type

- Display: **Bricolage Grotesque** 800, tight, sentence case (not uppercase: the other mockups shout, this one talks). Mobile `clamp(2.3rem, 10vw, 3.6rem)`, desktop up to `5.6rem`.
- Body: **Figtree** 400 to 600.
- Labels: Figtree 600 uppercase 0.75rem, tracking 0.12em.

## 3. Grid

4 / 8 / 12 columns; margins 18 / 32 / 56 px; gutters 12 / 20 / 24 px; max 1440 px.

## 4. Layout

1. **Hero (sticky)**: desktop split, text on columns 1 to 6 on paper, photo 054 on columns 7 to 12 full height. Mobile: photo on top 56 % of the screen, text below on paper (no scrim needed).
2. **Review sheet** (ink) slides over: "5.0", "108 Google reviews", topic chips with counts, quotes.
3. **Signature: the wall.** 24 rear windows, same bay, same angle, in a tight grid (6 columns desktop, 3 mobile). Above it three bigger jobs. Headline: "Same bay. Same angle. Another car."
4. **Inside the car**: ambient, CarPlay, starlight (placeholder), dash cams. Asymmetric collage, big Velar interior left.
5. **Services**: numbered groups, two columns.
6. **Find us**: card over a photo, hours, map link.
7. Notes, footer with big phone number.

## 5. Components

Buttons 48 px, radius 999px (pill, unlike the others) solid accent with white text, or outline ink. Lucide icons only. Dashed placeholders.

## 6. Images

Phone originals are 3024 px, exported at 480 to 1280. Hero eager and preloaded; wall tiles 360 px, lazy.

## 7. Banned here

House anti-slop list, plus purple/neon "ambient" glow effects, hexagon decoration, "luxury", "premium", "elevate", "experience".

# Hero v1.17 · Figma nav, darker zenith (2026-12-09)

Built on v1.16, following Michał's Figma sketch (node 7421:3586, frame "00").

## Navigation, per the sketch

| | Figma | Here |
|---|---|---|
| Logo | 144 × 18, `#D3B878` | 144px, gold, centred in a box as wide as the CTA (then at the left margin) |
| Gaps | 48px | 48px |
| Links pill | `rgba(245,245,245,.1)`, blur 2px, 1px `#D3B878` edge, radius 32, padding 24, 38px between items, white Hanken Medium 14 | same, 40px high |
| CTA | `#D3B878`, padding 24, 38px high, 11px ring (stroke 3) + `#F5F5F5` Medium 14 | same |
| Top of the nav | 24px | 24px |

Notes on the sketch:

- **No chevrons:** the sketch shows none, so they are gone. The ▾ items stay buttons for the dropdowns to come.
- **"services":** lowercase in the sketch, read as a typo and kept as "Services".
- **Weight:** the sketch uses Medium (500), so the type is back from 400 to 500.
- **Contrast:** white on `#D3B878` is about 1.9:1 and the gold logo on the light sky is low contrast too. Both are well below AA. Worth deciding before final.
- **Positions:** with the logo box matching the CTA, the cluster is symmetric. At 1415 it sits within about 14px of the sketch.

## Darker top edge, through the dither

The sketch uses a gradient rectangle (`#777` → transparent, multiply, 152px). Here the darkening is part of the image instead:

- **In the shader, before the dither:** a multiply toward `#777`. The darkened sky is therefore drawn with dots, like the rest of the frame (`zenith*` in `homepage/lib/dither/dither.js`).
- **Natural, not a mask:**
  - The edge follows the sky's own texture (noise from the image coordinates), so it is not a straight line.
  - The falloff is long and soft (`pow(k, 1.6)` over 34% of the height).
  - Bright sky darkens most and the figures barely.
- **Palette:** two darkened sky colours are added to the palette, so the dither has colours to step through and no band appears.
- **During the flight:** it fades out over the first 30% of the flight.
- **Settings:** `ZENITH` in `index.html` (strength 0.9, colour `#777777`, size 0.34).

Older versions render as before: `zenith` defaults to 0.

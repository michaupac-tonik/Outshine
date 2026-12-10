# Hero v1.49 · With section 2

The approved hero so far, in one version:

- **Base: v1.47d** (branch `claude/hero-background-344d61`, approved by Michał on 2026-12-10): the present-day figures (`?fig=a-nano-r`, reframed), the v1.46 look, `?look=`, `?fig=`, `?embed=1`. Only the picture files in use are copied (`cover-c-a-nano-r.jpg`); the other `?fig=` variants live in v1.47.
- **Ported from v1.46f/g** (branch `feat/hero-ui`, commit `7716173`): the client logo crawl (with Tines, Clearbit and Heap) and the glowing O that follows the logo's O every frame. Applied as the same diff, unchanged.
- **New: section 2 v1.5** (the proof strip, approved by Michał), from `hero/section-2/v1.5/`. The mockups, their reasoning and the earlier versions are in `hero/section-2/`.

`lib/dither/dither.js` is unchanged.

## Section 2 in the page

- **Layout:** two columns on the 12-column grid, the block centred in the picture's area.
  - Left (columns 2–5): the three facts one under another. The numbers are D2 (Redaction 10, a step under the H1). Each caption is body S 14 in ink-2, in two balanced lines.
  - Right (columns 8–11): the quote in Redaction 10 at 22px, then the name and the role in S 14. Its last line sits on the same baseline as the last caption.
  - The "~" and the opening quote mark hang outside the column line.
- **Picture while the strip is in (direction A):** the proof wash goes 0.55 → 0.62, the dither spread 1 → 0.4 and the cells ×1.5. All three ease in with the wash (`proofWashAt`, 0.1–0.3) and back out as the strip leaves (`QUOTE.out`), so the flight after it is as before.
- **Reveal:** the hero's own (16px from below with a fade, 900ms, `cubic-bezier(.16, 1, .3, 1)`), on a clock of its own. It starts when the scroll passes the point where the nav turns ink (progress 0.24) and resets when the scroll goes back above it, so it plays again on the way down.
  - Order: each fact in turn (the number word by word, 80ms apart, then its caption), then the quote, then the name and the role.
  - It replaces v1.46's scrubbed `--say`. The way out is still scrubbed: the strip fades with the scroll over `QUOTE.out` (0.56–0.66).
  - Reduced motion: no animation, the strip simply appears.
- **Review:** `?at=0.45` holds the hero at that scroll progress, for stills and the compare page. It is not part of the design.

## Contrast in the page

Contrast is measured over the live dither under each line box, without the paper glow. The table shows the median / the worst 5%.

At 1440 × 900, by scroll progress:

| Text | 0.26 (the strip starts to appear) | 0.38 | 0.50 |
|---|---|---|---|
| Numbers (ink) | 13.0 / 10.9 | 14.3 / 13.0 | 14.3 / 10.9 |
| Captions (S 14, ink-2) | 10.2 / 8.6 | 11.2 / 10.2 | 11.2 / 10.2 |
| Quote (R10 22, ink) | 10.2 / 9.6 | 13.0 / 10.2 | 13.0 / 10.2 |
| Name (S 14, ink) | 13.0 / 10.9 | 13.0 / 10.2 | 13.0 / 10.2 |
| Role (S 14, ink-2) | 10.2 / 8.6 | 10.2 / 8.0 | 8.6 / 8.0 |

At 0.38 the values are the same at 1280 × 800 and 1920 × 1080. The lowest value anywhere is 8.0:1; AA asks for 4.5:1. In v1.46, the captions were at 4.1–4.3 in the worst 5%.

Also checked at 1280, 1440 and 1920: every caption runs to two lines, and the two columns end on the same line (625px at 1280, 819px at 1920).

## Still

- `stills/v1.49-section2-1440.png`: the page at progress 0.45, 1440 × 900.

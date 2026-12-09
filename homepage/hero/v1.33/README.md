# Hero v1.33 · One weight, an even lede, firmer rules, chevrons (2026-12-09)

Built on v1.32 after Michał's review.

## One weight

- **Before:** nav links were Hanken 400 and buttons 500.
- **Now:** buttons step down to 400, so the nav and both buttons are one weight. A further step down (300) is possible if 400 still reads heavy.
- **Antialiasing:** greyscale antialiasing on the page (`-webkit-font-smoothing: antialiased`). Light type on the dark frame no longer renders a weight heavier than it is. This was the main reason the 400 lede read as medium.
- **Softer text shadow:** `.16` at 14px (was `.22` at 12px). The shade over the frame carries the contrast now.

## An even lede

- **Two paragraphs, two blocks of about the same width.**
- `fitLede()` tries column widths from 22 to 36em, measures each balanced paragraph's widest line and keeps the most even result. It picks the middle of that run, so small font differences do not flip it.
- **The column then shrink-wraps to the text,** so it is centred on the page by the type, not by an empty margin.
- **Result at every width:**
  - first paragraph: 2 lines (314 / 332px);
  - second paragraph: 3 lines (326 / 339 / 352px);
  - column 354px, centred (543–897 at 1440).

## Firmer rules and outlines

- **The proof bar's hairline is 1.5px at 36% white** (was 1px at 28%). The end ticks are 1.5 × 10px.
- **The secondary button's outline is 1.5px at 60% white** (was 1px at 50%). The fill covers it (`--bw: 1.5px`).

## Chevrons

- **Both buttons end with a small right chevron** (8px, 1.4 stroke) in place of the arrow. The nav's "Talk to an expert" has one too now.
- **It nudges 3px right on hover.** It is copied into the disc fill, so it turns colour with the label.

## Measured

| Viewport | Lede | Proof bar | Partners | Nav CTA |
| --- | --- | --- | --- | --- |
| 1280×720 | 463–817 | 655–697 | 768–1258 | 1099–1258 |
| 1440×900 | 543–897 (440–630 high) | 825–871 | — | — |
| 1920×1080 | 783–1137 | 997–1046 | 1324–1888 | — |

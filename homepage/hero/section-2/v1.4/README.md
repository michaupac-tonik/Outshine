# Section 2 · v1.4: body text, centred

This is v1.3 with two changes from Michał.

**1. The body style (S 14/1.45, Hanken 400, as in the hero's lede) for running text.**
- The captions under the numbers use it, in ink-2, up to 15em wide.
- So does the quote, in ink.
- The byline was already S 14.

Spacing on the ink:
- From a number's baseline to its caption's cap height: 24px.
- From the quote to the byline: 16px.
- Between the facts: 48px at 1440.

**2. The block is centred on the viewport.**
- The grid rows are now `1fr auto 1fr`. In v1.3 the block sat a little low, to leave room for the nav.
- Across, the block spans columns 2–11, so it is centred on the 12-column grid.
- The bottom lines of both columns still share one baseline (`align-self: last baseline`).

The section now uses two styles: **D2** for the numbers and **S 14** for everything else. Both are on the hero's scale.

## Checks

Centre of the block: from the top of the first number to the last baseline.

| Viewport | Centre across | Centre down |
|---|---|---|
| 1280 × 800 | 640 of 640 | 397 of 400 |
| 1440 × 900 | 720 of 720 | 447 of 450 |
| 1920 × 1080 | 960 of 960 | 537 of 540 |

Contrast, measured the same at all three widths (median / worst 5%, without the glow):

| Text | Ratio |
|---|---|
| Captions | worst 8.9 |
| Quote | 10.5 / 9.9 |
| Role | 8.2 |

All of them pass AA (4.5:1).

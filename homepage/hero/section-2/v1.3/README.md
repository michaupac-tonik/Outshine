# Section 2 · v1.3: two columns

Michał's composition, built on v1.2:

- **Left column (columns 2–5):** the three facts, one under another. Each fact is a number in D2 with its caption in L 22 under it. The "~" hangs fully into the margin again, because in a single column nothing stands to its left.
- **Right column (columns 8–11):** the quote in L 22, then the byline in S 14: the name in ink, the role in ink-2. The last line of the byline sits on the baseline of the last line of the facts. This is done with CSS `align-self: last baseline`, so it holds at every width.
- **No logo** in the quote.
- The two columns share one row, centred a little low, because the nav sits over the top. The figures keep the top of the frame between them.

Unchanged:
- From v1.2: the type scale (D2, L 22 and S 14, all Hanken 400 except the numbers).
- From v1.1: A's treatment of the picture (wash 0.62, spread 0.4, cells ×1.5), spacing on the ink, and the paper glow.

## Checks (1280 × 800, 1440 × 900, 1920 × 1080)

**Last baselines.** The last caption and the role share a baseline at every width. Their line boxes end 3px apart, which is only the difference between the L and S line heights.

**Contrast**, median / worst 5%, measured without the glow:

| Text | Ratio |
|---|---|
| Captions | 11.2 / 8.2–8.9 |
| Quote | 10.5 / 9.9 |
| Name | 10.5 |
| Role | 8.2 |

**Overflow.** There is no horizontal overflow.

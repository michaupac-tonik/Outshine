# Hero v1.29 · The opening fully centred (2026-12-09)

Built on v1.28. Michał's decision: the H1 may overlap the figures.

- **The opening is exactly centred.** `.opening` centres the H1, the lede and See results between the nav and the proof bar, with no push.
  - The v1.28 guard (`placeOpening()`, which moved the block below the figures' feet) is still in the file but switched off with `FIGURE_GUARD = false`.
  - Line 1 of the H1 now crosses the legs of the left figure.
- **Everything else is as in v1.28:**
  - the 16px centred lede;
  - logos only in the proof bar;
  - the client quote centred in ink during the second scroll.

Measured H1 / lede / proof-bar tops:

| Viewport | H1 top | Lede end | Proof bar top |
| --- | --- | --- | --- |
| 1280×720 | 195 | 492 | 655 |
| 1440×900 | 272 | 590 | 825 |
| 1920×1080 | 339 | 697 | 997 |

In v1.28 the H1 sat about 100px lower.

# Hero v1.40 · The opening on column 2, outline primary, text tertiary (2026-12-09)

Built on v1.39, after Michał's notes:
- The lede stays centred under the H1 even when the opening moves. Move the whole block, without setting it left inside, and do not stick it to the left edge.
- Stay on the page's grid and columns.
- Swap the buttons. The outline becomes the primary in the nav, and "See results" becomes a tertiary: text and chevron. The tertiary must not read as lede text, so the button labels go to capitals, globally.

## The opening on the grid

- **The page grid** is the mega menu's: 12 columns inside the nav margins, with 24px gutters.
- **The whole opening block starts on the line of column 2** (`--open-col: 2`). That gives one full column of room from the margin.
- **Inside the block nothing changed from the centred version:** the lede is centred under the H1. Its vertical position is unchanged too.

| Viewport | Column 2 / H1 | Lede (centred under the H1) |
| --- | --- | --- |
| 1280×720 | 127–730 | 233–624 |
| 1440×900 | 142–821 | 286–677 |
| 1920×1080 | 189–1094 | 446–837 |

## Buttons

- **Primary is the 2px outline pill** (60% white), "Talk to an expert" in the nav.
  - On hover the cream disc rises and the label turns ink. The v1.38 fix keeps the edge clean: hovered the background is `rgb(248, 246, 240)`; after leaving, transparent again.
  - In the dark nav state (mega menu open) the outline is ink at 50% and the disc is ink with a cream label.
- **Tertiary** ("See results") is the label and the gold chevron circle, with no pill, outline or disc. On hover the chevron flies through its circle.
- **Every button label is set in capitals:** Hanken 400, 13px, tracking 0.07em. A button never reads as a line of the lede.
- **The chevron circle is unchanged:** gold, white chevron, 2px stroke.
- **The filled primary and the secondary style are gone from this version.**

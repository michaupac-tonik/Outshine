# Hero v1.38 · The outline as thick as the chevron, a clean primary hover (2026-12-09)

Built on v1.37. Michał's notes:
- The outline button needs a thicker stroke, as thick as the chevron.
- The primary button leaves a faint artefact and a white outline on hover.

## One stroke

- **The secondary button's outline is 2px** (was 1.5px). It stays at 60% white.
- **The chevron's stroke is 2px too** (was 1.4px) in every button, so the outline and the chevron are one line weight. The hover fill covers the outline (`--bw: 2px`).

## Clean primary hover

- **The cause.** The rising disc is a dark copy laid over the cream button. At the rounded edge the cream underneath was anti-aliased into a thin light rim around the dark fill.
- **The fix.** Once the disc has filled the button, the button itself takes the fill colour, and its border turns transparent. There is nothing light left under the edge.
- **On leaving,** the button gets its own colour back before the disc starts to set. The swap happens under a full cover, without a transition, so it is invisible.
- **Measured:**
  - hovered `rgb(33, 33, 33)`;
  - after leaving `rgb(248, 246, 240)`.

Everything else is as in v1.37: centred opening, gold circle, white chevron.

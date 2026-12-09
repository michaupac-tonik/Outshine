# Hero v1.4 · Evolving clouds (2026-12-09)

Same as v1.3 (Air = 1 approved: the sky and the horizon clouds drift constantly), plus slow cloud evolution.

## What changed

- **Evolution:** the cloud puffs change shape in place, slowly, instead of only travelling. It is a time-morphing warp: two noise fields scroll against each other, so nothing moves in one direction.
  - **Horizon clouds:** in the band `horizonY0`–`horizonY1` (0.60–0.86 in image Y), strength 0.006 UV.
  - **Main cloud** (the one with the figures): inside the moving layer, strength 0.005 UV. The figures and their feet sit in a rigid protect ellipse (`protect*`), so they never warp and the feet stay planted.
- Speed: `evolveSpeed` 0.05 (a slow morph; one full change of shape takes roughly 20–30 s).
- Review panel: new "Evolve" slider (0–3×). Cursor, Air and Scroll are unchanged from v1.3.
- `window.hero` exposes the renderer for review in the console.

Checked at 1440×900 with a diff map between two evolution times: the cloud body and horizon change by 22–25% of pixels, and the figures do not change.

New parameters in `homepage/lib/dither/dither.js`: `evolveTime`, `evolveScale`, `horizonEvolve`, `horizonY0/Y1`, `layerEvolve`, `protectX/Y/RX/RY` (all off by default).

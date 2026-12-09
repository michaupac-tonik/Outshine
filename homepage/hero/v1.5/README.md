# Hero v1.5 · Living cloud core (2026-12-09)

Same as v1.4, plus evolution in the centre of the main cloud.
Feedback on v1.4: the cloud edges evolve nicely, but the centre stood still. Two reasons: the centre has little contrast, so a small warp barely shows, and the figures' protect ellipse reached down into the top of the cloud.

## What changed

- **Tighter protection:** the protect ellipse now covers the figures and their feet only (`protectRY` 0.128, soft edge 0.12 instead of 0.25).
- **Cloud core** (`core*` ellipse over the cloud body):
  - larger, slower rolling of the puffs (`coreEvolve` 0.012 UV, at half the noise scale);
  - light and shadow drifting slowly across the puffs (`coreShade` 0.07), which makes the motion visible inside the low-contrast centre.
- The "Evolve" slider scales the edges, the core and the horizon together.

Checked at 1440×900 with a diff map between two evolution times: about 43% of the cloud centre changes (v1.4: almost none), and the figures stay unchanged.

New parameters in `homepage/lib/dither/dither.js`: `protectSoft`, `coreX/Y/RX/RY`, `coreEvolve`, `coreShade`. Defaults keep v1.4 and earlier rendering as before.

# Hero v1.3 · Drifting sky (2026-12-09)

Same as v1.2 (cover C · Painterly, Michał's framing, cursor motion unchanged), with stronger air motion.
Feedback on v1.2: the cursor motion is fine, but the air was too faint. The sky and the clouds above the horizon should be in constant, subtle motion.

## What changed

- **Continuous drift (flow map):** the sky is sampled twice, each sample travelling along the wind on offset phases, and the two are cross-faded in a loop (7 s cycle).
  The clouds keep drifting without the image running away or showing a seam. The wind direction wobbles slightly with noise, so it is not a straight conveyor.
  Speed is about the same at the top of the sky and at the horizon clouds (`driftTop` 1.2, `driftHorizon` 1.0). Below the horizon (`skyLine`) and inside the cloud with the figures nothing drifts.
- **Billowing:** a larger, slower warp (`flowScale` 1.6 × 5, amplitude doubled), so the clouds swell as well as move.
- Scrolling still stirs the air (it speeds up the drift and billowing for a moment).

Measured at 1440×900: over 3 s, 25–34% of sky pixels change (v1.2: about 6%).

The review panel's "Air" slider scales both drift and billowing (0–3×).
New parameters in `homepage/lib/dither/dither.js`: `driftAmount`, `driftPhase`, `driftAngle`, `driftTop`, `driftHorizon` (all off by default).

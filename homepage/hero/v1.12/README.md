# Hero v1.12 · Dawn in layers (2026-12-09)

Feedback on v1.11: a good direction, and the objects catch the light well. To check: the light spreading in layers instead of a circle.

## How it works

Same as v1.11: the scene is built from clean black, dot by dot, in Bayer order, in the final palette (warm and dim at first light). Only the way the light spreads changes:

- **Layers (default, `layers` 6):** the frame fills in horizontal bands.
  - It starts with the band at the horizon (`sun` y 0.9), then each band of sky above it in turn.
  - The ground lights up right after the horizon.
  - Within a band the dots sweep slightly from the sun's side (left).
- **Brightness:** bright parts still light up ahead of dark ones, so the cloud and the sky catch the light first and the figures stay silhouettes the longest.
- **Circle:** as in v1.11, available on the review panel for comparison.

## Review panel

- **Light: layers / circle:** switches the shape and replays.
- **Dawn:** scrubs the sunrise.
- **Replay dawn:** plays it again.

## Shader

New in `homepage/lib/dither/dither.js`: `dawnLayers` (0 = circle; N = number of bands). v1.11 renders as before.

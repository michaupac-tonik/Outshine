# Hero v1.10 · Dawn as a loader (2026-12-09)

Feedback on v1.9: the pixels were too visible. The colour should go from black/greyscale to the background, and the start should work like a loader: as empty and clean as possible, with no details.

## Timeline (about 5 s)

| Time | What happens |
|---|---|
| 0 – 0.4 s | Clean black: one flat colour (`#0a0a0a`, checked), no dither, nothing on screen. |
| 0.4 – 2.6 s | The greyscale image surfaces brightest-first: the light sky and the cloud appear before the darker parts. |
| from about 1.9 s | Colour arrives with a soft, wide front from the light at the horizon on the left (`band` 0.8). Behind it cells switch to the final frame in Bayer order. |
| about 5.3 s | The final frame (v1.8). |

- **Cells stay at 2px all the way.** There is no coarse phase any more.
- **The greys are a 16-step warm-neutral ramp,** so the dither dots in the greyscale phase stay fine and quiet.
- **Grey brightness matches the final frame's luminance** (checked: sky 213 grey vs 217/209/186 in colour), so colour arriving does not change the light, only the hue.
- **No stars and no glow.**
- **Scroll and reduced motion:** scrolling speeds the loader up, as before. `prefers-reduced-motion` shows the final frame.

No FLORA night image was generated. With a black → greyscale → colour transition it would not add anything.

## Review panel

The Dawn slider scrubs the whole timeline. Replay dawn plays it again.

## Shader

New in `homepage/lib/dither/dither.js`:

- `dawnMono` (loader style), `dawnExposure` (0 black → 1 full greyscale), `dawnBand` (width of the soft edge of the front).
- `nightPalette` now takes up to 16 colours.

v1.9 renders as before.

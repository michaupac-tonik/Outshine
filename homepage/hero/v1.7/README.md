# Hero v1.7 · Flight into the cloud (2026-12-09)

Same look and motion as v1.6 (Michał's JSON, Air 2.2, Evolve 3). The scroll is rebuilt after three notes on v1.6:

1. On the way in the dither faded and the painting's brush strokes took over. The dither should stay the structure of the image the whole time.
2. It felt like zooming into a flat picture. It needs depth and several planes.
3. The path felt straight at first, then turned slightly.

## Straight flight (note 3)

v1.6 moved the frame centre linearly toward the target while the zoom grew exponentially, so the target first drifted away from the centre and then came back: that read as a turn.
Now the camera flies straight toward one image point just under the figures' feet (`target`). That point stays put on screen (the vanishing point), and everything expands around it, as in real forward motion.

## Planes (note 2)

Each plane expands at its own rate relative to the camera (`DIVE.planes`):

| Plane | Factor | At the end (camera zoom 9) |
|---|---|---|
| Sky | 0.28 | about 1.9× |
| Horizon | 0.40 | about 2.4× |
| Ground | 0.40 → 1.25, faster toward the bottom (perspective) | up to about 15× |
| Main cloud + figures (the moving layer) | 1.0 | 9× |
| Two mist planes | 1.7 and 2.6 | wisps that fly past the lens in the middle of the flight |

When the cloud grows faster than the sky behind it, the area it used to cover is filled with sky sampled from both sides of it at the same height (`diveFill`), so it leaves no ghost.

## The dither stays the structure (note 1)

- The cells grow as the camera gets closer: 2px → about 4px (`cellGrow`).
- The dither gets a little stronger: `amount` 0.18 → 0.26.
- Brush strokes are softened in image space before the dither (`blur`), so magnified paint texture does not take over.
- The hand-off to the light section is an ordered-dither dissolve: cells switch to `#f4f1ee` in Bayer order (`dissolve`, 70–98% of the track), instead of the image fading out.
- The last frame is exactly `#f4f1ee` (checked: one colour).

## Fix

With Evolve 3 the drifting shadow in the cloud centre darkened its mid-tones enough for the palette dither to pick the figures' dark coat colours, which made dark dotted patches at close range.
v1.7 uses light only, no shadow (`coreShadeLightOnly`). v1.5 and v1.6 render as before.

New shader parameters in `homepage/lib/dither/dither.js`: `diveLog`, `diveTX/TY`, `diveSky/Horizon/Ground/Cloud`, `diveFill`, `mist`, `mistColor`, `blur`, `dissolve`, `coreShadeLightOnly`. With `diveLog` 0 the old rendering path runs unchanged.

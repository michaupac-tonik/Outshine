# Hero v1.1 · Background (2026-12-09)

Background only. No copy, navigation or layout yet: we are building the hero step by step.
The layout is fully fluid for desktop (tested at 1280×720, 1440×900 and 1920×1080). 1440 is the design reference width, not a fixed canvas.

Preview: `python3 -m http.server 4321 --directory homepage`, then open `/hero/v1.1/`.
The switcher in the bottom-right corner is for review only (image A/B/C × dither look).

## Image

Three covers generated in FLORA (project "Outshine Playground", 2026-12-09). Each is an original composition built on the motif of Magritte's *Infinite Recognition*: two people on a cloud above the land.
The painting itself was not used as an input. Magritte's work is still under copyright, and a derivative of the painting would need a licence for a commercial site.

| | Model | Notes |
|---|---|---|
| A | GPT Image 2.6 Sunburst | sea and fields, one figure pointing toward the horizon |
| B | GPT Image 2.6 Sunburst | wind streaks in the sky (works well with dither), a man and a woman |
| C | Nano Banana 3 | the quietest and closest to the motif: two men facing each other, a lot of open sky |

## Dither

Rendered live in WebGL by `homepage/lib/dither/dither.js`, in screen space, so the cells stay crisp at any size and DPR.
The same shader drives the tool at `homepage/tools/dither/`: tune there, copy the JSON, paste it into `LOOKS`.

- **Painterly:** a 12-colour palette extracted from the image, 8×8 Bayer matrix, 2px cells, fade to dark at the bottom. Subtle texture.
- **Coarse:** 8 colours, 4×4 matrix, 3px cells. Close to the Hoplite references.
- **Pastel:** a fixed palette taken from the Figma reference (7255:386).

## Next

- Pick the image and the look.
- Typography on a 1.272 scale, then the layout (to be built only after the background is approved).

# Hero v1.2 · Living background (2026-12-09)

Base: cover C · Painterly, with Michał's settings from the dither tool (focusX 0.42, focusY 0.47; everything else as Painterly).
Still background only. Preview at `/hero/v1.2/`; the panel in the bottom-right corner is for review (motion strength 0–2× and pause).

## Motion

All motion is computed in the shader before the dither, so the dither pattern stays fixed to the screen and the colours shift under it. That is the "living" dither shimmer from the references.

- **Cursor:** the cloud with both figures follows the cursor slightly, with easing; the land moves gently the other way (parallax depth). The cloud also floats on its own (slow bob).
  It is a soft ellipse in image UV (`layerX/Y/RX/RY`). Its core moves rigidly, so the figures never warp, and its edge blends into the sky. No cut-out or second image needed.
- **Air:** the sky flows on a slow horizontal noise field (wind streaks). It stops at the horizon (`skyLine`), so the land and the figures stay still.
- **Scroll:** the cloud rises faster than the land as the hero scrolls away (the "rising higher" motif), and scrolling stirs the air (a gust that decays).
- `prefers-reduced-motion`: a static frame.
- Rendering pauses when the hero is off screen.

The motion parameters live in `homepage/lib/dither/dither.js` (`overscan`, `parallax*`, `layer*`, `flow*`, `skyLine`). They default to 0, so v1.1 renders as before.

## Later

- Sunrise reveal (night → this frame): planned as a night grade and a reveal mask in the same shader.

# Hero v1.8 · Flight into the cloud, figures kept clear (2026-12-09)

v1.7 was approved. Two changes:

- **The figures are never touched by the wind.** The wind itself (billowing, drift, gusts) never reached the figures; the cause was the mist planes in the flight, which move with the wind and passed over the figures. The mist now skips them: a protect zone around the figures in the cloud plane (`mistProtect`). It is wider than the figures' ellipse, because their square corners (shoulders, feet) stick out of it.
- **Gust 2.0 by default** (Michał). The slider now goes up to 3.

Checked at 1440×900 with Gust 2 and the cloud's own movement switched off: across the start of the flight (25–45% of the track) no pixel of the figures changes between frames (v1.7: up to 5%).

New shader parameter: `mistProtect` (off by default, so v1.7 renders as before).

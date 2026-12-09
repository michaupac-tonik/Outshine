# Hero v1.35 · The chevron flies through its circle (2026-12-09)

Built on v1.34. Michał's note: instead of nudging a few pixels, the chevron flies out to the right past the circle and comes back in from the left.

- **On hover or focus** the chevron's mask layer animates through its circle in 0.5s (`@keyframes chev-through`):

  | Phase | What happens | Easing |
  | --- | --- | --- |
  | 0–45% | Out to the right, +16px, until it is past the circle's edge | Accelerating |
  | 46% | Jumps to −16px, outside the left edge | — |
  | 46–100% | Back to the centre | Decelerating |

- **Nothing shows at the jump.** Outside the circle the cut-out has nothing to cut, so the chevron simply vanishes at the right edge and reappears at the left.
- **The circle stays still.** The disc fill's copy runs the same animation, so the swapped colours stay in step.
- **It plays once per hover.**
- **Reduced motion:** no animation.
- **Measured** (computed mask position across the animation):

  | Time | Offset |
  | --- | --- |
  | 0 | 0 |
  | 0.2 | +1.9px |
  | 0.44 | +14.2px |
  | 0.47 | −14.4px |
  | 0.7 | −2.1px |
  | 1 | 0 |

Everything else is as in v1.34.

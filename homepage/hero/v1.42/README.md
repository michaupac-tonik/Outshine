# Hero v1.42 · A steady H1 while it develops (2026-12-09)

Michał: the H1 and the whole block jump while the Redaction line steps through its cuts.

- **Cause.** The cuts (Redaction 100 → Regular) differ in width: at 1440 the line ran 373–383px, so the letters shifted and the lede, centred under the H1, drifted by ±3px. Nothing moved vertically.
- **Fix.** Each letter keeps the width of its final Regular cut (measured once, set in em so it scales), and the glyph sits centred in it. At 1440 the line holds 380px through every cut; the H1 and the lede stay at their v1.41 positions.
- **Loading.** All seven cuts are preloaded, and the animation starts only once they are in, so no cut pops in late.

Everything else as in v1.41.

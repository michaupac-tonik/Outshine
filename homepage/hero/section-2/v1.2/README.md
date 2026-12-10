# Section 2 · v1.2: on the hero's type scale

This version builds on v1.1 (direction A, styled). The picture treatment and the composition are unchanged. Michał asked for two changes:

1. **The client's logo instead of an avatar-like mark.**
   - The byline starts with the whole Clearbit logo, in ink, as in the hero's logo bar.
   - The logo is 24px tall here, against 21.5px in the bar, because here it signs a quote.
2. **Type on the hero's own scale.**
   - The section now uses three text styles, all of which the hero has or adds as one named step. Nothing sits off the scale and there are no extra weights.

| Style | Set as | Used for |
|---|---|---|
| D1 | Redaction 10, 105px at 1440, line-height .85, tracking -.03em | the hero's H1 (not used here) |
| **D2** (new) | as D1, one step down: `clamp(56px, 5.6vw, 108px)`, 81px at 1440 | the three numbers, unit included ("16 years" at one size) |
| L 22/1.3 | Hanken 400 | captions and the quote. L is already the hero's quote style. |
| S 14/1.45 | Hanken 400 | the name (ink) and the role (ink-2). A step down is a colour, not a weight, as in the hero. |

Removed from v1.1:
- The small "years" unit, which was off the scale.
- Weight 500 on the name.

**Still not consistent:** in the hero, the lede is S 14, while here the captions are L 22. In the next iteration of the hero, its lede should probably move up to L (or to M 16), for the same legibility reason the client gave.

## Contrast

Same colours as v1.1, so the same results at 1280, 1440 and 1920 (median / worst 5%):

| Text | Ratio |
|---|---|
| Captions | 11.2 / 8.2–8.9 |
| Quote | 14.3 / 11.3 |
| Name | 14.3 / 11.3 |
| Role | 11.2 / 8.9 |

"16 years" fits its three columns at every width: 232 of 291px at 1280.

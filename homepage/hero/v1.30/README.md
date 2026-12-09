# Hero v1.30 · Pixel-dissolve buttons, optical centre, left-set lede (2026-12-09)

Built on v1.29 after Michał's review and his reference recording of button hovers. The reference was the "LEARN MORE" button that fills through square pixels.

## Optical centre

- **The opening now sits a little below its geometric centre:** `--optical: clamp(18px, 3.2vh, 40px)`, which is about 29px at 1440×900.
- **Why:** the H1's letters rise above its tight line box (`line-height .776`), and the block is heaviest at the top, so the exact centre read high.

## Lede

- **Set left (ragged right), in a 34em column centred on the page.** The lede's box centre equals the page centre at every width.
- **See results follows the lede's left edge.**
- `text-wrap: pretty` replaces `balance`, which suited centred text.

## Pixel-dissolve buttons

- **What happens on hover:**
  - A canvas under the label fills the button with square 5px cells.
  - The order is the hero's 4×4 Bayer matrix mixed with each cell's x position (`xBias 0.7`). So the fill sweeps from left to right with an ordered-dither edge, the same language as the background.
  - Each cell steps through 4 tones on the way, as in the reference.
  - When the button is more than half full, the label flips colour.
  - Leaving sweeps it back the same way.
- **Interruptions are smooth.** Every cell moves toward the current target on its own after its delay, so leaving mid-sweep reverses cleanly.
- **Colours:**

  | Button | Idle | Fills into |
  | --- | --- | --- |
  | Primary (nav) | cream | ink (`--px-to`), label turns cream |
  | Primary in the dark nav state | ink | cream |
  | Secondary (See results) | outline | cream, label turns ink |

- **Timing (`PX` in the script):** sweep 0.34s, step 0.12s per cell, so it is full in about 0.5s.
  - Measured: 44% filled at 160ms, 100% at 760ms. After leaving: 80% at 200ms, 0% at 900ms.
- **Focus** triggers it as well as hover.
- **Reduced motion:** the fill swaps instantly.

## Measured

| Viewport | H1 top | Lede | Proof bar top |
| --- | --- | --- | --- |
| 1280×720 | 218 | 349–515 | 655 |
| 1440×900 | 300 | 452–618 | 825 |
| 1920×1080 | 373 | 566–732 | 997 |

# Section 2 · v1.5: a voice in Redaction

This is v1.4 with three changes from Michał.

## 1. The quote is set apart from the running text

- **Quote:** Redaction 10 (the face of the H1 and the numbers) at L 22/1.3, in ink.
- **Captions and byline:** the body style, S 14 Hanken.
- **Spacing:** from the quote's last baseline to the byline's cap height is 24px, measured on the ink.

## 2. Longer caption lines, always two

- The captions under the numbers may run up to 21em (about 300px).
- They always break in two balanced lines. A caption short enough to fit on one line gets a measure of about 60% of its length, so balanced wrapping breaks it in two. This is done in JS (`twoLines`).
- Result at 1280, 1440 and 1920: 2 / 2 / 2 lines.

## 3. The reveal, as in the hero

It works the same way as hero v1.46:
- One clock.
- Every element slides 16px up with a fade, 900ms on `cubic-bezier(.16, 1, .3, 1)`.
- Web Animations, with `fill: backwards`.
- No motion under `prefers-reduced-motion`.

The order on the clock:

| Start (s) | Element |
|---|---|
| 0 | `21` |
| 0.12 | its caption |
| 0.24 / 0.32 | `16`, `years`: word by word, with the H1's 80ms gap |
| 0.36 | its caption |
| 0.48 | `~70%` |
| 0.60 | its caption |
| 0.75 | the quote |
| 0.87 / 0.99 | the name, then the role: the lede's 120ms gap |

Everything is in by about 1.9s. The hero's opening takes about 2.2s.

In this mockup, the reveal plays once the picture is in, and the **Replay** button plays it again (`?clean` hides the button). In the page, it starts when the strip arrives with the scroll and resets when the scroll goes back above it. This is a change from v1.46, where the strip was scrubbed by the scroll (`--say`).

## Checks

At 1280, 1440 and 1920:
- The last caption and the role still share a baseline.
- There is no horizontal overflow.

Contrast, the same at every width (median / worst 5%, without the glow):

| Text | Ratio |
|---|---|
| Captions | worst 8.9 |
| Quote (R10 22px) | 10.5 / 9.9 |
| Role | 8.2 |

# Section 2 · v1: legible proof over the pixels

Three directions for section 2 of the hero (the proof strip), isolated from the rest of the page. They answer the client's note that the scroll text is hard to read, because the pixelation behind it is too dark and the type is too small and thin.

- Source: hero v1.46 (`homepage/hero/v1.46/index.html`, commit `fa415bd`).
- Copy: unchanged. The working draft Michał approved.
- Open `index.html`, or one page at a time. `?clean` hides the review switch.

## The frozen moment

Each page renders the real WebGL dither (`lib/dither/dither.js`, unchanged) of `v1.1/img/cover-c.jpg`, using the v1.46 LOOK, MOTION and DIVE numbers with every motion off (`stage.js`).

The picture is frozen at **scroll progress 0.38**. That is where v1.46's `--say` reaches 1 and the whole strip is in. The plateau lasts until 0.56, and 0.38 is the darkest point of it, with the figures still visible, so it is the hardest honest case.

What it looks like at that moment:
- Camera zoom: about 2.5×.
- Cells: 2.7px.
- Proof wash: 0.55.

The picture asset is never changed. A page may only change how this section treats it.

## The directions

| | Picture | Type | Layout |
|---|---|---|---|
| **v1.46** (`baseline.html`) | as is | numbers in Hanken (the H1's first line), captions and quote S 14, captions in ink at 66% | facts on columns 2–10, the quote 4 columns wide |
| **A · Calmer light** (`a.html`) | whole frame: wash 0.55 → 0.62, dither spread 1 → 0.4, cells ×1.5. The scene turns into broad patches of tone with pixel edges, not a fine checker. | numbers in Redaction 10 (52–96px), captions and quote L 22 in solid ink-2 / ink, name S 14 at 500 | as v1.46, the quote on columns 2–8 |
| **B · A clearing of light** (`b.html`) | as is, plus a field of paper cells on the picture's own cell grid. It opens from the left edge, where the light comes from, and dissolves back into the scene in Bayer order, like v1.46's hand-off. | numbers in Hanken as in v1.46, captions and quote L 22 | one block on columns 2–7: facts as rows (number, caption beside it), the quote under them. The figures keep the right. |
| **C · A sheet of sand** (`c.html`) | untouched | numbers in Redaction 10, captions and quote L 22 | v1.46's logo bar grows into a sand sheet at the foot of the screen, with the frame's inset and 8px corners: three facts of 4 columns each, then the quote |

Notes on A:
- A stronger wash alone was tried first. At 0.78 the picture flattened into one even checker: lighter, but busier, not calmer.
- What helps is the softer dither, more than the extra wash.

## Contrast

Method:
- Each page samples the composited pixels under each text element's line boxes: the dither canvas plus any overlay canvas, or the solid sheet in C.
- It computes the WCAG contrast ratio of the text colour against every pixel.
- The table shows the **median / the worst 5%** (the darkest 5% of the background under the text).
- To re-measure, run `measure()` in the console.
- AA asks for 4.5:1 at body sizes and 3:1 for large text (24px, or 18.7px bold).

| | 1280 × 800 | 1440 × 900 | 1920 × 1080 |
|---|---|---|---|
| **v1.46** captions (S 14, ink 66%) | 4.6–5.0 / 4.2–4.3 | 4.6–5.0 / 4.2–4.3 | 4.5–5.0 / 4.1–4.3 |
| v1.46 quote (S 14, ink) | 12.2 / 9.9 | 12.2 / 9.9 | 11.3 / 9.4 |
| v1.46 name (S 14, ink 66%) | 4.6 / 4.3 | 5.0 / 4.3 | 4.6 / 4.3 |
| **A** captions (L 22, ink-2) | 11.2 / 8.2–8.9 | 11.2 / 8.2–8.9 | 9.6–11.2 / 8.2–8.9 |
| A quote (L 22, ink) | 11.3 / 10.5 | 11.3 / 10.5 | 11.3 / 9.9 |
| A name (S 14 500, ink-2) | 11.2 / 8.9 | 11.2 / 8.9 | 11.2 / 8.9 |
| **B** captions (L 22, ink-2 on paper) | 11.7 / 11.7 | 11.7 / 11.7 | 11.7 / 11.7 |
| B quote (L 22, ink on paper) | 14.9 / 14.9 | 14.9 / 14.9 | 14.9 / 14.9 |
| B name (S 14 500, ink-2) | 11.7 / 11.7 | 11.7 / 11.7 | 11.7 / 11.7 |
| **C** captions (L 22, ink-2 on sand) | 10.9 / 10.9 | 10.9 / 10.9 | 10.9 / 10.9 |
| C quote (L 22, ink on sand) | 13.9 / 13.9 | 13.9 / 13.9 | 13.9 / 13.9 |
| C name (S 14 500, ink-2) | 10.9 / 10.9 | 10.9 / 10.9 | 10.9 / 10.9 |

What the numbers show:
- In v1.46, the captions and the name fail AA in their darkest 5% (4.1–4.3:1). That is the 66% ink at 14px, not the darkness of the picture. The quote in full ink already passes well.
- A keeps the type over the picture and still holds 8:1 or more everywhere. It is the only direction where the dither stays under the words.
- B and C put the type on a solid colour, so the result is the same at every width. Their cost is in the picture: B gives up the left of the scene, and C gives up its lower part.

## Files

| File | What it is |
|---|---|
| `stage.js` | The frozen picture, `ditherField()` (Bayer-ordered paper cells on the picture's grid) and `measure()` |
| `base.css` | Tokens, the stage and the 12-column grid |
| `switch.js` | The review switch (not design) |
| `stills/` | Stills at 1440 × 900 |

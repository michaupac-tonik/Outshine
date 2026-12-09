# Hero v1.28 · A centred opening, the quote during the flight (2026-12-09)

Built on v1.27 after Michał's review.

## Opening

- **The H1, the lede and See results are one centred block.**
  - `.opening` spans the space between the nav and the proof bar, and centres its content both ways.
  - The lede text is centred too.
  - The H1 keeps its own rule from v1.27: line 2 starts under the pivot word, measured in em.
- **The figures set a floor.** Centred exactly, the H1 would sit over the legs of the two figures on the cloud.
  - `placeOpening()` computes the screen position of the figures' feet: the bottom of the protected ellipse, `protectY + protectRY` in image UV, mapped through the cover fit.
  - If the H1's letters would go above that line, the block moves down (`--push`) just enough to clear it, and never into the proof bar.
  - At 1280, 1440 and 1920 this push is about 100px. The H1 ends up about 20px higher than in v1.27, while the lede and button are centred and more compact.
  - **To centre fully, the H1 would have to overlap the figures, or the image framing would have to change.** That is Michał's call.

## Lede

- **One size, smaller:** M = 16/1.5 (18 in v1.27). The two thoughts are separated by a line break with 6px, not an empty line.
- `text-wrap: balance` and a maximum width of 36em, so both paragraphs wrap evenly when centred.

## Proof bar

- **Logos only, centred on the hairline.** The quote moved out of the first view.

## The quote during the flight

- **Placement.** The hero is a 320vh scroll track, so it takes a few scrolls to reach the next section.
  - The quote appears centred in that empty moment: in at progress 0.20–0.32 (about the second scroll), out at 0.56–0.66, before the frame dissolves.
  - It is controlled by `QUOTE` in the script and `--say` in CSS.
- **Style.** The quote is in style L (22), with `text-wrap: balance` and a maximum width of 760px (three lines at 1440). The name is in S (14), dimmed.
- **Ink type:** by that point the camera is inside the bright cloud, where white type did not read.
- **The full quote** from the current outshine.com home page, with nothing cut: Colin White, Head of Demand Generation, Clearbit.

## Text styles

There are four, all Hanken 400, plus the H1:
- **L 22** — mega-menu items, the quote.
- **M 16** — the lede.
- **S 14** — nav, buttons, the quote's name, mega-menu headings and notes.

Checked at 1280×720, 1440×900 and 1920×1080. The gap from the opening to the proof bar is 58px at 1280×720.

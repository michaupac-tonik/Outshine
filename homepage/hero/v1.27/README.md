# Hero v1.27 · Buttons, a rule for the H1, one lede size, no mono (2026-12-09)

Built on v1.26 after Michał's review.

## Nav

- **Dropdowns are marked.** Services, How we work and About get an 8px chevron. It turns over when the panel is open, and the hover hairline runs under the label only. Results stays a plain link.
- **"Talk to an expert" is the primary button:**
  - a 40px rounded pill (the nav height), cream `#F8F6F0` fill and ink type;
  - in the open menu and over the light section it flips to an ink fill with cream type.

## Buttons

- **One shape, two weights:**
  - **Primary** is filled. It is used once, in the nav.
  - **Secondary** is a 1px outline at 50% white, with a faint fill on hover. It is used for "See results" under the lede.
- See results is no longer a link inside the sentence.

## H1 — a rule for building headlines like this

1. **Two lines, one thought.** Line 1 (Hanken) states the thesis. Line 2 (Redaction) finishes it. Redaction appears only here.
2. **One size for both lines,** `clamp(48px, 4.52vw, 88px)`. The leading is tight (`line-height .776`) and line 2 sits `.16em` below.
3. **The indent comes from the type, not the viewport.** Line 2 starts exactly under a *pivot word* in line 1, marked `<span class="pivot">`.
   - JS measures the pivot's offset and sets it as `--h1-indent` in em, so the step scales with the H1.
   - Here the pivot is "ambitious": "as our clients." hangs from it.
4. **How to pick the pivot.** Line 2 should end past line 1, a stair step to the right. If it would not, pick an earlier word.
5. **Line 1's left edge sits on the content column** (26.6%, the same as the lede). Everything under the H1 aligns to that edge.

Measured: line 2's left edge equals the pivot's left edge at 1280, 1440 and 1920 (682px at 1440, 909px at 1920).

## Lede

- **One size for the whole lede:** M = 18/1.45 Hanken. The two thoughts are separated by one empty line (a margin of 1.45em). The copy is unchanged from v1.25, taken from the framework.
- **The block sits a little higher** (`--h1-top` 46.4% → 43.5%). On short screens it lifts more, so the lede and the button keep clear of the proof bar.

## Proof bar

- **Logos are tighter:** packed to the left with a gap of `clamp(18px, 1.9vw, 34px)`, no longer spread with space-between.
- **The quote is balanced.**
  - Both the quote and the name are set in style S. The name runs inline after the quote, dimmed to 64% white; the full role is in its `title`.
  - `text-wrap: balance` and a width of `clamp(420px, 36vw, 540px)` keep it at two even lines at 1280, 1440 and 1920, so it is about as tall as the logo row.
- **No mono.** The system monospace from v1.25 and v1.26 is gone everywhere, including the mega-menu headings. No new typeface for now.

## Text styles

There are four, all Hanken 400, plus the H1:
- **L 22** — mega-menu items.
- **M 18** — the lede.
- **S 14** — nav, buttons, the quote, mega-menu headings and notes.

## Open

- The Services mega menu still features "~70% more pipeline" (Airbyte), the kind of number the client called vanity. It should become a case-study title or a quote.

Checked at 1280×720, 1440×900 and 1920×1080:
- The gap from the lede and button to the proof bar is 35px at 1280×720 and 72px at 1440×900.
- The quote is two lines at every width.
- The chevron and the primary button flip when the menu is open.

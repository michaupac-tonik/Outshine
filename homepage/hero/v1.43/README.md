# Hero v1.43 · Mega menu motion and type (2026-12-09)

Michał: work on the mega menu after solidroad.com, with care for the motion, the transitions and the type inside.
From v1.43 on, mega menu iterations are made in this folder, one commit each (git keeps the history).

- **One shell.** The three panels share one cream shell from the top edge. It grows to the open panel's height, and moving between menus morphs it to the next panel's height (0.5s, `cubic-bezier(.6, 0, .05, 1)`, Solidroad's curve).
- **Content.** Opening: the columns rise 10px and fade in, 50ms apart. Switching: the old panel slides out and the new one slides in by 24px, in the direction you moved along the nav. The scrim follows the same curve.
- **Rows.** Every item is a row: a hairline, the title (M 16/1.5), and a dimmed line under it (S 14, `#7a7168`). Hover tints the row and slides a gold 2px chevron in from the left. Group labels stay S 14 in `#8a8178`.
- **Client result** sits in a tinted card (`#efe9dd`, 16px radius) as tall as the longest column.
- **Draft copy.** The one-line descriptions under Services and About are draft copy, based on outshine.com (`klient/obecna-strona.md`).
- Measured at 1280, 1440 and 1920: the columns sit on the 12-column grid from the logo's edge, and no line breaks to a third line. Panel heights: Services 475, How we work 232, About 398.

## v1.43b · Card, pills, a line under the nav

Michał: the open menu as a card of its own with round corners, a translucent button-shaped hover on the nav links, a line under the nav, and no end ticks on the line over the logos.

- **Line under the nav.** A 1.5px hairline (white at 36%) sits 10px under the nav, on the page margins like the one over the logos.
- **Card.** The menu is a cream card (20px radius, soft shadow) that hangs 8px under that line, on the same margins.
  - It opens from 96% and transparent, from its top edge.
  - Between menus it stays put and only morphs its height.
  - The nav stays white over the dimmed page.
- **Nav links.** Hover and the open menu's link get a translucent pill: 40px, white at 14%, 0.45s ease. It replaces the underline.
- **Line over the logos** has no end ticks.
- Measured at 1280, 1440 and 1920. Card heights: Services 403, How we work 160 (180 at 1280, where its notes wrap to 3 lines), About 326.

## v1.43c · Even nav spacing, 36px buttons

Michał: remove the line over the logos, even out the space over and under the nav, and make the buttons a little lower.

- **Line over the logos:** removed.
- **Nav spacing:** 16px over the nav and 16px from the nav to its hairline (before: 20 over, 10 under). The card hangs 8px under the hairline.
- **Buttons:** all buttons and the nav pills are now 36px tall (were 40), with padding `0 7px 0 16px`. The 22px gold circle stays.
- Measured at 1280, 1440 and 1920: the spacing is even at every width, and the CTA, the pills and "See results" are 36px.

## v1.43d · Thicker nav line, staged reveal

Michał: a thicker line under the nav, and a reveal in which the elements arrive one after another, in sync.

- **Nav line:** 2px (was 1.5px), the same as the button outline.
- **One clock.** The logo still arrives with the light (`--ui`). The rest waits hidden until the dawn passes 55% (about 3s after load), then follows one timeline, in seconds from that moment. All steps use the same easing, `cubic-bezier(.16, 1, .3, 1)`.

| t (s) | element | motion |
|---|---|---|
| 0 | nav line | draws from the logo's edge to the right (1.2s) |
| 0.15–0.36 | nav links, 70ms apart | fade, down from 6px |
| 0.35–0.59 | H1 line 1, word by word, 80ms apart | fade, up from 0.35em, out of a 6px blur |
| 0.45 | "Talk to an expert" | as the links |
| 0.8 | H1 line 2 (Redaction) | letters fade in as they develop from Redaction 100 |
| 1.15 / 1.27 | lede paragraphs | fade, up from 12px |
| 1.45 | "See results" | as the lede |
| 1.6–1.95 | client logos, left to right, 50ms apart | fade, up from 8px |
| 2.0–2.16 | partner status | as the logos |

- The whole sequence lasts about 3s. Web Animations, so it never fights the hover transitions. Reduced motion: everything appears with the light, without motion. Replaying the dawn replays the reveal.
- Final positions are the same as in v1.43c (1440: the H1 at 142/286, the lede at 286/438).

## v1.43e · Proof strip in the flight, gold O, compact nav

Michał: a gold O on logo hover, use the quote's moment for the structure's proof strip, the nav turning ink in sync with it, and a lower nav while scrolling.

- **Logo.** The O is its own path. On hover it turns gold, the sun it started as (0.45s).
- **02 Proof strip** (structure v3.11) replaces the quote during the flight, in ink over the bright cloud:
  - a lead line (draft copy);
  - three facts, each over a 2px rule: 21 B2B SaaS and AI clients · 16 years in digital advertising · ~70% more pipeline YoY for Airbyte. Numbers are Hanken 400 at 44–72px, captions S 14.
  - The facts come from `klient/mapa-klienta.md`. The logos stay in the hero's proof bar, so they are not repeated here.
- **Driven by the scroll.** The parts arrive in turn (lead, then the three facts) as the strip comes in (progress 0.18–0.38, longer than the quote's way in). Scrolling back plays it in reverse.
- **Nav colour.** The nav turns ink at progress 0.24, together with the lead line (it used to switch at 0.78, after the flight), with a 0.35s fade. It stays ink into the light section.
- **Compact nav.** After the first 8px of scroll, the space over the nav and between the nav and its line goes from 16px to 10px (0.5s). The menu card follows.
- Measured at 1280, 1440 and 1920: the facts stay in one row of three, and the captions fit one line.

## v1.43f · One slide-in

Michał: one reveal style instead of several: a slide-in, from above or below depending on where the element sits.

- **One motion everywhere:** a fade with a 16px slide, 0.9s, `cubic-bezier(.16, 1, .3, 1)`.
  - From above: the nav line, the nav links and "Talk to an expert".
  - From below: the H1 word by word, the lede, "See results", the logos and the partners. The proof strip and the mega menu columns use the same 16px slide.
- **Removed:** the blur on the H1 words, the line drawing from the logo, the letters' own fade, and the 6/8/12/18px variants.
- **The Redaction line** now rises word by word straight after line 1 (from 0.67s), and its letters develop through the cuts as they rise.
- The H1 words are inline-blocks, so the slide applies to them (in v1.43d they only faded).
- Final positions are unchanged.

## v1.43g · Body at 14px, proof strip after a reference

Michał: body text at 14px (one size fewer in the hero), and better styling for the proof strip after a reference, with a client quote.

- **Text sizes.** The lede and the menu titles are now S (14/1.45). The M style (16) is gone, so the hero uses the H1, L 22, S 14 and the proof numbers. "See results" sits higher with the shorter lede.
- **Proof strip** (after the reference: rules, large numbers, a client's words):
  - It is left-aligned on the grid, columns 2–11, from the opening's column line.
  - From top to bottom: a 2px rule, three facts, a 2px rule, then the Clearbit quote (L 22, 7 columns wide) with its name (S).
  - The facts: numbers in Hanken 400 at 56–104px, captions S at 66% ink.
  - The lead line is dropped; the referral fact joins the "16 years" caption.
  - No eyebrow label (an earlier decision).
- **Order with the scroll:** rule, the three facts, rule, quote, all with the one 16px slide.
- Measured at 1280, 1440 and 1920: the strip starts on the H1's column line (127 / 142 / 189), the captions take 2 lines, and the quote takes 2–3 lines.

## v1.43h · The frame lightens sooner behind the proof strip

Michał: the scroll should lighten the background a little sooner, so the proof strip has enough contrast.

- **Before:** the frame started leaning toward `--light` at progress 0.45 (up to 30%), after the strip was already in.
- **Now:** it washes up to 55% between progress 0.10 and 0.30, just ahead of the strip (0.18–0.38). The wash holds until the dissolve (`DIVE.proofWash`, `DIVE.proofWashAt`).
- **Contrast (1440):** behind the strip, the darkest 10% of the frame against the ink text went from about 7.1:1 to about 9.4:1. The median rose from 10.6:1 to 11.3:1. These come from a canvas readback in a background tab, so read them as a comparison, not exact values.

## v1.43i · A calmer proof strip, in the hero's sizes

Michał: the proof module is still busy. Its lines compete with the nav's line, and its sizes feel like a different category from the hero's.

- **No rules.** Both 2px lines are gone; spacing alone separates the facts from the quote.
- **Only hero sizes.**
  - The numbers are set like the H1's Hanken line (48–88px, line height .776, same tracking): at 1280 / 1440 / 1920 they match the H1's size exactly (58 / 65 / 87px).
  - Captions, the quote and its name are S 14 like the lede; the captions and the name are at 66% ink.
  - The 56–104px number size and the L 22 quote are gone.
- **On the grid.** There are three facts of three columns each (columns 2–10, from the H1's column line). The quote starts on the same line under them, four columns wide (2–4 lines depending on width).
- **Order with the scroll:** the three facts, then the quote.

## v1.44 · All-serif H1 and a reveal that develops out of the light

From the client's first feedback (Slack, 2026-12-10): no serif + sans mix in the headline (it reads as AI), and more sun and shine at the start, less dark and cloudy.

- **H1:** all Redaction 10, tracking -2px, line height 85%, set in three lines ("We are / as ambitious / as our clients"). It is flush left with the lede; the indent and the centring are gone. The letters of the last line still step through the Redaction cuts, now ending on Redaction 10.
- **Reveal (default):**
  1. A clean `#f6ede4` for 0.4s.
  2. The reveal's first frame fades in over 0.8s. It is overexposed toward `--light` (55%), softened, with Lightroom-like Shadows +100 and Blacks +100.
  3. Over 2.2s the exposure, softening and lift come down to the final picture. The dark zenith comes with it, and the UI enters at 70%.
- **Easing:** the fade eases in and the development eases out, so the motion never stops where they meet. Before, two ease-in-outs back to back made the reveal stall as the figures appeared.
- **Variants for review:** `?dawn=develop` (cells appear darkest first, scattered, on cream), `?dawn=white` (the same from pure white), `?dawn=night` (the v1.43 dawn from black).
- **Shared library** (`lib/dither/dither.js`): new options `develop`, `developChaos`, `developColor`, `liftShadows` and `liftBlacks`. All are off by default, so other versions are unchanged. The import carries `?v=1.44b`, so browsers do not keep the old library.
- **Stills:** `stills/` holds the final first view at 1440×900, with the UI and as background only, for testing reveal options by hand.

## v1.45 · Pixel-built "as our clients" with one cut, and the block's spacing on the ink

- **H1 effect:** "as our clients" develops as the Redaction 100 → 10 cuts did, but it loads one cut only (Redaction 10).
  - Each letter is drawn on a small canvas over it as hard-edged blocks. The blocks step through five grid sizes (65px type: 5.4, 3.8, 2.7, 1.9, 1.1px) at 85ms a step, then the canvas goes and the type itself is left.
  - The letter stays in the text, transparent, so kerning and line widths never change.
  - The block grid is centred on each glyph, and each step is moved so the blocks' centre of mass matches the letter's. Letters no longer jump between steps (drift ≤ about 1px, was up to 4.5px).
  - The other Redaction cuts and their preloads are gone. The first two lines are plain type that slides in by word.
- **Spacing (on the ink, 8px rhythm):** H1 baseline → lede cap height is 40px (was about 54px at 1440×900). Lede last baseline → button is 32px (was about 29px). The lede margin is now a fixed 26px instead of `clamp(28px, 4.5vh, 44px)`, and the button margin is 27px.
- Fix: the rule hiding the scene canvas before the reveal now targets `#bg` only (it had also hidden the letter canvases).

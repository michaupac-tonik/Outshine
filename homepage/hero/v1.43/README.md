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

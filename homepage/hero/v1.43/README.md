# Hero v1.43 · Mega menu motion and type (2026-12-09)

Michał: work on the mega menu after solidroad.com, with care for the motion, the transitions and the type inside.
From v1.43 on, mega menu iterations are made in this folder, one commit each (git keeps the history).

- **One shell.** The three panels share one cream shell from the top edge. It grows to the open panel's height, and moving between menus morphs it to the next panel's height (0.5s, `cubic-bezier(.6, 0, .05, 1)`, Solidroad's curve).
- **Content.** Opening: the columns rise 10px and fade in, 50ms apart. Switching: the old panel slides out and the new one slides in by 24px, in the direction you moved along the nav. The scrim follows the same curve.
- **Rows.** Every item is a row: a hairline, the title (M 16/1.5), and a dimmed line under it (S 14, `#7a7168`). Hover tints the row and slides a gold 2px chevron in from the left. Group labels stay S 14 in `#8a8178`.
- **Client result** sits in a tinted card (`#efe9dd`, 16px radius) as tall as the longest column.
- **Draft copy.** The one-line descriptions under Services and About are draft copy, based on outshine.com (`klient/obecna-strona.md`).
- Measured at 1280, 1440 and 1920: the columns sit on the 12-column grid from the logo's edge, and no line breaks to a third line. Panel heights: Services 475, How we work 232, About 398.

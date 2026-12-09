# Hero v1.36 · Set line breaks in the lede (2026-12-09)

Built on v1.35. Michał's note: break the lede after "display" and after "and"; the lower paragraph may run a little longer.

- **The second paragraph is set by hand** (`p.set`, `<br>`, `white-space: nowrap`). These breaks override the global balance rule for this block, as Michał asked:

  ```
  Bespoke programs in paid search, paid social, display
  and ABM, run by the experts you talk to every day and
  backed by tools we build in-house.
  ```

- **The column takes the longest set line** (390px), centred on the page. The first paragraph still balances inside it: 2 lines.
- **Measured line widths at 1440:**
  - first paragraph: 314 / 332px;
  - second paragraph: 381 / 389 / 247px;
  - column 525–916.
- **The type is a fixed 16px,** so the lines are the same at 1280 and 1920.

Everything else is as in v1.35.

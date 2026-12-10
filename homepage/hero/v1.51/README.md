# Hero v1.51 · section 03 after section 2

Address: `http://localhost:4341/hero/v1.51/`

v1.50d (hero, section 2) unchanged, with section 03 "Our clients" in place of the "Next section" placeholder. The section is copied from `feat/clients-section` (`homepage/clients/v1`, commit `e62741c`, which also holds `homepage/STYLE-RULES.md`).

## How it is built in

- **Markup:** the section sits after the hero track as `<section id="clients">`. Its picture is renamed `.cstage` (the hero already has `.stage`).
- **CSS:** the whole section stylesheet is nested under `#clients` (native CSS nesting), with its own tokens defined on `#clients`, so nothing leaks into the hero and the hero's rules do not reach the section. Keyframes are renamed `c3chev`, `c3rise`, `c3grow`, `c3load`.
- **JS:** a separate module; every query is scoped to `#clients`. It has its own dither canvas (the cover C at `../v1.1/img/cover-c.jpg`, paused while out of view). It runs its reveal when the section scrolls in.
- **It does not slide in (Michał: the section stands in the viewport and only its elements are revealed).** The section is placed so that its top meets the viewport's top at scroll 160vh (1438px at 1440x900), just after section 2's content is gone (zero at about 154vh). Before that it is `visibility: hidden`, so it never moves in from below; its cream ground fades in under it (.8s) and the head's reveal starts 250ms later. The hero's own timing is unchanged and the page ends where it did (2910px; was 2880 in the placeholder version).
- **Pinned while it reveals:** the head, tabs and picture (`.pin .view`, sticky at 64px) stand still for 40vh of scroll (1450 to about 1850 at 1440x900), then scroll on to the bridge. On mobile (<900px) nothing is pinned.
- `z-index: 3`: above the stage's own layers (1 to 2), below the nav, menus and scrim (4 to 7).

## Checked (1440x900)

- No console errors; the nav stays dark over the section.
- Reveal runs, the bridge phrase builds from pixels (21 of 21 letters), the headline, tabs and picture are as in `clients/v1`.

## Not checked

1280, 1920, mobile; the tabs' hover and click inside this page; the section's own gap to the footer (there is none yet).

## v1.51b

- **Lower section, clear of the nav:** the view follows its content instead of the viewport's height (662px at 1440x900, was 836), the gap under the headline is `clamp(40px, 6vh, 64px)` (was 9vh up to 104px). Its top is `--ctop` = 96px, so the headline starts 50px under the nav's bottom edge (46px) both before and while it is pinned. If a viewport is lower than the section, the section simply runs on and scrolls; nothing is squeezed to fit.
- **"be at our best." no longer stays when scrolling back:** the letters built from pixels had their own `visibility: visible`, which overrode the hidden section. Now they are hidden with it, and scrolling back above the section resets the reveal (letters, rising elements, bridge), so it plays again on the way down. Measured: back at 1000px, `done` letters 0 and hidden; down again, 12 of 12 built.

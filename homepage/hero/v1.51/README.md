# Hero v1.51 · section 03 after section 2

Address: `http://localhost:4341/hero/v1.51/`

v1.50d (hero, section 2) unchanged, with section 03 "Our clients" in place of the "Next section" placeholder. The section is copied from `feat/clients-section` (`homepage/clients/v1`, commit `e62741c`, which also holds `homepage/STYLE-RULES.md`).

## How it is built in

- **Markup:** the section sits after the hero track as `<section id="clients">`. Its picture is renamed `.cstage` (the hero already has `.stage`).
- **CSS:** the whole section stylesheet is nested under `#clients` (native CSS nesting), with its own tokens defined on `#clients`, so nothing leaks into the hero and the hero's rules do not reach the section. Keyframes are renamed `c3chev`, `c3rise`, `c3grow`, `c3load`.
- **JS:** a separate module; every query is scoped to `#clients`. It has its own dither canvas (the cover C at `../v1.1/img/cover-c.jpg`, paused while out of view). It runs its reveal when the section scrolls in.
- **When it appears (Michał: as section 2's content leaves, with a small delay):** the section rises over the end of the hero's track (`margin-top: -108vh`, `z-index: 3`), as a sheet over the pinned, still dissolving picture. Measured at 1440x900: section 2's content fades out between scroll 1030 and 1390; the section's head enters at about 1250 (opacity of the content 0.06) and its reveal starts then. The hero's own timing is unchanged. The page is now 2972px tall (was 3944).

## Checked (1440x900)

- No console errors; the nav stays dark over the section.
- Reveal runs, the bridge phrase builds from pixels (21 of 21 letters), the headline, tabs and picture are as in `clients/v1`.

## Not checked

1280, 1920, mobile; the tabs' hover and click inside this page; the section's own gap to the footer (there is none yet).

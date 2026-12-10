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

## v1.51c

- **Nav band:** over the section the nav gets a band of the page's cream (`rgba(244, 241, 238, .8)`) with a 16px blur (`.navband`, a sibling of the nav at z-index 4, on while the section is shown), so content scrolling under it is hidden. It is a sibling, not a pseudo-element of the nav: a blurred layer inside the nav hid the nav's own links in Chrome.
- **Soft fade when scrolling back:** below the section's start it fades out over .6s (opacity), then is hidden; the reveal is reset only after the fade (750ms), so nothing vanishes mid-fade, and it plays again on the way down. Measured: opacity 1, .56, .05, 0 at 0, 220, 500, 760ms.
- **Appears earlier:** the section now starts at scroll 146vh (1314px at 1440x900), after section 2's numbers and quote have faded (their opacity is .01 at 1300px), instead of 160vh. Measured: on at 1320px, section 2's content 0.01.

## v1.53 · The v1.52 mega menu on v1.51c

v1.51c (hero + section 2 + pinned section 03 with the nav band) with the mega menu of v1.52d carried over: grey hover chevron without tint, hairlines between rows, Redaction 22 list headings, 8px rhythm, the dithered cloud picture in the client-result card (figures out of frame), the tertiary "Read the case study" button, light pills while a menu is open. Done as a patch of the v1.50d → v1.52d diff onto v1.51c's `index.html`; the branch also merges `claude/hero-section-2-9ff744` up to `f113c2d` (v1.51c).

Nav background: the v1.51c band (`.navband`, page colour at .8, blurred, z 4) is kept. With a menu open over section 03 the scrim (z 4) dims the band together with the page, so the nav stays one tone with what is behind it. Checked at 1440x900, scrolled to 1500px, Services open: band .8 cream, scrim on, pills cream, the menu card above both.

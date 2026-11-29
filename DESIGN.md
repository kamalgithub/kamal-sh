---
name: kamal.sh Home (Oscilloscope Bench)
description: A dark graphite instrument-screen world for the home page only: a live white-lit graticule, amber as the only colour, ruled ledgers, bezeled portrait and preview, drawn live icons.
colors:
  screen-black: "#08090b"
  panel-graphite: "#0f1115"
  tint-1: "#0a0b0e"
  tint-2: "#0b0d10"
  tint-3: "#0d0f13"
  etched-line: "#23262c"
  bezel-line: "#666b75"
  trace-white: "#ecebe6"
  readout-grey: "#a8abb2"
  amber-readout: "#ffb43a"
  amber-mark: "rgb(255 180 58 / 0.28)"
  graticule-line: "rgb(255 255 255 / 0.06)"
  light-white: "rgb(225 232 245)"
typography:
  display:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 8vw, 5.25rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(1.625rem, 3vw, 2.375rem)"
    fontWeight: 600
    lineHeight: 1.15
  readout:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "clamp(2rem, 4vw, 3.25rem)"
    fontWeight: 500
    lineHeight: 1.1
  body:
    fontFamily: "Switzer, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1rem, 1.2vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(0.875rem, 1vw, 0.9375rem)"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.08em"
rounded:
  sm: "0.25rem"
spacing:
  band-y: "48px"
  band-y-md: "64px"
  gutter: "16px"
  gutter-md: "24px"
components:
  button-primary:
    backgroundColor: "{colors.amber-readout}"
    textColor: "{colors.screen-black}"
    rounded: "{rounded.sm}"
    padding: "0 28px"
    height: "48px"
  button-secondary:
    textColor: "{colors.trace-white}"
    rounded: "{rounded.sm}"
    padding: "0 28px"
    height: "48px"
  panel-bezel:
    backgroundColor: "{colors.tint-2}"
    rounded: "{rounded.sm}"
---

# Design System: kamal.sh Home (Oscilloscope Bench)

Scope: this world applies only inside the `.scope` wrapper (the home page). The rest of the site keeps its own tokens in `src/lib/styles/tokens.css`. `.scope` overrides those same custom properties for its subtree, so shared primitives (Button, Figure) recolour without edits.

## Overview

**Creative North Star: "The Oscilloscope Bench"**

The page is an instrument screen: near-black glass and a live graticule that lights up under the pointer. It is always dark and ignores the OS theme, because an instrument screen does not switch modes. Proof is presented as measurement (stats as readouts, the AKS migration as a ruled ledger, products as selectable channels) rather than as cards, bento tiles or mock windows.

Colour is strict: the screen is neutral graphite and white light, and amber is the only colour, carried by readouts, the primary action and icons. Headings are condensed instrument caps; numbers are tabular mono; the portrait and the channel preview are etched bezels, everything else is ruled rows.

**Key Characteristics:**

- One visible graticule (10 columns by 8 rows) governs the hero screen, with a pointer-following cool white spotlight over it.
- Cool white is the light on the grid (spotlight and scan band); amber is the only colour and marks readouts, icons and the one active thing at a time.
- Icons are live: drawn in on scroll, redrawn on hover, focus or tap.
- The portrait and the channel preview carry a double-line bezel; all other content is set in ruled rows and ledgers, not boxes.
- Motion is signal-like: a drifting spotlight, a slow scan band, one headline reveal, count-up readouts, short opacity fades.
- No bento grids, no cards, no mock windows, no rolling waveform.

## Colors

A neutral graphite screen with warm off-white text and a single amber accent. There is no second colour.

### Primary

- **Amber Readout** (#ffb43a): primary button fill, featured stat values, ledger readings, active channel row, the portrait channel tag, the `$` of install commands, the closing CTA band, link text, icons, focus rings.

### Neutral

- **Screen Black** (#08090b): page and hero background; text on amber fills.
- **Panel Graphite** (#0f1115): surface.
- **Tints** (#0a0b0e, #0b0d10, #0d0f13): faint band and screen fills; tint-2 is the channel preview panel and the reviews band.
- **Etched Line** (#23262c): inner bezel line, list-row hairlines.
- **Bezel Line** (#666b75): outer bezel, band dividers, ledger and stat rules.
- **Trace White** (#ecebe6): body and heading text; also the colour icons take on hover, focus and tap (`--scope-trace`).
- **Readout Grey** (#a8abb2): labels, captions, inactive channels, the capture and certification check marks.
- **Graticule Line** (white at 6% alpha): resting grid rules only.
- **Light White** (rgb(225 232 245), cool white): the lit grid under the spotlight (34% alpha lines) and the scan band (5% alpha). Defined in ScopeField.svelte, not a site token. The success token maps to amber.

### Named Rules

**The One Colour Rule.** Amber (#ffb43a) is the only colour on the screen. Everything else is graphite, grey or white light. Never introduce a second hue, including for success states.
**The One Amber Rule.** Amber marks the thing that is active or actionable (primary action, featured readout, selected channel, icons). If everything is amber, nothing is.

## Typography

**Display Font:** Big Shoulders Display (Arial Narrow, sans-serif), self-hosted variable
**Body Font:** Switzer (system sans fallback)
**Label/Mono Font:** Big Shoulders Display for instrument labels; JetBrains Mono for measurements and terminal lines

**Character:** Condensed, upright caps against plain humanist body text, with mono numerals that read as instrument output.

### Hierarchy

- **Display** (600, clamp(2.75rem, 8vw, 5.25rem), 0.95, uppercase, -0.025em): the hero headline only.
- **Headline** (600, clamp(1.625rem, 3vw, 2.375rem), 1.15, uppercase): channel names, ledger and section titles. The closing CTA uses the h1 size (clamp(2rem, 4vw, 3.25rem)) in 600 uppercase.
- **Readout** (mono 500, clamp(2rem, 4vw, 3.25rem), tabular-nums): stat values; ledger readings use the smaller h2 size in the same mono.
- **Body** (400, clamp(1rem, 1.2vw, 1.125rem), 1.6, max-w-prose): descriptions and name/title lines.
- **Label** (600, clamp(0.875rem, 1vw, 0.9375rem), +0.08em, uppercase; the `instrument` utility): short labels only (stat labels, channel numbers, ledger list titles, portrait channel tag).

### Named Rules

**The Short Caps Rule.** Condensed uppercase is for headings and labels of a few words, never running text.

## Layout

Content sits in a centred `max-w-6xl` column with 16px (24px from md) gutters. The hero is a 12-column grid at md: copy in 8 columns, bezeled portrait in 4; below md the portrait shrinks to a 56px bezeled avatar beside the name. The hero is a full-bleed screen (min-height min(44rem, 100svh - 4.5rem) from md) with the live graticule behind both columns with no bottom border, so it meets the stats rules cleanly.

Each band owns its vertical spacing (48px, 64px from md); there is no shared hairline grid. The capture band is a 12-col grid: title, summary and link in 5, the AKS ledger in 7; below it certifications in 7 and install commands in 5, gaps 48px (64px from md) between the two rows. Channels are 7 (preview) plus 5 (list). Stats are 2 columns on mobile and 3 from md up, each under a bezel-line top rule. The reviews band is a single full-width tint-2 band with a large quote. Section order follows `?for=`.

## Elevation & Depth

Flat. Depth is the double-line bezel on the two panels and tonal steps between screen black and the tints, not shadows. The resting graticule fades out downward with a mask so the screen dissolves into the page.

### Named Rules

**The Bezel Rule.** The portrait and the channel preview are the only panels. A panel is edged by a 1px bezel-line border plus a recessed inset (3px of screen black, then a 1px etched line). No drop shadows on scope panels.

## Shapes

Small, near-square corners: 0.25rem (`rounded-sm`) on bezels, buttons and the portrait. Bezels are clipped with `overflow-hidden`. Divisions are straight 1px rules: bezel-line for ledger and channel rows, the dimmer etched line for list rows.

## Components

### Buttons

- **Shape:** 0.25rem radius, 48px min height, 28px horizontal padding.
- **Primary:** amber fill, screen-black text.
- **Secondary:** 1px trace-white border and text; inverts to a white fill on hover.
- **Inverse:** screen-black fill on the amber CTA band.
- **Hover / Focus:** color and opacity only (primary drops to 90% opacity); 2px accent ring on focus-visible. Nothing moves or scales.

### Scope field (signature)

A decorative, aria-hidden layer behind the whole hero. The graticule is drawn a second time in cool white at 34% alpha and revealed only through a 300px radial mask that follows the pointer (eased at 0.07 per frame). After 2.5s without a pointer it drifts on a slow figure-eight so touch screens get it too. A 9rem scan band (5% cool white) sweeps down every 11s. It pauses off-screen, and with reduced motion the spotlight is static and the scan is hidden.

### Readouts

Condensed caps label over a mono tabular value, under a bezel-line top rule, each label led by an amber live icon; featured values are amber. Values count up once on scroll and always land on the real figure.

### Capture ledger

The AKS migration as a ruled ledger: each measured job is a row under a bezel-line top rule (closed by a bottom rule on the last), a grey live check icon and label in readout grey at left and an amber mono reading at right. Beneath it, two ruled lists with caps titles: certifications (grey live check marks, five shown plus a mono "more" row) and install commands (amber `$` then mono command); both list titles carry an amber live icon, rows separated by etched lines. No cards, windows or panels.

### Channels

A bezeled preview (tint-2, 12-16px padding, image toned to 90% brightness and 50% saturation) beside a list of 56px-min rows: caps product name plus index number. Selected row is amber and shows its live icon, others readout grey. The preview cross-fades in 220ms; nothing under the pointer moves.

### Live icons

Line icons wrapped by LiveIcon.svelte (CSS under `.live-icon` in scope.css). Each stroke is a 100-unit dash: hidden until scrolled into view, then drawn in over 640ms. Hover, keyboard focus or tap on the owning row, link or button redraws it (520ms) and turns it trace white. Nothing scales or moves. On touch only the press redraws. Icons on filled buttons use `live-keep` and keep the button text colour. Used on stats, ledger rows, certifications, list titles, the active channel, the quote, and buttons. Reduced motion shows them drawn.

### Reviews

One recommendation on a tint-2 band in large display type (not caps), an amber live quote icon above it, attribution with avatar and an amber link. No eyebrow label.

## Do's and Don'ts

### Do:

- **Do** scope the world with the `.scope` class and override tokens there; let shared components recolour from tokens.
- **Do** use the `graticule`, `bezel` and `instrument` utilities from `src/lib/styles/scope.css` rather than re-deriving them.
- **Do** keep amber as the only colour and cool white for the light on the grid.
- **Do** wrap new icons in LiveIcon so they draw in and redraw on interaction.
- **Do** present proof as ruled rows and ledgers.
- **Do** keep hover and focus feedback to color, opacity and border.
- **Do** freeze the spotlight, hide the scan band and skip the headline reveal under `prefers-reduced-motion`.
- **Do** keep the portrait grayscale so amber stays the only colour.

### Don't:

- **Don't** use these tokens outside `.scope`; other routes keep the site tokens.
- **Don't** set running text or long headings in condensed caps.
- **Don't** add drop shadows, bento tiles, cards or mock windows; use ruled rows, and the bezel only for the portrait and preview.
- **Don't** add a rolling waveform or any decorative pulse; the live grid is the one animated signature.
- **Don't** add a second colour, tint a neutral toward a hue, or recolour success states.
- **Don't** make icons scale or move on hover; colour and redraw only.
- **Don't** make the world follow the OS light theme.

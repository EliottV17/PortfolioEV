---
name: Eliott Velarde — Portfolio
description: A bilingual developer portfolio rendered as a working Neovim session.
colors:
  ink-black: "#090808"
  terminal-black: "#0d0c0c"
  pane-charcoal: "#181616"
  rule-gray: "#282727"
  ash-muted: "#86817a"
  parchment-gray: "#a6a69c"
  fog-white: "#c5c9c5"
  old-paper: "#dcd7ba"
  dragon-red: "#c4746e"
  wave-blue: "#8ba4b0"
  deep-teal: "#658594"
  moss-green: "#8a9a7b"
  autumn-gold: "#c4b28a"
typography:
  display:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "clamp(32px, 4vw, 54px)"
    fontWeight: 500
    lineHeight: 0.94
    letterSpacing: "-0.08em"
  title:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "14px"
    fontWeight: 600
  body:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.7
  body-compact:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "12.5px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.5
  micro:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "10px"
    fontWeight: 400
rounded:
  hairline: "3px"
  panel: "4px"
  window: "8px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  pane-heading:
    textColor: "{colors.old-paper}"
    typography: "{typography.body}"
    height: "36px"
    padding: "0 16px"
  project-row:
    textColor: "{colors.parchment-gray}"
    typography: "{typography.body-compact}"
    padding: "10px 16px"
  bracket-link:
    textColor: "{colors.ash-muted}"
    typography: "{typography.label}"
  bracket-link-hover:
    textColor: "{colors.old-paper}"
  cli-box:
    backgroundColor: "{colors.ink-black}"
    textColor: "{colors.moss-green}"
    typography: "{typography.micro}"
    padding: "12px 14px"
  status-mode-normal:
    backgroundColor: "{colors.autumn-gold}"
    textColor: "{colors.ink-black}"
    height: "20px"
  status-mode-insert:
    backgroundColor: "{colors.moss-green}"
    textColor: "{colors.ink-black}"
    height: "20px"
  telescope-panel:
    backgroundColor: "{colors.terminal-black}"
    textColor: "{colors.fog-white}"
    rounded: "{rounded.panel}"
---

# Design System: Eliott Velarde — Portfolio

## Overview

**Creative North Star: "The Working Editor"**

The portfolio is Eliott's own Neovim session, opened for the visitor. Every section is a split pane with a numbered, lowercase title; a statusline runs along the bottom with mode, branch, buffer, language, and cursor position; the project list opens in a Telescope-style picker. The visitor is not looking at a website dressed as a terminal. They are sitting in a working editor, and the content reads like files in it.

The tone is sober and precise. It is dense like a real editor: small monospace type, hairline dividers, and many facts visible at once. But it stays calm, because the dark Kanagawa Dragon palette is low in contrast between its accents and color only marks meaning. The polish is in the details: a blinking block cursor, a statusline that tracks the active pane and scroll position, and a mode that switches from NORMAL to INSERT when the picker opens. Flashy effects are not the point.

Rejected outright: the generic template look (hero with equal cards, gradients, glassmorphism), exaggerated retro cosplay (neon green on black, scanlines, CRT effects), any typeface that is not monospace, and any color outside the Kanagawa palette.

**Key Characteristics:**

- Tiled panes on a single dark window that fills the viewport on desktop; panes stack and scroll on smaller screens.
- Monospace everywhere, at editor-scale sizes (10–14px), with a single large display name.
- Color as syntax: each accent has a job, like token colors in a theme.
- Neovim chrome is functional: the statusline, modes, and picker reflect real state.
- Flat surfaces, divided by 1px lines rather than shadows.

## Colors

A muted, warm-dark Kanagawa Dragon palette: near-black surfaces, parchment text, and desaturated accents that read like syntax highlighting.

### Primary

- **Dragon Red** (dragon-red): the voice of the system. Dates, the "hello" line above the name, skill category labels, the blinking cursor, the current-role marker in the timeline, and the rule beside the first project.

### Secondary

- **Wave Blue** (wave-blue): the second voice. The surname in the display name, the contact email, and one of the project rule colors.
- **Deep Teal** (deep-teal): the ASCII portrait and keyboard focus outlines.

### Tertiary

- **Autumn Gold** (autumn-gold): statusline chrome. The NORMAL mode block, location block, branch name, and active language.
- **Moss Green** (moss-green): shell prompts (`$ ls ~/skills`, `$ ls ~/cv`), résumé lines, and the INSERT mode block.

### Neutral

- **Ink Black** (ink-black): page background, the inset CLI box, and text on gold and green statusline blocks.
- **Terminal Black** (terminal-black): the terminal window surface and Telescope panels.
- **Pane Charcoal** (pane-charcoal): the subtlest dividers between project rows and the footer.
- **Rule Gray** (rule-gray): the 1px pane borders, scrollbars, and statusline separators.
- **Ash Muted** (ash-muted): pane numbers, bracket links at rest, project stacks, inactive language.
- **Parchment Gray** (parchment-gray): secondary text such as bios, project descriptions, and skill items.
- **Fog White** (fog-white): default foreground and timeline role titles.
- **Old Paper** (old-paper): the brightest text, used for pane titles, project names, the first name, and hover states.

### Named Rules

**The Syntax Rule.** Every accent means one thing, the way a token color does in a theme. Red marks time and categories, blue marks identity and contact, green marks the shell, gold marks the editor chrome. Never use an accent just for decoration.

**The Kanagawa-Only Rule.** No color outside this palette. Translucent overlays derive from ink black or white at low alpha (3–6% for hover and selection).

## Typography

**Display Font:** system monospace (ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas)
**Body Font:** the same monospace stack
**Label/Mono Font:** the same monospace stack

**Character:** one monospace family does everything, as it would in an editor. Hierarchy comes from size, weight, and color, never from switching families.

### Hierarchy

- **Display** (500, clamp(32px, 4vw, 54px), line-height 0.94, tracking -0.08em): the name only, split across two lines, with the first name in old paper and the surname in wave blue.
- **Title** (600, 14px): role headings in the timeline, project names, and the Telescope preview name (15px).
- **Body** (400, 13–13.5px, line-height 1.7): the bio (max 420px wide), contact copy, and skill items.
- **Body compact** (400, 12.5px, line-height 1.6): experience and project descriptions.
- **Label** (600, 12px): skill category labels; bracket links at 500.
- **Pane title** (400, 13px, lowercase, tracking 0.03em): split titles, preceded by a muted two-digit number.
- **Micro** (10–11px): statusline, location, résumé lines, and the projects footer.

### Named Rules

**The One Family Rule.** Monospace only. A proportional face anywhere breaks the editor illusion.

**The Lowercase Chrome Rule.** Editor chrome (pane titles, prompts, category folders with a trailing `/`) is lowercase, like file and buffer names. Content (names, roles, sentences) keeps normal case.

## Layout

On desktop (above 1440px) a single terminal window fills the viewport (100dvh) with no page scroll. Inside, a three-column grid (1.4fr 1fr 1fr) with two rows (3fr / 2fr): Projects takes the full height of the right column; About sits over Contact in the left column, and Experience over Skills in the middle. Each row pairs panes of similar content height, so no pane is left mostly empty. The full-height Projects pane lists every project; smaller layouts show the first three and a "+N more" footer. Each pane scrolls on its own when its content overflows, with thin scrollbars in rule gray. The statusline (20px) is pinned to the bottom of the window.

From 2048px up, the whole window scales proportionally with CSS `zoom` (×1.125 at 2048px, ×1.3 at 2400px, ×1.6 at 3000px, ×1.9 at 3600px), with its height divided by the same factor so it still fills one viewport. Large monitors therefore show the 1920px composition larger, instead of tiny text in stretched panes.

At 1440px and below, the window grows with its content and the page scrolls: the grid becomes two columns with stacked rows. At 640px and below, panes stack in a single column. The ASCII portrait steps down from 12px to 10px (≤1640px) and to 8px (≤1440px).

Spacing is editor-tight: pane titles are 36px tall with 16px side padding; pane content uses 16–32px padding; list rows use 6–10px vertical padding; on the desktop grid, skill categories grow from 6px to 14px of vertical padding as the viewport gets taller. Groups are separated by dividers more than by whitespace.

## Elevation & Depth

Flat by default. Depth comes from tonal layering (ink black page → terminal black window → charcoal and gray rules), not from shadows. The window itself carries one large ambient shadow (`0 24px 80px #0008`) plus a 1px black outline, which only shows when the page is larger than the window.

### Shadow Vocabulary

- **Window ambient** (`box-shadow: 0 24px 80px #0008, 0 0 0 1px #000`): the terminal window only.
- **Current marker ring** (`box-shadow: 0 0 0 3px #c4746e22`): the dot of the current role in the timeline.
- **Hover glow** (`text-shadow: 0 0 8px rgba(220, 215, 186, 0.3)`): bracket links and the "open :telescope" button on hover.

### Named Rules

**The Rule-Line Rule.** Separate with 1px lines in rule gray or pane charcoal. Shadows never separate panes or cards.

## Shapes

Square and architectural. Panes have no radius; only the outer window (8px), Telescope panels (4px), and the ASCII diagram frame (3px) are softened. Statusline segments are cut into powerline chevrons with 6px clip-path points. Timeline markers are the only circles (7px dots). Project rows carry a 2px colored rule on the left, cycling red, blue, green, and gold.

## Components

### Pane

The core unit. A 36px title bar with a muted two-digit index, a lowercase title in old paper, and a `▾` marker on the right, above a scrollable body. Borders are 1px rule gray on the right and bottom. The active pane is tracked by the statusline.

### Bracket Links

Editor-style text links in brackets: `[ Web ↗ ]`, `[ GitHub ↗ ]`, `[▶ Video]`. Ash muted at rest; on hover they turn old paper with a soft glow. Focus shows a 1px deep teal outline with a 2px offset.

### Project Row

A clickable row that opens the Telescope picker on that project. It shows the name (title, old paper), bracket links, a compact description, a muted stack line separated by `·`, and a colored index number on the right. The 2px left rule and the index share the row's accent color.

### Timeline

A vertical dashed rule in rule gray with 7px dots. The current role uses a filled dragon red dot with a soft ring; past roles have hollow muted dots. Each entry shows a red date line, a fog white title with `Company · Role`, and a compact description at 80% opacity.

### Skills Listing

Rendered as a shell listing: a green `$ ls ~/skills` prompt, then rows with a red lowercase `category/` folder label (8rem column) followed by plain-text items.

### CLI Box

An inset ink-black box with a 1px rule gray border, used for résumé downloads: a green `$ ls ~/cv` prompt and file lines with a right-aligned `[download ↓]`.

### Statusline

A 20px Neovim-style bar: a gold `NORMAL` block (green `INSERT` while the picker is open), a branch segment, the buffer name, then on the right the encoding icons, an `en / es` language switch, and a gold location block showing scroll position and cursor with tabular numerals. Segments are joined with powerline chevrons.

### Telescope Picker

A two-panel modal over a dimmed backdrop (ink black at 60%): a picker with a `>` search prompt, a match count, and rows with a language icon; and a preview with the project name, links, description, ASCII architecture diagram, highlights, and stack. Selected rows use a 6% white overlay; hover uses 3%.

## Do's and Don'ts

### Do:

- **Do** keep every text element in the monospace stack, sized between 10px and 15px, except the display name.
- **Do** assign accents by meaning (The Syntax Rule): red for dates and categories, blue for identity and contact, green for shell prompts, gold for statusline chrome.
- **Do** separate regions with 1px rule-gray lines and tonal steps, not shadows or cards.
- **Do** write editor chrome in lowercase with shell and Vim idioms (`$ ls ~/…`, `:telescope`, `category/`).
- **Do** make Neovim chrome reflect real state: active pane, scroll percent, cursor, and mode.

### Don't:

- **Don't** use the generic template look: hero sections with equal cards, gradients, or glassmorphism.
- **Don't** drift into retro cosplay: neon green on black, scanlines, CRT glow, or Matrix effects.
- **Don't** introduce a proportional typeface anywhere.
- **Don't** use colors outside the Kanagawa Dragon palette, including saturated accents.
- **Don't** round panes or add drop shadows to them; only the window, Telescope panels, and the diagram frame have a radius.

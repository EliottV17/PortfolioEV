---
name: Eliott Velarde — Portfolio
description: A bilingual developer portfolio rendered as a working Neovim session.
colors:
  ink-black: "#090808"
  terminal-black: "#0d0c0c"
  pane-charcoal: "#181616"
  rule-gray: "#282727"
  gutter-gray: "#3a3836"
  ash-muted: "#86817a"
  parchment-gray: "#a6a69c"
  fog-white: "#c5c9c5"
  old-paper: "#dcd7ba"
  dragon-red: "#c4746e"
  wave-blue: "#8ba4b0"
  deep-teal: "#658594"
  selection-indigo: "#2d4f67"
  moss-green: "#8a9a7b"
  autumn-gold: "#c4b28a"
  dusk-violet: "#8992a7"
typography:
  display:
    fontFamily: "JetBrains Mono Variable, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "clamp(40px, 3.4vw, 60px)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "JetBrains Mono Variable, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: "48px"
    letterSpacing: "-0.02em"
  title:
    fontFamily: "JetBrains Mono Variable, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "16px"
    fontWeight: 400
  body:
    fontFamily: "JetBrains Mono Variable, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: "24px"
  tree:
    fontFamily: "JetBrains Mono Variable, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "26px"
  label:
    fontFamily: "JetBrains Mono Variable, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "12px"
    fontWeight: 400
  micro:
    fontFamily: "JetBrains Mono Variable, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "10px"
    fontWeight: 700
    lineHeight: "20px"
rounded:
  hairline: "3px"
  panel: "4px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "32px"
  gutter: "56px"
components:
  tree-node:
    textColor: "{colors.parchment-gray}"
    typography: "{typography.tree}"
    padding: "0 16px 0 32px"
  tree-node-active:
    backgroundColor: "{colors.pane-charcoal}"
    textColor: "{colors.old-paper}"
  winbar:
    textColor: "{colors.ash-muted}"
    typography: "{typography.label}"
    height: "30px"
    padding: "0 20px"
  dashboard-entry:
    textColor: "{colors.parchment-gray}"
    rounded: "{rounded.hairline}"
    padding: "8px 12px"
  dashboard-entry-hover:
    backgroundColor: "{colors.pane-charcoal}"
  dashboard-cta-name:
    backgroundColor: "{colors.autumn-gold}"
    textColor: "{colors.ink-black}"
    padding: "1px 8px"
  heading-h1:
    textColor: "{colors.autumn-gold}"
    typography: "{typography.headline}"
  heading-h2:
    textColor: "{colors.dragon-red}"
    typography: "{typography.body}"
  md-icon:
    rounded: "{rounded.hairline}"
    height: "16px"
    padding: "0 3px"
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

The portfolio is Eliott's own Neovim session, opened for the visitor. A neo-tree file explorer runs down the left; one buffer fills the rest and shows a single file at a time, chosen by the URL hash (`#projects/sentinel.go`). The landing buffer is a README dashboard with the name, role, a short pitch, featured projects, and contact. Every other section is a file: `experience.md`, `skills.md`, `contact.md`, a `.go` or `.ts` file per project. A statusline runs along the bottom and Telescope opens as a project picker. The visitor is not looking at a website dressed as a terminal. They are sitting in a working editor, and the content reads like files in it.

The tone is sober and precise. It is dense like a real editor, with JetBrains Mono at editor sizes, a line-number gutter, hairline dividers, and many facts visible at once. It stays calm because the dark Kanagawa Dragon palette keeps its accents low in contrast with each other, and color only marks meaning. The polish is in the details, not in effects:

- Markdown headings rendered the way render-markdown.nvim does, with a boxed level icon and a tinted band.
- File-type icons in the tree.
- A blinking block cursor.
- Architecture and skill diagrams drawn in the editor's own palette.
- A mode that switches from NORMAL to INSERT while the picker is open.

Rejected outright:

- The generic template look: a hero with equal cards, gradients, glassmorphism.
- Exaggerated retro cosplay: neon green on black, scanlines, CRT effects.
- Any typeface that is not monospace.
- Any color outside the Kanagawa palette.

**Key Characteristics:**

- An editor layout: a 280px file tree beside one buffer, with a 30px winbar on top and a 20px statusline below, filling the viewport on desktop.
- Monospace everywhere (JetBrains Mono), at editor-scale sizes from 10px to 22px, with a single large display name on the dashboard.
- Color as syntax: each accent has a job, like token colors in a theme.
- Neovim chrome is functional: the tree, the winbar, the statusline, keyboard shortcuts and the picker all reflect real state.
- Flat surfaces, divided by 1px lines and tonal steps rather than shadows.

## Colors

A muted, warm-dark Kanagawa Dragon palette: near-black surfaces, parchment text, and desaturated accents that read like syntax highlighting.

### Primary

- **Autumn Gold** (autumn-gold): the editor's active state. It marks:
  - h1 file titles and their band
  - the NORMAL mode block and location block
  - the inset rule on the open file in the tree
  - the first line number
  - dashboard shortcut keys
  - the highlighted "Contact" entry, the only filled call to action

### Secondary

- **Dragon Red** (dragon-red): time and structure. h2 headings, dates in the experience timeline, the dashboard section label, skill folder names, and the blinking cursor.
- **Wave Blue** (wave-blue): identity and outward links. The surname in the display name, the contact email, file links, Go icons and the Go file names in the tree.
- **Deep Teal** (deep-teal): the ASCII logo, keyboard focus outlines, and node borders in architecture diagrams.

### Tertiary

- **Moss Green** (moss-green): shell and proof. Shell prompts, stack items, the résumé entry in the tree, the dashboard's "Now at" line, and the INSERT mode block.
- **Dusk Violet** (dusk-violet): only one of the skill-tree category colors, so six categories never repeat a hue.

### Neutral

- **Ink Black** (ink-black): page and tree background, and text on gold and green blocks.
- **Terminal Black** (terminal-black): the editor window, statusline, Telescope panels, and diagram backgrounds.
- **Pane Charcoal** (pane-charcoal): the open file in the tree, hovered dashboard entries, and diagram folder nodes.
- **Rule Gray** (rule-gray): 1px dividers between tree, winbar, buffer and split, and thin scrollbars.
- **Gutter Gray** (gutter-gray): line numbers in the gutter. It is deliberately below text contrast, like a real editor's line numbers, and it is never used for content.
- **Ash Muted** (ash-muted): the dimmest content text, kept at 5.2:1 on ink black for WCAG AA. Used for the winbar path, tree root and hints, link brackets, diagram lines and the inactive language.
- **Parchment Gray** (parchment-gray): body text in files, descriptions, and tree entries at rest.
- **Fog White** (fog-white): default foreground, leads, and skill items.
- **Old Paper** (old-paper): the brightest text, used for the first name, project and entry names, and hover states.
- **Selection Indigo** (selection-indigo): text selection only, as in the Kanagawa theme.

### Named Rules

**The Syntax Rule.** Every accent means one thing, the way a token color does in a theme:

- gold: editor state and the primary action
- red: headings, dates and folders
- blue: identity, links and Go
- green: shell and proof

Never use an accent just for decoration.

**The Kanagawa-Only Rule.** No color outside this palette. Translucent overlays derive from white at low alpha (3–6% for hover and selection). Heading bands mix their own accent at 13% over transparent.

## Typography

**Display Font:** JetBrains Mono Variable (self-hosted, latin subset preloaded), falling back to ui-monospace, SFMono-Regular, Menlo, Monaco and Consolas.
**Body Font:** the same family.
**Label/Mono Font:** the same family.

**Character:** one monospace family does everything, as it would in an editor. Hierarchy comes from size, weight, color and heading bands, never from switching families.

### Hierarchy

- **Display** (500, clamp(40px, 3.4vw, 60px), line-height 1, tracking -0.04em): the name on the dashboard only. The first name is in old paper and the surname in wave blue.
- **Headline** (700, 22px, line-height 48px, tracking -0.02em): the h1 title of each file, in gold on a gold band with a boxed `1` icon.
- **Title** (400, 16px): the role line on the dashboard, which ends in the blinking cursor.
- **Body** (400, 13.5px, line-height 24px): file content, measured to 88ch beside a 56px line-number gutter. h2 headings stay at body size and take weight (700), red and a band, as render-markdown.nvim does in a terminal.
- **Tree** (400, 13px, line-height 26px): file explorer entries.
- **Label** (400, 12px): the winbar, the dashboard section label, side-panel titles, and the dashboard footer.
- **Micro** (700, 10–11px, line-height 20px): statusline segments, using tabular numerals in the location block.

### Named Rules

**The One Family Rule.** Monospace only. A proportional face anywhere breaks the editor illusion.

**The Lowercase Chrome Rule.** Editor chrome (file names, the tree root, prompts, category folders with a trailing `/`, side-panel titles like `skills.tree`) is lowercase, like file and buffer names. Content (names, roles, sentences) keeps normal case.

**The Terminal Size Rule.** Inside a file, only the h1 title grows. Lower headings keep the body size and show their level through the icon, weight, color and band, never through size.

## Layout

On desktop the editor fills the viewport (100dvh) with no page scroll:

- A 280px file tree sits on ink black on the left.
- The buffer sits on terminal black on the right, with a 30px winbar above it.
- The 20px statusline is pinned at the bottom.
- The buffer scrolls on its own, with thin rule-gray scrollbars.

Only the active file shows. Without JavaScript, every file stacks in the buffer.

The dashboard centers a 780px column in the buffer. It must fit without scrolling from 1280×720 up, so in short viewports it tightens:

- At heights up to 920px, its spacing tightens.
- At heights up to 800px, the ASCII logo shrinks to 5px.

At 1400px and wider, files that have a diagram open a vertical split, like `:vsplit`:

- The text sits on the left and the diagram on the right. The ratio is 1fr / 0.8fr, or 1fr / 1.15fr for skills.
- Each side scrolls on its own.
- Narrower screens show the diagram below the text.

Skill trees sit in a grid of at most two columns.

From 1100px down the tree narrows to 220px. From 899px down:

- The tree becomes a horizontal file bar above the buffer, and the open file is marked with a gold underline instead of the inset rule.
- The dashboard logo is hidden so Contact and Résumé stay in the first screen.

At 640px and below, the statusline drops secondary segments.

From 2048px up, the whole window scales with CSS `zoom` (×1.125, ×1.3 at 2400px, ×1.6 at 3000px, ×1.9 at 3600px). Its height is divided by the same factor, so it still fills one viewport.

Spacing is editor-tight:

- File content has a 56px gutter for line numbers.
- Dashboard entries use 8px × 12px padding.
- Tree rows are 26px tall.
- Regions are separated by 1px dividers more than by whitespace.

## Elevation & Depth

Flat. Depth comes from tonal layering (ink black page and tree → terminal black buffer → pane charcoal selection), not from shadows. The only box-shadows are flat inset rules that mark state:

- **Active file rule** (`inset 2px 0 0` autumn gold): the open file in the tree. On mobile it becomes `inset 0 -2px 0` as an underline.
- **Focus ring** (`inset 0 0 0 1px` deep teal): focused dashboard entries.
- **Hover glow** (`text-shadow: 0 0 8px rgba(220, 215, 186, 0.3)`): Telescope preview links on hover.

### Named Rules

**The Rule-Line Rule.** Separate with 1px lines in rule gray and with tonal steps. Shadows never separate panes or cards.

## Shapes

Square and architectural. The editor, tree, buffer and splits have no radius. Only small inline objects are softened:

- Dashboard entries, markdown level icons and the Telescope diagram frame (3px).
- Telescope panels (4px).

Statusline segments are cut into powerline chevrons with 6px clip-path points. Tree children hang from thin connector lines, as in neo-tree. Diagrams use square nodes with 1px borders.

## Components

### File Tree

A neo-tree explorer:

- A muted lowercase root, then the files with icons: a folder that is always open for `projects/`, Markdown, Go, TypeScript and PDF.
- Go entries are blue, TypeScript entries teal and the résumé green. Icons keep their own color when the row is selected (Go and the open folder blue, TypeScript teal, PDF red, Markdown parchment).
- The open file gets a pane-charcoal background, old-paper text and a gold inset rule on the left.
- Hovered rows take a 5% white overlay.
- A muted hint at the bottom lists the keys (`j/k`, `enter`, `/`).

### Winbar

A 30px strip above the buffer with the file path in ash muted and the file name in fog white, separated by a rule-gray bottom border.

### Dashboard

The README landing buffer:

- A teal ASCII logo and the display name.
- The role line with the blinking red cursor, a green "Now at" proof line, and a one-sentence pitch in parchment.
- Featured projects as keyboard entries, each a three-column row: name in old paper, stack in parchment, and a gold shortcut key. Rows get a charcoal background on hover.
- "Contact" is the only filled entry: its name sits on a gold block.
- A muted footer of links separated by rule-gray dots.

### Markdown Headings

Styled like render-markdown.nvim:

- The `#` marks are replaced by a 1px-bordered level icon (`1`, `2`) with a 3px radius.
- The text is bold in the level color, on a band of that color at 13%. h1 is gold at 22px; h2 is red at body size.

### File Body

Each line is numbered in the gutter, and the first line number is gold. Inline grammar:

- Links in blue, wrapped in muted brackets.
- Stacks as green items separated by muted `·`.
- Dates in red.
- Key–value rows with muted keys for contact.

### Diagrams

Mermaid sources rendered to inline SVG at build time, using the page's CSS variables:

- Terminal-black background, fog-white text, ash-muted lines, teal borders, and gold accents.
- JetBrains Mono, stepped down to 11.5px and 10px so labels fit their boxes.

Skill trees are one `flowchart LR` per category, with no common root. Each category takes its own accent, cycling blue, gold, teal, green, red and violet: the folder node in that color on charcoal, leaves outlined in it.

### Statusline

A 20px Neovim-style bar:

- On the left: a gold `NORMAL` block (green `INSERT` while the picker is open), a branch segment, and the buffer name.
- On the right: the file type, an `en / es` switch with 25×28px tap targets, and a gold location block with scroll percent and cursor in tabular numerals.

Segments are joined with powerline chevrons.

### Telescope Picker

A two-panel modal over ink black at 60%, opened with `/`:

- **Picker:** a `>` search prompt, a match count, and rows with a language icon. Selected rows take a 6% white overlay; hovered rows take 3%.
- **Preview:** the project name, links, description, diagram, highlights and stack.

Panels have a 1px rule-gray border, a 4px radius, and a floating muted title cut into the top border.

## Do's and Don'ts

### Do:

- **Do** keep every text element in JetBrains Mono, sized between 10px and 22px, except the dashboard name.
- **Do** assign accents by meaning (The Syntax Rule): gold for editor state and the primary action, red for headings, dates and folders, blue for identity and links, green for shell and proof.
- **Do** present new sections as files in the tree, with a file name, a type icon, and a numbered body.
- **Do** separate regions with 1px rule-gray lines and tonal steps, not shadows or cards.
- **Do** keep content text at 4.5:1 or above; only line numbers may sit below it.
- **Do** make Neovim chrome reflect real state: open file, mode, cursor, scroll percent, and working keyboard shortcuts.
- **Do** draw diagrams from Mermaid in the palette's CSS variables, never as raster images.

### Don't:

- **Don't** use the generic template look: hero sections with equal cards, gradients, or glassmorphism.
- **Don't** drift into retro cosplay: neon green on black, scanlines, CRT glow, or Matrix effects.
- **Don't** introduce a proportional typeface anywhere.
- **Don't** use colors outside the Kanagawa Dragon palette, including saturated accents.
- **Don't** enlarge h2 and lower headings; they keep the body size (The Terminal Size Rule).
- **Don't** round the editor regions or add drop shadows to them; only small inline objects and Telescope panels have a radius.

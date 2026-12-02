# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout

Two top-level parts with a strict boundary:

- `content/` — interface-agnostic YAML that is the single source of truth for portfolio facts (about, contact, experience, projects, skills). It is meant to be shared by the Web, a future TUI, and an SSH experience, so it must not contain UI-only material (nav labels, ARIA text, `<title>`/meta copy, icons, CSS classes, layout). See `content/README.md` for the rules.
- `web/` — the Astro site (static, bilingual en/es, terminal/Neovim-styled UI). `web/AGENTS.md` holds the detailed web conventions; read it before changing the site.
- `odd/tasks/` and `web/odd/tasks/` — feature logbooks from previous work (specs, tasks, decisions). Check the matching one before resuming or revisiting a feature.

## Commands

Run from `web/`. Bun is the package manager (Node `>=22.12.0`).

```sh
bun install
astro dev --background      # manage with: astro dev stop | status | logs
bun run build               # production build — the minimum check for any code change
bunx astro check            # Astro/TypeScript diagnostics
bun run preview
bun run format              # Prettier on the whole workspace (mutating)
bunx prettier --check <files>
```

There is no test runner and no lint script.

## Architecture

**Content flow:** each `web/src/lib/<section>.ts` imports its YAML from `../../../content/<section>.yaml?raw` (Vite raw import), parses it with `yaml`, types it, and exposes a `get<Section>(locale)` function that resolves localized fields. Localized values are either a plain string (same in both languages) or an `{ en, es }` object; loaders resolve them (see `resolveText` in `lib/skills.ts`). Components in `src/components/` call these getters and only handle presentation.

**Two kinds of text:**
- Domain content (bio, experience, project details) → `content/*.yaml`.
- Interface copy (labels, ARIA, page title/description, link text) → `web/src/i18n/ui.ts`, accessed via `useTranslations(lang)`; missing `es` keys fall back to `en`.

**Routing:** a single page, `web/src/pages/[...lang].astro`, generates `/` (en) and `/es` via `getStaticPaths`. It renders the five panes (About, Experience, Projects, Skills, Contact) inside a terminal window plus a Neovim-like status bar. Astro i18n is configured with `prefixDefaultLocale: false`.

**Client behavior:** framework-free TypeScript, no UI framework integration.
- `src/scripts/status-bar.ts` (loaded by the page) — active-pane tracking on scroll/touch layouts, cursor position, scroll percent.
- `src/scripts/telescope.ts` (loaded by `Projects.astro`) — Telescope-style project picker modal: open via `data-open-telescope`/`data-project-id`, search filtering, keyboard navigation, mobile scroll lock.

**Styles:** Tailwind v4 via `@tailwindcss/vite`, plus modular CSS imported in order by `src/styles/global.css` (variables → base → layout → components → telescope → responsive). Add styles to the matching module instead of new files.

**Static assets:** downloadable CVs live in `web/public/`; their paths/filenames are referenced from `content/contact.yaml`. SVG icons in `src/assets/icons/` are imported as components.

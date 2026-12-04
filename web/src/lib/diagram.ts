import { renderMermaidSVG } from 'beautiful-mermaid';

const MONO_STACK =
  "'JetBrains Mono Variable', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

/*
 * Colors come from the page's own CSS variables, so the diagrams follow the
 * Kanagawa palette defined in variables.css.
 */
const THEME = {
  bg: 'var(--surface-terminal)',
  fg: 'var(--foreground)',
  line: 'var(--muted)',
  accent: 'var(--yellow)',
  muted: 'var(--text-secondary)',
  surface: 'var(--background)',
  border: 'var(--accent)',
  transparent: true,
};

const cache = new Map<string, string>();

/**
 * Renders Mermaid source to an inline SVG at build time.
 *
 * `scope` must be unique per rendered copy: element ids (node ids and the
 * arrow markers) are prefixed with it so several diagrams can share a page.
 */
export function renderDiagram(
  source: string,
  scope: string,
  layout: { nodeSpacing?: number; layerSpacing?: number } = {},
): string {
  const cacheKey = `${scope}\n${JSON.stringify(layout)}\n${source}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  let svg = renderMermaidSVG(source, {
    ...THEME,
    ...layout,
    font: 'monospace',
  });

  // The renderer imports the font from Google Fonts and quotes the family as
  // one name; use the site's local monospace stack instead.
  svg = svg.replace(/^\s*@import url\([^)]*\);\s*$/m, '').replace(
    /text \{ font-family: [^}]*\}/,
    // The layout measures text with a proportional font; monospace glyphs
    // are wider, so step the sizes down one notch to stay inside the boxes.
    [
      `text { font-family: ${MONO_STACK}; }`,
      `text[font-size='13'] { font-size: 11.5px; }`,
      `text[font-size='11'] { font-size: 10px; }`,
    ].join('\n  '),
  );

  // Scope the embedded rules to this SVG instead of every svg on the page.
  svg = svg
    .replace('<svg ', `<svg class="mermaid-diagram" data-scope="${scope}" `)
    .replace(/^(\s*)text \{/m, `$1svg[data-scope='${scope}'] text {`)
    .replace(/^(\s*)text\[/gm, `$1svg[data-scope='${scope}'] text[`)
    .replace(/^(\s*)svg \{/m, `$1svg[data-scope='${scope}'] {`);

  // Prefix every id and its references.
  const ids = new Set([...svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const id of ids) {
    const prefixed = `${scope}-${id}`;
    svg = svg
      .replaceAll(` id="${id}"`, ` id="${prefixed}"`)
      .replaceAll(`url(#${id})`, `url(#${prefixed})`)
      .replaceAll(`href="#${id}"`, `href="#${prefixed}"`);
  }

  cache.set(cacheKey, svg);
  return svg;
}

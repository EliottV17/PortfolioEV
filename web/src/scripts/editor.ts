/**
 * Editor behavior: one buffer visible at a time, routed by the URL hash
 * (`#projects/sentinel.go`), plus Neovim-style keys and the statusline.
 */

const DEFAULT_PATH = 'README.md';
const LINE_HEIGHT = 24;

const isTypingTarget = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));

const telescopeIsOpen = () =>
  document.getElementById('telescope-modal')?.classList.contains('is-active') ??
  false;

const initEditor = () => {
  const views = Array.from(
    document.querySelectorAll<HTMLElement>('.view[data-path]'),
  );
  const treeLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('.file-tree a.tree-node'),
  );
  const bufferBody = document.getElementById('buffer-body');
  const winbarFile = document.getElementById('winbar-file');
  const statusFile = document.getElementById('status-file');
  const statusFiletype = document.getElementById('status-filetype');
  const percentEl = document.getElementById('nvim-percent');
  const cursorEl = document.getElementById('nvim-cursor');
  const langLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]'),
  );

  if (!bufferBody || views.length === 0) return;

  let activeView: HTMLElement | undefined;

  const pathFromHash = () => {
    let raw: string;
    try {
      raw = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    } catch {
      // A malformed escape (e.g. `#%E0%A4%A`) falls back to the README.
      return DEFAULT_PATH;
    }
    return views.some((view) => view.dataset.path === raw) ? raw : DEFAULT_PATH;
  };

  const updatePosition = () => {
    if (!percentEl || !cursorEl) return;
    const { scrollTop, scrollHeight, clientHeight } = bufferBody;
    const maxScroll = scrollHeight - clientHeight;
    const line = Math.floor(scrollTop / LINE_HEIGHT) + 1;
    cursorEl.textContent = `${line}:0`;

    if (maxScroll <= 0) {
      percentEl.textContent = 'All';
    } else if (scrollTop <= 0) {
      percentEl.textContent = 'Top';
    } else if (scrollTop >= maxScroll - 1) {
      percentEl.textContent = 'Bot';
    } else {
      percentEl.textContent = `${Math.round((scrollTop / maxScroll) * 100)}%`;
    }
  };

  const openPath = (path: string) => {
    const next = views.find((view) => view.dataset.path === path);
    if (!next || next === activeView) {
      updatePosition();
      return;
    }

    views.forEach((view) => view.classList.toggle('is-active', view === next));
    activeView = next;

    treeLinks.forEach((link) => {
      const isCurrent = link.getAttribute('href') === `#${path}`;
      if (isCurrent) {
        link.setAttribute('aria-current', 'page');
        // On narrow screens the explorer is a horizontal strip.
        link.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      } else {
        link.removeAttribute('aria-current');
      }
    });

    if (winbarFile) winbarFile.textContent = path;
    if (statusFile) statusFile.textContent = path;
    if (statusFiletype) {
      statusFiletype.textContent = next.dataset.filetype ?? '';
    }

    // Keep the open buffer when switching language.
    const hash = path === DEFAULT_PATH ? '' : `#${path}`;
    langLinks.forEach((link) => {
      link.href = `${link.pathname}${hash}`;
    });

    bufferBody.scrollTop = 0;
    updatePosition();
  };

  const focusTreeLink = (direction: 1 | -1) => {
    if (treeLinks.length === 0) return;
    const focusedIndex = treeLinks.indexOf(
      document.activeElement as HTMLAnchorElement,
    );
    const currentIndex = treeLinks.findIndex((link) =>
      link.hasAttribute('aria-current'),
    );
    const from = focusedIndex >= 0 ? focusedIndex : currentIndex;
    const nextIndex =
      from < 0 ? 0 : (from + direction + treeLinks.length) % treeLinks.length;
    treeLinks[nextIndex].focus();
    treeLinks[nextIndex].scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
    });
  };

  window.addEventListener('hashchange', () => openPath(pathFromHash()));

  window.addEventListener('keydown', (event) => {
    if (
      event.defaultPrevented ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      isTypingTarget(event.target) ||
      telescopeIsOpen()
    ) {
      return;
    }

    if (event.key === 'j' || event.key === 'k') {
      event.preventDefault();
      focusTreeLink(event.key === 'j' ? 1 : -1);
      return;
    }

    if (event.key === '/') {
      event.preventDefault();
      window.dispatchEvent(new CustomEvent('telescope:open'));
      return;
    }

    // Dashboard shortcuts only apply while the dashboard is open, where the
    // key hints are visible.
    if (activeView?.dataset.path !== DEFAULT_PATH || event.shiftKey) return;
    const shortcut = activeView.querySelector<HTMLAnchorElement>(
      `[data-key="${CSS.escape(event.key)}"]`,
    );
    if (shortcut) {
      event.preventDefault();
      shortcut.click();
    }
  });

  bufferBody.addEventListener('scroll', updatePosition, { passive: true });
  window.addEventListener('resize', updatePosition, { passive: true });

  openPath(pathFromHash());
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initEditor);
} else {
  initEditor();
}

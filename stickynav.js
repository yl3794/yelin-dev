// Keeps the menu reachable: as soon as the top menu scrolls away, a light, see-through copy of the
// top navigation slides down and stays pinned to the top of the window.
(() => {
  const nav = document.querySelector('header.banner nav');
  const banner = document.querySelector('header.banner');
  if (!nav || !banner) return;

  const css = document.createElement('style');
  css.textContent = `
    .stickybar { position: fixed; top: 0; left: 0; right: 0; z-index: 60;
      padding: 12px max(16px, calc((100vw - 960px) / 2));
      background: rgba(255, 255, 255, .82); -webkit-backdrop-filter: saturate(1.4) blur(12px); backdrop-filter: saturate(1.4) blur(12px);
      border-bottom: 1px solid rgba(22, 24, 29, .08);
      transform: translateY(-110%); transition: transform .45s cubic-bezier(.22, .61, .36, 1); }
    .stickybar.show { transform: none; }
    .stickybar nav { color: var(--ink) !important; text-shadow: none !important; opacity: 1 !important; transform: none !important; animation: none !important; }
    .stickybar nav a, .stickybar nav .me { color: var(--ink) !important; }
    .stickybar nav .me { font-size: 19px; }
    @media (prefers-reduced-motion: reduce) { .stickybar { transition: none; } }`;
  document.head.appendChild(css);

  const bar = document.createElement('div');
  bar.className = 'stickybar';
  const copy = nav.cloneNode(true);
  copy.removeAttribute('style');
  copy.setAttribute('aria-label', 'Main (pinned)');
  bar.appendChild(copy);
  bar.setAttribute('aria-hidden', 'true');
  copy.querySelectorAll('a').forEach(a => a.tabIndex = -1);
  document.body.appendChild(bar);

  let shown = false;
  const update = () => {
    // appear as soon as the original menu scrolls out of view, so the menu is never missing
    const show = nav.getBoundingClientRect().bottom < 0;
    if (show === shown) return;
    shown = show;
    bar.classList.toggle('show', show);
    // only the visible menu is reachable by keyboard and screen readers
    bar.setAttribute('aria-hidden', String(!show));
    copy.querySelectorAll('a').forEach(a => a.tabIndex = show ? 0 : -1);
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();

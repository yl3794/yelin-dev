// Detail pages: a thin reading-progress line, and an "On this page" index in the left margin
// that highlights the section you're reading. Clicking an entry glides to that section.
(() => {
  const sections = [...document.querySelectorAll('main > section')].filter(s => s.querySelector('h2'));
  if (!sections.length) return;
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  // number each section and give it an id the index can link to
  sections.forEach((s, i) => {
    const h = s.querySelector('h2');
    if (!s.id) s.id = slug(h.textContent);
    s.dataset.num = String(i + 1).padStart(2, '0');
  });

  const bar = document.createElement('div');
  bar.className = 'read-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  const toc = document.createElement('nav');
  toc.className = 'toc';
  toc.setAttribute('aria-label', 'On this page');
  toc.innerHTML = '<p>On this page</p><ol>' + sections.map(s =>
    `<li><a href="#${s.id}"><span>${s.dataset.num}</span>${s.querySelector('h2').textContent}</a></li>`).join('') + '</ol>';
  document.body.appendChild(toc);
  const links = [...toc.querySelectorAll('a')];

  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    // the current section is the last one whose top has passed a line 35% down the window
    let cur = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.35) cur = i; });
    links.forEach((a, i) => a.classList.toggle('on', i === cur));
    toc.classList.toggle('show', sections[0].getBoundingClientRect().top < innerHeight * 0.9);
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();
})();

// Draws each page's architecture: a row of components joined by arrows, with small
// packets of data flowing between them. The data lives in the page as JSON:
//   <div class="arch" data-arch='{"steps":[["Kafka","event stream"],...],"infra":"..."}'></div>
(() => {
  document.querySelectorAll('.arch[data-arch]').forEach(box => {
    let spec;
    try { spec = JSON.parse(box.dataset.arch); } catch (e) { return; }
    const flow = document.createElement('ol');
    flow.className = 'arch-flow';
    spec.steps.forEach(([name, what, tech], i) => {
      const li = document.createElement('li');
      li.className = 'arch-step';
      li.style.setProperty('--i', i);
      li.innerHTML = `<span class="arch-n">${i + 1}</span><b>${name}</b><span class="arch-what">${what}</span>${tech ? `<code>${tech}</code>` : ''}`;
      flow.appendChild(li);
    });
    box.appendChild(flow);
    if (spec.infra) {
      const p = document.createElement('p');
      p.className = 'arch-infra';
      p.innerHTML = spec.infra;
      box.appendChild(p);
    }
  });
})();

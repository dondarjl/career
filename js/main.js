(() => {
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let D, lang = 'en';
const t = v => v && typeof v === 'object' && !Array.isArray(v) ? (v[lang] ?? v.en ?? '') : (v ?? '');
const ui = k => esc(t(D.ui[k]));
const tx = v => esc(t(v));
const coords = ([a, o]) => `${Math.abs(a).toFixed(1)}°${a >= 0 ? 'N' : 'S'} ${Math.abs(o).toFixed(1)}°${o >= 0 ? 'E' : 'W'}`;
const where = id => { const p = D.places.find(x => x.id === id); return p ? `<span class="coord">${esc(p.name)} ${coords(p.coords)}</span>` : ''; };
const date = s => s === 'present' ? ui('present') : /^\d{4}$/.test(s) ? s : new Date(s + '-01T00:00:00Z').toLocaleDateString(lang, {month: 'short', year: 'numeric', timeZone: 'UTC'});
const period = e => !e.start ? ui('duringExchange') : e.end ? `${date(e.start)} – ${date(e.end)}` : `${ui('from')} ${date(e.start)}`;
const tags = a => a ? `<ul class="tags">${a.map(x => `<li>${tx(x)}</li>`).join('')}</ul>` : '';
const links = a => a ? `<ul class="links">${a.map(l => `<li><a href="${esc(l.url)}" rel="noopener">${tx(l.label)}</a></li>`).join('')}</ul>` : '';
const sec = (id, body) => `<section id="${id}"><h2>${ui('nav.' + id)}</h2>${body}</section>`;

const hero = () => `<section id="hero"><h1>${esc(D.meta.name)}</h1>${D.hero.intro.map(p => `<p class="lead">${tx(p)}</p>`).join('')}
<p class="actions"><a class="btn primary" href="${esc(D.meta.cv[lang])}" download>${ui('downloadCv')}</a><a class="btn" href="mailto:${esc(D.meta.links.email)}">Email</a><a class="btn" href="${esc(D.meta.links.linkedin)}" rel="noopener">LinkedIn</a><a class="btn" href="${esc(D.meta.links.github)}" rel="noopener">GitHub</a></p></section>`;

const shots = g => `<div class="shots">${g.map(i => `<figure${i.w && i.h && i.h > i.w * 1.2 ? ' class="tall"' : ''}><a href="${esc(i.src)}" target="_blank" rel="noopener"><img src="${esc(i.src)}" alt="${tx(i.alt)}"${i.w && i.h ? ` width="${i.w}" height="${i.h}"` : ''} loading="lazy"></a><figcaption>${tx(i.caption)}</figcaption></figure>`).join('')}</div>`;
const exp = e => `<article class="card"><h3>${tx(e.role)} <span class="at">${tx(e.org)}</span></h3><p class="meta"><span>${period(e)}</span>${where(e.placeId)}</p>
${e.summary ? `<p>${tx(e.summary)}</p>` : ''}${e.highlights ? `<details><summary>${ui('details')}</summary><ul>${e.highlights.map(h => `<li>${tx(h)}</li>`).join('')}</ul></details>` : ''}${e.gallery ? shots(e.gallery) : ''}${tags(e.tech)}</article>`;
const experience = () => sec('experience', D.experience.filter(e => e.kind !== 'non-professional').map(exp).join('') + `<details class="beyond"><summary><span>${ui('nonPro')}</span> <span class="cnt">${D.experience.filter(e => e.kind === 'non-professional').length} ${ui('jobs')}</span></summary>` + D.experience.filter(e => e.kind === 'non-professional').map(exp).join('') + '</details>');

const feat = p => `<article class="card feat"><h3>${tx(p.title)}</h3><p class="meta">${where(p.placeId)}</p><p class="hook">${tx(p.hook)}</p>
${p.result ? `<dl class="vis"><dt>${ui('result')}</dt><dd>${tx(p.result)}</dd></dl>` : ''}${p.gallery ? shots(p.gallery) : ''}${p.approach || p.caveat ? `<details><summary>${ui('details')}</summary><dl>${['approach', 'caveat'].map(k => p[k] ? `<dt>${ui(k)}</dt><dd>${tx(p[k])}</dd>` : '').join('')}</dl></details>` : ''}${tags(p.tech)}${links(p.links)}</article>`;
const more = p => `<article class="card"><h3>${tx(p.title)}</h3><p>${tx(p.hook)}</p>${tags(p.tech)}${links(p.links)}</article>`;
const projects = () => sec('projects', D.projects.filter(p => p.tier === 'featured').map(feat).join('') + `<h3 class="sh">${ui('more')}</h3>` + D.projects.filter(p => p.tier !== 'featured').map(more).join(''));

const LBL = {madrid: [-14, 34, 'end'], lublin: [14, -14, 'start'], wellington: [-16, -16, 'end']};
const mapSvg = () => {
  const P = id => { const c = D.places.find(p => p.id === id).coords; return [(c[1] + 180) / 360 * 800, (90 - c[0]) / 180 * 400]; };
  const pts = D.journey.map(n => P(n.place));
  const legs = pts.slice(1).map((b, i) => { const a = pts[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]); return `Q${(a[0] + b[0]) / 2},${(a[1] + b[1]) / 2 - d * .28} ${b}`; });
  const all = `M${pts[0]} ${legs.join(' ')}`;
  let g = '';
  for (let o = -180; o <= 180; o += 30) g += `<line x1="${(o + 180) / 360 * 800}" y1="0" x2="${(o + 180) / 360 * 800}" y2="400"/>`;
  for (let a = -60; a <= 60; a += 30) g += `<line x1="0" y1="${(90 - a) / 180 * 400}" x2="800" y2="${(90 - a) / 180 * 400}"/>`;
  const nodes = [...new Set(D.journey.map(n => n.place))].map(id => { const [x, y] = P(id), L = LBL[id] || [14, -14, 'start']; return `<circle class="nd" cx="${x}" cy="${y}" r="9"/><text x="${x + L[0]}" y="${y + L[1]}" text-anchor="${L[2]}">${esc(D.places.find(p => p.id === id).name)}</text>`; }).join('');
  const lg = pts.slice(1).map((b, i) => `<path d="M${pts[i]} ${legs[i]}"/>`).join('');
  return `<figure class="map"><svg viewBox="0 0 800 400" role="img" aria-label="${ui('mapLabel')}"><path class="land" d="${window.LAND || ''}"/><g class="grid">${g}</g><g class="lgs" visibility="hidden">${lg}</g><path class="guide" d="${all}"/><path id="rp" d="${all}"/>${nodes}<circle id="mk" r="11" cx="${pts[0][0]}" cy="${pts[0][1]}"/></svg></figure>`;
};
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let stopMap = () => {};
const initMap = () => {
  stopMap();
  const svg = $('#journey .map svg'); if (!svg) return;
  const path = svg.querySelector('#rp'), mk = svg.querySelector('#mk'), lis = [...document.querySelectorAll('#journey .route li')];
  const len = path.getTotalLength(), ls = [...svg.querySelectorAll('.lgs path')].map(p => p.getTotalLength());
  const tot = ls.reduce((x, y) => x + y, 0);
  const cum = ls.reduce((x, l) => [...x, x[x.length - 1] + l / tot], [0]);
  path.style.strokeDasharray = len;
  const set = p => {
    path.style.strokeDashoffset = len * (1 - p);
    const pt = path.getPointAtLength(len * p); mk.setAttribute('cx', pt.x); mk.setAttribute('cy', pt.y);
    lis.forEach((li, i) => li.classList.toggle('on', p >= cum[i] - .001));
  };
  if (reduce) return set(1);
  set(0);
  let raf = 0;
  if (matchMedia('(min-width: 900px)').matches) {
    const wrap = $('#journey .jwrap');
    const upd = () => { raf = 0; const r = wrap.getBoundingClientRect(); set(Math.min(1, Math.max(0, (innerHeight * .55 - r.top) / Math.max(1, r.height - innerHeight * .15)))); };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
    addEventListener('scroll', on, {passive: true}); addEventListener('resize', on); upd();
    stopMap = () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  } else {
    const io = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const step = t => { const k = Math.min(1, (t - t0) / 2400); set(.5 - Math.cos(Math.PI * k) / 2); if (k < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }, {rootMargin: '0px 0px -20% 0px'});
    io.observe($('#journey .map'));
    stopMap = () => { io.disconnect(); cancelAnimationFrame(raf); };
  }
};
const journey = () => sec('journey', `<div class="jwrap">${mapSvg()}<ol class="route">${D.journey.filter(n => n.ref).map(n => {
  const r = [...D.education, ...D.experience].find(x => x.id === n.ref);
  return `<li>${where(n.place)}<strong>${tx(r.programme || r.role)}</strong>${esc(r.institution || r.org)}${r.gpa?.show ? `<em class="gpa">${r.gpa.value}/${r.gpa.scale}</em>` : ''}</li>`;
}).join('')}</ol></div><p class="note">${ui('gpaNote')}</p>
<h3 class="sh">${ui('languages')}</h3><ul class="tags">${D.languages.map(l => `<li>${tx(l.name)} ${esc(l.level)}</li>`).join('')}</ul>`);

const skills = () => sec('skills', `<div class="skills">${D.skills.map(g => `<div class="card"><h3>${tx(g.group)}</h3>${tags(g.items)}</div>`).join('')}</div>`);
const contact = () => sec('contact', `<p>${ui('contactLead')}</p><p class="actions"><a class="btn primary" href="mailto:${esc(D.meta.links.email)}">${esc(D.meta.links.email)}</a><a class="btn" href="${esc(D.meta.links.linkedin)}" rel="noopener">LinkedIn</a><a class="btn" href="${esc(D.meta.links.github)}" rel="noopener">GitHub</a></p>`);

let so, ro, first = true, stopField = () => {};
const spy = () => {
  so?.disconnect();
  so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) document.querySelectorAll('#nav a').forEach(a => a.getAttribute('href') === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }), {rootMargin: '-40% 0px -55% 0px'});
  document.querySelectorAll('main section').forEach(s => so.observe(s));
};
const reveal = () => {
  if (reduce) return;
  ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const el = e.target; el.classList.add('in'); ro.unobserve(el); const done = ev => { if (ev.target !== el) return; el.classList.remove('rv', 'in'); el.style.transitionDelay = ''; el.removeEventListener('transitionend', done); }; el.addEventListener('transitionend', done); } }), {rootMargin: '0px 0px -8% 0px'});
  document.querySelectorAll('.card').forEach((c, i) => { c.classList.add('rv'); c.style.transitionDelay = (i % 3) * 70 + 'ms'; ro.observe(c); });
};
const heroIn = () => {
  if (reduce) return;
  document.querySelectorAll('#hero > :not(.field)').forEach((el, i) => { el.classList.add('rise'); el.style.setProperty('--i', i); });
};
const fxInit = () => {
  const bar = document.createElement('div'); bar.className = 'prog'; bar.setAttribute('aria-hidden', 'true'); document.body.prepend(bar);
  const top = $('.top'), main = $('main'); let raf = 0, was = [];
  addEventListener('beforeprint', () => { was = [...document.querySelectorAll('details')].filter(d => !d.open); was.forEach(d => { d.open = true; }); });
  addEventListener('afterprint', () => { was.forEach(d => { d.open = false; }); was = []; });
  const upd = () => {
    raf = 0; const h = document.documentElement.scrollHeight - innerHeight, p = h > 0 ? Math.min(1, scrollY / h) : 0;
    bar.style.transform = `scaleX(${p})`; main.style.setProperty('--p', p); top.classList.toggle('scrolled', scrollY > 8);
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, {passive: true}); addEventListener('resize', upd); upd();
  if (reduce) return;
  const app = $('#app');
  if (matchMedia('(hover: hover)').matches) {
    app.addEventListener('pointermove', e => {
      const c = e.target.closest('.card');
      if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); }
      const b = e.target.closest('.btn.primary');
      if (b) { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) / r.width * 8}px, ${(e.clientY - r.top - r.height / 2) / r.height * 6}px)`; }
    });
    app.addEventListener('pointerout', e => { const b = e.target.closest('.btn.primary'); if (b && !b.contains(e.relatedTarget)) b.style.transform = ''; });
  }
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest('.btn, button'); if (!b) return;
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, s = document.createElement('span');
    s.className = 'rip'; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.appendChild(s); s.addEventListener('animationend', () => s.remove());
  });
};
const render = () => {
  document.documentElement.lang = lang;
  $('#nav').innerHTML = ['experience', 'projects', 'journey', 'skills', 'contact'].map(k => `<a href="#${k}">${ui('nav.' + k)}</a>`).join('');
  $('#cv').href = D.meta.cv[lang];
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  $('#app').innerHTML = [hero(), experience(), projects(), journey(), skills(), contact()].join('');
  $('.br').textContent = t(D.meta.role); document.title = t(D.meta.title); $('meta[name=description]').content = t(D.meta.description);
  stopField(); stopField = window.initField && !reduce && innerWidth >= 700 ? window.initField($('#hero')) : () => {};
  initMap(); spy(); if (first) { reveal(); heroIn(); } first = false;
  $('#foot').textContent = `${t(D.ui.updated)}: ${D.meta.updated}`;
};
const pick = () => {
  let s; try { s = localStorage.getItem('lang'); } catch {}
  return [new URLSearchParams(location.search).get('lang'), s, (navigator.language || '').slice(0, 2)].find(x => x === 'en' || x === 'es') || 'en';
};
fetch('data/content.json').then(r => r.json()).then(d => {
  D = d; lang = pick(); render(); fxInit();
  document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { lang = b.dataset.lang; try { localStorage.setItem('lang', lang); } catch {}
    const app = $('#app');
    if (reduce || !app.animate) return render();
    app.animate({opacity: [1, 0]}, {duration: 120, fill: 'forwards'}).finished.then(() => { render(); app.getAnimations().forEach(a => a.cancel()); app.animate({opacity: [0, 1]}, {duration: 220}); });
  });
  if (location.hash) { try { document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(); } catch {} }
}).catch(() => { $('#app').innerHTML = '<p class="err">Content could not be loaded. If you opened index.html directly, serve the folder with: python -m http.server</p>'; });
})();
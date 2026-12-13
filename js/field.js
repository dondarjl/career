window.initField = host => {
  try {
    const c = document.createElement('canvas');
    c.className = 'field'; c.setAttribute('aria-hidden', 'true'); host.prepend(c);
    const ctx = c.getContext('2d'); if (!ctx) return () => {};
    const cs = getComputedStyle(document.documentElement), acc = cs.getPropertyValue('--accent').trim() || '#f2b04c', mut = cs.getPropertyValue('--muted').trim() || '#9aa9bf';
    let W = 0, H = 0, pts = [], mx = -999, my = -999, raf = 0;
    const seed = () => {
      pts = [];
      for (let g = 0; g < 5; g++) {
        const cx = W * (.5 + Math.random() * .45), cy = H * (.15 + Math.random() * .7);
        for (let j = 0; j < 14; j++) pts.push({hx: cx + (Math.random() - .5) * 130, hy: cy + (Math.random() - .5) * 130, s: .6 + Math.random() * .8, ph: Math.random() * 6.28, g, x: 0, y: 0});
      }
    };
    const size = () => {
      const r = host.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height; c.width = W * d; c.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); seed();
    };
    const draw = t => {
      ctx.clearRect(0, 0, W, H);
      const cen = {}; let ag = -1, best = 110;
      pts.forEach(p => {
        p.x = p.hx + Math.sin(t / 1400 * p.s + p.ph) * 7; p.y = p.hy + Math.cos(t / 1700 * p.s + p.ph) * 7;
        const q = cen[p.g] || (cen[p.g] = {x: 0, y: 0, n: 0}); q.x += p.x; q.y += p.y; q.n++;
        const d = Math.hypot(p.x - mx, p.y - my); if (d < best) { best = d; ag = p.g; }
      });
      pts.forEach(p => {
        const on = p.g === ag;
        if (on) { const q = cen[p.g]; ctx.globalAlpha = .35; ctx.strokeStyle = acc; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x / q.n, q.y / q.n); ctx.stroke(); }
        ctx.globalAlpha = on ? 1 : .35; ctx.fillStyle = on ? acc : mut;
        ctx.beginPath(); ctx.arc(p.x, p.y, on ? 3 : 2.2, 0, 6.283); ctx.fill();
      });
      ctx.globalAlpha = 1;
    };
    const loop = t => { draw(t); raf = requestAnimationFrame(loop); };
    const io = new IntersectionObserver(es => { cancelAnimationFrame(raf); if (es[0].isIntersecting) raf = requestAnimationFrame(loop); });
    const ro = new ResizeObserver(size);
    const mv = e => { const r = host.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    const lv = () => { mx = my = -999; };
    io.observe(host); ro.observe(host);
    host.addEventListener('pointermove', mv); host.addEventListener('pointerleave', lv);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); host.removeEventListener('pointermove', mv); host.removeEventListener('pointerleave', lv); c.remove(); };
  } catch (e) { return () => {}; }
};
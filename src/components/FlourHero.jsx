import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

// ── Flour-blow hero on a light wood counter ──
// Flour falls, a gust blows it off to reveal the name, and as you scroll the
// name glides into the header to become the logo. Ported from the
// SageHeroFlourWood board (photo removed). Layouts are drawn on a
// 1280×860 design and scaled; phones and portrait tablets get their own.

function layout(W, H) {
  // phones and portrait tablets: stacked; wider screens: the 1280×860 design, scaled
  const phone = W < 760 || (H > W * 1.1 && W < 1100);
  if (phone) {
    const k = Math.max(0.85, Math.min(W / 390, H / 760, 2));
    const font = Math.min(W * 0.88 / 4.25, 220);
    const block = font * 1.2 + 230 * Math.min(k, 1.4); // name + copy
    const y = Math.max(W < 640 ? 150 : 110, (H - block) / 2 + 20);
    return { phone, k, name: { font, cx: true, y }, copy: { top: y + font * 1.2, left: W * 0.06, right: W * 0.06, align: 'center' } };
  }
  const k = Math.min(W / 1180, H / 780);
  const oy = (H - 780 * k) / 2;
  return { k, name: { font: 270 * k, cx: true, y: oy + 185 * k, dyFrac: -0.15 }, copy: { top: oy + 500 * k, left: W * 0.08, right: W * 0.08, align: 'center' } };
}

export default function FlourHero() {
  const sec = useRef(null), stage = useRef(null), cv = useRef(null), airCv = useRef(null);
  const nameEl = useRef(null), copyEl = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, L = null, n0 = null, raf = 0, frame = 0, gust = null, gustAt = 0, p = 0, dpr = 1;
    let ctx, air;
    const falling = [];
    const puffs = [];

    const grain = (x, y, a) => {
      const s = Math.random() * 3.2 + 0.8;
      ctx.fillStyle = `rgba(120,90,50,${a * 0.35})`; ctx.beginPath(); ctx.arc(x + 0.6, y + 0.8, s, 0, 6.283); ctx.fill();
      ctx.fillStyle = `rgba(255,253,248,${Math.min(1, a + 0.25)})`; ctx.beginPath(); ctx.arc(x, y, s, 0, 6.283); ctx.fill();
    };
    const box = () => ({ x: n0.x, y: n0.y + n0.h * 0.12, w: n0.w, h: n0.h * 0.8 });
    const bell = () => { let u = 0; for (let i = 0; i < 4; i++) u += Math.random(); return u / 2 - 1; };
    const spot = (heavy) => {
      const b = box();
      return heavy ? [b.x + b.w / 2 + bell() * b.w * 0.66, b.y + b.h / 2 + bell() * b.h * 0.95] : [Math.random() * W, 40 + Math.random() * (H - 40)];
    };
    const area = () => (W * H) / (1280 * 860);
    const sprinkle = () => {
      const blobs = 64, grains = Math.round(3600 * Math.max(0.4, area()));
      for (let i = 0; i < blobs; i++) {
        const heavy = i < 44; const [x, y] = spot(heavy);
        const r = (heavy ? 60 + Math.random() * 120 : 40 + Math.random() * 100) * Math.max(0.55, L.phone ? W / 700 : L.k);
        falling.push({ x, ty: y, r, a: heavy ? 0.9 : 0.1 + Math.random() * 0.14, drift: true, delay: 30 + Math.random() * 90 });
      }
      for (let i = 0; i < grains; i++) {
        const heavy = Math.random() < 0.6; const [tx, ty] = spot(heavy);
        falling.push({ x: tx + (Math.random() - 0.5) * 40, y: -10 - Math.random() * 520, tx, ty, vy: 2 + Math.random() * 3, delay: Math.random() * 70, light: !heavy });
      }
    };
    const settleNow = () => {
      for (let i = 0; i < 64; i++) {
        const heavy = i < 44; const [x, y] = spot(heavy); const r = heavy ? 60 + Math.random() * 120 : 40 + Math.random() * 100;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(255,253,247,${heavy ? 0.85 : 0.3})`); g.addColorStop(1, 'rgba(255,253,247,0)');
        ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
      for (let i = 0; i < 9000; i++) { const [x, y] = spot(Math.random() < 0.6); grain(x, y, 0.25 + Math.random() * 0.5); }
    };
    // soft, wind-stretched clear (wider than tall, feathered)
    const blowClear = (x, y, rx, ry, strength, ang = 0) => {
      ctx.save(); ctx.globalCompositeOperation = 'destination-out';
      ctx.translate(x, y); ctx.rotate(ang); ctx.scale(rx / ry, 1);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, ry);
      g.addColorStop(0, `rgba(0,0,0,${strength})`); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, ry, 0, 6.283); ctx.fill();
      ctx.restore();
    };
    // how much flour sits at a point (0..1), so puffs only rise where there was flour
    const flourAt = (x, y) => {
      if (x < 0 || y < 0 || x >= W || y >= H) return 0;
      return ctx.getImageData(Math.round(x * dpr), Math.round(y * dpr), 1, 1).data[3] / 255;
    };
    const puff = (x, y, vx, vy, amt) => {
      const n = Math.round(amt * (2 + Math.random() * 3));
      for (let i = 0; i < n; i++) {
        const big = Math.random() < 0.18;
        puffs.push({ x: x + (Math.random() - 0.5) * 10, y: y + (Math.random() - 0.5) * 10,
          vx: vx * (0.6 + Math.random() * 0.8), vy: vy + (Math.random() - 0.5) * 1.6 - 0.25,
          r: big ? 5 + Math.random() * 9 : 0.8 + Math.random() * 1.8, a: big ? 0.18 : 0.75, life: 40 + Math.random() * 50, t: 0 });
      }
      if (puffs.length > 1800) puffs.splice(0, puffs.length - 1800);
    };
    // a gust sweeps across the name from the left, with a ragged front
    const makeGust = () => {
      const b = box(), rs = Math.max(0.5, b.h / 200), rows = [];
      const cy = b.y + b.h / 2, half = b.h / 2 + 55 * rs;
      for (let y = cy - half; y <= cy + half; y += 8 * rs) {
        const d = Math.abs(y - cy) / half, fall = d < 0.62 ? 1 : Math.max(0.08, 1 - (d - 0.62) / 0.38);
        rows.push({ y, lag: Math.random() * 90 * rs * (0.5 + d), s: (0.4 + Math.random() * 0.5) * fall * (d > 0.62 && Math.random() < 0.35 ? 0.3 : 1) });
      }
      return { x0: b.x - 120 * rs, x1: b.x + b.w + 160 * rs, rs, rows, t: 0, dur: 75 };
    };
    const stepGust = (g, quiet) => {
      const u = g.t / g.dur, e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      const front = g.x0 + (g.x1 - g.x0) * e, speed = (g.x1 - g.x0) / g.dur * 1.6;
      for (const r of g.rows) {
        const x = front - r.lag, y = r.y + Math.sin(x / 60 + r.lag) * 4 * g.rs;
        if (!quiet && Math.random() < 0.5) { const f = flourAt(x + 14 * g.rs, y); if (f > 0.08) puff(x + 14 * g.rs, y, speed * 0.55, -0.3, f * 1.4); }
        blowClear(x, y, 46 * g.rs, 13 * g.rs, r.s);
      }
      g.t++;
      if (g.t > g.dur && !quiet) {
        // blown flour settles in soft drifts past the name
        for (const r of g.rows) if (Math.random() < 0.5) {
          const x = g.x1 - r.lag * 0.6 + Math.random() * 60 * g.rs, rad = (18 + Math.random() * 30) * g.rs;
          const gr = ctx.createRadialGradient(x, r.y, 0, x, r.y, rad);
          gr.addColorStop(0, `rgba(255,253,247,${0.25 + Math.random() * 0.3})`); gr.addColorStop(1, 'rgba(255,253,247,0)');
          ctx.fillStyle = gr; ctx.fillRect(x - rad, r.y - rad, rad * 2, rad * 2);
        }
      }
      return g.t > g.dur;
    };
    const start = () => {
      ctx.clearRect(0, 0, W, H); falling.length = 0; puffs.length = 0; gust = null;
      if (calm) { settleNow(); const g = makeGust(); for (let i = 0; i < 2; i++) { g.t = 0; while (!stepGust(g, true)); } return; }
      sprinkle(); gustAt = frame + 150;
    };

    const setup = () => {
      W = stage.current.clientWidth; H = stage.current.clientHeight;
      L = layout(W, H);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      for (const c of [cv.current, airCv.current]) { c.width = W * dpr; c.height = H * dpr; }
      ctx = cv.current.getContext('2d', { willReadFrequently: true }); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      air = airCv.current.getContext('2d'); air.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = nameEl.current;
      n.style.fontSize = L.name.font + 'px'; n.style.transform = 'none';
      const w = n.offsetWidth, h = n.offsetHeight;
      n0 = { x: L.name.cx ? (W - w) / 2 : L.name.x, y: L.name.y + (L.name.dyFrac || 0) * h, w, h };
      const c = copyEl.current, cs = L.copy;
      Object.assign(c.style, { top: cs.top + 'px', left: cs.left + 'px', right: cs.right != null ? cs.right + 'px' : 'auto', width: cs.width ? cs.width + 'px' : 'auto', alignItems: cs.align === 'left' ? 'flex-start' : 'center', textAlign: cs.align });
      c.style.setProperty('--k', L.phone ? (W >= 600 ? Math.min(1.35, 0.8 * L.k) : Math.min(1, 0.62 * L.k)) : Math.max(0.6, L.k));
      if (L.phone) {
        // centre name + copy using their real heights
        const gap = W >= 600 ? 28 : 8, blockH = h * 0.95 + gap + c.offsetHeight, y = Math.max(W < 640 ? 150 : 120, (H - blockH) / 2);
        n0.y = y + (L.name.dyFrac || 0) * h; c.style.top = (y + h * 0.95 + gap) + 'px';
      }
      start();
    };

    // scroll progress through the tall section → glide the name into the header logo
    const progress = () => {
      const r = sec.current.getBoundingClientRect();
      return Math.max(0, Math.min(1, -r.top / Math.max(1, H * 0.85)));
    };
    const place = () => {
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      const logo = document.querySelector('.tb-header .tb-logo');
      const lr = logo ? logo.getBoundingClientRect() : { left: 24, top: 24, height: 40 };
      const lf = logo ? parseFloat(getComputedStyle(logo).fontSize) : 40;
      const s1 = lf / L.name.font;
      const sr = stage.current.getBoundingClientRect();
      const x = n0.x + (lr.left - n0.x) * e - sr.left, y = n0.y + (lr.top - n0.y) * e - sr.top, s = 1 + (s1 - 1) * e;
      const n = nameEl.current;
      n.style.transform = `translate(${x}px,${y}px) scale(${s})`;
      const docked = e > 0.985;
      n.style.visibility = docked ? 'hidden' : 'visible';
      n.style.zIndex = e > 0.35 ? 9 : 4;
      root.style.setProperty('--logo', docked ? 1 : 0);
      root.style.setProperty('--navbg', Math.max(0, Math.min(1, (p - 0.7) / 0.3)));
      airCv.current.style.opacity = 1 - p;
      copyEl.current.style.opacity = 1 - Math.min(1, p * 2.6);
      copyEl.current.style.transform = `translateY(${p * 60}px)`;
    };
    const loop = () => {
      frame++;
      if (falling.length) {
        for (let i = falling.length - 1; i >= 0; i--) {
          const f = falling[i];
          if (f.delay > 0) { f.delay--; continue; }
          if (f.drift) {
            const g = ctx.createRadialGradient(f.x, f.ty, 0, f.x, f.ty, f.r);
            g.addColorStop(0, `rgba(255,253,247,${f.a})`); g.addColorStop(0.6, `rgba(255,252,244,${f.a * 0.7})`); g.addColorStop(1, 'rgba(250,248,238,0)');
            ctx.fillStyle = g; ctx.fillRect(f.x - f.r, f.ty - f.r, f.r * 2, f.r * 2);
            falling.splice(i, 1); continue;
          }
          f.vy += 0.35; f.y += f.vy;
          if (f.y >= f.ty) { for (let j = 0; j < (f.light ? 2 : 6); j++) grain(f.tx + (Math.random() - 0.5) * 18, f.ty + (Math.random() - 0.5) * 18, 0.3 + Math.random() * 0.5); falling.splice(i, 1); }
        }
      }
      air.clearRect(0, 0, W, H);
      if (falling.length) { air.fillStyle = 'rgba(255,255,252,0.95)'; for (const f of falling) if (!f.drift && f.delay <= 0) air.fillRect(f.x, f.y, 2, 4); }
      if (gustAt && frame >= gustAt) { gust = makeGust(); gustAt = 0; }
      if (gust && stepGust(gust)) { gust = null; }
      if (puffs.length) {
        for (let i = puffs.length - 1; i >= 0; i--) {
          const q = puffs[i];
          q.t++; q.x += q.vx; q.y += q.vy; q.vx *= 0.965; q.vy = q.vy * 0.97 - 0.015 + (Math.random() - 0.5) * 0.25;
          const k = 1 - q.t / q.life;
          if (k <= 0) { puffs.splice(i, 1); continue; }
          air.fillStyle = `rgba(255,253,247,${q.a * k})`; air.beginPath(); air.arc(q.x, q.y, q.r * (1 + (1 - k) * 0.8), 0, 6.283); air.fill();
        }
      }
      const target = progress();
      p += (target - p) * (calm ? 1 : 0.18);
      if (Math.abs(target - p) < 0.0005) p = target;
      place();
      raf = requestAnimationFrame(loop);
    };

    // blow the flour with the mouse: it scatters in the direction you move (touch keeps scrolling)
    let last = null;
    const onMove = (e) => {
      if (e.pointerType === 'touch' || p > 0.15) { last = null; return; }
      const r = cv.current.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { last = null; return; }
      const l = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (last) {
        const dx = l.x - last.x, dy = l.y - last.y, d = Math.hypot(dx, dy);
        if (d > 1.5) {
          const ux = dx / d, uy = dy / d, sp = Math.min(d, 40), st = Math.ceil(d / 14);
          for (let i = 1; i <= st; i++) {
            const x = last.x + dx * i / st + ux * 18, y = last.y + dy * i / st + uy * 18;
            const f = flourAt(x, y); if (f > 0.08 && Math.random() < 0.7) puff(x, y, ux * sp * 0.35 + 1, uy * sp * 0.35, f);
            blowClear(x, y, 34 + sp * 0.4, 22, 0.32, Math.atan2(uy, ux));
          }
        }
      }
      last = l;
    };
    const again = () => { window.scrollTo({ top: sec.current.offsetTop, behavior: 'smooth' }); start(); };
    stage.current.querySelector('.fh-again').addEventListener('click', again);
    window.addEventListener('pointermove', onMove);
    let rt;
    const onResize = () => { clearTimeout(rt); rt = setTimeout(setup, 150); };
    window.addEventListener('resize', onResize);
    const go = () => { setup(); cancelAnimationFrame(raf); loop(); };
    document.fonts.load(`100px "Nanum Pen Script"`).then(go, go);
    return () => {
      cancelAnimationFrame(raf); clearTimeout(rt);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      root.style.removeProperty('--logo'); root.style.removeProperty('--navbg');
    };
  }, []);

  const scrollHow = (e) => { e.preventDefault(); document.getElementById('how')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  return (
    <section ref={sec} className="fh">
      <div ref={stage} className="fh-stage">
        <h1 ref={nameEl} className="fh-name">trisha bakes</h1>
        <canvas ref={cv} className="fh-flour" aria-hidden="true" />
        <canvas ref={airCv} className="fh-flour fh-air" aria-hidden="true" />
        <div ref={copyEl} className="fh-copy">
          <span className="fh-tag">cookies and brownies,<br />available for pickup at{"\u00a0"}school.</span>
          <span className="fh-sub">order by 5pm the day before. pickup is wednesdays and fridays.</span>
          <div className="fh-btns">
            <Link to="/menu" className="fh-btn dark">order now</Link>
            <a href="#how" onClick={scrollHow} className="fh-btn line">how it works</a>
          </div>
        </div>
        <button className="fh-again">sprinkle again</button>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
// sample photo for now; swap public/hero.jpg for a real one
const HERO_PHOTO = import.meta.env.BASE_URL + 'hero.jpg';

// ── Flour-wipe hero on a light wood counter ──
// Flour falls, a "hand" wipes it off to reveal the name, and as you scroll the
// name glides into the header to become the logo. Ported from the
// SageHeroPhotoSide / Plate / Polaroid boards. Layouts are drawn on a
// 1280×860 design and scaled; phones get their own stacked layout.
// variant: 'a' photo right · 'b' round plate photo · 'c' tilted polaroid

function layout(v, W, H) {
  // phones and portrait tablets get a stacked layout (name, copy, then photo)
  const phone = W < 760 || (H > W * 1.1 && W < 1100);
  if (phone) {
    const k = Math.max(0.85, Math.min(W / 390, H / 760, 2));
    const font = Math.min(W * 0.88 / 4.25, 220);
    const name = { font, cx: true, y: Math.max(W < 640 ? 150 : 110, H * 0.15) };
    const copy = { top: name.y + font * 1.15, left: W * 0.06, right: W * 0.06, align: 'center' };
    const photo =
      v === 'a' ? { w: 220 * k, h: 300 * k, r: '' } :
      v === 'b' ? { w: 340 * k, h: 340 * k, r: '50%', plate: true } :
                  { w: 180 * k, h: 208 * k, r: '6px', polaroid: true, rot: -7 };
    return { name, copy, photo, phone, k };
  }
  const k = Math.min(W / 1280, H / 860);
  const ox = (W - 1280 * k) / 2, oy = (H - 860 * k) / 2;
  const X = (x) => ox + x * k, Y = (y) => oy + y * k;
  if (v === 'a') return {
    name: { font: 150 * k, x: X(72), y: Y(170) },
    copy: { top: Y(470), left: X(72), width: 620 * k, align: 'left' },
    photo: { x: X(770), y: Y(120), w: 430 * k, h: 600 * k, r: `${215 * k}px ${215 * k}px ${28 * k}px ${28 * k}px` }, k };
  if (v === 'b') return {
    name: { font: 190 * k, cx: true, y: Y(100) },
    copy: { top: Y(395), left: X(0), right: ox, align: 'center' },
    photo: { x: X(330), y: Y(560), w: 620 * k, h: 620 * k, r: '50%', plate: true }, k };
  return {
    name: { font: 230 * k, cx: true, y: Y(225), dyFrac: -0.15 },
    copy: { top: Y(560), left: X(380), right: ox, align: 'center' },
    photo: { x: X(76), y: Y(470), w: 260 * k, h: 300 * k, r: '6px', polaroid: true, rot: -7 }, k };
}

export default function FlourHero({ variant = 'c' }) {
  const sec = useRef(null), stage = useRef(null), cv = useRef(null), airCv = useRef(null);
  const nameEl = useRef(null), copyEl = useRef(null), photoEl = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, L = null, n0 = null, raf = 0, frame = 0, wipe = null, wipeAt = 0, p = 0;
    let ctx, air;
    const falling = [];
    let wipePath = [];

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
        const r = (heavy ? 60 + Math.random() * 120 : 40 + Math.random() * 100) * Math.max(0.55, L.k || W / 1280);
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
    const brush = (x, y, r) => {
      ctx.globalCompositeOperation = 'destination-out';
      const g = ctx.createRadialGradient(x, y, r * 0.3, x, y, r);
      g.addColorStop(0, 'rgba(0,0,0,0.9)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    };
    const makeWipe = () => {
      const b = box(), path = [], rs = Math.max(0.5, b.h / 200);
      for (let row = 0; row < 3; row++) {
        const y0 = b.y + b.h * (0.18 + row * 0.33) + (Math.random() - 0.5) * 24 * rs;
        const x0 = b.x - 30 - Math.random() * 50, x1 = b.x + b.w + 30 + Math.random() * 50;
        const ph = Math.random() * 6, dir = row % 2 ? -1 : 1;
        for (let t = 0; t <= 1; t += 0.016) {
          const u = dir > 0 ? t : 1 - t;
          path.push([x0 + (x1 - x0) * u + (Math.random() - 0.5) * 6, y0 + (Math.sin(u * Math.PI * 1.3 + ph) * 22 - Math.sin(u * Math.PI) * 16) * rs, (62 + Math.sin(t * 8 + ph) * 16 + Math.random() * 12) * rs]);
        }
      }
      return path;
    };
    const start = () => {
      ctx.clearRect(0, 0, W, H); falling.length = 0; wipe = null;
      wipePath = makeWipe();
      if (calm) { settleNow(); wipePath.forEach(([x, y, r]) => brush(x, y, r)); return; }
      sprinkle(); wipeAt = frame + 150;
    };

    const setup = () => {
      sec.current.classList.remove('stacked'); sec.current.style.height = ''; stage.current.style.height = '';
      W = stage.current.clientWidth; H = stage.current.clientHeight;
      if (layout(variant, W, H).phone) sec.current.classList.add('stacked');
      L = layout(variant, W, H);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      for (const c of [cv.current, airCv.current]) { c.width = W * dpr; c.height = H * dpr; }
      ctx = cv.current.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      air = airCv.current.getContext('2d'); air.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = nameEl.current;
      n.style.fontSize = L.name.font + 'px'; n.style.transform = 'none';
      const w = n.offsetWidth, h = n.offsetHeight;
      n0 = { x: L.name.cx ? (W - w) / 2 : L.name.x, y: L.name.y + (L.name.dyFrac || 0) * h, w, h };
      const c = copyEl.current, cs = L.copy;
      Object.assign(c.style, { top: cs.top + 'px', left: cs.left + 'px', right: cs.right != null ? cs.right + 'px' : 'auto', width: cs.width ? cs.width + 'px' : 'auto', alignItems: cs.align === 'left' ? 'flex-start' : 'center', textAlign: cs.align });
      c.style.setProperty('--k', L.phone ? Math.min(1, 0.62 * L.k) : Math.max(0.6, L.k));
      const ph = photoEl.current, P = { ...L.photo };
      if (L.phone) {
        // phones: photo always sits below the buttons and shrinks to fit what's left
        const below = c.offsetTop + c.offsetHeight + 28;
        const room = H - below - (P.plate ? -P.h * 0.45 : 80);
        const scale = Math.max(0.45, Math.min(1, room / P.h));
        P.w *= scale; P.h *= scale; P.x = (W - P.w) / 2; P.y = below;
        if (!P.r) P.r = `${P.w / 2}px ${P.w / 2}px 20px 20px`;
        // grow the stage so the whole photo shows; the hero then scrolls like a normal section
        const tall = Math.ceil(P.y + P.h * (P.plate ? 0.7 : 1) + 90);
        if (tall > H) {
          H = tall; stage.current.style.height = H + 'px';
          const dpr2 = Math.min(window.devicePixelRatio || 1, 2);
          for (const cc of [cv.current, airCv.current]) { cc.height = H * dpr2; }
          ctx.setTransform(dpr2, 0, 0, dpr2, 0, 0); air.setTransform(dpr2, 0, 0, dpr2, 0, 0);
        }
        sec.current.style.height = H + 'px';
      }
      Object.assign(ph.style, { left: P.x + 'px', top: P.y + 'px', width: P.w + 'px', height: P.h + 'px', borderRadius: P.r, rotate: (P.rot || 0) + 'deg' });
      ph.className = 'fh-photo' + (P.polaroid ? ' polaroid' : '') + (P.plate ? ' plate' : '');
      start();
    };

    // scroll progress through the tall section → glide the name into the header logo
    const progress = () => {
      const r = sec.current.getBoundingClientRect();
      if (L.phone) return Math.max(0, Math.min(1, -r.top / (window.innerHeight * 0.3)));
      const len = sec.current.offsetHeight - H;
      return Math.max(0, Math.min(1, -r.top / Math.max(1, len * 0.6)));
    };
    const place = () => {
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      const logo = document.querySelector('.tb-header .tb-logo');
      const lr = logo ? logo.getBoundingClientRect() : { left: 24, top: 24, height: 40 };
      const lf = logo ? parseFloat(getComputedStyle(logo).fontSize) : 40;
      const s1 = lf / L.name.font;
      const sr = stage.current.getBoundingClientRect();
      const tx = lr.left - sr.left, ty = lr.top - sr.top;
      const x = n0.x + (tx - n0.x) * e, y = n0.y + (ty - n0.y) * e, s = 1 + (s1 - 1) * e;
      const n = nameEl.current;
      n.style.transform = `translate(${x}px,${y}px) scale(${s})`;
      const docked = e > 0.985;
      n.style.visibility = docked ? 'hidden' : 'visible';
      n.style.zIndex = e > 0.35 ? 9 : 4;
      root.style.setProperty('--logo', docked ? 1 : 0);
      root.style.setProperty('--navbg', Math.min(1, p * 1.5));
      const fade = 1 - Math.min(1, p * 2.2);
      cv.current.style.opacity = airCv.current.style.opacity = fade;
      cv.current.style.transform = `translateY(${-p * 120}px)`;
      // stacked (phone/tablet): photo and copy stay put; the menu sheet slides over them
      photoEl.current.style.opacity = 1;
      photoEl.current.style.translate = L.phone ? '0 0' : `0 ${-p * 60}px`;
      copyEl.current.style.opacity = L.phone ? 1 : 1 - Math.min(1, p * 2.5);
      copyEl.current.style.transform = L.phone ? 'none' : `translateY(${-p * 80}px)`;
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
      if (wipeAt && frame >= wipeAt) { wipe = 0; wipeAt = 0; }
      if (wipe !== null) {
        for (let j = 0; j < 3 && wipe < wipePath.length; j++, wipe++) { const [x, y, r] = wipePath[wipe]; brush(x, y, r); }
        if (wipe >= wipePath.length) wipe = null;
      }
      const target = progress();
      p += (target - p) * (calm ? 1 : 0.18);
      if (Math.abs(target - p) < 0.0005) p = target;
      place();
      raf = requestAnimationFrame(loop);
    };

    // wipe the flour with a mouse (touch keeps scrolling)
    let last = null;
    const onMove = (e) => {
      if (e.pointerType === 'touch' || p > 0.15) { last = null; return; }
      const r = cv.current.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { last = null; return; }
      const l = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (last) { const st = Math.ceil(Math.hypot(l.x - last.x, l.y - last.y) / 12); for (let i = 1; i <= st; i++) brush(last.x + (l.x - last.x) * i / st, last.y + (l.y - last.y) * i / st, 46); }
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
  }, [variant]);

  const scrollHow = (e) => { e.preventDefault(); document.getElementById('how')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  return (
    <section ref={sec} className="fh">
      <div ref={stage} className="fh-stage">
        <div ref={photoEl} className="fh-photo"><img src={HERO_PHOTO} alt="chocolate chip cookies on parchment on a wooden board" /></div>
        <h1 ref={nameEl} className="fh-name">trisha bakes</h1>
        <canvas ref={cv} className="fh-flour" aria-hidden="true" />
        <canvas ref={airCv} className="fh-flour fh-air" aria-hidden="true" />
        <div ref={copyEl} className="fh-copy">
          <span className="fh-tag">freshly baked desserts, ready for pickup at school.</span>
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

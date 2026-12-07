export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── tb-fx: add-to-basket fly · set ON to false to turn it off ──
const ON = true;
let pt = null;
if (typeof window !== 'undefined') {
  window.addEventListener('pointerdown', (e) => { pt = { x: e.clientX, y: e.clientY }; }, true);
}
export function fly() {
  try {
    if (!ON || !pt || reducedMotion()) return;
    const bag = [...document.querySelectorAll('.tb-order')].find((b) => b.getBoundingClientRect().width > 0);
    if (!bag) return;
    const r = bag.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    const dx = r.left + r.width / 2 - pt.x, dy = r.top + r.height / 2 - pt.y;
    const outer = document.createElement('div'), dot = document.createElement('div');
    outer.style.cssText = `position:fixed;left:${pt.x - 8}px;top:${pt.y - 8}px;pointer-events:none;z-index:9999`;
    dot.style.cssText = 'width:16px;height:16px;border-radius:50%;background:#F3D77A;border:2px solid #2F3A2C;box-sizing:border-box';
    outer.appendChild(dot); document.body.appendChild(outer);
    outer.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${dx}px)` }], { duration: 650, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'forwards' });
    const a = dot.animate([{ transform: 'translateY(0) scale(1)', opacity: 1 }, { transform: `translateY(${dy}px) scale(.45)`, opacity: 0.7 }], { duration: 650, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'forwards' });
    a.onfinish = () => outer.remove();
  } catch {}
}
// ── end tb-fx: add-to-basket fly ──

// ── tb-fx: sprinkle burst ──
export function sprinkle(el) {
  try {
    if (!el || reducedMotion()) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const colors = ['#F3D77A', '#2F3A2C', '#E8A598', '#9DB08A', '#C9A15A'];
    for (let i = 0; i < 48; i++) {
      const d = document.createElement('div');
      d.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;width:4px;height:11px;border-radius:3px;background:${colors[i % colors.length]};pointer-events:none;z-index:9999`;
      document.body.appendChild(d);
      const ang = Math.random() * Math.PI * 2, dist = 90 + Math.random() * 160;
      const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist - 60, spin = (Math.random() - 0.5) * 900;
      const a = d.animate([
        { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) rotate(${spin / 2}deg)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${dx * 1.15}px,${dy + 140}px) rotate(${spin}deg)`, opacity: 0 },
      ], { duration: 1300 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'forwards' });
      a.onfinish = () => d.remove();
    }
  } catch {}
}
// ── end tb-fx: sprinkle burst ──

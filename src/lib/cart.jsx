import { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';

const KEY = 'trishaBakesCart2';
const TTL = 20 * 60 * 1000;

export function readCart() {
  try {
    try { localStorage.removeItem('trishaBakesCart'); } catch {}
    const v = sessionStorage.getItem(KEY);
    if (!v) return {};
    const d = JSON.parse(v);
    if (!d || !d.t || Date.now() - d.t > TTL) { sessionStorage.removeItem(KEY); return {}; }
    const out = {};
    for (const [k, n] of Object.entries(d.q || {})) if (k.indexOf('|') > 0 && n > 0) out[k] = n;
    return out;
  } catch { return {}; }
}
export function writeCart(q) {
  try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), q })); } catch {}
}

const Ctx = createContext(null);

export function CartProvider({ children }) {
  const [qty, setQty] = useState(readCart);
  const [bar, setBar] = useState(null); // 'in' | 'out' | null
  const timers = useRef({});

  useEffect(() => {
    const sync = () => setQty(readCart());
    window.addEventListener('storage', sync);
    window.addEventListener('focus', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('focus', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  const set = useCallback((key, n, { showBar = true } = {}) => {
    setQty((prev) => {
      const next = { ...prev };
      if (n > 0) next[key] = n; else delete next[key];
      writeCart(next);
      const t = timers.current;
      clearTimeout(t.a); clearTimeout(t.b);
      if (showBar && Object.keys(next).length) {
        setBar('in');
        t.a = setTimeout(() => { setBar('out'); t.b = setTimeout(() => setBar(null), 300); }, 3500);
      } else setBar(null);
      return next;
    });
  }, []);

  const clear = useCallback(() => { writeCart({}); setQty({}); }, []);
  const count = Object.values(qty).reduce((a, b) => a + b, 0);
  return <Ctx.Provider value={{ qty, count, set, clear, bar }}>{children}</Ctx.Provider>;
}
export const useCart = () => useContext(Ctx);

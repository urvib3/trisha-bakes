import { useEffect, useRef, useState } from 'react';
// Product view opens in place; back returns to the exact scroll position.
export function useItem() {
  const [sel, setSel] = useState(null);
  const y = useRef(0);
  useEffect(() => {
    const onSame = () => setSel(null);
    window.addEventListener('tb-same', onSame);
    return () => window.removeEventListener('tb-same', onSame);
  }, []);
  const open = (item) => { if (!sel) y.current = window.scrollY; setSel(item); window.scrollTo(0, 0); };
  const back = () => { setSel(null); const to = y.current; setTimeout(() => window.scrollTo(0, to), 30); };
  return { sel, open, back };
}

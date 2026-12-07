import { useState } from 'react';
import { useCart } from '../lib/cart.jsx';
import { keyOf, money, priceOf } from '../lib/menu.js';
import { fly } from '../lib/fx.js';
import Roll from './Roll.jsx';

// "add to basket" → − [N in your basket] +. Going below 1 asks to confirm.
export default function AddPill({ name, size, big = false }) {
  const { qty, set } = useCart();
  const key = keyOf(name, size);
  const n = qty[key] || 0;
  const [confirm, setConfirm] = useState(false);
  const add = () => { setConfirm(false); set(key, n + 1); fly(); };
  const dec = () => { if (n <= 1) setConfirm(true); else set(key, n - 1); };
  const price = priceOf(name, size);

  if (confirm && n > 0) {
    return (
      <div className={'pill pill-confirm' + (big ? ' big' : '')} role="alertdialog" aria-label={`remove ${name} from cart?`}>
        <span>remove from cart?</span>
        <button className="mini" onClick={() => setConfirm(false)}>keep</button>
        <button className="mini dark" onClick={() => { setConfirm(false); set(key, 0); }}>remove</button>
      </div>
    );
  }
  if (n === 0) {
    return big
      ? <button className="pill pill-add big" onClick={add}>add to basket · {money(price)}</button>
      : <button className="pill pill-add" onClick={add}>add to basket</button>;
  }
  return (
    <div className={'pill pill-on' + (big ? ' big' : '')}>
      <button className="step" onClick={dec} aria-label={`one less ${name}`}>−</button>
      <span aria-live="polite"><Roll value={n} /> in your basket{big ? ' · ' + money(price * n) : ''}</span>
      <button className="step dark" onClick={add} aria-label={`one more ${name}`}>+</button>
    </div>
  );
}

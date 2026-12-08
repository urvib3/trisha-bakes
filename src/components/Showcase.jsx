import { useEffect, useRef, useState } from 'react';
import { MENU, money, priceOf } from '../lib/menu.js';
import { Camera } from './Icons.jsx';
import AddPill from './AddPill.jsx';

const TILTS = [-3, 2, -1.5, 3, -2.5];

function Carousel({ open, tilt }) {
  const ref = useRef(null);
  const [edge, setEdge] = useState([true, false]);
  const upd = () => { const el = ref.current; if (el) setEdge([el.scrollLeft < 8, el.scrollLeft + el.clientWidth > el.scrollWidth - 8]); };
  useEffect(() => { upd(); addEventListener('resize', upd); return () => removeEventListener('resize', upd); }, []);
  const go = (d) => { const el = ref.current; el?.scrollBy({ left: d * (el.firstChild?.offsetWidth + 20 || 300), behavior: 'smooth' }); };
  return (
    <div className={'sc' + (tilt ? ' sc-pola' : '')}>
      <div className="sc-track" ref={ref} onScroll={upd}>
        {MENU.map((it, i) => (
          <article key={it.name} className="sc-card" style={tilt ? { '--r': TILTS[i % 5] + 'deg' } : undefined}>
            <button className="sc-ph" onClick={() => open(it)} aria-label={'View ' + it.name}><Camera /></button>
            <h3 className="serif-26"><button className="linkish" onClick={() => open(it)}>{it.name}</button></h3>
            <span className="muted sc-desc">{it.desc}</span>
            <span className="muted">{it.unit} · {money(priceOf(it.name, it.unit))}</span>
            <AddPill name={it.name} size={it.unit} />
          </article>
        ))}
      </div>
      <div className="sc-arrows">
        <button onClick={() => go(-1)} disabled={edge[0]} aria-label="Previous">←</button>
        <button onClick={() => go(1)} disabled={edge[1]} aria-label="Next">→</button>
      </div>
    </div>
  );
}

export default function Showcase({ open }) {
  return <Carousel open={open} tilt />;
}

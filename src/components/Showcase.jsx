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

function List({ open }) {
  return MENU.map((it) => (
    <div key={it.name} className="tb-card week-row">
      <button className="round-ph" onClick={() => open(it)} aria-label={'View details for ' + it.name}><Camera /></button>
      <div className="week-text">
        <h3 className="serif-34"><button className="linkish" onClick={() => open(it)}>{it.name}</button></h3>
        <span className="muted">{it.desc}</span>
      </div>
      <span className="muted nowrap">{it.unit} · {money(priceOf(it.name, it.unit))}</span>
      <div className="week-pill"><AddPill name={it.name} size={it.unit} /></div>
    </div>
  ));
}

function Spotlight({ open }) {
  const [i, setI] = useState(0);
  const it = MENU[i];
  return (
    <div className="spot">
      <button className="spot-ph" onClick={() => open(it)} aria-label={'View ' + it.name}><Camera /></button>
      <div className="spot-body">
        <span className="eyebrow">{String(i + 1).padStart(2, '0')} / {String(MENU.length).padStart(2, '0')}</span>
        <h3 key={it.name} className="h2-l sc-swap">{it.name}</h3>
        <p className="muted">{it.long || it.desc}</p>
        <span className="muted">{it.unit} · {money(priceOf(it.name, it.unit))}</span>
        <div className="spot-pill"><AddPill key={it.name} name={it.name} size={it.unit} /></div>
        <div className="spot-tabs">
          {MENU.map((m, j) => <button key={m.name} className={j === i ? 'on' : ''} onClick={() => setI(j)}>{m.name}</button>)}
        </div>
      </div>
    </div>
  );
}

const MODES = [['carousel', 'carousel'], ['polaroids', 'polaroids'], ['spotlight', 'spotlight'], ['list', 'list']];

export default function Showcase({ open }) {
  const [mode, setMode] = useState('carousel');
  return (
    <>
      <div className="sc-switch" role="tablist" aria-label="Preview layout">
        {MODES.map(([k, l]) => <button key={k} className={mode === k ? 'on' : ''} onClick={() => setMode(k)}>{l}</button>)}
      </div>
      <div key={mode} className="sc-mode">
        {mode === 'carousel' && <Carousel open={open} />}
        {mode === 'polaroids' && <Carousel open={open} tilt />}
        {mode === 'spotlight' && <Spotlight open={open} />}
        {mode === 'list' && <List open={open} />}
      </div>
    </>
  );
}

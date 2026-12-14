import { useState } from 'react';
import { MENU, ALLERGY_FALLBACK, money, priceOf } from '../lib/menu.js';
import { Photo } from './Icons.jsx';
import AddPill from './AddPill.jsx';

export default function ItemView({ item, crumb, onBack, onOpen }) {
  const [size, setSize] = useState(item.unit);
  const price = priceOf(item.name, size);
  const others = MENU.filter((m) => m.name !== item.name);
  const info = [
    ["what's inside", item.inside || '[full ingredient list]'],
    ['allergens', item.allergens || ALLERGY_FALLBACK],
    ['storage', item.store],
  ];
  return (
    <div className="item-view slide-up">
      <div><button className="back" onClick={onBack}>← back to {crumb}</button></div>
      <section className="item-main">
        <div className="item-gallery">
          <Photo label={'main photo: ' + item.name} className="arch-lg" />
          <div className="thumbs">
            <Photo label="close-up" className="thumb">close-up</Photo>
            <Photo label="inside" className="thumb">inside / crumb</Photo>
            <Photo label="packaged" className="thumb">in the box</Photo>
          </div>
        </div>
        <div className="item-info">
          <h1 className="item-title">{item.name}</h1>
          <div className="item-price"><strong>{money(price)}</strong><span>· {size}</span></div>
          {item.sizes.length > 1 && <div className="sizes">
            <span className="eyebrow">choose a size</span>
            <div className="size-row">
              {item.sizes.map(([label, p]) => (
                <button key={label} aria-pressed={label === size} className={'size' + (label === size ? ' on' : '')} onClick={() => setSize(label)}>
                  {label} <span>{money(p)}</span>
                </button>
              ))}
            </div>
          </div>}
          <p className="item-long">{item.long}</p>
          <AddPill name={item.name} size={size} big />
          <span className="small muted">pickup wednesday or friday · order by 5pm the day before · apple pay or cash</span>
          <div className="info-rows">
            {info.map(([k, v]) => <div key={k} className="info-row"><span className="eyebrow">{k}</span><span>{v}</span></div>)}
          </div>
        </div>
      </section>
      <section className="more">
        <h2 className="h2">more <em>bakes</em></h2>
        <div className="more-grid">
          {others.map((o) => (
            <button key={o.name} className="tb-card more-card" onClick={() => onOpen(o)}>
              <span role="img" aria-label={'Photo placeholder: ' + o.name} className="ph arch-sm">photo</span>
              <span className="serif-24">{o.name}</span>
              <span className="small muted">{o.unit} · {money(priceOf(o.name, o.unit))}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

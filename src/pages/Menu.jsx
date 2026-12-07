import { MENU, money, priceOf } from '../lib/menu.js';
import { useItem } from '../lib/useItem.js';
import { Camera, Underline } from '../components/Icons.jsx';
import AddPill from '../components/AddPill.jsx';
import ItemView from '../components/ItemView.jsx';
import { ReviewBar } from '../components/Layout.jsx';

export default function Menu() {
  const { sel, open, back } = useItem();
  return (
    <>
      {sel ? <ItemView item={sel} crumb="menu" onBack={back} onOpen={open} /> : (
        <div className="stack-l">
          <section className="menu-intro">
            <div className="menu-intro-text">
              <span className="eyebrow">pre-order menu · pickup wed &amp; fri</span>
              <h1 className="h1">what's <Underline><em>baking</em></Underline></h1>
              <p className="lead">i bake only what's been pre-ordered, so there's no extra stock on pickup day.</p>
            </div>
            <div className="info-strip">
              <span><strong>pre-orders close</strong> 5pm the day before pickup</span>
              <span><strong>pickup days</strong> wednesday &amp; friday</span>
              <span><strong>pay</strong> apple pay or cash</span>
              <span><strong>allergies</strong> made in a kitchen that handles all major allergens. please be careful.</span>
            </div>
          </section>
          <section className="menu-grid">
            {MENU.map((it) => (
              <div key={it.name} className="tb-card tb-reveal menu-card">
                <button className="ph arch-card" onClick={() => open(it)} aria-label={'View details for ' + it.name}>
                  <Camera size={30} /><span>photo: {it.name}</span><span className="u">tap for details</span>
                </button>
                <div className="menu-card-head">
                  <h2 className="serif-32"><button className="linkish" onClick={() => open(it)}>{it.name}</button></h2>
                  <span className="bold nowrap">{money(priceOf(it.name, it.unit))}</span>
                </div>
                <p className="muted m0">{it.menuDesc}</p>
                <div className="chips"><span className="chip">{it.unit}</span><span className="chip">contains: {it.allergy || '[allergens]'}</span></div>
                <AddPill name={it.name} size={it.unit} />
              </div>
            ))}
            <div className="custom-box">
              <span className="serif-38">something <em className="butter">custom?</em></span>
              <span className="custom-text">larger orders or customizations<br />--&gt; dm me on instagram a few days ahead.</span>
              <a href="https://ig.me/m/trisha_bakes" className="butter bold">message @trisha_bakes →</a>
            </div>
          </section>
        </div>
      )}
      <ReviewBar />
    </>
  );
}

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import FlourHero from '../components/FlourHero.jsx';
import { useItem } from '../lib/useItem.js';
import Showcase from '../components/Showcase.jsx';
import ItemView from '../components/ItemView.jsx';
import { ReviewBar } from '../components/Layout.jsx';

const STEPS = [
  ['i.', 'order here', "everything is made to pre-order. pick your bakes and one of this week's pickup days."],
  ['ii.', 'pay your way', 'apple pay at checkout, or choose cash and confirm with a quick text reply.'],
  ['iii.', 'pickup day', 'collect it fresh on the day and time you chose. cash? bring EXACT change.'],
];

export default function Home() {
  const { sel, open, back } = useItem();
  const flour = !sel;
  useEffect(() => {
    document.documentElement.classList.toggle('has-flour', flour);
    return () => document.documentElement.classList.remove('has-flour');
  }, [flour]);
  const scrollHow = (e) => { e.preventDefault(); document.getElementById('how')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  return (
    <>
      {sel ? <ItemView item={sel} crumb="home" onBack={back} onOpen={open} /> : (
        <div className="stack-xl">
          <FlourHero />

          <section className="week">
            <div className="week-head">
              <h2 className="h2-xl">this week<em> —</em></h2>
              <Link to="/menu">full menu + details →</Link>
            </div>
            <Showcase open={open} />
          </section>

          <section id="how" className="how">
            <div className="how-head">
              <h2 className="h2-l">how it <em className="butter">works</em></h2>
              <Link to="/faq" className="butter">read the faq →</Link>
            </div>
            <div className="how-grid">
              {STEPS.map(([n, t, x]) => (
                <div key={n} className="tb-reveal how-step"><span className="how-n">{n}</span><span className="how-t">{t}</span><span className="how-x">{x}</span></div>
              ))}
            </div>
          </section>

          <section className="pay-panels">
            <div className="panel panel-light">
              <span className="eyebrow">paying with apple pay</span>
              <span className="serif-32">pay at checkout, done.</span>
              <span className="muted">your order is confirmed the moment it goes through. nothing else to do.</span>
            </div>
            <div className="panel panel-butter">
              <span className="eyebrow dark">paying with cash</span>
              <span className="serif-32">place your order, then <em>reply yes</em>.</span>
              <span>you'll get a text with your order number. reply YES by 5pm the day before pickup to confirm. unconfirmed cash orders won't be made.</span>
              <Link to="/faq#cash" className="bold">how cash orders work →</Link>
            </div>
          </section>
        </div>
      )}
      <ReviewBar />
    </>
  );
}

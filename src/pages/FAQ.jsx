import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Underline } from '../components/Icons.jsx';

const IG = 'https://ig.me/m/trisha_bakes';
export const FAQS = {
  pre: [
    { id: 'onlypre', q: 'is everything pre-order?', a: "yes — 100%. i bake exactly what has been pre-ordered for each pickup day, so there's no walk-up stock or extras on pickup day." },
    { id: 'window', q: 'when do pre-orders open and close?', a: 'pre-orders close at 5pm the day before each pickup — tuesday 5pm for wednesday and thursday 5pm for friday.' },
    { id: 'walkup', q: 'can i just show up and buy something?', a: "sadly no. without a pre-order there won't be anything extra to sell." },
    { id: 'texts', q: 'what texts will i get?', a: "everything about your order comes by text to the number you enter when ordering:\n• right after you order: your order number (and your receipt if you paid with apple pay).\n• cash orders: a reminder to reply YES to confirm.\n• any updates, like a new pickup time or a change to your order.\n• on pickup day: a heads-up when your order is ready.\n\ntexts come from an automated order line. reply STOP anytime to opt out, but then you won't get order updates." },
  ],
  pay: [
    { id: 'methods', q: 'how can i pay?', a: "two ways: apple pay when you check out on this site, or cash at pickup. i don't take card, venmo or other apps right now." },
    { id: 'cash', q: 'how do cash orders work?', a: '1. place your order on the order page and choose "cash at pickup".\n2. you\'ll get a text with your order number and total.\n3. reply YES to my confirmation text by 5pm the day before pickup. that\'s what confirms your order.\n4. bring exact cash on pickup day.' },
    { id: 'why', q: 'why do cash orders need a reply?', a: "cash isn't paid up front, so a quick yes lets me know you're really coming before i bake for you." },
    { id: 'nodm', q: 'what if i forget to reply?', a: "cash orders that aren't confirmed by 5pm the day before pickup won't be made. if you remember late, reply anyway and i'll see what i can do." },
    { id: 'noshow', q: "what if i can't make it to pickup?", a: "let me know as early as you can by replying to your order text, dming @trisha_bakes or emailing hellotrishabakes@gmail.com, and we'll sort it out. if a cash order isn't picked up and i didn't hear from you, future orders will need to be paid with apple pay." },
    { id: 'noig', link: 'mailto:hellotrishabakes@gmail.com', linkLabel: 'email hellotrishabakes@gmail.com →', q: "i don't have instagram. can i still order?", a: "yes! email me at hellotrishabakes@gmail.com and i'll help you set up your order." },
    { id: 'apple', q: 'is my apple pay order confirmed right away?', a: "yes. once the payment goes through, you'll get your receipt and order number by text and you're all set." },
  ],
  pickup: [
    { id: 'where', q: 'where is pickup?', a: 'at american high school, by the M lockers near the L office.' },
    { id: 'when', q: 'when can i pick up?', a: "only on the set pickup days for each batch — that's wednesday and friday. you choose the day and a time — before school or brunch — when you order." },
    { id: 'otherday', q: 'can i pick up on a different day?', a: "pickups only happen on the set days, since everything is baked fresh for them. if neither day works, keep an eye out for the next batch's dates." },
    { id: 'late', link: IG, q: "what if i can't make my slot?", a: "message me as soon as you can and we'll find another time that day." },
    { id: 'reach', link: IG, q: "how do i tell you i can't come?", a: "any of these work, the sooner the better:\n• reply to your order text, like \"can't make it\". it's an automated order line, so your reply gets passed along to me.\n• dm @trisha_bakes on instagram.\n• email hellotrishabakes@gmail.com with your name and order number.\n\nas long as you let me know before pickup, it won't count as a no-show." },
  ],
  food: [
    { id: 'allergens', q: 'do you list allergens?', a: "every item on the menu page lists what it contains. everything is made in a home kitchen that handles lots of different ingredients, including all the major allergens (like wheat, milk, eggs, peanuts, tree nuts, soy and sesame), so i can't promise anything is allergen-free. if you have a serious allergy, please message me before ordering." },
    { id: 'fresh', q: 'how long do bakes keep?', a: "they're best within 2–3 days. once you get them home, transfer them to an airtight container to keep them fresh." },
  ],
  orders: [
    { id: 'custom', link: IG, q: 'do you do custom orders?', a: "i keep things small with just a few bakes, so custom requests aren't usually something i do. but if you have a small idea, dm me the details and i'll let you know if i can make it work. it may cost a little extra.\n\nplanning a bigger order? please message me a few days ahead so i can fit it in." },
    { id: 'cancel', link: IG, q: 'can i cancel or change my order?', a: "yes, until pre-orders close at 5pm the day before your pickup day. just reply to your order text, dm @trisha_bakes or email hellotrishabakes@gmail.com with your order number. apple pay orders cancelled before then get a full refund.\n\nafter 5pm the day before, i've already started baking, so i can't refund or make changes. but let me know and we'll figure something out." },
  ],
};
const LABELS = { pre: 'pre-orders', pay: 'paying', pickup: 'pickup', food: 'food + allergens', orders: 'orders + custom' };

export default function FAQ() {
  const { hash, key } = useLocation();
  const [topic, setTopic] = useState('pre');
  const [open, setOpen] = useState('onlypre');

  useEffect(() => {
    const id = hash.replace(/^#/, '');
    const t = id && Object.keys(FAQS).find((k) => FAQS[k].some((q) => q.id === id));
    if (!t) { setTopic('pre'); setOpen('onlypre'); return; }
    setTopic(t); setOpen(id);
    const tm = setTimeout(() => document.getElementById('faq-' + id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 450);
    return () => clearTimeout(tm);
  }, [hash, key]);

  return (
    <div className="stack-l">
      <div className="faq-layout">
      <section className="stack-s faq-intro">
        <h1 className="h1">good <Underline><em>questions</em></Underline></h1>
        <p className="lead">pre-orders, paying, pickup, allergens — everything in one place. still stuck? <a href={IG} className="bold inherit">message me</a>.</p>
        <div className="faq-jump" aria-label="Topics">
          {Object.keys(LABELS).map((k) => <button key={k} className={k === topic ? 'on' : ''} onClick={() => { setTopic(k); setOpen(FAQS[k][0].id); }}>{LABELS[k]}</button>)}
        </div>
      </section>
      <div className="faq">
        {Object.keys(LABELS).map((k) => {
          const on = k === topic;
          return (
            <div key={k} className="faq-topic">
              <button className={'topic-btn' + (on ? ' on' : '')} aria-expanded={on} onClick={() => { if (on) setTopic(null); else { setTopic(k); setOpen(FAQS[k][0].id); } }}>
                <span>{LABELS[k]}</span><span aria-hidden="true" className="sign">{on ? '−' : '+'}</span>
              </button>
              <div className={'collapse' + (on ? ' open' : '')} aria-hidden={!on}><div className="collapse-inner">
                <div className="faq-qs">
                  {FAQS[k].map((q) => {
                    const o = open === q.id;
                    return (
                      <div key={q.id} id={'faq-' + q.id} className="faq-q">
                        <button className="q-btn" aria-expanded={o} tabIndex={on ? 0 : -1} onClick={() => setOpen(o ? null : q.id)}>
                          <span className="serif-28">{q.q}</span><span className={'dot' + (o ? ' on' : '')} aria-hidden="true">{o ? '−' : '+'}</span>
                        </button>
                        <div className={'collapse' + (o ? ' open' : '')}><div className="collapse-inner">
                          <p className="answer">{q.a}</p>
                          {q.link && <a href={q.link} className="q-link" tabIndex={on && o ? 0 : -1}>{q.linkLabel || 'message @trisha_bakes →'}</a>}
                        </div></div>
                      </div>
                    );
                  })}
                </div>
              </div></div>
            </div>
          );
        })}
      </div>
      </div>
      <section className="faq-cta">
        <div className="faq-cta-text"><span className="h2-m">paying cash? <em>reply yes.</em></span><span>you'll get a text with your order number. reply YES by 5pm the day before pickup to confirm.</span></div>
        <a href={IG} className="btn btn-dark-butter btn-lg">questions? message me</a>
      </section>
    </div>
  );
}

import { Photo } from '../components/Icons.jsx';
const VALUES = [
  ['small batches', 'a short menu means every bake gets my full attention.'],
  ['pre-order only', 'i bake exactly what was ordered for pickup day — nothing sits on a shelf.'],
  ['from my kitchen', '[your cottage food permit or kitchen note, if your area needs one]'],
];
export default function About() {
  return (
    <div className="stack-l">
      <section className="about-hero">
        <Photo label="photo: you in your kitchen" className="about-ph" />
        <div className="about-text">
          <span className="eyebrow">about the baker</span>
          <h1 className="h1-80">hi, i'm <span className="hl">trisha</span></h1>
          <p className="lead-19">i started baking as a stress-reliever and wanted to do something with the excess!</p>
          <p className="lead-19">food waste is already exceptionally high across the world and so by only taking pre-orders, i can do my part to help minimize the effect.</p>
        </div>
      </section>
      <section className="values">
        {VALUES.map(([t, x]) => <div key={t} className="value"><span className="serif-34">{t}</span><span className="muted">{x}</span></div>)}
      </section>
      <section className="gallery">
        {['dough on the counter', 'a tray out of the oven', 'boxes ready for pickup'].map((g) => <Photo key={g} label={g} className="gal">photo: {g}</Photo>)}
      </section>
      <section className="ig-banner">
        <div className="ig-text"><span className="h2-l">check <em className="butter">out</em> my instagram</span><span className="sage">menu drops, behind-the-scenes, and where cash orders get confirmed.</span></div>
        <div className="btn-row"><a href="https://instagram.com/trisha_bakes" className="btn btn-butter btn-lg">@trisha_bakes</a><a href="https://ig.me/m/trisha_bakes" className="butter bold">send a dm →</a></div>
      </section>
    </div>
  );
}

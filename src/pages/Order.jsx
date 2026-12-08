import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCart } from '../lib/cart.jsx';
import { MENU, keyOf, money } from '../lib/menu.js';
import { pickupOptions, labelFor } from '../lib/pickup.js';
import { cleanIg, igValid, cleanPhone, SLOTS } from '../lib/validate.js';
import { sendCode, checkCode, placeOrder } from '../lib/api.js';
import { sprinkle, reducedMotion } from '../lib/fx.js';
import { Camera, Pin, Underline } from '../components/Icons.jsx';

const joinList = (xs) => (xs.length <= 1 ? xs.join('') : xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1]);

// ── tb-fx: oven timer ──
const Timer = () => (
  <span className="baking"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" /><circle className="tb-ring" cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" transform="rotate(-90 12 12)" pathLength="1" /><line className="tb-hand" x1="12" y1="12" x2="12" y2="6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>baking your order…</span>
);

export default function Order() {
  const { qty, set, clear, count } = useCart();
  const [params] = useSearchParams();
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 60000); return () => clearInterval(t); }, []);
  const days = useMemo(() => pickupOptions(new Date(now)), [now]);

  const [dayPick, setDay] = useState(null);
  const day = days.some((d) => d.id === dayPick) ? dayPick : days[0]?.id;
  const [slot, setSlot] = useState('before');
  const [pay, setPay] = useState('cash');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [ig, setIg] = useState('');
  const [notes, setNotes] = useState('');
  const [hp, setHp] = useState(''); // honeypot
  const [touched, setTouched] = useState({});
  const [tried, setTried] = useState(false);
  const [confirmKey, setConfirmKey] = useState(null);

  // phone verification
  const e164 = cleanPhone(phone);
  const [sentFor, setSentFor] = useState(null);
  const [verified, setVerified] = useState(null); // { phone, token }
  const [otp, setOtp] = useState('');
  const [otpErr, setOtpErr] = useState('');
  const [otpBusy, setOtpBusy] = useState(false);
  const phoneVerified = !!e164 && verified?.phone === e164;
  const codeSent = !!e164 && sentFor === e164 && !phoneVerified;

  const [baking, setBaking] = useState(false);
  const [serverErr, setServerErr] = useState('');
  const [done, setDone] = useState(null); // { orderNumber, pay, slotLabel }
  const doneTitle = useRef(null);

  // return from Stripe Checkout
  useEffect(() => {
    const paid = params.get('paid');
    if (paid) { clear(); setDone({ orderNumber: '#' + paid.replace(/^#/, ''), pay: 'apple', slotLabel: params.get('slot') || '' }); }
  }, []); // eslint-disable-line
  useEffect(() => {
    if (done) { window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' }); setTimeout(() => sprinkle(doneTitle.current), 120); }
  }, [done]);

  const rows = [];
  MENU.forEach((it) => it.sizes.forEach(([size, price]) => {
    const key = keyOf(it.name, size);
    if (qty[key] > 0) rows.push({ key, name: it.name, size, price, qty: qty[key] });
  }));
  const total = rows.reduce((t, r) => t + r.price * r.qty, 0);

  const igClean = cleanIg(ig);
  const igOk = igClean !== '' && igValid(igClean);
  const missing = [];
  if (!rows.length) missing.push('an item');
  if (!name.trim()) missing.push('your name');
  if (!phone.replace(/\D/g, '')) missing.push('your phone number');
  if (!igClean) missing.push('your instagram handle');
  const invalid = [];
  if (phone.replace(/\D/g, '') && !e164) invalid.push('phone number');
  if (igClean && !igOk) invalid.push('instagram handle');
  if (!day) missing.unshift('a pickup day');
  const canSubmit = !missing.length && !invalid.length && phoneVerified;
  const blockedMsg = missing.length ? (missing[0] === 'an item' && missing.length === 1 ? 'add an item to continue.' : 'add ' + joinList(missing) + ' to continue.')
    : invalid.length ? 'fix your ' + joinList(invalid) + ' to continue.' : 'verify your phone number to continue.';

  const nameErr = tried && !name.trim();
  const phoneEmpty = !phone.replace(/\D/g, '');
  const phoneErr = (tried && phoneEmpty) || ((tried || touched.phone) && !phoneEmpty && !e164);
  const igErrText = !igClean ? 'add your instagram handle.' : igOk ? '' : "that doesn't look like an instagram handle. use only letters, numbers, periods and underscores (30 max).";
  const igErr = !!igErrText && (tried || (touched.ig && igClean !== ''));

  const slotName = SLOTS.find((s) => s[0] === slot)[1];
  const slotLabel = day ? labelFor(day) + ', ' + slotName : '—';

  async function doSend() {
    setOtpBusy(true); setOtpErr('');
    try { await sendCode(e164); setSentFor(e164); setOtp(''); }
    catch (e) { setOtpErr(e.message); }
    setOtpBusy(false);
  }
  async function doCheck() {
    if (!/^\d{6}$/.test(otp)) { setOtpErr("that code didn't match. try again."); return; }
    setOtpBusy(true); setOtpErr('');
    try { const r = await checkCode(e164, otp); setVerified({ phone: e164, token: r.token }); }
    catch (e) { setOtpErr(e.message); }
    setOtpBusy(false);
  }

  async function submit() {
    if (baking) return;
    setServerErr('');
    if (!canSubmit) { setTried(true); return; }
    setBaking(true);
    const started = Date.now();
    try {
      const r = await placeOrder({
        items: rows.map((r) => ({ name: r.name, size: r.size, qty: r.qty })),
        pickupDate: day, pickupTime: slot, name: name.trim(), phone: e164, verifyToken: verified.token,
        instagram: igClean, notes: notes.trim(), payment: pay, website: hp,
      });
      const pause = (reducedMotion() ? 200 : 1500) - (Date.now() - started);
      await new Promise((res) => setTimeout(res, Math.max(0, pause)));
      if (pay === 'apple' && r.checkoutUrl) { window.location.href = r.checkoutUrl; return; }
      clear();
      setDone({ orderNumber: r.orderNumber, pay, slotLabel });
    } catch (e) {
      setServerErr(e.message);
    }
    setBaking(false);
  }

  if (done) {
    const apple = done.pay === 'apple';
    return (
      <section className="done">
        <span className="eyebrow">order {done.orderNumber}</span>
        <h1 ref={doneTitle} className="h1-76">{apple ? "you're all set!" : 'almost there — check your texts!'}</h1>
        <p className="lead">{apple
          ? "your payment went through and your order is confirmed. your receipt and order number are on their way to your phone, and i'll text you again on pickup day when it's ready."
          : 'your order is saved but not confirmed yet. reply YES to my confirmation text by 5pm the day before your pickup to lock it in.'}</p>
        {!apple && (
          <div className="yes-box">
            <span>check your phone for a text from me with order {done.orderNumber}, then reply:</span>
            <span className="yes">YES</span>
            <span className="small">by 5pm the day before pickup ({done.slotLabel})</span>
          </div>
        )}
        <div className="btn-row"><Link to="/menu" className="u">order something else</Link><Link to="/">back home</Link></div>
      </section>
    );
  }

  return (
    <div className="stack-l">
      <div className="stack-s">
        <h1 className="h1-80">place an <Underline><em>order</em></Underline></h1>
        <p className="lead">everything is pre-order only — i bake exactly what's ordered, so nothing is sold at pickup. pre-orders close at 5pm the day before your pickup day.</p>
        <div role="note" className="where-banner">
          <span aria-hidden="true" className="pin"><Pin /></span>
          <div className="where-text">
            <span className="serif-32">pickup is <em className="butter">only</em> at american high school</span>
            <span className="where-sub"><strong>by the M lockers near the L office.</strong> i can't deliver or meet anywhere else — please only order if you go to American.</span>
          </div>
        </div>
      </div>

      <div className="order-cols">
        <div className="order-main">
          <section className="stack-xs">
            <h2 className="step-h">1 · your cart</h2>
            {rows.map((r) => (
              <div key={r.key} className="cart-row">
                <div role="img" aria-label={'Photo placeholder: ' + r.name} className="ph cart-ph"><Camera size={20} /></div>
                <div className="cart-text"><span className="serif-26">{r.name}</span><span className="small muted">{r.size} · {money(r.price)} each · <strong>{money(r.price * r.qty)}</strong></span></div>
                {confirmKey === r.key ? (
                  <div role="alertdialog" aria-label={`remove ${r.name} from your cart?`} className="pill-confirm inline">
                    <span>remove from cart?</span>
                    <button className="mini" onClick={() => setConfirmKey(null)}>keep</button>
                    <button className="mini dark" onClick={() => { setConfirmKey(null); set(r.key, 0, { showBar: false }); }}>remove</button>
                  </div>
                ) : (
                  <div className="stepper">
                    <button className="circle" aria-label={'one less ' + r.name} onClick={() => (r.qty <= 1 ? setConfirmKey(r.key) : set(r.key, r.qty - 1, { showBar: false }))}>−</button>
                    <span className="qty">{r.qty}</span>
                    <button className="circle dark" aria-label={'one more ' + r.name} onClick={() => set(r.key, r.qty + 1, { showBar: false })}>+</button>
                  </div>
                )}
              </div>
            ))}
            {!rows.length && (
              <div className="cart-empty">
                <span className="serif-26 muted">nothing yet — add an item to start.</span>
                <Link to="/menu" className="btn btn-dark-butter">browse the menu →</Link>
              </div>
            )}
            {!!rows.length && <Link to="/menu" className="add-more">+ add more</Link>}
          </section>

          <section className="stack-s">
            <h2 className="step-h">2 · pickup day + time</h2>
            <div className="day-grid" role="radiogroup" aria-label="pickup day">
              {days.map((d) => (
                <button key={d.id} role="radio" aria-checked={d.id === day} className={'day' + (d.id === day ? ' on' : '')} onClick={() => setDay(d.id)}>
                  <span className="day-name">{d.label}</span><span className="small muted">{d.deadline}</span>
                </button>
              ))}
            </div>
            <div className="btn-row" role="radiogroup" aria-label="pickup time">
              {SLOTS.map(([id, label]) => (
                <button key={id} role="radio" aria-checked={id === slot} className={'slot' + (id === slot ? ' on' : '')} onClick={() => setSlot(id)}>{label}</button>
              ))}
            </div>
            <span className="small muted">pickups only happen on these set days. pickup is at the M lockers near the L office.</span>
          </section>

          <section className="stack-s">
            <h2 className="step-h">3 · your details</h2>
            <div className="fields">
              <label className="field">name
                <input type="text" placeholder="first + last" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={nameErr} className={nameErr ? 'bad' : ''} />
                {nameErr && <span role="alert" className="err">add your name.</span>}
              </label>
              <div className="field">
                <label htmlFor="tb-phone">phone number #</label>
                <input id="tb-phone" type="tel" placeholder="for pickup day texts" value={phone} onChange={(e) => setPhone(e.target.value)} onBlur={() => setTouched((t) => ({ ...t, phone: true }))} autoComplete="tel" aria-invalid={phoneErr}
                  className={phoneErr || (tried && e164 && !phoneVerified) ? 'bad' : phoneVerified ? 'good' : ''} />
                {phoneErr && <span role="alert" className="err">{phoneEmpty ? 'add a phone number for pickup texts.' : "that doesn't look like a phone number — use 10 digits."}</span>}
                {e164 && !phoneVerified && !codeSent && (
                  <button type="button" className="btn-sm" onClick={doSend} disabled={otpBusy}>{otpBusy ? 'sending…' : 'text me a code'}</button>
                )}
                {codeSent && (
                  <div className="otp">
                    <span className="small muted">enter the 6-digit code we texted you</span>
                    <div className="otp-row">
                      <input type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="••••••" aria-label="6-digit code" value={otp}
                        onChange={(e) => { setOtp(e.target.value.replace(/\D/g, '').slice(0, 6)); setOtpErr(''); }} className={otpErr ? 'bad' : ''} />
                      <button type="button" className="btn-verify" onClick={doCheck} disabled={otpBusy}>verify</button>
                    </div>
                    <button type="button" className="resend" onClick={doSend} disabled={otpBusy}>resend code</button>
                  </div>
                )}
                {otpErr && <span role="alert" className="err">{otpErr}</span>}
                {phoneVerified && <span className="ok">✓ phone verified</span>}
                <span className="fine">by entering your number you agree to get texts from trisha bakes about this order (verification code, confirmation, pickup updates; about 1–4 per order, no marketing). msg &amp; data rates may apply. reply STOP to opt out, HELP for help. see <Link to="/sms">text terms</Link> and <Link to="/privacy">privacy</Link>.</span>
              </div>
              <label className="field">instagram handle
                <input type="text" placeholder="@yourname" value={ig} onChange={(e) => setIg(e.target.value)} onBlur={() => setTouched((t) => ({ ...t, ig: true }))} autoComplete="off" autoCapitalize="none" spellCheck="false" aria-invalid={igErr}
                  className={igErr ? 'bad' : igOk ? 'good' : ''} />
                {igErr && <span role="alert" className="err">{igErrText}</span>}
              </label>
              <label className="field">notes <span className="muted normal">(optional)</span>
                <input type="text" placeholder="allergies, a birthday, etc." value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={300} />
              </label>
              <label className="hp" aria-hidden="true">website<input type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
            </div>
          </section>

          <section className="stack-s">
            <h2 className="step-h">4 · how would you like to pay?</h2>
            <div className="pay-grid">
              <button aria-pressed={pay === 'apple'} className={'pay-opt' + (pay === 'apple' ? ' on' : '')} onClick={() => setPay('apple')}>
                <span className="pay-t"><span aria-hidden="true" className="apple"></span>apple pay</span>
                <span className="muted">pay now at checkout. confirmed instantly.</span>
              </button>
              <button aria-pressed={pay === 'cash'} className={'pay-opt' + (pay === 'cash' ? ' on' : '')} onClick={() => setPay('cash')}>
                <span className="pay-t">cash at pickup</span>
                <span className="muted">confirm with a quick text reply.</span>
              </button>
            </div>
            {pay === 'apple' ? (
              <div className="panel panel-light">
                <span className="serif-28">paying with apple pay</span>
                <span className="muted">tap the button below and confirm with face id or touch id. you'll get your receipt and order number by text, and your order is locked in.</span>
                <span className="muted">apple pay works in safari on iphone, ipad and mac. on another browser or device? choose cash, or open this page on your iphone.</span>
              </div>
            ) : (
              <div className="cash-box">
                <span className="serif-30">paying with cash? <em>read this first.</em></span>
                <ol>
                  <li><strong>place your order here</strong> — you'll get an order number like #SB-0142, texted to the phone number you entered above.</li>
                  <li><strong>reply YES to my confirmation text</strong> by 5pm the day before pickup. that's what confirms your order, and the text includes your total.</li>
                  <li><strong>bring exact cash</strong> to pickup. i can't always make change.</li>
                </ol>
                <div className="heads-up">heads up: cash orders not confirmed by <strong>5pm the day before pickup</strong> won't be made. and if a cash order isn't picked up without a heads-up, future orders will need apple pay.</div>
                <span className="small"><Link to="/faq#cash">more in the faq</Link></span>
              </div>
            )}
          </section>
        </div>

        <aside className="summary">
          <span className="serif-34">your order</span>
          {rows.map((r) => (
            <div key={r.key} className="sum-row"><span>{r.qty} × {r.name} ({r.size})</span><span className="sage">{money(r.price * r.qty)}</span></div>
          ))}
          {!rows.length && <span className="sage small">nothing yet — add an item to start.</span>}
          <div className="sum-meta"><span>pickup</span><span>{slotLabel}</span></div>
          <div className="sum-meta"><span>where</span><span>M lockers near the L office</span></div>
          <div className="sum-meta"><span>payment</span><span>{pay === 'apple' ? 'apple pay' : 'cash at pickup'}</span></div>
          <div className="sum-total"><span>total</span><span>{money(total)}</span></div>
          <button onClick={submit} className={pay === 'apple' ? 'submit apple-btn' : 'submit cash-btn'} aria-busy={baking}>
            {baking ? <Timer /> : pay === 'apple' ? <>pay with <span aria-hidden="true" className="apple"></span> pay</> : 'place cash order'}
          </button>
          <div aria-live="assertive">
            {tried && !canSubmit && <span role="alert" className="err-dark">{blockedMsg}</span>}
            {serverErr && <span role="alert" className="err-dark">{serverErr}</span>}
          </div>
          {pay === 'cash' && <span className="sage small">next step: reply YES to the text i send you to confirm.</span>}
          {count === 0 && null}
        </aside>
      </div>
    </div>
  );
}

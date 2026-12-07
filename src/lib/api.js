// Talks to the Vercel functions in /api. With VITE_MOCK=1 (local dev, or before
// keys are set up) everything is faked: any 6-digit code verifies.
const MOCK = import.meta.env.VITE_MOCK === '1';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function post(path, body) {
  const r = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  let data = {};
  try { data = await r.json(); } catch {}
  if (!r.ok || data.ok === false) throw new Error(data.error || 'something went wrong. please try again.');
  return data;
}

export async function sendCode(phone) {
  if (MOCK) { await wait(400); return { ok: true }; }
  return post('/api/verify-send', { phone });
}
export async function checkCode(phone, code) {
  if (MOCK) { await wait(300); if (!/^\d{6}$/.test(code)) throw new Error("that code didn't match. try again."); return { ok: true, token: 'mock' }; }
  return post('/api/verify-check', { phone, code });
}
export async function placeOrder(order) {
  if (MOCK) { await wait(200); return { ok: true, orderNumber: '#SB-0142', checkoutUrl: null }; }
  return post('/api/order', order);
}

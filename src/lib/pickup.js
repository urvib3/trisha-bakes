// Pickup-day rules (America/Los_Angeles). Shared by the browser and the API.
// Pickup days: Wednesday (3) and Friday (5). Each closes 5pm the day before,
// is hidden on its own pickup day, and returns as next week's date after that.
export const PICKUP_WEEKDAYS = [3, 5];
export const CUTOFF_HOUR = 17;
const TZ = 'America/Los_Angeles';

export function laParts(now) {
  const f = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: 'numeric', hourCycle: 'h23', weekday: 'short',
  });
  const p = Object.fromEntries(f.formatToParts(now).map((x) => [x.type, x.value]));
  const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
  return { y: +p.year, m: +p.month, d: +p.day, wd, hour: +p.hour, min: +p.minute };
}

// calendar math on plain dates (UTC noon avoids DST edges)
const civil = (y, m, d) => new Date(Date.UTC(y, m - 1, d, 12));
const iso = (dt) => dt.toISOString().slice(0, 10);
const fmt = (dt) =>
  dt.toLocaleDateString('en-US', { timeZone: 'UTC', weekday: 'long', month: 'short', day: 'numeric' }).toLowerCase();

export function pickupOptions(now = new Date()) {
  const t = laParts(now);
  const hr = t.hour + t.min / 60;
  return PICKUP_WEEKDAYS.map((wd) => {
    const delta = (wd - t.wd + 7) % 7;
    const open = delta >= 2 || (delta === 1 && hr < CUTOFF_HOUR);
    if (!open) return null;
    const day = civil(t.y, t.m, t.d + delta);
    const before = civil(t.y, t.m, t.d + delta - 1);
    return { id: iso(day), label: fmt(day), deadline: 'order by ' + fmt(before) + ', 5pm', ts: day.getTime() };
  })
    .filter(Boolean)
    .sort((a, b) => a.ts - b.ts);
}

export const isOrderableDate = (id, now = new Date()) => pickupOptions(now).some((o) => o.id === id);
export const labelFor = (id) => fmt(new Date(id + 'T12:00:00Z'));
export const dayBefore = (id) => { const d = new Date(id + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - 1); return fmt(d); };

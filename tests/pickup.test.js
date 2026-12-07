import { describe, it, expect } from 'vitest';
import { pickupOptions, isOrderableDate } from '../src/lib/pickup.js';

// Week of Sun Dec 6 – Sat Dec 12, 2026 (PST = UTC-8). Wed = Dec 9, Fri = Dec 11.
const at = (day, hour) => new Date(Date.UTC(2026, 11, day, hour + 8, 0));
const ids = (d, h) => pickupOptions(at(d, h)).map((o) => o.id);

const cases = [
  // [day, name, before-5pm expected, after-5pm expected]
  [6, 'sun', ['2026-12-09', '2026-12-11'], ['2026-12-09', '2026-12-11']],
  [7, 'mon', ['2026-12-09', '2026-12-11'], ['2026-12-09', '2026-12-11']],
  [8, 'tue', ['2026-12-09', '2026-12-11'], ['2026-12-11']],
  [9, 'wed', ['2026-12-11'], ['2026-12-11']],
  [10, 'thu', ['2026-12-11', '2026-12-16'], ['2026-12-16']],
  [11, 'fri', ['2026-12-16'], ['2026-12-16']],
  [12, 'sat', ['2026-12-16', '2026-12-18'], ['2026-12-16', '2026-12-18']],
];

describe('pickupOptions', () => {
  for (const [d, name, before, after] of cases) {
    it(`${name} 4:59pm`, () => expect(pickupOptions(new Date(Date.UTC(2026, 11, d, 16 + 8, 59)))
      .map((o) => o.id)).toEqual(before));
    it(`${name} 5:00pm`, () => expect(ids(d, 17)).toEqual(after));
    it(`${name} 9am`, () => expect(ids(d, 9)).toEqual(before));
    it(`${name} 11pm`, () => expect(ids(d, 23)).toEqual(after));
  }
  it('labels and deadlines', () => {
    const [w] = pickupOptions(at(7, 10));
    expect(w.label).toBe('wednesday, dec 9');
    expect(w.deadline).toBe('order by tuesday, dec 8, 5pm');
  });
  it('sorted earliest first', () => {
    const o = pickupOptions(at(10, 9));
    expect(o[0].ts).toBeLessThan(o[1].ts);
  });
  it('uses LA time, not UTC (tue 4pm PST = wed 00:00 UTC)', () => {
    expect(ids(8, 16)).toContain('2026-12-09');
  });
  it('handles daylight time (PDT) and month rollover', () => {
    // Tue Jun 30 2026 4pm PDT (UTC-7) -> Wed Jul 1 still open
    const o = pickupOptions(new Date(Date.UTC(2026, 5, 30, 23, 0)));
    expect(o.map((x) => x.id)).toEqual(['2026-07-01', '2026-07-03']);
  });
  it('server check rejects closed and non-pickup days', () => {
    expect(isOrderableDate('2026-12-09', at(8, 17))).toBe(false);
    expect(isOrderableDate('2026-12-10', at(7, 9))).toBe(false);
    expect(isOrderableDate('2026-12-11', at(8, 17))).toBe(true);
  });
});

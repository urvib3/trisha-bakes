export function cleanIg(raw) {
  return String(raw || '').trim()
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, '')
    .replace(/[/?#].*$/, '').replace(/^@+/, '').toLowerCase();
}
export const igValid = (h) => /^(?!\.)(?!.*\.\.)(?!.*\.$)[a-z0-9._]{1,30}$/.test(h);
export function cleanPhone(raw) {
  const d = String(raw || '').replace(/\D/g, '');
  if (d.length === 10) return '+1' + d;
  if (d.length === 11 && d[0] === '1') return '+' + d;
  return null;
}
export const SLOTS = [['before', 'before school'], ['brunch', 'brunch']];

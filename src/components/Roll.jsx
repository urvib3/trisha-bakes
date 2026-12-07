import { useRef } from 'react';
// ── tb-fx: rolling (odometer) count ──
export default function Roll({ value }) {
  const prev = useRef(value);
  const n = useRef(0);
  const dir = useRef(null);
  if (value !== prev.current) { dir.current = value > prev.current ? 'up' : 'down'; n.current++; prev.current = value; }
  return <span key={n.current} className={'tb-roll' + (dir.current ? ' tb-roll-' + dir.current : '')}>{value}</span>;
}

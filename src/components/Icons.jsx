export const Basket = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6.5 10a5.5 5.5 0 0 1 11 0" /><path d="M3 10h18" /><path d="M4.5 10l1.4 8.3A2 2 0 0 0 7.9 20h8.2a2 2 0 0 0 2-1.7L19.5 10" /><path d="M9 13.5v3.5M12 13.5v3.5M15 13.5v3.5" /></svg>
);
export const Camera = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg>
);
export const Pin = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
// ── tb-fx: hand-drawn underline ──
export const Underline = ({ children }) => (
  <span className="tb-ul">{children}<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M3 13 C 45 4, 80 19, 115 10 S 170 6, 197 12" stroke="#E2B93B" strokeWidth="5" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" /></svg></span>
);
export const Photo = ({ label, className = '', children, ...rest }) => (
  <div role="img" aria-label={'Photo placeholder: ' + label} className={'ph ' + className} {...rest}>{children ?? <><Camera size={30} /><span>{label}</span></>}</div>
);
export const Instagram = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>
);

import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../lib/cart.jsx';
import { Basket, Instagram } from './Icons.jsx';
import Roll from './Roll.jsx';

const LOGO = 'trisha bakes'.split('');

// Clicking the link for the page you're already on closes any product view and scrolls up.
export function samePage(e, to, pathname) {
  if (to === pathname) {
    e.preventDefault();
    window.dispatchEvent(new Event('tb-same'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function Header() {
  const { count } = useCart();
  const { pathname } = useLocation();
  const onOrder = pathname === '/order';
  const nav = [['/', 'home'], ['/menu', 'menu'], ['/about', 'about'], ['/faq', 'faq']];
  // Header stays pinned while scrolling (not on the order page). It gets its background once
  // the page moves, and on phones it tucks away while scrolling down and returns on scroll up.
  const [scrolled, setScrolled] = useState(false);
  const [tucked, setTucked] = useState(false);
  useEffect(() => {
    if (onOrder) return;
    let last = window.scrollY, raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY, d = y - last;
        setScrolled(y > 8);
        if (Math.abs(d) > 6) { setTucked(d > 0 && y > 160); last = y; }
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf); setTucked(false); };
  }, [onOrder, pathname]);
  const cls = 'tb-header' + (onOrder ? '' : ' pinned') + (scrolled ? ' scrolled' : '') + (tucked ? ' tucked' : '');
  return (
    <header className={cls}>
      <Link to="/" className="tb-logo" aria-label="trisha bakes — home" onClick={(e) => samePage(e, '/', pathname)}>
        {LOGO.map((c, i) => <span key={i} className="tb-l" style={{ animationDelay: i * 0.04 + 's' }} aria-hidden="true">{c === ' ' ? ' ' : c}</span>)}
      </Link>
      <nav className="tb-links" aria-label="main">
        {nav.map(([to, label]) => (
          <NavLink key={to} to={to} end className={({ isActive }) => (isActive ? 'active' : '')} onClick={(e) => samePage(e, to, pathname)}>{label}</NavLink>
        ))}
      </nav>
      <a href="https://instagram.com/trisha_bakes" target="_blank" rel="noopener noreferrer" className="tb-ig" aria-label="trisha bakes on instagram (opens in a new tab)"><Instagram /></a>
      <Link to="/order" className={'tb-order' + (onOrder ? ' on' : '')} aria-label={count ? `order, ${count} in basket` : 'order'}>
        <Basket /><span className="tb-order-label">order</span>
        {count > 0 && <span className="badge"><Roll value={count} /></span>}
      </Link>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <span className="logo-sm">trisha bakes</span>
      <div className="footer-links">
        <Link to="/">home</Link><Link to="/menu">menu</Link><Link to="/order">order</Link><Link to="/about">about</Link><Link to="/faq">faq</Link><a href="https://instagram.com/trisha_bakes">instagram</a>
      </div>
      <span>pre-order only · apple pay or cash</span>
      <div className="footer-legal"><Link to="/privacy">privacy</Link><Link to="/terms">terms + refunds</Link><Link to="/sms">text messages</Link><span>made in a home kitchen · fremont, ca</span></div>
      <p className="allergy"><strong>allergy warning:</strong> everything is made in a home kitchen that handles all the major allergens, so cross-contact can happen with any bake. if you have a food allergy, please be careful and message me before ordering.</p>
    </footer>
  );
}

export function ReviewBar() {
  const { bar, count } = useCart();
  if (!bar || !count) return null;
  return (
    <div className={'review-bar ' + (bar === 'out' ? 'out' : 'in')} role="status">
      <span><strong>{count} {count === 1 ? 'item' : 'items'}</strong> in your basket</span>
      <Link to="/order" className="btn btn-butter">review order →</Link>
    </div>
  );
}

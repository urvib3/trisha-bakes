import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Header, Footer } from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Menu from './pages/Menu.jsx';
import Order from './pages/Order.jsx';
import About from './pages/About.jsx';
import FAQ from './pages/FAQ.jsx';
import { Privacy, Terms, Sms } from './pages/Legal.jsx';

const TITLES = { '/': 'trisha bakes', '/menu': 'menu — trisha bakes', '/order': 'order — trisha bakes', '/about': 'about — trisha bakes', '/faq': 'faq — trisha bakes', '/privacy': 'privacy — trisha bakes', '/terms': 'terms — trisha bakes', '/sms': 'text messages — trisha bakes' };

// ── tb-fx: page fade (0.18s out, then in; old page stays until swap, so no blank flash) ──
export default function App() {
  const location = useLocation();
  const [shown, setShown] = useState(location);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    if (location.pathname === shown.pathname) { setShown(location); return; }
    setLeaving(true);
    const t = setTimeout(() => {
      setShown(location); setLeaving(false);
      if (!location.hash) window.scrollTo(0, 0);
    }, 180);
    return () => clearTimeout(t);
  }, [location]); // eslint-disable-line
  useEffect(() => { document.title = TITLES[shown.pathname] || 'trisha bakes'; }, [shown.pathname]);
  return (
    <div className="page">
      <div className="wrap">
        <Header />
        <main key={shown.pathname} className={leaving ? 'page-out' : 'page-in'}>
          <Routes location={shown}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/order" element={<Order />} />
            <Route path="/about" element={<About />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/sms" element={<Sms />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
}

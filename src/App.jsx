import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Seo from './components/Seo.jsx';
import Home from './pages/Home.jsx';
import Services from './pages/Services.jsx';
import Products from './pages/Products.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Review from './pages/Review.jsx';
import Admin from './pages/Admin.jsx';
import NotFound from './pages/NotFound.jsx';
import { routes, notFoundMeta } from './data/site.js';

const pages = {
  '/': Home,
  '/services': Services,
  '/products': Products,
  '/about': About,
  '/contact': Contact,
  '/review': Review,
  '/reviews': Review,
  '/admin': Admin,
};

// Scroll to top on navigation, or to the #anchor when there is one.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname === '/admin';
  const meta = isAdmin
    ? { title: 'Admin – Pricing, Apps & Credentials | ATB Software', description: 'Internal ATB Software admin portal.' }
    : routes[pathname] || notFoundMeta;

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Seo title={meta.title} description={meta.description} path={isAdmin ? '/admin' : routes[pathname] ? pathname : '/'} noindex={isAdmin} />
      <ScrollManager />
      <Header />
      <main id="main">
        <Routes>
          {Object.entries(pages).map(([path, Page]) => (
            <Route key={path} path={path} element={<Page />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

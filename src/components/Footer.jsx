import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import Logo from './Logo.jsx';
import { site, fullAddress, services } from '../data/site.js';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__about">
          <Link to="/" className="brand" aria-label="ATB Software – home">
            <Logo size={40} />
            <span className="brand__text">
              ATB <b>Software</b>
            </span>
          </Link>
          <p>Websites, custom software and SEO-ready digital products for growing businesses in Pune and across India.</p>
          <address className="footer__addr">
            <Icon name="pin" size={18} />
            <span>{fullAddress}</span>
          </address>
          {site.email && (
            <div className="footer__addr" style={{ marginTop: '0.5rem' }}>
              <Icon name="mail" size={18} />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          )}
        </div>

        <nav aria-label="Services">
          <h3>Services</h3>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services#${s.slug}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h3>Company</h3>
          <ul>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/contact#inquiry">Request a quote</Link></li>
            <li><Link to="/review">Leave a review</Link></li>
          </ul>
        </nav>

        <div>
          <h3>Visit or write to us</h3>
          <ul className="footer__contact">
            <li><Icon name="clock" size={18} /> {site.hours}</li>
            {site.phone && (
              <li><Icon name="call" size={18} /> <a href={`tel:${site.phone}`}>{site.phone}</a></li>
            )}
            {site.whatsapp && (
              <li><Icon name="whatsapp" size={18} /> <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
            )}
            {site.email && (
              <li><Icon name="mail" size={18} /> <a href={`mailto:${site.email}`}>{site.email}</a></li>
            )}
          </ul>
          <Link to="/contact" className="btn btn--ghost btn--sm">Send an inquiry</Link>
        </div>
      </div>
      <div className="container footer__base">
        <span>© {year} {site.name}. All rights reserved.</span>
        <span>{site.domain}</span>
      </div>
    </footer>
  );
}

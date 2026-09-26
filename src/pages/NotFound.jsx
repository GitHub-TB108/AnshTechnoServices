import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';

export default function NotFound() {
  return (
    <PageHero
      eyebrow="Error 404"
      title={<>This page <span className="grad">wandered off</span></>}
      text="The page you are looking for does not exist or has moved."
    >
      <div className="hero__cta">
        <Link to="/" className="btn btn--primary btn--lg">Back to home</Link>
        <Link to="/contact" className="btn btn--outline btn--lg">Contact us</Link>
      </div>
    </PageHero>
  );
}

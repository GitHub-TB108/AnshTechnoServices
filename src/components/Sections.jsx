import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { faqs, techStack, process as steps } from '../data/site.js';

export function SectionHead({ eyebrow, title, text, center = true }) {
  return (
    <Reveal className={`section-head ${center ? 'is-center' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </Reveal>
  );
}

export function Marquee() {
  const items = [...techStack, ...techStack];
  return (
    <div className="marquee" aria-label="Technologies we work with">
      <div className="marquee__track" aria-hidden="true">
        {items.map((t, i) => (
          <span key={i} className="marquee__item">{t}</span>
        ))}
      </div>
      <ul className="sr-only">
        {techStack.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

export function Process() {
  return (
    <ol className="process">
      {steps.map((s, i) => (
        <Reveal as="li" key={s.n} delay={i * 80} className="process__step">
          <span className="process__n">{s.n}</span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}

export function FAQ({ items = faqs }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
            <h3>
              <button
                type="button"
                className="faq__q"
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                id={`faq-q-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                {f.q}
                <Icon name="plus" size={20} className="faq__icon" />
              </button>
            </h3>
            <div className="faq__a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
              <div>
                <p>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CtaBand({ title = 'Ready to build something that grows your business?', text = 'Tell us what you need. You will get a clear plan and quote within 24 hours.' }) {
  return (
    <section className="cta">
      <div className="container">
        <Reveal className="cta__box">
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <Link to="/contact#inquiry" className="btn btn--light btn--lg">
            Start your project <Icon name="arrow" size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

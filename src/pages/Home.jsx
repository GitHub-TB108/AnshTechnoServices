import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import Counter from '../components/Counter.jsx';
import SpotCard from '../components/SpotCard.jsx';
import InquiryForm from '../components/InquiryForm.jsx';
import { HeroArt, ProductArt } from '../components/Art.jsx';
import { SectionHead, Marquee, Process, FAQ, CtaBand } from '../components/Sections.jsx';
import { services, products, stats, whyUs, site } from '../data/site.js';

function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="badge">
            <span className="badge__dot" /> Now taking projects · Wagholi, Pune
          </span>
          <h1>
            We build the <span className="grad">websites &amp; software</span> your business runs on.
          </h1>
          <p className="hero__lead">
            {site.name} designs fast, secure and search-friendly digital products, from business websites and online
            stores to custom software and mobile apps, with honest pricing and support you can actually reach.
          </p>
          <div className="hero__cta">
            <Link to="/contact#inquiry" className="btn btn--primary btn--lg">
              Get a free quote <Icon name="arrow" size={18} />
            </Link>
            <Link to="/services" className="btn btn--outline btn--lg">
              Explore services
            </Link>
          </div>
          <ul className="hero__trust">
            <li><Icon name="check" size={16} strokeWidth={2.4} /> Free consultation</li>
            <li><Icon name="check" size={16} strokeWidth={2.4} /> Fixed-price quotes</li>
            <li><Icon name="check" size={16} strokeWidth={2.4} /> You own the code</li>
          </ul>
        </div>
        <HeroArt />
      </div>
    </section>
  );
}

function ServiceShowcase() {
  const [active, setActive] = useState(0);
  const s = services[active];
  return (
    <div className="showcase">
      <div className="showcase__tabs" role="tablist" aria-label="Our services" aria-orientation="vertical">
        {services.map((item, i) => (
          <button
            key={item.slug}
            role="tab"
            type="button"
            id={`tab-${item.slug}`}
            aria-selected={active === i}
            aria-controls="showcase-panel"
            tabIndex={active === i ? 0 : -1}
            className={`showcase__tab ${active === i ? 'is-active' : ''}`}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' || e.key === 'ArrowRight') setActive((active + 1) % services.length);
              if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') setActive((active - 1 + services.length) % services.length);
            }}
          >
            <span className="showcase__ico"><Icon name={item.icon} size={22} /></span>
            <span>{item.title}</span>
          </button>
        ))}
      </div>

      <div className="showcase__panel" role="tabpanel" id="showcase-panel" aria-labelledby={`tab-${s.slug}`} key={s.slug}>
        <span className="showcase__ico showcase__ico--lg"><Icon name={s.icon} size={34} /></span>
        <h3>{s.title}</h3>
        <p>{s.long}</p>
        <ul className="ticks">
          {s.points.map((p) => (
            <li key={p}><Icon name="check" size={18} strokeWidth={2.4} /> {p}</li>
          ))}
        </ul>
        <Link to={`/services#${s.slug}`} className="link-arrow">
          Learn more <Icon name="arrow" size={18} />
        </Link>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />

      <section className="section" aria-labelledby="services-h">
        <div className="container">
          <SectionHead
            eyebrow="What we do"
            title={<span id="services-h">One team for everything digital</span>}
            text="Pick a service to see how we help. Every project is scoped, designed and shipped by the same people you speak to."
          />
          <Reveal>
            <ServiceShowcase />
          </Reveal>
        </div>
      </section>

      <section className="stats" aria-label="ATB Software at a glance">
        <div className="container stats__grid">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="stat">
              <strong><Counter value={s.value} suffix={s.suffix} /></strong>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="why-h">
        <div className="container">
          <SectionHead
            eyebrow="Why ATB"
            title={<span id="why-h">Small-team care, big-studio quality</span>}
            text="We keep things simple: clear scope, fast delivery, and software that is a pleasure to use."
          />
          <div className="grid grid--4">
            {whyUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 80}>
                <SpotCard className="card card--why">
                  <span className="card__ico"><Icon name={w.icon} size={26} /></span>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </SpotCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="process-h">
        <div className="container">
          <SectionHead
            eyebrow="How we work"
            title={<span id="process-h">From first call to launch in five steps</span>}
            text="A transparent process with approvals at every stage, so there are no surprises."
          />
          <Process />
        </div>
      </section>

      <section className="section" aria-labelledby="products-h">
        <div className="container">
          <SectionHead
            eyebrow="Work in progress"
            title={<span id="products-h">Industry software, coming soon</span>}
            text="We are building software for billing, education, hospitality and trade. These products are a work in progress, so tell us what you need and we will keep you posted."
          />
          <div className="grid grid--3">
            {products.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <article className="pcard">
                  <ProductArt hue={p.hue} icon={p.icon} status={p.status || 'Work in progress'} />
                  <div className="pcard__body">
                    <span className="tag">{p.category}</span>
                    <h3>{p.name}</h3>
                    <p>{p.blurb}</p>
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="link-arrow">
                        Try live demo <Icon name="external" size={18} />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="center mt">
            <Link to="/products" className="btn btn--outline">
              View all products <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="faq-h">
        <div className="container split">
          <div>
            <SectionHead
              center={false}
              eyebrow="FAQ"
              title={<span id="faq-h">Questions, answered</span>}
              text="Can't find what you need? Send us a message and we will reply within a day."
            />
            <FAQ />
          </div>
          <Reveal className="split__form">
            <div className="panel">
              <InquiryForm compact title="Quick inquiry" intro="Tell us what you need. No sales pressure." headingLevel="h3" />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

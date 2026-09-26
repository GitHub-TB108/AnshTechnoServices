import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SpotCard from '../components/SpotCard.jsx';
import PageHero from '../components/PageHero.jsx';
import { SectionHead, Process, CtaBand, Marquee } from '../components/Sections.jsx';
import { Link } from 'react-router-dom';
import { services } from '../data/site.js';

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Everything you need to <span className="grad">build, launch and grow</span> online</>}
        text="Six focused services, one accountable team. Combine them or start with the one that matters most today."
      />
      <Marquee />

      <section className="section">
        <div className="container bento">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 80} className={`bento__cell bento__cell--${s.size}`} id={s.slug}>
              <SpotCard as="article" className="card card--service">
                <span className="card__ico"><Icon name={s.icon} size={28} /></span>
                <h2>{s.title}</h2>
                <p>{s.long}</p>
                <ul className="ticks">
                  {s.points.map((p) => (
                    <li key={p}><Icon name="check" size={18} strokeWidth={2.4} /> {p}</li>
                  ))}
                </ul>
                <Link to="/contact#inquiry" className="link-arrow">
                  Ask about this <Icon name="arrow" size={18} />
                </Link>
              </SpotCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <SectionHead eyebrow="Our process" title="A clear path from idea to launch" />
          <Process />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

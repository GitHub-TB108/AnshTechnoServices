import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SpotCard from '../components/SpotCard.jsx';
import PageHero from '../components/PageHero.jsx';
import { AboutArt } from '../components/Art.jsx';
import { SectionHead, CtaBand } from '../components/Sections.jsx';
import { whyUs, fullAddress } from '../data/site.js';

const values = [
  { title: 'Clarity first', text: 'Plain-language proposals, fixed scope and honest timelines.' },
  { title: 'Quality you can see', text: 'Pixel-checked interfaces, tested releases and clean, documented code.' },
  { title: 'Long-term partner', text: 'We stay after launch with updates, training and quick support.' },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>A Pune studio that treats your <span className="grad">business like our own</span></>}
        text="Ansh TechnoServices helps shops, schools, clinics, hotels and growing companies get online and work smarter."
      />

      <section className="section">
        <div className="container split split--center">
          <Reveal>
            <AboutArt />
          </Reveal>
          <Reveal delay={100}>
            <span className="eyebrow">Our story</span>
            <h2>Technology should feel simple, not intimidating</h2>
            <p>
              We started Ansh TechnoServices with one belief: small and mid-sized businesses deserve the same quality of
              digital tools as big brands, without enterprise price tags or jargon.
            </p>
            <p>
              Today we design websites, build custom software and mobile apps, and run digital marketing for clients
              from our office at {fullAddress}. Whether you need a first website or a full ERP, you will work directly
              with the people building it.
            </p>
            <Link to="/contact#inquiry" className="btn btn--primary">
              Talk to our team <Icon name="arrow" size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionHead eyebrow="What we stand for" title="Values that shape every project" />
          <div className="grid grid--3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <SpotCard className="card">
                  <span className="card__num">0{i + 1}</span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </SpotCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Why clients choose us" title="The Ansh difference" />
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

      <CtaBand />
    </>
  );
}

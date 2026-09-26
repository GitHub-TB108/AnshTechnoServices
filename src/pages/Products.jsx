import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import { ProductArt } from '../components/Art.jsx';
import { CtaBand } from '../components/Sections.jsx';
import { products, productCategories } from '../data/site.js';

export default function Products() {
  const [cat, setCat] = useState('All');
  const shown = cat === 'All' ? products : products.filter((p) => p.category === cat);

  return (
    <>
      <PageHero
        eyebrow="Products"
        title={<>Business software <span className="grad">built for your industry</span></>}
        text="Ready to deploy, easy to learn and tailored to the way you work. Choose your industry to see what fits."
      />

      <section className="section">
        <div className="container">
          <div className="filters" role="group" aria-label="Filter products by industry">
            {productCategories.map((c) => (
              <button
                key={c}
                type="button"
                className={`filter ${cat === c ? 'is-on' : ''}`}
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid--3" aria-live="polite">
            {shown.map((p) => (
              <article className="pcard pcard--pop" key={p.slug} id={p.slug}>
                <ProductArt hue={p.hue} icon={p.icon} />
                <div className="pcard__body">
                  <span className="tag">{p.category}</span>
                  <h2>{p.name}</h2>
                  <p>{p.blurb}</p>
                  <ul className="ticks ticks--sm">
                    {p.features.map((f) => (
                      <li key={f}><Icon name="check" size={16} strokeWidth={2.4} /> {f}</li>
                    ))}
                  </ul>
                  <Link to="/contact#inquiry" className="link-arrow">
                    Request a demo <Icon name="arrow" size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Need something that isn't on the list?"
        text="We build custom software around your process. Tell us what you need and we will scope it together."
      />
    </>
  );
}

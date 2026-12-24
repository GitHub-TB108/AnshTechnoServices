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
        title={<>Business software <span className="grad">in the making</span></>}
        text="Our industry products are a work in progress. Browse what we are building, and tell us what you need so we can shape it around your business."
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
                <ProductArt hue={p.hue} icon={p.icon} status={p.status || 'Work in progress'} image={p.image} />
                <div className="pcard__body">
                  <span className="tag">{p.category}</span>
                  <h2>{p.name}</h2>
                  <p>{p.blurb}</p>
                  <ul className="ticks ticks--sm">
                    {p.features.map((f) => (
                      <li key={f}><Icon name="check" size={16} strokeWidth={2.4} /> {f}</li>
                    ))}
                  </ul>
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="link-arrow">
                      Try live demo <Icon name="external" size={18} />
                    </a>
                  ) : (
                    <Link to="/contact#inquiry" className="link-arrow">
                      Notify me at launch <Icon name="arrow" size={18} />
                    </Link>
                  )}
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

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import PageHero from '../components/PageHero.jsx';
import InquiryForm from '../components/InquiryForm.jsx';
import { FAQ } from '../components/Sections.jsx';
import { site, fullAddress } from '../data/site.js';

const mapQuery = encodeURIComponent('Ivy Estate, Wagholi, Pune, Maharashtra 412207');

export default function Contact() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash]);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let's talk about <span className="grad">your project</span></>}
        text="Share a few details and we will send a clear plan and quote within 24 hours."
      />

      <section className="section">
        <div className="container contact">
          <Reveal className="panel contact__form">
            <h2>Send an inquiry</h2>
            <InquiryForm />
          </Reveal>

          <Reveal delay={100} className="contact__info">
            <div className="infocard">
              <span className="card__ico"><Icon name="pin" size={24} /></span>
              <div>
                <h3>Visit our office</h3>
                <address>{fullAddress}</address>
              </div>
            </div>
            <div className="infocard">
              <span className="card__ico"><Icon name="clock" size={24} /></span>
              <div>
                <h3>Working hours</h3>
                <p>{site.hours}</p>
              </div>
            </div>
            {site.phone && (
              <div className="infocard">
                <span className="card__ico"><Icon name="call" size={24} /></span>
                <div>
                  <h3>Call us</h3>
                  <p><a href={`tel:${site.phone}`}>{site.phone}</a></p>
                </div>
              </div>
            )}
            {site.email && (
              <div className="infocard">
                <span className="card__ico"><Icon name="mail" size={24} /></span>
                <div>
                  <h3>Email</h3>
                  <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
                </div>
              </div>
            )}
            {site.whatsapp && (
              <a className="btn btn--primary" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={20} /> Chat on WhatsApp
              </a>
            )}
            <div className="map">
              <iframe
                title="Map showing Ansh TechnoServices at Ivy Estate, Wagholi, Pune"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container faq-wrap">
          <h2 className="center">Before you write</h2>
          <FAQ />
        </div>
      </section>
    </>
  );
}

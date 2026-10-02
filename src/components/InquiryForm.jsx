import { useState } from 'react';
import Icon from './Icon.jsx';
import { services } from '../data/site.js';

const initial = { name: '', email: '', phone: '', service: '', budget: '', message: '', company: '' };
const budgets = ['Under ₹25,000', '₹25,000 – ₹75,000', '₹75,000 – ₹2,00,000', '₹2,00,000+', 'Not sure yet'];

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address.';
  if (v.phone.trim() && !/^[+\d][\d\s-]{6,17}$/.test(v.phone.trim())) e.phone = 'Enter a valid phone number.';
  if (!v.service) e.service = 'Choose the service you need.';
  if (v.message.trim().length < 10) e.message = 'Tell us a little more (at least 10 characters).';
  return e;
}

export default function InquiryForm({ compact = false, title, intro, headingLevel: H = 'h2' }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [serverMsg, setServerMsg] = useState('');

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.querySelector('.field--error input, .field--error select, .field--error textarea')?.focus();
      return;
    }
    setStatus('sending');
    setServerMsg('');
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setStatus('sent');
      setValues(initial);
    } catch (err) {
      setStatus('error');
      setServerMsg(err.message || 'Something went wrong. Please try again.');
    }
  };

  if (status === 'sent') {
    return (
      <div className="form-success" role="status">
        <span className="form-success__icon"><Icon name="check" size={30} strokeWidth={2.4} /></span>
        <h3>Thank you, we have your inquiry!</h3>
        <p>Our team will get back to you within 24 hours. A quick reply is on its way.</p>
        <button type="button" className="btn btn--ghost" onClick={() => setStatus('idle')}>
          Send another inquiry
        </button>
      </div>
    );
  }

  const field = (name, label, props = {}) => (
    <div className={`field ${errors[name] ? 'field--error' : ''}`}>
      <label htmlFor={`f-${name}`}>{label}</label>
      <input
        id={`f-${name}`}
        name={name}
        value={values[name]}
        onChange={onChange}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `e-${name}` : undefined}
        {...props}
      />
      {errors[name] && <p className="field__err" id={`e-${name}`}>{errors[name]}</p>}
    </div>
  );

  const heading = title && (
    <div className="form__head">
      <H>{title}</H>
      {intro && <p>{intro}</p>}
    </div>
  );

  return (
    <>
      {heading}
    <form className={`form ${compact ? 'form--compact' : ''}`} onSubmit={onSubmit} noValidate id="inquiry" aria-label="Inquiry form">
      <div className="form__row">
        {field('name', 'Full name *', { type: 'text', autoComplete: 'name', placeholder: 'Your name' })}
        {field('email', 'Email *', { type: 'email', autoComplete: 'email', placeholder: 'you@company.com' })}
      </div>
      <div className="form__row">
        {field('phone', 'Phone / WhatsApp', { type: 'tel', autoComplete: 'tel', placeholder: '+91 …' })}
        <div className={`field ${errors.service ? 'field--error' : ''}`}>
          <label htmlFor="f-service">Service needed *</label>
          <select
            id="f-service"
            name="service"
            value={values.service}
            onChange={onChange}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'e-service' : undefined}
          >
            <option value="">Select a service…</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>{s.title}</option>
            ))}
            <option value="Business software (work in progress)">Business software (work in progress)</option>
            <option value="Something else">Something else</option>
          </select>
          {errors.service && <p className="field__err" id="e-service">{errors.service}</p>}
        </div>
      </div>

      {!compact && (
        <div className="field">
          <span className="field__label" id="budget-label">Approximate budget</span>
          <div className="pills" role="radiogroup" aria-labelledby="budget-label">
            {budgets.map((b) => (
              <label key={b} className={`pill ${values.budget === b ? 'is-on' : ''}`}>
                <input type="radio" name="budget" value={b} checked={values.budget === b} onChange={onChange} />
                {b}
              </label>
            ))}
          </div>
        </div>
      )}

      <div className={`field ${errors.message ? 'field--error' : ''}`}>
        <label htmlFor="f-message">Tell us about your project *</label>
        <textarea
          id="f-message"
          name="message"
          rows={compact ? 4 : 5}
          value={values.message}
          onChange={onChange}
          placeholder="What do you want to build or improve? Any deadline?"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'e-message' : undefined}
        />
        {errors.message && <p className="field__err" id="e-message">{errors.message}</p>}
      </div>

      {/* Honeypot – hidden from humans, bots fill it in. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-company">Company</label>
        <input id="f-company" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={onChange} />
      </div>

      {status === 'error' && <p className="form__error" role="alert">{serverMsg}</p>}

      <button type="submit" className="btn btn--primary btn--lg" disabled={status === 'sending'}>
        {status === 'sending' ? (
          <>
            <span className="spinner" aria-hidden="true" /> Sending…
          </>
        ) : (
          <>
            Send inquiry <Icon name="arrow" size={18} />
          </>
        )}
      </button>
      <p className="form__note">We reply within 24 hours. Your details are used only to respond to your inquiry.</p>
    </form>
    </>
  );
}

import { useState, useEffect } from 'react';
import Icon from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';

const GOOGLE_REVIEW_URL = 'https://search.google.com/local/writereview?placeid=ChIJq54WW-TDwjsR13C0iILJCD8';

const REVIEW_TEMPLATES = {
  'Overall Experience': [
    'We had a wonderful experience working with ATB Software in Wagholi, Pune. Their team is extremely professional, proactive, and delivered high-quality software tailored to our business needs. Honest pricing, great communication, and on-time project completion. Highly recommend ATB Software for website and custom software development!',
    'Outstanding IT services by ATB Software! From planning to deployment, the Pune team was supportive, responsive, and technically proficient. They delivered clean work with excellent post-launch support. One of the best IT and software development companies in Pune.',
  ],
  'Website Development': [
    'ATB Software built a fast, modern, and SEO-friendly website for our business. The site loads rapidly, looks beautiful on both mobile and desktop, and has significantly improved our online inquiries in Pune. Great team to work with for web design and development!',
    'Highly satisfied with the web development service from ATB Software. They translated our vision into a clean, responsive website with seamless navigation and built-in SEO. Reliable support throughout the process. Highly recommended!',
  ],
  'ATBBill POS & Billing': [
    'We use ATBBill POS software developed by ATB Software for our retail business in Pune. The barcode scanning, GST thermal invoices, and inventory tracking are fast and super simple to use. Their support team is always prompt and helpful. Excellent billing solution!',
    'ATBBill POS has streamlined our daily retail billing and sales reporting. It handles GST compliance effortlessly and is very intuitive for staff. Thank you ATB Software for a dependable, robust retail POS system!',
  ],
  'Custom Software & ERP': [
    'ATB Software delivered a custom software solution tailored specifically to our business workflows. The Pune team demonstrated deep technical expertise, clear milestones, and delivered a scalable system that saved us countless hours. Excellent custom software partner!',
    'Exceptional custom software development! ATB Software took the time to understand our complex operational requirements and built an intuitive, role-based dashboard. Dependable, honest, and high-quality team.',
  ],
  'E-Commerce Solutions': [
    'ATB Software developed our online e-commerce store with smooth UPI and card payment gateway integration, automated GST invoicing, and real-time inventory management. Our customers love the seamless checkout experience!',
    'Great experience working with ATB Software for our e-commerce platform. The store is fast, mobile-responsive, and easy for us to manage from the backend. Superb execution and support from the Pune team.',
  ],
};

const CATEGORIES = Object.keys(REVIEW_TEMPLATES);

export default function Review() {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [draftIndex, setDraftIndex] = useState(0);
  const [reviewText, setReviewText] = useState(REVIEW_TEMPLATES[CATEGORIES[0]][0]);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  // Update review text when category or draft index changes
  const handleCategorySelect = (cat) => {
    setCategory(cat);
    setDraftIndex(0);
    setReviewText(REVIEW_TEMPLATES[cat][0]);
    setCopied(false);
  };

  const handleShuffle = () => {
    const drafts = REVIEW_TEMPLATES[category];
    const nextIdx = (draftIndex + 1) % drafts.length;
    setDraftIndex(nextIdx);
    setReviewText(drafts[nextIdx]);
    setCopied(false);
  };

  const copyToClipboard = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (e) {
        console.warn('Clipboard API failed, trying fallback', e);
      }
    }
    // Fallback for older browsers or non-secure contexts
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      textarea.style.top = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(textarea);
      return successful;
    } catch (err) {
      console.error('Fallback copy failed', err);
      return false;
    }
  };

  const handleCopyAndOpen = async () => {
    const success = await copyToClipboard(reviewText);
    if (success) {
      setCopied(true);
      setCopyError(false);
    } else {
      setCopyError(true);
    }

    // Open Google Review in new window/tab
    setTimeout(() => {
      window.open(GOOGLE_REVIEW_URL, '_blank', 'noopener,noreferrer');
    }, 250);
  };

  return (
    <>
      <PageHero
        eyebrow="Google Review"
        title={
          <>
            Review us on <span className="grad">Google</span>
          </>
        }
        text="Thank you for partnering with ATB Software. Your feedback helps other businesses in Pune and across India choose trusted IT and software services."
      />

      <section className="section">
        <div className="container">
          <div className="review-bridge-wrap">
            <Reveal className="panel review-card">
              {/* Google Badge & Stars Header */}
              <div className="review-badge-header">
                <div className="google-chip">
                  <Icon name="google" size={22} />
                  <span>Google Reviews</span>
                </div>
                <div className="star-rating" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="star-icon">
                      <Icon name="star" size={20} />
                    </span>
                  ))}
                  <strong className="star-score">5.0 / 5.0</strong>
                </div>
              </div>

              <div className="review-intro">
                <h2>Quick 1-Click Review for ATB Software</h2>
                <p>
                  To make sharing your review effortless, we've pre-drafted an SEO-optimized review highlighting our work.
                  Select your service below, feel free to edit any text, and click the button to copy and open Google Reviews!
                </p>
              </div>

              {/* Service Categories */}
              <div className="review-pills-wrap">
                <span className="review-pills-label">Select service received:</span>
                <div className="pills" role="tablist">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={category === cat}
                      className={`pill ${category === cat ? 'is-on' : ''}`}
                      onClick={() => handleCategorySelect(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Editable Draft Review Box */}
              <div className="review-draft-container">
                <div className="review-draft-head">
                  <span className="review-draft-tag">
                    <Icon name="spark" size={16} /> Pre-written SEO Draft
                  </span>
                  <button
                    type="button"
                    className="btn btn--outline btn--sm review-shuffle-btn"
                    onClick={handleShuffle}
                    title="Switch to another draft template"
                  >
                    <Icon name="refresh" size={15} /> Switch Draft
                  </button>
                </div>

                <div className="review-textarea-wrapper">
                  <textarea
                    id="review-text-input"
                    className="review-textarea"
                    rows={5}
                    value={reviewText}
                    onChange={(e) => {
                      setReviewText(e.target.value);
                      setCopied(false);
                    }}
                    placeholder="Write your review here..."
                    aria-label="Review draft text"
                  />
                  <div className="review-char-count">{reviewText.length} characters</div>
                </div>
              </div>

              {/* Success / Alert Banner */}
              {copied && (
                <div className="review-copied-alert" role="status" aria-live="polite">
                  <span className="alert-check">
                    <Icon name="check" size={18} strokeWidth={2.4} />
                  </span>
                  <span>
                    <strong>Review draft copied to clipboard!</strong> Opening Google Reviews now. Just select 5 stars and paste (Ctrl+V)!
                  </span>
                </div>
              )}

              {copyError && (
                <div className="review-error-alert" role="alert">
                  Could not copy automatically. Please select the text above, copy with Ctrl+C, then click "Open Google Reviews".
                </div>
              )}

              {/* Main Prominent Button */}
              <div className="review-action-area">
                <button
                  type="button"
                  className="btn btn--primary btn--lg btn--copy-review"
                  onClick={handleCopyAndOpen}
                >
                  <Icon name="google" size={24} />
                  <span>Copy Review &amp; Open Google</span>
                  <Icon name={copied ? 'check' : 'copy'} size={20} />
                </button>

                <p className="review-fallback-note">
                  Pop-up blocked?{' '}
                  <a
                    href={GOOGLE_REVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-arrow"
                  >
                    Open Google Reviews directly <Icon name="external" size={16} />
                  </a>
                </p>
              </div>

              {/* Step-by-step Visual Instruction */}
              <div className="review-steps">
                <div className="step-card">
                  <div className="step-number">1</div>
                  <h4>Copy Draft</h4>
                  <p>Click "Copy Review &amp; Open Google" to copy your draft text.</p>
                </div>
                <div className="step-card">
                  <div className="step-number">2</div>
                  <h4>Choose 5 Stars</h4>
                  <p>Give ATB Software 5 stars on Google Reviews.</p>
                </div>
                <div className="step-card">
                  <div className="step-number">3</div>
                  <h4>Paste &amp; Submit</h4>
                  <p>Paste your copied text (Ctrl+V or Long-press) and click Post!</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}


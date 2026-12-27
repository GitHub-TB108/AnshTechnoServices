import { useEffect, useMemo, useState } from 'react';
import Icon from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import { products as defaultProducts } from '../data/site.js';

const APPS_KEY = 'atb_admin_apps_v1';
const CREDS_KEY = 'atb_admin_creds_v1';
const PRICING_KEY = 'atb_admin_pricing_v1';

const defaultPricing = [
  {
    slug: 'atb-bill',
    name: 'ATBBill POS',
    segment: 'Retail & D2C',
    target: 'Kirana, medical, supermarket, hardware',
    monthly: { starter: '₹499/mo', growth: '₹999/mo', enterprise: '₹1,999/mo' },
    annual: { starter: '₹4,999/yr', growth: '₹9,999/yr', enterprise: '₹19,999/yr' },
    oneTime: '₹12,000 – ₹18,000 (+ ₹3,000/yr AMC)',
    starterNote: '1 counter, GST thermal bills, barcode & daily report',
    growthNote: 'Up to 3 counters, batch/expiry alerts, WhatsApp bills',
    enterpriseNote: 'Unlimited branches, central stock & user roles',
  },
  {
    slug: 'atb-ecommerce-lite',
    name: 'E-commerce Lite',
    segment: 'Retail & D2C',
    target: 'Boutiques, bakeries, local D2C brands',
    monthly: { starter: '₹999/mo', growth: '₹1,999/mo', enterprise: '₹3,499/mo' },
    annual: { starter: '₹9,999/yr', growth: '₹19,999/yr', enterprise: '₹34,999/yr' },
    oneTime: '₹15,000 – ₹28,000 (Complete launch)',
    starterNote: 'Up to 200 products, 0% commission, UPI/cards',
    growthNote: 'Unlimited products, courier sync & WhatsApp alerts',
    enterpriseNote: 'POS inventory sync & custom storefront design',
  },
  {
    slug: 'atb-jewel',
    name: 'ATBJewel',
    segment: 'Retail & D2C',
    target: 'Sarafa & local jewellers',
    monthly: { starter: '₹1,199/mo', growth: '₹1,999/mo', enterprise: '₹3,999/mo' },
    annual: { starter: '₹11,999/yr', growth: '₹19,999/yr', enterprise: '₹39,999/yr' },
    oneTime: '₹22,000 – ₹35,000 (+ ₹5,000/yr AMC)',
    starterNote: 'Live gold/silver rates, making charges & GST bill',
    growthNote: 'HUID/hallmark tags, old-gold exchange & karigar ledger',
    enterpriseNote: 'Multi-showroom sync & gold scheme/kitty module',
  },
  {
    slug: 'atb-care',
    name: 'ATBCare',
    segment: 'Healthcare, Education & Hospitality',
    target: 'Clinics, dental, pathology, hospitals',
    monthly: { starter: '₹999/mo', growth: '₹2,499/mo', enterprise: '₹4,999/mo' },
    annual: { starter: '₹9,999/yr', growth: '₹24,999/yr', enterprise: '₹49,999/yr' },
    oneTime: '₹25,000 – ₹55,000 (+ ₹6,000/yr AMC)',
    starterNote: '1–2 doctors, online booking & OPD token queue',
    growthNote: 'Up to 6 doctors, lab/pharmacy billing & WhatsApp reminders',
    enterpriseNote: 'Full hospital IPD/OPD, TPA & multi-clinic',
  },
  {
    slug: 'atb-campus',
    name: 'ATBCampus',
    segment: 'Healthcare, Education & Hospitality',
    target: 'Schools, coaching classes, colleges',
    monthly: { starter: '₹1,499/mo', growth: '₹2,999/mo', enterprise: '₹5,499/mo' },
    annual: { starter: '₹14,999/yr', growth: '₹29,999/yr', enterprise: '₹54,999/yr' },
    oneTime: '₹30,000 – ₹65,000 (+ ₹8,000/yr AMC)',
    starterNote: 'Up to 300 students (or ₹60/student/yr), attendance & fees',
    growthNote: 'Up to 1,000 students, timetable, results & parent app',
    enterpriseNote: 'Multi-campus, bus GPS & online fee gateway',
  },
  {
    slug: 'atb-drive',
    name: 'ATBDrive',
    segment: 'Healthcare, Education & Hospitality',
    target: 'Motor driving schools',
    monthly: { starter: '₹599/mo', growth: '₹1,199/mo', enterprise: '₹2,199/mo' },
    annual: { starter: '₹5,999/yr', growth: '₹11,999/yr', enterprise: '₹21,999/yr' },
    oneTime: '₹12,000 – ₹18,000 (+ ₹3,500/yr AMC)',
    starterNote: 'Up to 50 learners, batch slots & fee reminders',
    growthNote: 'Unlimited learners, instructor slots & RTO/LLR tracking',
    enterpriseNote: 'Multi-branch & automated WhatsApp alerts',
  },
  {
    slug: 'atb-stay',
    name: 'ATBStay',
    segment: 'Healthcare, Education & Hospitality',
    target: 'Hotels, lodges, family restaurants',
    monthly: { starter: '₹999/mo', growth: '₹1,999/mo', enterprise: '₹3,999/mo' },
    annual: { starter: '₹9,999/yr', growth: '₹19,999/yr', enterprise: '₹39,999/yr' },
    oneTime: '₹22,000 – ₹45,000 (+ ₹6,000/yr AMC)',
    starterNote: 'Up to 15 rooms OR restaurant table + KOT billing',
    growthNote: 'Up to 40 rooms, KOT/KDS & direct booking widget',
    enterpriseNote: 'OTA channel sync & multi-property',
  },
  {
    slug: 'atb-erp',
    name: 'ATB ERP',
    segment: 'Trade, MIDC & Fleet',
    target: 'MIDC units, distributors, traders',
    monthly: { starter: '₹2,499/mo', growth: '₹4,999/mo', enterprise: '₹9,999+/mo' },
    annual: { starter: '₹24,999/yr', growth: '₹49,999/yr', enterprise: '₹99,999+/yr' },
    oneTime: '₹55,000 – ₹1,25,000 (Based on modules)',
    starterNote: 'Up to 5 users, accounts, GST, inventory & POs',
    growthNote: 'Up to 15 users, BOM/production, HR/payroll & multi-godown',
    enterpriseNote: 'Unlimited users, Tally/API sync & custom reports',
  },
  {
    slug: 'cane-tracker',
    name: 'CaneTracker Fleet',
    segment: 'Trade, MIDC & Fleet',
    target: 'Sugar mills & cane transporters',
    monthly: { starter: '₹1,999/mo', growth: '₹3,999/mo', enterprise: '₹7,999+/mo' },
    annual: { starter: '₹19,999/yr', growth: '₹39,999/yr', enterprise: '₹79,999+/yr' },
    oneTime: '₹45,000 – ₹95,000 (+ per-vehicle GPS data)',
    starterNote: 'Up to 10 trucks (~₹199/vehicle), live GPS & trip logs',
    growthNote: 'Up to 30 trucks, weighbridge slips, tonnage & fuel logs',
    enterpriseNote: '50+ trucks, mill ERP sync & transporter billing',
  },
  {
    slug: 'atb-mill',
    name: 'ATBMill & Trade',
    segment: 'Trade, MIDC & Fleet',
    target: 'Market Yard wholesalers, dal/agro mills',
    monthly: { starter: '₹1,799/mo', growth: '₹3,499/mo', enterprise: '₹6,999+/mo' },
    annual: { starter: '₹17,999/yr', growth: '₹34,999/yr', enterprise: '₹69,999+/yr' },
    oneTime: '₹35,000 – ₹65,000 (+ ₹8,000/yr AMC)',
    starterNote: 'Purchase/sales ledger, stock & dispatch',
    growthNote: 'Production yield, party udhari & E-Way bills',
    enterpriseNote: 'Multi-plant & weighbridge hardware integration',
  },
];

const emptyCred = { appSlug: '', role: 'Admin', loginUrl: '', username: '', password: '', notes: '' };
const emptyApp = { slug: '', name: '', category: 'Trade', status: 'Live Demo', url: '', blurb: '' };

function loadJson(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function Admin() {
  const [authStatus, setAuthStatus] = useState('checking'); // checking | locked | authenticated
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [apps, setApps] = useState(() => loadJson(APPS_KEY, defaultProducts));
  const [creds, setCreds] = useState(() => loadJson(CREDS_KEY, []));
  const [pricing, setPricing] = useState(() => loadJson(PRICING_KEY, defaultPricing));

  const [tab, setTab] = useState('pricing'); // pricing | apps | creds | backup
  const [billing, setBilling] = useState('monthly'); // monthly | annual
  const [query, setQuery] = useState('');
  const [selectedApp, setSelectedApp] = useState('all');
  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [copiedId, setCopiedId] = useState('');

  const [editingPriceSlug, setEditingPriceSlug] = useState(null);
  const [priceDraft, setPriceDraft] = useState(null);

  const [credForm, setCredForm] = useState({ ...emptyCred, appSlug: defaultProducts[0]?.slug || '' });
  const [editingCredId, setEditingCredId] = useState(null);

  const [appForm, setAppForm] = useState(emptyApp);
  const [showAppForm, setShowAppForm] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/admin-auth', { credentials: 'include' })
      .then((r) => r.json())
      .then((d) => {
        if (active) setAuthStatus(d.authenticated ? 'authenticated' : 'locked');
      })
      .catch(() => {
        if (active) setAuthStatus('locked');
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(APPS_KEY, JSON.stringify(apps));
    } catch {
      // ignore
    }
  }, [apps]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CREDS_KEY, JSON.stringify(creds));
    } catch {
      // ignore
    }
  }, [creds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PRICING_KEY, JSON.stringify(pricing));
    } catch {
      // ignore
    }
  }, [pricing]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!password) return;
    setAuthBusy(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.authenticated) {
        setAuthError(data.error || 'Invalid password.');
      } else {
        setPassword('');
        setAuthStatus('authenticated');
      }
    } catch {
      setAuthError('Unable to reach authentication server.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin-auth', { method: 'DELETE', credentials: 'include' }).catch(() => {});
    setAuthStatus('locked');
  };

  const copyText = async (id, text) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(''), 1600);
    } catch {
      // ignore
    }
  };

  const filteredPricing = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pricing.filter((p) => {
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.segment.toLowerCase().includes(q) ||
        p.target.toLowerCase().includes(q)
      );
    });
  }, [pricing, query]);

  const filteredApps = useMemo(() => {
    const q = query.trim().toLowerCase();
    return apps.filter((a) => {
      if (!q) return true;
      return (
        a.name.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        (a.url || '').toLowerCase().includes(q)
      );
    });
  }, [apps, query]);

  const filteredCreds = useMemo(() => {
    const q = query.trim().toLowerCase();
    return creds.filter((c) => {
      if (selectedApp !== 'all' && c.appSlug !== selectedApp) return false;
      if (!q) return true;
      const appName = apps.find((a) => a.slug === c.appSlug)?.name || '';
      return (
        appName.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q) ||
        c.username.toLowerCase().includes(q) ||
        (c.notes || '').toLowerCase().includes(q)
      );
    });
  }, [creds, selectedApp, query, apps]);

  const savePriceEdit = (e) => {
    e.preventDefault();
    if (!priceDraft) return;
    setPricing((prev) => prev.map((p) => (p.slug === editingPriceSlug ? priceDraft : p)));
    setEditingPriceSlug(null);
    setPriceDraft(null);
  };

  const copyQuote = (p) => {
    const rates = billing === 'monthly' ? p.monthly : p.annual;
    const text = [
      `*${p.name} – Pune Pricing* (${billing === 'monthly' ? 'Monthly' : 'Annual · 2 Months Free'})`,
      `• Starter: ${rates.starter} — ${p.starterNote}`,
      `• Growth: ${rates.growth} — ${p.growthNote}`,
      `• Multi-Branch / Enterprise: ${rates.enterprise} — ${p.enterpriseNote}`,
      `• One-Time Setup Option: ${p.oneTime}`,
    ].join('\n');
    copyText(`quote-${p.slug}`, text);
  };

  const saveCred = (e) => {
    e.preventDefault();
    if (!credForm.appSlug || !credForm.username.trim()) return;
    if (editingCredId) {
      setCreds((prev) => prev.map((c) => (c.id === editingCredId ? { ...credForm, id: editingCredId } : c)));
      setEditingCredId(null);
    } else {
      setCreds((prev) => [{ ...credForm, id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}` }, ...prev]);
    }
    setCredForm({ ...emptyCred, appSlug: credForm.appSlug });
  };

  const editCred = (c) => {
    setEditingCredId(c.id);
    setCredForm({
      appSlug: c.appSlug,
      role: c.role,
      loginUrl: c.loginUrl || '',
      username: c.username,
      password: c.password,
      notes: c.notes || '',
    });
    setTab('creds');
  };

  const deleteCred = (id) => {
    setCreds((prev) => prev.filter((c) => c.id !== id));
  };

  const saveApp = (e) => {
    e.preventDefault();
    if (!appForm.name.trim()) return;
    const slug = appForm.slug.trim() || appForm.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const existing = apps.find((a) => a.slug === slug);
    if (existing) {
      setApps((prev) => prev.map((a) => (a.slug === slug ? { ...a, ...appForm, slug } : a)));
    } else {
      setApps((prev) => [{ ...appForm, slug, hue: 220, icon: 'layers', features: [] }, ...prev]);
    }
    setAppForm(emptyApp);
    setShowAppForm(false);
  };

  const toggleAppStatus = (slug) => {
    setApps((prev) =>
      prev.map((a) =>
        a.slug === slug ? { ...a, status: a.status === 'Live Demo' ? 'Work in progress' : 'Live Demo' } : a
      )
    );
  };

  const syncDefaults = () => {
    setApps((prev) => {
      const bySlug = new Map(prev.map((a) => [a.slug, a]));
      defaultProducts.forEach((p) => {
        if (!bySlug.has(p.slug)) bySlug.set(p.slug, p);
      });
      return Array.from(bySlug.values());
    });
  };

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify({ apps, creds, pricing, exportedAt: new Date().toISOString() }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'atb-admin-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (Array.isArray(parsed.apps)) setApps(parsed.apps);
        if (Array.isArray(parsed.creds)) setCreds(parsed.creds);
        if (Array.isArray(parsed.pricing)) setPricing(parsed.pricing);
      } catch {
        // ignore
      }
    };
    reader.readAsText(file);
  };

  if (authStatus !== 'authenticated') {
    return (
      <>
        <PageHero
          eyebrow="Internal Admin"
          title={<>ATB Software <span className="grad">Admin Portal</span></>}
          text="Sign in to access Pune product pricing, application management, and the credentials vault."
        />
        <section className="section">
          <div className="container" style={{ maxWidth: 460 }}>
            <div className="panel">
              {authStatus === 'checking' ? (
                <p style={{ margin: 0, textAlign: 'center', color: 'var(--muted)' }}>Verifying session…</p>
              ) : (
                <form className="form" onSubmit={handleLogin}>
                  <div className="field">
                    <label htmlFor="admin-password">Admin Password</label>
                    <input
                      id="admin-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter admin password…"
                      autoComplete="current-password"
                      autoFocus
                      required
                    />
                    {authError && <p className="field__err">{authError}</p>}
                  </div>
                  <button type="submit" className="btn btn--primary" disabled={authBusy}>
                    <Icon name="lock" size={18} /> {authBusy ? 'Signing in…' : 'Sign in'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Internal Admin"
        title={<>Pricing, Apps &amp; <span className="grad">Credentials</span></>}
        text="Internal Pune pricing structure, live product directory, and local credentials vault."
      />

      <section className="section">
        <div className="container">
          <div className="admin__bar">
            <div className="filters" style={{ marginBottom: 0 }}>
              <button type="button" className={`filter ${tab === 'pricing' ? 'is-on' : ''}`} onClick={() => setTab('pricing')}>
                Pricing ({pricing.length})
              </button>
              <button type="button" className={`filter ${tab === 'apps' ? 'is-on' : ''}`} onClick={() => setTab('apps')}>
                Applications ({apps.length})
              </button>
              <button type="button" className={`filter ${tab === 'creds' ? 'is-on' : ''}`} onClick={() => setTab('creds')}>
                Credentials ({creds.length})
              </button>
              <button type="button" className={`filter ${tab === 'backup' ? 'is-on' : ''}`} onClick={() => setTab('backup')}>
                Backup
              </button>
            </div>
            <div className="admin__actions">
              <input
                type="search"
                className="admin__search"
                placeholder="Search pricing, apps or credentials…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search admin"
              />
              <button type="button" className="btn btn--ghost btn--sm" onClick={handleLogout}>
                <Icon name="lock" size={16} /> Sign out
              </button>
            </div>
          </div>

          {tab === 'pricing' && (
            <div className="admin__section">
              <div className="admin__head">
                <div>
                  <h2>Pune Market Pricing Structure</h2>
                  <p style={{ margin: '0.25rem 0 0', color: 'var(--muted)', fontSize: '0.92rem' }}>
                    Annual billing includes 2 months free. Waive ₹2,000–₹5,000 onboarding on annual plans.
                  </p>
                </div>
                <div className="admin__head-btns">
                  <button
                    type="button"
                    className={`filter ${billing === 'monthly' ? 'is-on' : ''}`}
                    onClick={() => setBilling('monthly')}
                  >
                    Monthly
                  </button>
                  <button
                    type="button"
                    className={`filter ${billing === 'annual' ? 'is-on' : ''}`}
                    onClick={() => setBilling('annual')}
                  >
                    Annual (2 Mo Free)
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => setPricing(defaultPricing)}
                  >
                    <Icon name="refresh" size={16} /> Reset defaults
                  </button>
                </div>
              </div>

              {editingPriceSlug && priceDraft && (
                <form className="panel admin__form" onSubmit={savePriceEdit}>
                  <h3>Edit Pricing: {priceDraft.name}</h3>
                  <div className="form__row">
                    <div className="field">
                      <label>Starter ({billing})</label>
                      <input
                        value={priceDraft[billing].starter}
                        onChange={(e) =>
                          setPriceDraft({
                            ...priceDraft,
                            [billing]: { ...priceDraft[billing], starter: e.target.value },
                          })
                        }
                      />
                    </div>
                    <div className="field">
                      <label>Growth ({billing})</label>
                      <input
                        value={priceDraft[billing].growth}
                        onChange={(e) =>
                          setPriceDraft({
                            ...priceDraft,
                            [billing]: { ...priceDraft[billing], growth: e.target.value },
                          })
                        }
                      />
                    </div>
                    <div className="field">
                      <label>Enterprise ({billing})</label>
                      <input
                        value={priceDraft[billing].enterprise}
                        onChange={(e) =>
                          setPriceDraft({
                            ...priceDraft,
                            [billing]: { ...priceDraft[billing], enterprise: e.target.value },
                          })
                        }
                      />
                    </div>
                  </div>
                  <div className="form__row" style={{ marginTop: '0.8rem' }}>
                    <div className="field">
                      <label>One-Time Setup Option</label>
                      <input
                        value={priceDraft.oneTime}
                        onChange={(e) => setPriceDraft({ ...priceDraft, oneTime: e.target.value })}
                      />
                    </div>
                    <div className="field">
                      <label>Target Customers</label>
                      <input
                        value={priceDraft.target}
                        onChange={(e) => setPriceDraft({ ...priceDraft, target: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="admin__head-btns" style={{ marginTop: '1rem' }}>
                    <button type="submit" className="btn btn--primary btn--sm">Save pricing</button>
                    <button
                      type="button"
                      className="btn btn--ghost btn--sm"
                      onClick={() => {
                        setEditingPriceSlug(null);
                        setPriceDraft(null);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid--2">
                {filteredPricing.map((p) => {
                  const rates = billing === 'monthly' ? p.monthly : p.annual;
                  return (
                    <article className="card admin__card" key={p.slug}>
                      <div className="admin__card-top">
                        <span className="tag" style={{ marginBottom: 0 }}>{p.segment}</span>
                        <span className="admin__role">{p.target}</span>
                      </div>
                      <h3>{p.name}</h3>
                      <div className="admin__tiers">
                        <div className="admin__tier">
                          <div>
                            <strong>Starter</strong>
                            <small>{p.starterNote}</small>
                          </div>
                          <span className="admin__price">{rates.starter}</span>
                        </div>
                        <div className="admin__tier admin__tier--pop">
                          <div>
                            <strong>Growth / Pro</strong>
                            <small>{p.growthNote}</small>
                          </div>
                          <span className="admin__price">{rates.growth}</span>
                        </div>
                        <div className="admin__tier">
                          <div>
                            <strong>Multi-Branch / Enterprise</strong>
                            <small>{p.enterpriseNote}</small>
                          </div>
                          <span className="admin__price">{rates.enterprise}</span>
                        </div>
                      </div>
                      <p className="admin__onetime">
                        <strong>One-Time Setup:</strong> {p.oneTime}
                      </p>
                      <div className="admin__card-foot">
                        <button
                          type="button"
                          className="btn btn--ghost btn--sm"
                          onClick={() => copyQuote(p)}
                        >
                          <Icon name={copiedId === `quote-${p.slug}` ? 'check' : 'copy'} size={15} />
                          {copiedId === `quote-${p.slug}` ? 'Copied quote' : 'Copy quote'}
                        </button>
                        <button
                          type="button"
                          className="btn btn--primary btn--sm"
                          onClick={() => {
                            setEditingPriceSlug(p.slug);
                            setPriceDraft(JSON.parse(JSON.stringify(p)));
                          }}
                        >
                          Edit rates
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'apps' && (
            <div className="admin__section">
              <div className="admin__head">
                <h2>All Applications</h2>
                <div className="admin__head-btns">
                  <button type="button" className="btn btn--ghost btn--sm" onClick={syncDefaults}>
                    <Icon name="refresh" size={16} /> Sync catalog
                  </button>
                  <button type="button" className="btn btn--primary btn--sm" onClick={() => setShowAppForm((v) => !v)}>
                    <Icon name="plus" size={16} /> {showAppForm ? 'Close' : 'Add app'}
                  </button>
                </div>
              </div>

              {showAppForm && (
                <form className="panel admin__form" onSubmit={saveApp}>
                  <div className="form__row">
                    <div className="field">
                      <label htmlFor="app-name">Application name *</label>
                      <input
                        id="app-name"
                        value={appForm.name}
                        onChange={(e) => setAppForm({ ...appForm, name: e.target.value })}
                        placeholder="e.g. ATBCare"
                        required
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="app-cat">Category</label>
                      <input
                        id="app-cat"
                        value={appForm.category}
                        onChange={(e) => setAppForm({ ...appForm, category: e.target.value })}
                        placeholder="e.g. Healthcare"
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="app-url">Live URL</label>
                      <input
                        id="app-url"
                        type="url"
                        value={appForm.url}
                        onChange={(e) => setAppForm({ ...appForm, url: e.target.value })}
                        placeholder="https://care.atbsoftware.in"
                      />
                    </div>
                  </div>
                  <div className="field" style={{ marginTop: '0.8rem' }}>
                    <label htmlFor="app-blurb">Description</label>
                    <input
                      id="app-blurb"
                      value={appForm.blurb}
                      onChange={(e) => setAppForm({ ...appForm, blurb: e.target.value })}
                      placeholder="Short summary of the application"
                    />
                  </div>
                  <div style={{ marginTop: '1rem' }}>
                    <button type="submit" className="btn btn--primary btn--sm">Save application</button>
                  </div>
                </form>
              )}

              <div className="grid grid--3">
                {filteredApps.map((app) => {
                  const appCredCount = creds.filter((c) => c.appSlug === app.slug).length;
                  return (
                    <article className="card admin__card" key={app.slug}>
                      <div className="admin__card-top">
                        <span className="tag" style={{ marginBottom: 0 }}>{app.category}</span>
                        <button
                          type="button"
                          className={`admin__status ${app.status === 'Live Demo' ? 'is-live' : ''}`}
                          onClick={() => toggleAppStatus(app.slug)}
                          title="Click to toggle status"
                        >
                          {app.status || 'Work in progress'}
                        </button>
                      </div>
                      <h3>{app.name}</h3>
                      <p>{app.blurb}</p>
                      {app.url && (
                        <p className="admin__url">
                          <a href={app.url} target="_blank" rel="noopener noreferrer">{app.url}</a>
                        </p>
                      )}
                      <div className="admin__card-foot">
                        {app.url && (
                          <button
                            type="button"
                            className="btn btn--ghost btn--sm"
                            onClick={() => copyText(`url-${app.slug}`, app.url)}
                          >
                            <Icon name={copiedId === `url-${app.slug}` ? 'check' : 'copy'} size={15} />
                            {copiedId === `url-${app.slug}` ? 'Copied' : 'Copy URL'}
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn btn--primary btn--sm"
                          onClick={() => {
                            setSelectedApp(app.slug);
                            setCredForm((f) => ({ ...f, appSlug: app.slug, loginUrl: app.url || '' }));
                            setTab('creds');
                          }}
                        >
                          Credentials ({appCredCount})
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'creds' && (
            <div className="admin__section">
              <form className="panel admin__form" onSubmit={saveCred}>
                <h3>{editingCredId ? 'Edit Credential' : 'Add Product Credential'}</h3>
                <div className="form__row">
                  <div className="field">
                    <label htmlFor="cred-app">Product *</label>
                    <select
                      id="cred-app"
                      value={credForm.appSlug}
                      onChange={(e) => {
                        const slug = e.target.value;
                        const matched = apps.find((a) => a.slug === slug);
                        setCredForm({ ...credForm, appSlug: slug, loginUrl: credForm.loginUrl || matched?.url || '' });
                      }}
                    >
                      {apps.map((a) => (
                        <option key={a.slug} value={a.slug}>{a.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="cred-role">Role / Environment</label>
                    <input
                      id="cred-role"
                      value={credForm.role}
                      onChange={(e) => setCredForm({ ...credForm, role: e.target.value })}
                      placeholder="e.g. Super Admin, Demo Cashier, Doctor"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="cred-url">Login URL</label>
                    <input
                      id="cred-url"
                      type="url"
                      value={credForm.loginUrl}
                      onChange={(e) => setCredForm({ ...credForm, loginUrl: e.target.value })}
                      placeholder="https://..."
                    />
                  </div>
                </div>
                <div className="form__row" style={{ marginTop: '0.8rem' }}>
                  <div className="field">
                    <label htmlFor="cred-user">Username / Email *</label>
                    <input
                      id="cred-user"
                      value={credForm.username}
                      onChange={(e) => setCredForm({ ...credForm, username: e.target.value })}
                      placeholder="admin@atbsoftware.in"
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="cred-pass">Password / Key</label>
                    <input
                      id="cred-pass"
                      type="text"
                      value={credForm.password}
                      onChange={(e) => setCredForm({ ...credForm, password: e.target.value })}
                      placeholder="Enter password or PIN"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="cred-notes">Notes</label>
                    <input
                      id="cred-notes"
                      value={credForm.notes}
                      onChange={(e) => setCredForm({ ...credForm, notes: e.target.value })}
                      placeholder="Branch, tenant ID, or remarks"
                    />
                  </div>
                </div>
                <div className="admin__head-btns" style={{ marginTop: '1rem' }}>
                  <button type="submit" className="btn btn--primary btn--sm">
                    {editingCredId ? 'Update credential' : 'Save credential'}
                  </button>
                  {editingCredId && (
                    <button
                      type="button"
                      className="btn btn--ghost btn--sm"
                      onClick={() => {
                        setEditingCredId(null);
                        setCredForm({ ...emptyCred, appSlug: apps[0]?.slug || '' });
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              <div className="admin__head" style={{ marginTop: '2rem' }}>
                <h2>Saved Credentials</h2>
                <select
                  className="admin__select"
                  value={selectedApp}
                  onChange={(e) => setSelectedApp(e.target.value)}
                  aria-label="Filter credentials by product"
                >
                  <option value="all">All products</option>
                  {apps.map((a) => (
                    <option key={a.slug} value={a.slug}>{a.name}</option>
                  ))}
                </select>
              </div>

              {filteredCreds.length === 0 ? (
                <div className="panel center">
                  <p style={{ margin: 0, color: 'var(--muted)' }}>
                    No credentials saved yet for this filter. Use the form above to store product logins safely in this browser.
                  </p>
                </div>
              ) : (
                <div className="grid grid--2">
                  {filteredCreds.map((c) => {
                    const app = apps.find((a) => a.slug === c.appSlug);
                    const shown = Boolean(visiblePasswords[c.id]);
                    return (
                      <article className="card admin__card" key={c.id}>
                        <div className="admin__card-top">
                          <span className="tag" style={{ marginBottom: 0 }}>{app?.name || c.appSlug}</span>
                          <span className="admin__role">{c.role || 'Admin'}</span>
                        </div>
                        <div className="admin__cred-rows">
                          <div className="admin__cred-row">
                            <span>User:</span>
                            <code>{c.username}</code>
                            <button type="button" className="admin__ico-btn" onClick={() => copyText(`u-${c.id}`, c.username)} title="Copy username">
                              <Icon name={copiedId === `u-${c.id}` ? 'check' : 'copy'} size={15} />
                            </button>
                          </div>
                          <div className="admin__cred-row">
                            <span>Pass:</span>
                            <code>{shown ? c.password || '—' : c.password ? '••••••••' : '—'}</code>
                            {c.password && (
                              <>
                                <button
                                  type="button"
                                  className="admin__ico-btn"
                                  onClick={() => setVisiblePasswords((v) => ({ ...v, [c.id]: !v[c.id] }))}
                                  title={shown ? 'Hide password' : 'Show password'}
                                >
                                  <Icon name={shown ? 'eyeOff' : 'eye'} size={15} />
                                </button>
                                <button type="button" className="admin__ico-btn" onClick={() => copyText(`p-${c.id}`, c.password)} title="Copy password">
                                  <Icon name={copiedId === `p-${c.id}` ? 'check' : 'copy'} size={15} />
                                </button>
                              </>
                            )}
                          </div>
                          {c.loginUrl && (
                            <div className="admin__cred-row">
                              <span>URL:</span>
                              <a href={c.loginUrl} target="_blank" rel="noopener noreferrer">{c.loginUrl}</a>
                            </div>
                          )}
                          {c.notes && <p className="admin__notes">{c.notes}</p>}
                        </div>
                        <div className="admin__card-foot">
                          <button type="button" className="btn btn--ghost btn--sm" onClick={() => editCred(c)}>Edit</button>
                          <button type="button" className="btn btn--ghost btn--sm" onClick={() => deleteCred(c.id)}>
                            <Icon name="trash" size={15} /> Delete
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {tab === 'backup' && (
            <div className="panel">
              <h3>Export &amp; Import Backup</h3>
              <p style={{ color: 'var(--muted)' }}>
                Admin authentication is verified server-side via <code>/api/admin-auth</code> with an <code>HttpOnly</code> cookie.
                Custom pricing edits, app notes, and product credentials are stored locally in this browser.
              </p>
              <div className="admin__head-btns">
                <button type="button" className="btn btn--primary btn--sm" onClick={exportBackup}>
                  Export JSON
                </button>
                <label className="btn btn--ghost btn--sm" style={{ cursor: 'pointer' }}>
                  Import JSON
                  <input type="file" accept="application/json" onChange={importBackup} hidden />
                </label>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

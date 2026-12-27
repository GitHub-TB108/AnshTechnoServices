import { useEffect, useMemo, useState } from 'react';
import Icon from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import { products as defaultProducts } from '../data/site.js';

const APPS_KEY = 'atb_admin_apps_v1';
const CREDS_KEY = 'atb_admin_creds_v1';
const PIN_KEY = 'atb_admin_pin_v1';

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
  const [apps, setApps] = useState(() => loadJson(APPS_KEY, defaultProducts));
  const [creds, setCreds] = useState(() => loadJson(CREDS_KEY, []));
  const [savedPin, setSavedPin] = useState(() => (typeof window !== 'undefined' ? window.localStorage.getItem(PIN_KEY) || '' : ''));
  const [unlocked, setUnlocked] = useState(() => (typeof window !== 'undefined' ? !window.localStorage.getItem(PIN_KEY) : true));
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [newPin, setNewPin] = useState('');

  const [tab, setTab] = useState('apps'); // apps | creds | backup
  const [query, setQuery] = useState('');
  const [selectedApp, setSelectedApp] = useState('all');
  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [copiedId, setCopiedId] = useState('');

  const [credForm, setCredForm] = useState({ ...emptyCred, appSlug: defaultProducts[0]?.slug || '' });
  const [editingCredId, setEditingCredId] = useState(null);

  const [appForm, setAppForm] = useState(emptyApp);
  const [showAppForm, setShowAppForm] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(APPS_KEY, JSON.stringify(apps));
    } catch {
      // ignore storage quota errors
    }
  }, [apps]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CREDS_KEY, JSON.stringify(creds));
    } catch {
      // ignore storage quota errors
    }
  }, [creds]);

  const copyText = async (id, text) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(''), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleUnlock = (e) => {
    e.preventDefault();
    if (pinInput === savedPin) {
      setUnlocked(true);
      setPinInput('');
      setPinError('');
    } else {
      setPinError('Incorrect PIN. Please try again.');
    }
  };

  const handleSetPin = (e) => {
    e.preventDefault();
    const clean = newPin.trim();
    if (!clean) {
      window.localStorage.removeItem(PIN_KEY);
      setSavedPin('');
      setNewPin('');
      return;
    }
    window.localStorage.setItem(PIN_KEY, clean);
    setSavedPin(clean);
    setNewPin('');
  };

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
    const blob = new Blob([JSON.stringify({ apps, creds, exportedAt: new Date().toISOString() }, null, 2)], {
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
      } catch {
        // ignore invalid json
      }
    };
    reader.readAsText(file);
  };

  if (!unlocked) {
    return (
      <>
        <PageHero
          eyebrow="Internal Admin"
          title={<>App &amp; Credentials <span className="grad">Vault</span></>}
          text="Enter your local vault PIN to manage applications and product credentials."
        />
        <section className="section">
          <div className="container" style={{ maxWidth: 460 }}>
            <div className="panel">
              <form className="form" onSubmit={handleUnlock}>
                <div className="field">
                  <label htmlFor="vault-pin">Vault PIN</label>
                  <input
                    id="vault-pin"
                    type="password"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="Enter PIN…"
                    autoFocus
                  />
                  {pinError && <p className="field__err">{pinError}</p>}
                </div>
                <button type="submit" className="btn btn--primary">
                  <Icon name="lock" size={18} /> Unlock Vault
                </button>
              </form>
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
        title={<>Applications &amp; <span className="grad">Credentials Manager</span></>}
        text="Manage all ATB Software products, live URLs, and demo/admin credentials locally in your browser."
      />

      <section className="section">
        <div className="container">
          <div className="admin__bar">
            <div className="filters" style={{ marginBottom: 0 }}>
              <button type="button" className={`filter ${tab === 'apps' ? 'is-on' : ''}`} onClick={() => setTab('apps')}>
                Applications ({apps.length})
              </button>
              <button type="button" className={`filter ${tab === 'creds' ? 'is-on' : ''}`} onClick={() => setTab('creds')}>
                Credentials ({creds.length})
              </button>
              <button type="button" className={`filter ${tab === 'backup' ? 'is-on' : ''}`} onClick={() => setTab('backup')}>
                Vault &amp; Backup
              </button>
            </div>
            <div className="admin__actions">
              <input
                type="search"
                className="admin__search"
                placeholder="Search apps or credentials…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search apps or credentials"
              />
              {savedPin && (
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => setUnlocked(false)}>
                  <Icon name="lock" size={16} /> Lock
                </button>
              )}
            </div>
          </div>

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
            <div className="grid grid--2">
              <div className="panel">
                <h3>Vault PIN Protection</h3>
                <p style={{ color: 'var(--muted)' }}>
                  Credentials are stored only in this browser&apos;s <code>localStorage</code> and never committed to GitHub.
                  {savedPin ? ' A Vault PIN is currently active.' : ' Set a PIN below to lock access on this device.'}
                </p>
                <form className="form" onSubmit={handleSetPin}>
                  <div className="field">
                    <label htmlFor="new-pin">{savedPin ? 'New PIN (leave blank to remove)' : 'Set Vault PIN'}</label>
                    <input
                      id="new-pin"
                      type="password"
                      value={newPin}
                      onChange={(e) => setNewPin(e.target.value)}
                      placeholder="Enter PIN…"
                    />
                  </div>
                  <button type="submit" className="btn btn--primary btn--sm">
                    <Icon name="lock" size={16} /> {savedPin ? 'Update / Clear PIN' : 'Enable PIN'}
                  </button>
                </form>
              </div>

              <div className="panel">
                <h3>Export &amp; Import Backup</h3>
                <p style={{ color: 'var(--muted)' }}>
                  Download a JSON backup of your applications and credentials, or restore from a saved file.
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
            </div>
          )}
        </div>
      </section>
    </>
  );
}

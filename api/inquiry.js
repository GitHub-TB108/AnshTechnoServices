// Vercel serverless function: POST /api/inquiry
// Sends the inquiry from SMTP_USER to MAIL_TO through Gmail SMTP (or any SMTP provider).
import nodemailer from 'nodemailer';

const MAX = { name: 100, email: 150, phone: 30, service: 120, budget: 60, message: 4000 };
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map(); // best-effort per-instance rate limit

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const clean = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max) : '');
const oneLine = (v) => v.replace(/[\r\n]+/g, ' ');

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 500) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return list.length > LIMIT;
}

let transporter;
function getTransporter() {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 465);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transporter;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const body = typeof req.body === 'string' ? safeParse(req.body) : req.body || {};

  // Honeypot: pretend success so bots learn nothing.
  if (clean(body.company, 50)) return res.status(200).json({ ok: true });

  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  if (rateLimited(ip)) return res.status(429).json({ error: 'Too many requests. Please try again in a few minutes.' });

  const d = {};
  for (const k of Object.keys(MAX)) d[k] = clean(body[k], MAX[k]);

  if (d.name.length < 2) return res.status(400).json({ error: 'Please enter your name.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) return res.status(400).json({ error: 'Please enter a valid email.' });
  if (d.message.length < 10) return res.status(400).json({ error: 'Please describe your project.' });
  if (!d.service) return res.status(400).json({ error: 'Please choose a service.' });

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.error('SMTP_USER / SMTP_PASS are not configured.');
    return res.status(500).json({ error: 'Email service is not configured. Please contact us directly.' });
  }

  const from = process.env.MAIL_FROM || process.env.SMTP_USER;
  const to = process.env.MAIL_TO || 'sambhaji.bahir@gmail.com';

  const rows = [
    ['Name', d.name],
    ['Email', d.email],
    ['Phone', d.phone || '—'],
    ['Service', d.service],
    ['Budget', d.budget || '—'],
  ];

  const html = `
  <div style="font-family:Segoe UI,Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #e3e6f2;border-radius:14px;overflow:hidden">
    <div style="background:#0a0f24;color:#fff;padding:20px 24px">
      <div style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#22d3ee">New website inquiry</div>
      <div style="font-size:20px;font-weight:700;margin-top:4px">${esc(d.service)}</div>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:15px">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:10px 24px;color:#6b7394;width:110px;border-bottom:1px solid #eef0f8">${k}</td><td style="padding:10px 24px;color:#1b2140;border-bottom:1px solid #eef0f8">${esc(v)}</td></tr>`,
        )
        .join('')}
    </table>
    <div style="padding:20px 24px;color:#1b2140;font-size:15px;line-height:1.6;white-space:pre-wrap">${esc(d.message)}</div>
    <div style="padding:14px 24px;background:#f6f7fb;color:#6b7394;font-size:12px">Sent from anshtechno.in · Reply directly to respond to ${esc(d.name)}.</div>
  </div>`;

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${d.message}\n\n— anshtechno.in`;

  try {
    await getTransporter().sendMail({
      from: `"Ansh TechnoServices Website" <${from}>`,
      to,
      replyTo: `"${oneLine(d.name).replace(/["<>]/g, '')}" <${d.email}>`,
      subject: `New inquiry: ${oneLine(d.service)} – ${oneLine(d.name)}`,
      text,
      html,
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Inquiry mail failed:', err.message);
    return res.status(502).json({ error: 'We could not send your inquiry right now. Please try again shortly.' });
  }
}

function safeParse(s) {
  try {
    return JSON.parse(s);
  } catch {
    return {};
  }
}

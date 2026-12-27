// Vercel serverless function: /api/admin-auth
// Verifies admin password against env-stored salted scrypt hash (ADMIN_PASSWORD_HASH)
// and issues an HttpOnly, HMAC-SHA256 signed session cookie.
import crypto from 'node:crypto';

const COOKIE_NAME = 'atb_admin_session';
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_ATTEMPTS = 5;
const attempts = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const list = (attempts.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_ATTEMPTS) return true;
  return false;
}

function recordFailure(ip) {
  const now = Date.now();
  const list = (attempts.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  attempts.set(ip, list);
}

function clearFailures(ip) {
  attempts.delete(ip);
}

function parseCookies(header = '') {
  const out = {};
  for (const part of String(header).split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return out;
}

function getSecret() {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD_HASH || '';
}

function signToken(exp) {
  const payload = Buffer.from(JSON.stringify({ exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token) {
  const secret = getSecret();
  if (!token || !secret) return false;
  const parts = String(token).split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return typeof data.exp === 'number' && data.exp > Date.now();
  } catch {
    return false;
  }
}

function verifyPassword(input) {
  const storedHash = process.env.ADMIN_PASSWORD_HASH || '';
  if (storedHash.includes(':')) {
    const [salt, hex] = storedHash.split(':');
    const derived = crypto.scryptSync(String(input), salt, 64);
    const target = Buffer.from(hex, 'hex');
    return derived.length === target.length && crypto.timingSafeEqual(derived, target);
  }
  const fallback = process.env.ADMIN_PASSWORD || '';
  if (!fallback) return false;
  const a = crypto.createHash('sha256').update(String(input)).digest();
  const b = crypto.createHash('sha256').update(fallback).digest();
  return crypto.timingSafeEqual(a, b);
}

function cookieFlags(req, maxAgeSeconds) {
  const isProd = process.env.NODE_ENV === 'production' || req.headers['x-forwarded-proto'] === 'https';
  return [
    `${COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${maxAgeSeconds}`,
    ...(isProd ? ['Secure'] : []),
  ];
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'GET') {
    const cookies = parseCookies(req.headers.cookie);
    const authenticated = verifyToken(cookies[COOKIE_NAME]);
    return res.status(200).json({ authenticated });
  }

  if (req.method === 'DELETE') {
    const flags = cookieFlags(req, 0);
    res.setHeader('Set-Cookie', flags.join('; '));
    return res.status(200).json({ authenticated: false });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST, DELETE');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  if (!process.env.ADMIN_PASSWORD_HASH && !process.env.ADMIN_PASSWORD) {
    return res.status(500).json({ error: 'Admin authentication is not configured on the server.' });
  }

  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  if (isRateLimited(ip)) {
    return res.status(429).json({ error: 'Too many failed attempts. Please wait 15 minutes.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }
  const password = typeof body?.password === 'string' ? body.password : '';
  if (!password || !verifyPassword(password)) {
    recordFailure(ip);
    return res.status(401).json({ error: 'Invalid password.' });
  }

  clearFailures(ip);
  const token = signToken(Date.now() + SESSION_TTL_MS);
  const isProd = process.env.NODE_ENV === 'production' || req.headers['x-forwarded-proto'] === 'https';
  const cookie = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`,
    ...(isProd ? ['Secure'] : []),
  ].join('; ');
  res.setHeader('Set-Cookie', cookie);
  return res.status(200).json({ authenticated: true });
}

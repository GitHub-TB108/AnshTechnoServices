import { useEffect } from 'react';
import { site } from '../data/site.js';

// <head> is prerendered at build time (scripts/prerender.mjs). This keeps title/description
// correct during client-side navigation.
export default function Seo({ title, description, path }) {
  useEffect(() => {
    document.title = title;
    const set = (sel, attr, val) => document.head.querySelector(sel)?.setAttribute(attr, val);
    set('meta[name="description"]', 'content', description);
    set('meta[property="og:title"]', 'content', title);
    set('meta[property="og:description"]', 'content', description);
    set('meta[property="og:url"]', 'content', site.url + path);
    set('link[rel="canonical"]', 'href', site.url + path);
  }, [title, description, path]);
  return null;
}

// Static prerender: renders every route to real HTML with per-page <head>, JSON-LD,
// sitemap.xml and robots.txt so search engines and social bots see full content without running JS.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverDir = path.join(root, 'dist-server');

const { render } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href);
const { site, routes, notFoundMeta, faqs, services, fullAddress } = await import(
  pathToFileURL(path.join(root, 'src/data/site.js')).href
);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-html-->') || !template.includes('<!--app-head-->')) {
  throw new Error('Template placeholders missing from dist/index.html');
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const ogImage = `${site.url}/og-image.png`;

const orgId = `${site.url}/#organization`;
const business = {
  '@type': ['ProfessionalService', 'LocalBusiness'],
  '@id': orgId,
  name: site.name,
  url: site.url,
  logo: `${site.url}/favicon.svg`,
  image: ogImage,
  description: routes['/'].description,
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.line1,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  areaServed: [{ '@type': 'City', name: 'Pune' }, { '@type': 'Country', name: 'India' }],
  openingHours: 'Mo-Sa 10:00-19:00',
  ...(site.phone && { telephone: site.phone }),
  ...(site.email && { email: site.email }),
  ...(Object.values(site.social).length && { sameAs: Object.values(site.social) }),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'IT services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, description: s.short },
    })),
  },
};

function jsonLd(route) {
  const graph = [
    business,
    { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name, publisher: { '@id': orgId }, inLanguage: 'en-IN' },
  ];
  if (route !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
        { '@type': 'ListItem', position: 2, name: routes[route].title.split(' | ')[0].split(' – ')[0], item: site.url + route },
      ],
    });
  }
  if (route === '/' || route === '/contact') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

function head(route, meta, { noindex = false } = {}) {
  const url = site.url + (route === '/' ? '' : route);
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="author" content="${esc(site.name)}" />`,
    `<meta name="geo.region" content="IN-MH" />`,
    `<meta name="geo.placename" content="Wagholi, Pune" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    noindex ? '' : `<script type="application/ld+json">${jsonLd(route).replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');
}

function write(file, contents) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, contents);
}

const page = (route, meta, opts) =>
  template.replace('<!--app-head-->', head(route, meta, opts)).replace('<!--app-html-->', render(route));

for (const route of Object.keys(routes)) {
  const file = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html');
  write(file, page(route, routes[route]));
  console.log('prerendered', route);
}

// 404 – rendered at an unknown path so the router shows <NotFound />.
write(path.join(dist, '404.html'), page('/404', notFoundMeta, { noindex: true }));

const today = new Date().toISOString().slice(0, 10);
write(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    Object.entries(routes)
      .map(
        ([r, m]) =>
          `  <url>\n    <loc>${site.url}${r === '/' ? '/' : r}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r === '/' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${m.priority}</priority>\n  </url>`,
      )
      .join('\n') +
    `\n</urlset>\n`,
);
write(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site.url}/sitemap.xml\n`);

fs.rmSync(serverDir, { recursive: true, force: true });
console.log(`done · ${fullAddress}`);

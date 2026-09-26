# Ansh TechnoServices – anshtechno.in

React (Vite) front-end, prerendered to static HTML for SEO, plus a Node.js serverless API (`api/inquiry.js`, Nodemailer) for the inquiry form. Built for Vercel.

## Run locally
```bash
npm install
cp .env.example .env      # add the Gmail App Password
npm run dev               # site: http://localhost:5173  ·  API: http://localhost:3001
npm run build             # prerenders /, /services, /products, /about, /contact, 404, sitemap, robots
```

## Deploy to Vercel
1. Push this folder to GitHub → Import in Vercel (framework preset: *Other*; build `npm run build`, output `dist` – already in `vercel.json`).
2. Add Environment Variables (Project → Settings → Environment Variables):
   `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_USER=sambhaji061993@gmail.com`, `SMTP_PASS=<16-char Gmail App Password>`, `MAIL_FROM=sambhaji061993@gmail.com`, `MAIL_TO=sambhaji.bahir@gmail.com`
   (Gmail needs 2-Step Verification on, then Google Account → Security → App passwords.)
3. Domain: Project → Settings → Domains → add `anshtechno.in` and `www.anshtechno.in`, then set the DNS records Vercel shows.
4. After launch: verify the site in Google Search Console and submit `https://anshtechno.in/sitemap.xml`; create a Google Business Profile for Ivy Estate, Wagholi.

## Editing content
All copy, services, products, FAQs, contact details and per-page SEO titles/descriptions live in `src/data/site.js`. Add `phone`, `email`, `whatsapp` and `social` there to show them (and include them in the structured data).

Regenerate the social share image with `npm run og` (edit `scripts/make-og.mjs`).

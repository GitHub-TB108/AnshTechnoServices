// Single source of truth for business details, copy and SEO metadata.
// Edit here and every page, the sitemap and the structured data update on the next build.

export const site = {
  name: 'ATB Software',
  short: 'ATB Software',
  domain: 'atbsoftware.in',
  url: 'https://atbsoftware.in',
  tagline: 'Websites, software & growth for ambitious businesses',
  // Leave phone / email empty until you want them shown publicly.
  phone: '+91 918 514 1477',
  whatsapp: '919185141477', // digits only with country code, e.g. 919876543210
  email: 'support@atbsoftware.in',
  address: {
    line1: 'Ivy Estate, Wagholi',
    city: 'Pune',
    region: 'Maharashtra',
    postalCode: '412207',
    country: 'IN',
  },
  geo: { lat: 18.5808, lng: 73.9787 },
  hours: 'Mon – Sat, 10:00 – 19:00 IST',
  social: {
    // linkedin: 'https://www.linkedin.com/company/...',
  },
};

export const fullAddress = `${site.address.line1}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export const services = [
  {
    slug: 'website-design',
    icon: 'globe',
    title: 'Website Design & Development',
    short: 'Fast, responsive, SEO-ready websites that turn visitors into enquiries.',
    long:
      'From a sharp 5-page business site to a full content platform, we design mobile-first pages that load quickly, rank well and are easy for you to update.',
    points: ['Mobile-first responsive design', 'Core Web Vitals tuned', 'CMS & admin panel', 'On-page SEO built in'],
    size: 'wide',
  },
  {
    slug: 'ecommerce',
    icon: 'cart',
    title: 'E-commerce Solutions',
    short: 'Online stores with secure payments, inventory sync and shipping built in.',
    long:
      'Sell on your own branded store with UPI, cards and wallets, GST-ready invoices, courier integrations and stock that stays in sync with your billing software.',
    points: ['UPI, card & wallet checkout', 'GST invoices', 'Courier integrations', 'Inventory sync'],
    size: 'tall',
  },
  {
    slug: 'custom-software',
    icon: 'code',
    title: 'Custom Software & ERP',
    short: 'Software shaped around how your team actually works, not the other way round.',
    long:
      'Workflow tools, dashboards, portals and ERP modules built on modern stacks (Node.js, React, Python) with clean APIs so they can grow with you.',
    points: ['Workflow automation', 'Role-based dashboards', 'API & third-party integration', 'Reports & analytics'],
    size: 'normal',
  },
  {
    slug: 'mobile-apps',
    icon: 'phone',
    title: 'Mobile App Development',
    short: 'Android and iOS apps that feel native and keep your customers coming back.',
    long:
      'Cross-platform apps with push notifications, offline support and secure logins, launched on the Play Store and App Store with ongoing updates.',
    points: ['Android & iOS', 'Push notifications', 'Offline-first', 'Store publishing'],
    size: 'normal',
  },
  {
    slug: 'digital-marketing',
    icon: 'chart',
    title: 'SEO & Search Visibility',
    short: 'Technical and local SEO that helps customers find your business on Google.',
    long:
      'Technical SEO, Google Business Profile optimization, structured data and Core Web Vitals tuning so your website ranks well and brings in organic enquiries.',
    points: ['Technical & on-page SEO', 'Google Business Profile', 'Core Web Vitals & speed', 'Schema & sitemap setup'],
    size: 'wide',
  },
  {
    slug: 'branding',
    icon: 'spark',
    title: 'UI/UX & Branding',
    short: 'Logos, identity and interfaces that make a small business look established.',
    long:
      'Logo and identity systems, product UI, clickable prototypes and social kits so every touchpoint looks and feels like one brand.',
    points: ['Logo & identity', 'UI/UX prototypes', 'Brand guidelines', 'Social media kits'],
    size: 'normal',
  },
];

export const productCategories = ['All', 'Retail', 'Trade', 'Logistics', 'Healthcare', 'Education', 'Hospitality'];

export const products = [
  {
    slug: 'atb-bill',
    name: 'ATBBill POS',
    category: 'Retail',
    hue: 240,
    icon: 'receipt',
    blurb: 'Retail billing with GST invoices, barcode scanning, stock alerts and daily sales reports.',
    features: ['GST & thermal billing', 'Barcode & batch tracking', 'Multi-branch reports'],
    status: 'Live Demo',
    url: 'https://bill-pos.atbsoftware.in',
    image: '/images/products/atb-bill.svg',
  },
  {
    slug: 'atb-erp',
    name: 'ATB ERP',
    category: 'Trade',
    hue: 260,
    icon: 'layers',
    blurb: 'All-in-one ERP for accounting, inventory, procurement, HR and multi-branch operations.',
    features: ['Accounts, GST & ledger', 'Inventory & purchase orders', 'Role-based analytics'],
    status: 'Live Demo',
    url: 'https://erp-all.atbsoftware.in',
    image: '/images/products/atb-erp.svg',
  },
  {
    slug: 'cane-tracker',
    name: 'CaneTracker Fleet',
    category: 'Logistics',
    hue: 145,
    icon: 'truck',
    blurb: 'Real-time cane & fleet tracking for sugar mills, transporters, weighbridge trips and dispatch.',
    features: ['Live GPS vehicle tracking', 'Trip, tonnage & weighbridge logs', 'Driver & fuel monitoring'],
    status: 'Live Demo',
    url: 'https://canefleettrack.atbsoftware.in',
    image: '/images/products/cane-tracker.svg',
  },
  {
    slug: 'atb-ecommerce-lite',
    name: 'E-commerce Lite',
    category: 'Retail',
    hue: 215,
    icon: 'cart',
    blurb: 'Online stores with secure payments, inventory sync and shipping built in.',
    features: ['UPI, card & wallet checkout', 'GST invoices', 'Courier integrations & inventory'],
    status: 'Live Demo',
    url: 'https://ecom-lite.atbsoftware.in',
    image: '/images/products/atb-ecommerce-lite.svg',
  },
  {
    slug: 'atb-care',
    name: 'ATBCare',
    category: 'Healthcare',
    hue: 195,
    icon: 'heart',
    blurb: 'Hospital & clinic appointment booking, OPD queue, doctor schedules and patient records.',
    features: ['Online appointment booking', 'Doctor OPD & slot management', 'Patient history & billing'],
    status: 'Live Demo',
    url: 'https://care.atbsoftware.in',
    image: '/images/products/atb-care.svg',
  },
  {
    slug: 'atb-campus',
    name: 'ATBCampus',
    category: 'Education',
    hue: 190,
    icon: 'cap',
    blurb: 'Admissions, attendance, fees, timetables and parent communication for schools and colleges.',
    features: ['Fee & receipt automation', 'Attendance & results', 'Parent app & SMS'],
    image: '/images/products/atb-campus.svg',
  },
  {
    slug: 'atb-drive',
    name: 'ATBDrive',
    category: 'Education',
    hue: 160,
    icon: 'wheel',
    blurb: 'Driving-school manager for learner batches, instructor slots, licence tracking and payments.',
    features: ['Batch scheduling', 'Licence & test tracking', 'Payment reminders'],
    image: '/images/products/atb-drive.svg',
  },
  {
    slug: 'atb-stay',
    name: 'ATBStay',
    category: 'Hospitality',
    hue: 30,
    icon: 'bed',
    blurb: 'Hotel and restaurant suite: bookings, room status, table orders, kitchen tickets and billing.',
    features: ['Room & table management', 'KOT & kitchen display', 'Online booking widget'],
    image: '/images/products/atb-stay.svg',
  },
  {
    slug: 'atb-jewel',
    name: 'ATBJewel',
    category: 'Retail',
    hue: 45,
    icon: 'gem',
    blurb: 'Jewellery shop software with live rate, making charges, old-gold exchange and hallmark records.',
    features: ['Live metal rates', 'Old-gold exchange', 'Hallmark & tag printing'],
    image: '/images/products/atb-jewel.svg',
  },
  {
    slug: 'atb-mill',
    name: 'ATBMill & Trade',
    category: 'Trade',
    hue: 280,
    icon: 'factory',
    blurb: 'Purchase, production, stock and dispatch for mills, wholesalers and distributors.',
    features: ['Purchase & sales ledger', 'Production & yield', 'Party-wise outstanding'],
    image: '/images/products/atb-mill.svg',
  },
];

export const process = [
  { n: '01', title: 'Discover', text: 'A free call to understand your goals, users, budget and deadlines.' },
  { n: '02', title: 'Design', text: 'Wireframes and a clickable prototype you approve before code starts.' },
  { n: '03', title: 'Develop', text: 'Weekly builds you can see and test, on a modern, maintainable stack.' },
  { n: '04', title: 'Deploy', text: 'Launch on fast, secure hosting with SEO, analytics and backups set up.' },
  { n: '05', title: 'Support', text: 'Training, updates and quick fixes so nothing slows your business down.' },
];

export const stats = [
  { value: 24, suffix: 'h', label: 'Reply to every inquiry' },
  { value: 6, suffix: '', label: 'Core services under one roof' },
  { value: 100, suffix: '%', label: 'Source-code ownership is yours' },
  { value: 10, suffix: '', label: 'Industry software products' },
];

export const whyUs = [
  { icon: 'shield', title: 'Secure by default', text: 'HTTPS, hardened forms, role-based access and regular backups on every project.' },
  { icon: 'bolt', title: 'Built to be fast', text: 'Lightweight pages and clean code that pass Core Web Vitals and keep users on the page.' },
  { icon: 'wallet', title: 'Honest pricing', text: 'Clear fixed-scope quotes for small businesses. No hidden add-ons, no lock-in.' },
  { icon: 'people', title: 'Local & reachable', text: 'A Pune team you can meet, call and message. Support in English, Hindi and Marathi.' },
];

export const techStack = [
  'React', 'Node.js', 'Next.js', 'Python', 'Java', 'Angular.js', 'MySQL', 'MongoDB', 'PostgreSQL',
  'AWS', 'Vercel', 'WordPress', 'Shopify', 'Figma', 'Google Analytics',
];

export const faqs = [
  {
    q: 'How much does a business website cost?',
    a: 'A professional 5–8 page business website usually starts from a modest fixed price, while e-commerce and custom software are quoted after a short discovery call. Send us an inquiry and you will get a clear, itemised quote within 24 hours.',
  },
  {
    q: 'How long will my project take?',
    a: 'Business websites typically launch in 2–3 weeks. E-commerce stores take 4–6 weeks, and custom software or mobile apps are planned in phases so you see working features every week.',
  },
  {
    q: 'Will my website rank on Google?',
    a: 'Every site we build ships with technical SEO: fast loading, clean semantic markup, sitemap, structured data, Open Graph tags and Google Business Profile setup. Ongoing SEO and content are available as a monthly service.',
  },
  {
    q: 'Do I own the source code?',
    a: 'Yes. Once the project is paid for, the design files and source code are yours. We can also host and maintain it for you if you prefer.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Every project includes a free support window after go-live. After that you can choose an affordable annual maintenance plan covering updates, backups, security and small changes.',
  },
  {
    q: 'When will your industry software be available?',
    a: 'Our billing, school, hotel, jewellery and trade software products are a work in progress. Send us an inquiry to be notified at launch, or to have something similar built for you now as custom software.',
  },
];

// Per-route SEO metadata. Used for prerendering <head>, the sitemap and client-side title updates.
export const routes = {
  '/': {
    title: 'ATB Software – Website, Software & SEO Company in Wagholi, Pune',
    description:
      'ATB Software builds fast, SEO-ready websites, e-commerce stores, custom software and mobile apps for businesses in Wagholi, Pune and across India. Get a free quote in 24 hours.',
    priority: '1.0',
  },
  '/services': {
    title: 'IT Services in Pune – Web Design, E-commerce, Apps & SEO | ATB Software',
    description:
      'Website design, e-commerce development, custom software, mobile apps and SEO services from a Pune-based team. See how we can grow your business online.',
    priority: '0.9',
  },
  '/products': {
    title: 'Business Software & Live Demos – POS, ERP, Fleet & More | ATB Software',
    description:
      'Explore live demos and upcoming business software from ATB Software: ATBBill POS, ATB ERP, CaneTracker Fleet, E-commerce Lite, school, hotel, jewellery and trade systems.',
    priority: '0.9',
  },
  '/about': {
    title: 'About ATB Software – Software Company in Wagholi, Pune',
    description:
      'Meet ATB Software, a Pune software and web studio focused on honest pricing, fast delivery and long-term support for growing businesses.',
    priority: '0.7',
  },
  '/contact': {
    title: 'Contact ATB Software – Get a Free Quote | Ivy Estate, Wagholi, Pune',
    description:
      'Tell us about your project and get a free quote within 24 hours. Visit us at Ivy Estate, Wagholi, Pune 412207 or send an inquiry online.',
    priority: '0.8',
  },
  '/review': {
    title: 'Review ATB Software – Share Your Experience on Google',
    description:
      'Thank you for partnering with ATB Software in Wagholi, Pune. Copy our ready SEO review draft or write your own to review us on Google.',
    priority: '0.7',
  },
};

export const notFoundMeta = {
  title: 'Page not found | ATB Software',
  description: 'The page you are looking for does not exist.',
};

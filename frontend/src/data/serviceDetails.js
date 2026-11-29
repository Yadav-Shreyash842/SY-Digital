import {
  Zap,
  Globe,
  Wrench,
  Lightbulb,
  Rocket,
  Shield,
  Layers,
  PenTool,
  Monitor,
  Smartphone,
  BarChart3,
  Target,
  Mail,
  Search,
  Share2,
  Users,
  FileText,
} from 'lucide-react'

const serviceDetails = {
  'web-development': {
    heroTitle: 'Custom Web Development Services',
    heroDescription:
      'We build fast, mobile-responsive websites, custom CMS platforms, and full-stack MERN / Next.js web applications designed for real business growth.',
    startingPrice: 'From ₹9,999',
    typicalTimeline: '1–4 Weeks (Custom Apps: 4–8 Weeks)',
    bestFor: 'Business Websites, Portals & Web Apps',
    overview:
      'Whether you are launching your first company website or building a dynamic platform like a news portal or booking system, SY Digital handles complete architecture, responsive UI, backend APIs, database modeling, domain/SSL setup, and cloud deployment. Every project includes Client Portal access so you can review live progress, invoices, and updates directly.',
    deliverables: [
      'Clean responsive frontend in React, Next.js & Tailwind CSS',
      'Secure Node.js / Express REST APIs & MongoDB database setup',
      'Admin panel & dynamic content/media management (when needed)',
      'Core Web Vitals speed tuning, technical SEO & Schema markup',
      'Custom domain, HTTPS/SSL, Cloudflare edge caching & post-launch support',
    ],
    proofLinks: [
      { title: 'Gujaratmitra', subtitle: 'High-traffic digital news & publishing platform', href: '/portfolio/gujaratmitra' },
      { title: 'TheUnitySafar', subtitle: 'Next.js travel & Statue of Unity ticket booking site', href: '/portfolio/theunitysafar' },
    ],
    offerings: [
      {
        icon: Zap,
        title: 'Business & Landing Websites',
        description: 'Fast, clean multi-page company websites built to turn visitors into WhatsApp, call, or form inquiries.',
      },
      {
        icon: Globe,
        title: 'Full-Stack Web Applications',
        description: 'Custom React / Next.js + Node.js + MongoDB applications with authentication, dashboards, and role-based portals.',
      },
      {
        icon: Shield,
        title: 'API, Payment & Email Setup',
        description: 'Clean integration of contact workflows, file/image uploads (Cloudinary), invoices, and third-party APIs.',
      },
      {
        icon: Rocket,
        title: 'Speed & Core Web Vitals Tuning',
        description: 'Code splitting, WebP/Cloudinary media optimization, caching headers, and 90+ Lighthouse performance.',
      },
      {
        icon: Lightbulb,
        title: 'Website Redesign & Audits',
        description: 'Upgrading slow or outdated websites with modern UI/UX, mobile responsiveness, and clean SEO structure.',
      },
      {
        icon: Wrench,
        title: 'Deployment & Post-Launch Care',
        description: 'End-to-end DNS, SSL, Cloudflare/Render deployment plus reliable bug fixes and ongoing support.',
      },
    ],
    techStack: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Cloudflare'],
    process: [
      { number: '01', title: 'Requirement Call', description: 'Understand your business goals, target audience, reference sites, and budget.' },
      { number: '02', title: 'Scope & Roadmap', description: 'Clear page list, feature breakdown, transparent pricing, and milestone dates.' },
      { number: '03', title: 'UI/UX & Structure', description: 'Clean desktop + mobile layout design tailored to your brand identity.' },
      { number: '04', title: 'Full-Stack Build', description: 'Frontend pages, backend APIs, database models, and admin/client workflows.' },
      { number: '05', title: 'Testing & SEO', description: 'Cross-device responsiveness, speed tuning, meta/sitemap setup, and security checks.' },
      { number: '06', title: 'Launch & Support', description: 'Custom domain + SSL rollout on production with post-launch support.' },
    ],
    faqs: [
      {
        question: 'How long does a typical website or web app take?',
        answer: 'A clean business website (Starter) usually launches in 1–2 weeks. Custom CMS websites (Professional) take 2–4 weeks, and larger full-stack portals take 4–8 weeks based on scope.',
      },
      {
        question: 'Will I be able to update blogs, projects, or services myself?',
        answer: 'Yes. With our Professional and Custom builds, you get an easy-to-use Admin Dashboard to manage blogs, portfolio items, services, and client requests without touching code.',
      },
      {
        question: 'Do you handle domain, hosting, and post-launch support?',
        answer: 'Yes. We configure your custom domain, HTTPS, Cloudflare/Render deployment, and include 15–30 days of post-launch support depending on your plan.',
      },
    ],
  },

  'ui-ux-design': {
    heroTitle: 'UI/UX Design Services',
    heroDescription:
      'We design clear, conversion-focused interfaces and responsive layouts that feel intuitive on mobile phones and sharp on desktop screens.',
    startingPrice: 'From ₹6,999',
    typicalTimeline: '1–3 Weeks',
    bestFor: 'Websites, SaaS Dashboards & Redesigns',
    overview:
      'Good design is not about clutter—it helps visitors immediately understand what you offer and take action without confusion. At SY Digital, we design practical, developer-ready Figma layouts and Tailwind-compatible component systems rooted in clear typography, high contrast, and effortless mobile usability.',
    deliverables: [
      'Clean user flow, page hierarchy & conversion-focused wireframes',
      'High-contrast Desktop & Mobile UI mockups in Figma',
      'Consistent typography, spacing & reusable component styling',
      'Interactive clickable prototype before development begins',
      'Developer-ready assets & smooth handoff (or direct React build)',
    ],
    proofLinks: [
      { title: 'TheUnitySafar', subtitle: 'Clean travel discovery & booking UI flow', href: '/portfolio/theunitysafar' },
      { title: 'Gujaratmitra', subtitle: 'Readable high-density news & category UI', href: '/portfolio/gujaratmitra' },
    ],
    offerings: [
      {
        icon: Monitor,
        title: 'Website & Landing Page UI',
        description: 'High-clarity layouts structured around strong headlines, trust signals, and clear call-to-action flows.',
      },
      {
        icon: Smartphone,
        title: 'Mobile-First Responsive Design',
        description: 'Thumb-friendly navigation, stacked cards, and readable layouts tailored for real 4G/5G mobile users.',
      },
      {
        icon: Layers,
        title: 'Dashboard & Portal UI',
        description: 'Organized tables, filters, billing cards, and messaging screens designed for admin and client workflows.',
      },
      {
        icon: PenTool,
        title: 'Reusable Design Systems',
        description: 'Consistent color palettes, buttons, forms, and typography tokens so your product scales cleanly.',
      },
      {
        icon: Users,
        title: 'UX Audit & Conversion Fix',
        description: 'Identify confusing screens, weak CTAs, and friction points on existing websites and fix them cleanly.',
      },
      {
        icon: Lightbulb,
        title: 'Interactive Prototypes',
        description: 'Clickable Figma flows so you can experience navigation and layout structure before writing code.',
      },
    ],
    techStack: ['Figma', 'UI Systems', 'Wireframing', 'Prototyping', 'Responsive UI', 'Tailwind Ready'],
    process: [
      { number: '01', title: 'Goal & Brand Sync', description: 'Review your target audience, competitors, and brand colors or references.' },
      { number: '02', title: 'Page Architecture', description: 'Map out clear user journeys, sections, and primary conversion actions.' },
      { number: '03', title: 'Wireframes', description: 'Structure content hierarchy across mobile and desktop viewports.' },
      { number: '04', title: 'Visual UI Design', description: 'Apply clean typography, spacing, contrast, and custom visual components.' },
      { number: '05', title: 'Review & Iterate', description: 'Refine screens directly from your feedback using shared preview links.' },
      { number: '06', title: 'Dev Handoff', description: 'Deliver organized Figma files and assets ready for clean frontend code.' },
    ],
    faqs: [
      {
        question: 'Can you redesign just my existing website UI without changing the backend?',
        answer: 'Yes. We can refresh the UI/UX in Figma and implement the updated responsive React/Tailwind frontend while keeping your existing APIs and data intact.',
      },
      {
        question: 'Do you design both desktop and mobile screens?',
        answer: 'Yes. Every design covers both desktop and mobile views so there is zero guesswork during development.',
      },
      {
        question: 'Do you also build the design into a live website?',
        answer: 'Yes, we can either hand off clean Figma specs to your developers or build and deploy the full live site end-to-end.',
      },
    ],
  },

  'digital-marketing': {
    heroTitle: 'Practical SEO & Digital Growth',
    heroDescription:
      'We help businesses rank on Google, speed up their websites, optimize landing pages, and turn traffic into genuine calls and inquiries.',
    startingPrice: 'From ₹6,999 / mo',
    typicalTimeline: 'Setup in 1 Week • Ongoing Growth',
    bestFor: 'Local Businesses, Service Brands & Startups',
    overview:
      'Traffic without conversion wastes money—and great websites still need visibility on Google. Instead of vanity buzzwords, SY Digital focuses on practical technical SEO, Google Search Console indexing, local search visibility, high-intent content, and performance tracking so you can clearly see where inquiries come from.',
    deliverables: [
      'Technical SEO audit, meta tags, canonicals, sitemaps & Schema JSON-LD',
      'Google Search Console & GA4 conversion tracking setup',
      'Core Web Vitals speed & mobile usability improvements',
      'Landing page copy & CTA improvements for higher inquiry rates',
      'Clear monthly summary of rankings, clicks, and lead metrics',
    ],
    proofLinks: [
      { title: 'Gujaratmitra', subtitle: 'SEO-structured publishing for fast search indexing', href: '/portfolio/gujaratmitra' },
      { title: 'TheUnitySafar', subtitle: 'Search-friendly travel & package discovery pages', href: '/portfolio/theunitysafar' },
    ],
    offerings: [
      {
        icon: Search,
        title: 'Technical & On-Page SEO',
        description: 'Clean heading structure, meta titles/descriptions, XML sitemaps, robots.txt, and fast Core Web Vitals.',
      },
      {
        icon: Target,
        title: 'Landing Page Conversion Tuning',
        description: 'Improve headlines, trust signals, and WhatsApp/form funnels so existing visitors convert better.',
      },
      {
        icon: FileText,
        title: 'SEO Content & Blog Strategy',
        description: 'Well-structured articles and service pages targeting what your customers actually search on Google.',
      },
      {
        icon: BarChart3,
        title: 'Search Console & Analytics',
        description: 'Proper Google Analytics 4 and Search Console setup so you track real clicks, impressions, and leads.',
      },
      {
        icon: Share2,
        title: 'Google Business & Paid Ads Setup',
        description: 'Local SEO profile hygiene plus focused Meta/Google campaign setup aligned with your budget.',
      },
      {
        icon: Mail,
        title: 'Lead Capture & Follow-Up Flow',
        description: 'Connect website forms, email notifications, and WhatsApp inquiry links so no lead goes cold.',
      },
    ],
    techStack: ['Search Console', 'GA4', 'Technical SEO', 'Schema JSON-LD', 'PageSpeed', 'Meta & Google Ads'],
    process: [
      { number: '01', title: 'Site & SEO Audit', description: 'Check indexing, page speed, broken links, metadata, and search competitors.' },
      { number: '02', title: 'Foundation Fix', description: 'Fix technical SEO, sitemap, schema, and landing page clarity first.' },
      { number: '03', title: 'Keyword & Page Plan', description: 'Target high-intent local and service keywords your buyers actually search.' },
      { number: '04', title: 'Publish & Track', description: 'Launch optimized pages/blogs and verify tracking in Search Console & GA4.' },
      { number: '05', title: 'Measure Leads', description: 'Monitor impressions, click-through rate, and actual form/WhatsApp inquiries.' },
      { number: '06', title: 'Iterate Monthly', description: 'Double down on pages and keywords bringing real business inquiries.' },
    ],
    faqs: [
      {
        question: 'How long does SEO take to show results?',
        answer: 'Technical SEO fixes and Google indexing improvements show within 2–4 weeks, while steady organic keyword growth typically builds over 2–4 months depending on competition.',
      },
      {
        question: 'Can you optimize an already live website without rebuilding it?',
        answer: 'Yes. We can audit and fix titles, meta descriptions, heading structure, image sizes, sitemap/robots, and landing page CTAs directly on your existing site.',
      },
      {
        question: 'Do you show real Search Console and inquiry numbers?',
        answer: 'Yes. Everything is connected to your own Google Search Console and Analytics account so you see real, transparent numbers anytime.',
      },
    ],
  },
}

export default serviceDetails

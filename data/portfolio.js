// Single source of truth for everything shown on the site.

export const BASE = '/Aadarsh_Portfolio';
export const asset = (p) => `${BASE}/${p.replace(/^\//, '')}`;

export const profile = {
  name: 'Aadarsh Anand',
  role: 'Founding Full Stack Engineer',
  location: 'West Bengal, India',
  email: 'aadarshanand2912@gmail.com',
  phone: '+919883866948',
  // FormSubmit random alias (keeps your email out of the page source).
  // Activate the form once, copy the alias from FormSubmit's email, and paste it here.
  formAlias: '',
  github: 'https://github.com/Aadarsh-2912',
  headline: 'I build fast, scalable web products from database to pixel.',
  intro:
    'Previously Founding Full Stack Engineer at Aeza, where I helped build an AI-powered social commerce platform. I work across React, Node.js and AWS, from polished interfaces and APIs to the infrastructure behind them.',
  about: [
    "I'm a full stack developer who enjoys the whole path from idea to production: designing clean interfaces, building reliable APIs, and putting them on infrastructure that keeps running.",
    'My toolbox covers HTML, CSS, JavaScript, React.js, Node.js,PostgreSQL, MongoDB, MySQL and AWS. I care about maintainable code, good performance, and shipping on time. Along the way I have built responsive sites, backend systems and automation tools.',
  ],
  stats: [
    { value: 'Aeza', label: 'Previous team' },
    { value: '3+', label: 'Projects shipped' },
    { value: 'Full stack', label: 'UI to infra' },
  ],
};

export const experience = [
  {
    company: 'Aeza',
    role: 'Founding Full Stack Engineer',
    period: 'Jul 2026 \u2013 Dec 2026',
    type: 'Full time \u00b7 Remote',
    current: false,
    summary:
      'Founding engineer at Aeza, an AI-powered social commerce platform for fashion. Working in a team of four, I contributed across the stack, from data and infrastructure through the AI systems to the shopping experience.',
    points: [
      'Built, with the team, the AI and backend systems behind conversational styling and recommendations, from model integration to API design.',
      'Built and maintained backend services, catalog and product-data pipelines, and the databases that power the platform.',
      'Shipped user-facing features in React, working closely with the design and product team across the shopping experience.',
      'Set up analytics and experiments to measure engagement, retention and conversion.',
      'Helped shape architecture, deployment and monitoring across the platform.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'AWS', 'AI / LLMs'],
  },
  {
    company: 'Aeza',
    role: 'Engineering Intern',
    period: 'Jun 2025 \u2013 Jun 2026',
    type: 'Internship \u00b7 Remote',
    summary:
      'Started at Aeza as an engineering intern, learning the product from the ground up and taking on real engineering work across the stack. A year later I moved into the founding engineer role.',
    points: [],
    stack: [],
  },
  {
    company: 'University of Engineering & Management, Jaipur',
    role: 'B.Tech',
    period: 'Jaipur, India',
    type: 'Education',
    summary: 'Undergraduate engineering degree alongside hands-on product work.',
    points: [],
    stack: [],
  },
];

const img = (slug, n, caption, mobile = false) => ({ src: `images/projects/${slug}/${n}.webp`, caption, mobile });

export const projects = [
  {
    title: 'Aeza',
    kind: 'Live at Aeza',
    cat: 'Aeza',
    featured: true,
    role: 'Founding Full Stack Engineer \u00b7 Team project',
    description:
      'An AI-powered social commerce platform for fashion: natural-language search, virtual try-on, creator-led storefronts and curated deals.',
    overview:
      'Aeza is an AI fashion discovery platform where you can find the piece you have in mind, see it on you, and buy it from creators and brands you trust. I worked on it as part of a founding team of four, contributing across the stack, from the data and AI systems behind search and recommendations to the shopping experience itself.',
    highlights: [
      'Natural-language search, such as "linen shirts under ₹3,000", plus an "Ask Aeza for a look" assistant.',
      'Virtual try-on on product cards, so you can see a piece on you before buying.',
      'Creator-led storefronts and creator picks, with a Creator of the Day spotlight.',
      'Daily deals, budget filters and occasion edits across thousands of pieces.',
      'Trust built in: cash on delivery under ₹5,000 and payment held until the order ships.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'AWS', 'AI / LLMs'],
    images: [
      img('aeza', '01', 'Home: Creator of the Day, Gen Z picks and price drops'),
      img('aeza', '02', 'Steals of the day with budget and discount filters'),
      img('aeza', '03', 'Creator picks with per-creator discounts'),
      img('aeza', '04', 'Shop by occasion: the Festive Season edit'),
      img('aeza', '05', 'Mobile home with try-on and deal shortcuts', true),
    ],
    live: 'https://aeza.in',
  },
  {
    title: 'Eclypse',
    kind: 'Live at Aeza',
    cat: 'Aeza',
    featured: true,
    role: 'Frontend \u00b7 Team project',
    description:
      'The coming-soon experience for Eclypse, an AI powered social commerce platform: a cinematic landing page with a glowing animated hero.',
    overview:
      'A launch page for Eclypse, the first AI powered social commerce platform. It opens on a liquid, glowing orb and reveals the brand and message as you scroll, set to a deep-space palette that matches the product.',
    highlights: [
      'Animated hero: a glowing orb that drips in from the top of the page.',
      'Scroll-driven reveal of the "Introducing Eclypse" wordmark and message.',
      'Launch countdown and an email sign-up to collect early subscribers.',
      'Typography and gradients tuned for a dark, premium feel.',
      'Responsive from large desktops down to phones.',
    ],
    stack: ['Landing page', 'Motion', 'Frontend', 'Vercel'],
    images: [
      img('eclypse', '01', 'Desktop hero: "Introducing Eclypse"'),
      img('eclypse', '02', 'Coming soon countdown with email sign-up'),
      img('eclypse', '03', 'Early-subscriber offer and social links'),
    ],
    live: 'https://coming-soon-eclypse.vercel.app',
  },
  {
    title: 'ZeeCare',
    kind: 'Live website',
    cat: 'Web',
    role: 'Full stack developer',
    description:
      'A full-stack hospital management platform with separate patient, doctor and admin portals on one serverless API.',
    overview:
      'ZeeCare Medical Institute is a multi-portal hospital management system. Patients book real-time appointment slots, doctors run their daily consultations, and admins manage staff, departments and messages. Each portal is its own deployed app with its own Clerk authentication, all talking to a serverless Express API on Neon PostgreSQL.',
    highlights: [
      'Patient portal: department and doctor browsing, real-time slot booking, and a dashboard to view, reschedule or cancel visits.',
      'Doctor portal: consultation queue, daily schedule and status updates.',
      'Admin dashboard: onboard doctors, manage departments, and monitor appointments and patient messages.',
      'Clerk sign-in with Google and email, and role-based access for PATIENT, DOCTOR and ADMIN.',
      'Serverless Express API on Vercel with Prisma and Neon PostgreSQL.',
    ],
    stack: ['React', 'Vite', 'Express', 'Prisma', 'Neon PostgreSQL', 'Clerk', 'Vercel'],
    images: [
      img('zeecare', '01', 'Patient portal home with live slot picker'),
      img('zeecare', '02', 'Nine departments, one tap away'),
      img('zeecare', '03', 'Find a doctor: search and filter by department'),
      img('zeecare', '04', 'Why ZeeCare and the three-step visit flow'),
      img('zeecare', '05', 'Patient sign-in with Google or email (Clerk)'),
      img('zeecare', '06', 'Separate doctor portal with its own sign-in'),
      img('zeecare', '07', 'Mobile layout', true),
    ],
    live: 'https://hospital-dashboard-mern.vercel.app',
    source: 'https://github.com/Aadarsh-2912/Hospital-Dashboard-MERN',
    links: [
      { label: 'Patient portal', url: 'https://hospital-dashboard-mern.vercel.app' },
      { label: 'Doctor portal', url: 'https://hospital-dashboard-mern-e1dn.vercel.app' },
      { label: 'Admin dashboard', url: 'https://hospital-dashboard-mern-dz3n.vercel.app' },
      { label: 'API health', url: 'https://hospital-dashboard-mern-self.vercel.app/api/health' },
    ],
    note: 'Anyone can sign up to try every portal; new accounts get access to each one.',
  },
  {
    title: 'TransportPro',
    kind: 'Web app',
    cat: 'Web',
    role: 'Frontend developer',
    description:
      'A React admin console for a transport and logistics management system: sign-in, company, staff and role screens on a REST API covering fleet, LRs, bills and vouchers.',
    overview:
      'TransportPro is a management system for transport companies that replaces paper trails for lorry receipts, bills, vouchers and fleet records. This is its web front end: a React single-page app with token-based login and signup, a polished dashboard with company, branch and financial-year switchers, and screens for companies, employees, roles and master data. It is wired to a REST API with consistent pagination, search, soft-delete and status conventions across more than a dozen modules.',
    highlights: [
      'Sign-up and sign-in with validation, loading and error states, and a JWT kept client-side.',
      'Light dashboard with a dark grouped sidebar, company, branch and year switchers, KPI cards, a recent-LR table and fleet status.',
      'Interactive role permission matrix, sectioned company and employee forms, and a master-data hub.',
      'Integrates with users, companies, accounts, locations, vehicles, drivers, cargo, LRs, bills and vouchers.',
      'Postman collection and environment included for the whole API.',
    ],
    stack: ['React', 'Vite', 'React Router', 'Tailwind CSS', 'REST APIs', 'Postman'],
    images: [
      img('transportpro', '01', 'Dashboard: KPIs, recent lorry receipts, fleet status and quick actions'),
      img('transportpro', '02', 'Role permission matrix with per-module toggles'),
      img('transportpro', '03', 'Create Company form with guidance panel'),
      img('transportpro', '04', 'Master data hub for locations, vehicles, drivers and accounts'),
      img('transportpro', '05', 'Sign in with a branded split-screen layout'),
      img('transportpro', '06', 'Sign up'),
    ],
    live: '',
    source: 'https://github.com/Aadarsh-2912/Transport-Web',
  },
  {
    title: 'EventApp',
    kind: 'Backend',
    cat: 'Web',
    role: 'Backend developer',
    description:
      'A unified Node.js and Firebase backend for a wedding and event-services marketplace: customer, vendor-portal and admin APIs with bookings, Razorpay payments and push notifications.',
    overview:
      'EventApp is a multi-vendor marketplace where customers plan weddings and events and book services such as venues, catering, photography, decoration, makeup and car rental. I built the backend as a single Express server that serves four clients: a customer app, vendor onboarding, a vendor portal and an admin dashboard. They share one Firebase project, with Firestore for data, Auth for identity, Cloud Messaging for push and Socket.IO for real-time updates.',
    highlights: [
      'Four API surfaces on one server: vendor registration, customer, vendor portal and admin.',
      'Phone-OTP sign-in on Firebase ID tokens, and signed tokens for the admin panel.',
      'Booking flow with group bookings, Razorpay payment confirmation, tasting orders and PDF invoices.',
      'Twelve service-category routers for vendors, plus offers, packages, bank details and pay tracking.',
      'Admin tools to approve, reject or hold vendors, and dashboards for stats and booking trends.',
    ],
    stack: ['Node.js', 'Express', 'Firebase', 'Firestore', 'Razorpay', 'Socket.IO', 'FCM', 'Postman'],
    images: [
      img('eventapp', '01', 'Architecture: clients, the unified server and its services'),
      img('eventapp', '02', 'API surface across the four modules'),
      img('eventapp', '03', 'Booking and payment flow, and vendor moderation'),
    ],
    live: '',
    source: 'https://github.com/Aadarsh-2912/EventApp-Admin',
  },
  {
    title: 'SRB Marine',
    kind: 'Web platform',
    cat: 'Web',
    role: 'Full stack developer',
    description:
      'A maritime training website with a timed online aptitude exam: student signup, a one-attempt 20-question test with anti-cheat controls, and server-side scoring.',
    overview:
      'SRB Marine is a maritime training and placement consultancy. I built its public website and an admissions exam portal in one project. The site presents the courses and placement services with a video hero and animated sections. Prospective students then register, receive an auto-generated student ID and sit a 20-question, 20-minute aptitude test, scored on the server and stored in PostgreSQL on NeonDB. A companion admin dashboard reads the same database.',
    highlights: [
      'Full student journey: signup, login, instructions, exam and a protected confirmation page.',
      'One attempt per student, enforced by the API, with answers scored on the server.',
      'Exam integrity controls: locked navigation, tab-switch warnings, a countdown timer and auto-submit.',
      'Helmet, rate limiting and parameterised SQL, with the schema created and seeded on start-up.',
      'Companion SRB Marine Dashboard for results, vacancies and contact messages.',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Express', 'PostgreSQL', 'NeonDB'],
    images: [
      img('srb-marine', '01', 'Home: video hero for the maritime courses'),
      img('srb-marine', '02', 'Exam instructions with a sample question'),
      img('srb-marine', '03', 'Live exam: timer, question navigator and locked navigation'),
      img('srb-marine', '04', 'Student sign-up'),
    ],
    live: '',
    source: 'https://github.com/Aadarsh-2912/SRB-Marine',
  },
  {
    title: 'KLEENEX',
    kind: 'Desktop app',
    cat: 'App',
    role: 'Team project',
    description:
      'A Python desktop tool for Windows that finds duplicate files, clears junk and temporary data, and surfaces the largest files.',
    overview:
      'KLEENEX is a desktop utility for managing storage on Windows. It scans folders for duplicate files, cleans junk and temporary files, and highlights large files, all from a modern sidebar-driven interface with light, dark and system themes.',
    highlights: [
      'Duplicate finder: browse a folder, review matches and delete the ones you select.',
      'Optimize tool for junk and temporary files, such as the Windows Temp folder.',
      'Large-file detection to reclaim storage quickly.',
      'Light, dark and system themes you can switch in Settings, built with CustomTkinter.',
    ],
    stack: ['Python', 'CustomTkinter', 'Pillow'],
    images: [
      img('kleenex', '01', 'Home with storage overview (dark mode)'),
      img('kleenex', '02', 'Duplicate finder grouped by file, with auto-select'),
      img('kleenex', '03', 'Large files list with a minimum size filter'),
      img('kleenex', '04', 'Optimize storage: clear temp and prefetch junk'),
      img('kleenex', '05', 'Settings with the Light / Dark / System switch'),
      img('kleenex', '06', 'Home (light mode)'),
      img('kleenex', '07', 'Duplicate finder (light mode)'),
      img('kleenex', '08', 'Optimize storage (light mode)'),
    ],
    live: '',
  },
  {
    title: 'Funngro Revamp',
    kind: 'Live website',
    cat: 'Web',
    role: 'Design and development',
    description:
      'A modernised take on the teen freelancing platform: cleaner navigation, faster loads, better readability and clearer calls to action.',
    overview:
      'A redesign of the Funngro web experience with a more intuitive layout, a refreshed colour scheme and typography, and clearer calls to action. The structure makes it easier for teens and companies to find work, post jobs and connect, and it holds up across screen sizes.',
    highlights: [
      'Hero built around the Shark Tank story with an embedded video.',
      'Mega-menu navigation for talent, work and getting started.',
      'Improved readability, content structure and calls to action.',
      'Responsive layout with app-download links in the footer.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    images: [
      img('funngro', '01', 'Landing hero with the Shark Tank video'),
      img('funngro', '02', '"Why Funngro" mega-menu'),
      img('funngro', '03', 'Footer with app downloads and links'),
    ],
    live: 'https://aadarsh-2912.github.io/Funngro_website/',
  },
];

export const skills = [
  {
    group: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Vite', 'Tailwind CSS', 'Redux Toolkit', 'Framer Motion', 'Responsive design'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express', 'FastAPI', 'Python', 'REST APIs', 'Prisma', 'SQLAlchemy', 'Authentication (Clerk)', 'Automation'],
  },
  {
    group: 'AI & Data',
    items: ['LLM integration', 'RAG & vector search', 'Prompt pipelines', 'Recommendation & ranking', 'Embeddings', 'pandas', 'NumPy'],
  },
  {
    group: 'Databases & Cloud',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'pgvector', 'AWS', 'Docker', 'Vercel', 'Neon'],
  },
  {
    group: 'Tooling & Quality',
    items: ['Git & GitHub', 'GitHub Actions', 'CI/CD', 'Postman', 'Vitest', 'Playwright', 'Product analytics', 'Figma'],
  },
];

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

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
    'Founding Full Stack Engineer at Aeza, helping build an AI-powered social commerce platform. I work across React, Node.js and AWS, from polished interfaces and APIs to the infrastructure behind them.',
  about: [
    "I'm a full stack developer who enjoys the whole path from idea to production: designing clean interfaces, building reliable APIs, and putting them on infrastructure that keeps running.",
    'My toolbox covers HTML, CSS, JavaScript, React.js, Node.js, MongoDB, MySQL and AWS. I care about maintainable code, good performance, and shipping on time. Along the way I have built responsive sites, backend systems and automation tools.',
  ],
  stats: [
    { value: 'Aeza', label: 'Current team' },
    { value: '3+', label: 'Projects shipped' },
    { value: 'Full stack', label: 'UI to infra' },
  ],
};

export const experience = [
  {
    company: 'Aeza',
    role: 'Founding Full Stack Engineer',
    period: 'Jul 2026 \u2013 Present',
    type: 'Full time \u00b7 Remote',
    current: true,
    summary:
      'Founding engineer at Aeza, an AI-powered social commerce platform for fashion. I work across the stack, from data and infrastructure through the AI systems to the shopping experience.',
    points: [
      'Build the AI and backend systems behind conversational styling and recommendations, from model integration to API design.',
      'Build and maintain backend services, catalog and product-data pipelines, and the databases that power the platform.',
      'Ship user-facing features in React, working closely with design across the shopping experience.',
      'Set up analytics and experiments to measure engagement, retention and conversion.',
      'Help shape architecture, deployment and monitoring across the platform.',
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
    role: 'Founding Full Stack Engineer',
    description:
      'An AI-powered social commerce platform for fashion: natural-language search, virtual try-on, creator-led storefronts and curated deals.',
    overview:
      'Aeza is an AI fashion discovery platform where you can find the piece you have in mind, see it on you, and buy it from creators and brands you trust. I work across the full stack as a founding engineer, from the data and AI systems behind search and recommendations to the shopping experience itself.',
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
    role: 'Frontend',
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

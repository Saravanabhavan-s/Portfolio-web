// ══════════════════════════════════════════════
// PORTFOLIO CONTENT — All data in one place
// ══════════════════════════════════════════════

const env = process.env;

export const LINKS = {
  githubProfile: env.NEXT_PUBLIC_GITHUB_PROFILE_URL || 'https://github.com',
  summarizerRepo: env.NEXT_PUBLIC_GITHUB_SUMMARIZER_URL || env.NEXT_PUBLIC_GITHUB_PROFILE_URL || 'https://github.com',
  weatherSongRepo: env.NEXT_PUBLIC_GITHUB_WEATHER_RECOMMENDER_URL || env.NEXT_PUBLIC_GITHUB_PROFILE_URL || 'https://github.com',
  linkedin: env.NEXT_PUBLIC_LINKEDIN_URL || 'https://linkedin.com',
  leetcode: 'https://leetcode.com/u/saravana_bhavan/',
  githubUser: 'Saravanabhavan-s',
  x: env.NEXT_PUBLIC_X_URL || 'https://x.com',
  email: env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@example.com',
} as const;

export const MAIL_TO = `mailto:${LINKS.email}`;

/** Set to a PDF path in /public (e.g. '/resume.pdf') or a Drive link to show the Resume buttons. */
export const RESUME_URL: string | null = '/resume.pdf';

export const HERO = {
  education: {
    college: 'Sathyabama Institute of Science and Technology',
    degree: 'B.E. Computer Science',
    grad: 'May 2027',
    cgpa: '9.34 CGPA',
  },
  status: [
    'building agentic AI systems — Agent X, CashCompass',
    'policy-governed agents with human-in-the-loop',
    'exploring distributed systems & system design',
    'stack: Python, FastAPI, Node.js, PostgreSQL, Docker',
  ],
  leetcode: '911 solved · top 25%',
} as const;

export const SITE = {
  name: 'Saravanabhavan S',
  initials: 'SB',
  title: 'Saravanabhavan S — Backend & AI Developer',
  description: 'Backend-focused developer building scalable systems, GenAI applications, and cloud-based products.',
  roles: ['Backend Developer', 'AI Developer', 'System Architect'] as const,
  tagline: 'Available for opportunities',
} as const;

export const ABOUT = {
  tagline: 'Backend-first engineer building agentic AI that is safe to ship.',
  bio: [
    'I build backend systems that stay stable in production and stay easy to maintain: REST APIs, data models, auth, and deployment with Docker and AWS.',
    "Right now I'm deep into agentic AI: Agent X, an autonomous coding agent that observes, reasons, acts and verifies its own changes, and CashCompass, a multi-agent finance planner built on an append-only ledger and a PII vault.",
    'Before that I shipped APIs as a junior backend developer at Engin, a startup, and built EchoScore, a RAG-based platform that audits support calls for quality and compliance.',
  ],
  terminal: {
    fileName: 'saravanabhavan.json',
    content: {
      role: 'Backend + Agentic AI Developer',
      education: 'B.E. CSE, Sathyabama (2027)',
      cgpa: 9.34,
      stack: ['Python', 'FastAPI', 'Node.js', 'PostgreSQL'],
      ai: ['Multi-agent systems', 'RAG', 'LangGraph'],
      building: ['Agent X', 'CashCompass'],
      leetcode: '911 solved',
      location: 'Chennai, India',
    },
  },
} as const;

export const STATS = [
  { value: 4, suffix: '+', label: 'Projects Built' },
  { value: 100, suffix: '+', label: 'GitHub Contributions' },
  { value: 15, suffix: '+', label: 'Technologies' },
  { value: 2, suffix: '+', label: 'Years Learning' },
] as const;

const GH = 'https://github.com/Saravanabhavan-s';

export interface Project {
  /** Stable id — also selects the animated visual in ProjectVisuals. */
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tech: string[];
  github: string;
  live: string | null;
  featured: boolean;
}

export const PROJECTS: Project[] = [
  // ─── Featured ───
  {
    id: 'cashcompass',
    title: 'CashCompass',
    subtitle: 'Multi-Agent AI Finance Planner',
    description: 'Decision-aware finance planner: specialist agents propose plans and a G-DMAD debate system reconciles them into one recommendation. Life events are modelled as compositions of universal financial primitives over an append-only decision ledger.',
    highlights: [
      'G-DMAD debate layer reconciling specialist agent proposals',
      'Append-only ledger enforced by ORM guard + Postgres trigger',
      'PII vault with tokenization, KEK rotation and crypto-shredding',
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'LLM Agents'],
    github: `${GH}/CashCompass`,
    live: null,
    featured: true,
  },
  {
    id: 'agentx',
    title: 'Agent X',
    subtitle: 'Autonomous Software Engineering Agent',
    description: 'Autonomous coding agent that reads, edits and tests code in an observe → reason → act → verify loop. Routes across Claude, Gemini, GPT and local Ollama models, with Celery workers for background execution.',
    highlights: [
      'Turn-based tool loop with stall detection and self-correction',
      'AST-aware edits (replace_function) with syntax validation',
      'Multi-provider LLM registry with auto-detected credentials',
    ],
    tech: ['Python', 'Celery', 'Claude', 'Gemini', 'Ollama', 'Docker'],
    github: `${GH}/Agent-X`,
    live: null,
    featured: true,
  },
  {
    id: 'echoscore',
    title: 'EchoScore',
    subtitle: 'GenAI Customer Support Quality Auditor',
    description: 'AI platform that transcribes support calls, summarises them, scores agent performance and checks compliance against policy using RAG over Milvus — with live call monitoring and analytics dashboards.',
    highlights: [
      'Scores empathy, professionalism, compliance and resolution',
      'RAG compliance retrieval over a Milvus vector store',
      'Dockerised on AWS EC2 behind Nginx with JWT role auth',
    ],
    tech: ['FastAPI', 'React', 'Deepgram', 'Milvus', 'MongoDB', 'Docker', 'AWS EC2'],
    github: `${GH}/Echoscore`,
    live: 'https://echoscore-sigma.vercel.app/',
    featured: true,
  },
  {
    id: 'caseworker',
    title: "Caseworker's Morning",
    subtitle: 'Policy-Governed Referral Triage Agent',
    description: 'Agentic pipeline that works a county overnight referral queue end-to-end — read referral, fetch resident history, classify, draft triage note — and stops before any action policy does not authorise.',
    highlights: [
      'Policy-as-data: JSON rules change outcomes with no code change',
      'Execution gate mints and redeems grants; rejects forged or stale ones',
      'Fail-closed: every referral ends completed, handoff or block',
    ],
    tech: ['Python', 'Agentic AI', 'Claude', 'Policy Engine', 'unittest'],
    github: `${GH}/AI-guardrails`,
    live: null,
    featured: true,
  },

  // ─── Other ───
  {
    id: 'linkforge',
    title: 'LinkForge',
    subtitle: 'Scalable URL Shortener',
    description: 'URL shortener with a hand-written LRU cache, round-robin load balancer with failover, base62 + SHA-256 short codes with collision retry, and write-behind click counting.',
    highlights: [],
    tech: ['Node.js', 'Express', 'SQLite', 'LRU Cache', 'Load Balancing'],
    github: `${GH}/linkforge-url-shortener`,
    live: null,
    featured: false,
  },
  {
    id: 'bouncer',
    title: 'Bouncer',
    subtitle: 'Rate Limiter From Scratch',
    description: 'Rate limiter built from scratch in Node + Express. Fixed window, token bucket and sliding window log side by side, returning 429 + Retry-After, configurable per route, user and IP.',
    highlights: [],
    tech: ['Node.js', 'Express', 'Token Bucket', 'Sliding Window'],
    github: `${GH}/bouncer-rate-limiter`,
    live: null,
    featured: false,
  },
  {
    id: 'vibecast',
    title: 'Vibecast',
    subtitle: 'Context-Aware Music Recommendation Platform',
    description: 'Weather-aware music platform that recommends songs via a multi-factor scoring engine using weather, mood, time, temperature and user preferences.',
    highlights: [],
    tech: ['FastAPI', 'React', 'MongoDB', 'OpenWeather API', 'JWT'],
    github: `${GH}/Vibecast`,
    live: 'https://vibecast-web.vercel.app/',
    featured: false,
  },
];

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
  tech: string[];
  current: boolean;
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  credentialId?: string;
  link?: string;
}

export interface Achievement {
  title: string;
  details: string;
  period?: string;
  link?: string;
}

export const EXPERIENCES: Experience[] = [
  {
    role: 'Virtual Intern',
    company: 'Infosys Springboard 6.0',
    period: 'Feb 2026 — Apr 2026',
    description: 'Remote internship covering industry-oriented modules on software development and emerging technologies.',
    highlights: [
      'Completed industry-oriented modules on software development and emerging technologies',
      'Strengthened problem-solving and project execution skills',
    ],
    tech: ['Software Development', 'Emerging Tech'],
    current: false,
  },
  {
    role: 'Junior Backend Developer',
    company: 'Engin (Startup)',
    period: 'Jun 2025 — Nov 2025',
    description: 'Backend developer at a fast-paced startup in Chennai, working on APIs and core product features.',
    highlights: [
      'Developed and optimized RESTful APIs using Node.js, Convex, and MongoDB',
      'Improved backend logic and API performance',
      'Supported core product features including database integration',
    ],
    tech: ['Node.js', 'Convex', 'MongoDB', 'REST APIs'],
    current: false,
  },
  {
    role: 'Cybersecurity Virtual Intern',
    company: 'Cisco',
    period: 'Jun 2025 — Aug 2025',
    description: 'Remote internship focused on enterprise network security design.',
    highlights: [
      'Designed a secure enterprise network using Cisco Packet Tracer',
      'Configured VLANs, VPN, NAT, and firewall access controls',
    ],
    tech: ['VLANs', 'VPN', 'NAT', 'Firewalls', 'Packet Tracer'],
    current: false,
  },
  {
    role: 'Vice Chairperson',
    company: 'IEEE RAS',
    period: '2023 — Present',
    description: 'Vice Chairperson of the IEEE Robotics & Automation Society student chapter.',
    highlights: [
      'Co-organized 5+ technical events and workshops',
      'Led student engagement activities',
    ],
    tech: ['Robotics', 'IoT', 'Leadership'],
    current: true,
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'OCI 2025 Certified Generative AI Professional',
    issuer: 'Oracle',
    year: 'Feb 2026',
  },
  {
    title: 'OCI 2025 Certified AI Foundations Associate',
    issuer: 'Oracle',
    year: 'Mar 2026',
  },
  {
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco',
    year: '2025',
  },
  {
    title: 'Responsive Website, Static Website, Databases, Python Foundations',
    issuer: 'NXTWAVE',
    year: '2024-2025',
  },
  {
    title: 'Essentials Pathway',
    issuer: 'Unity',
    year: '2024-2025',
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'LeetCode — 900+ Problems Solved',
    details: '911 problems solved (274 Easy · 542 Medium · 95 Hard). Contest rating 1599, top 25% globally.',
    period: '2025 - Present',
    link: 'https://leetcode.com/u/saravana_bhavan/',
  },
  {
    title: 'NPTEL Discipline Star',
    details: 'Recognized by IIT Madras for completing 50+ weeks of NPTEL courses in Computer Science with a final score of 55+ in each.',
    period: 'Jan - Apr 2026',
  },
  {
    title: 'Sathyabama Luminary Award 2026',
    details: 'Recognized for all-round excellence in academics, technical skills, leadership, and contributions to the student community.',
    period: '2026',
  },
  {
    title: 'IEEE Robotics & Automation Society',
    details: 'Vice Chairperson; co-organized 5+ technical events, workshops, and student engagement activities.',
    period: '2023 - Present',
  },
  {
    title: 'Class Ambassador',
    details: 'Represented students, bridged faculty-student communication, and coordinated class academic activities and events.',
    period: '2023 - Present',
  },
  {
    title: 'Malaysia Bootcamp (USIM)',
    details: 'Completed an international IoT, AI, and Robotics bootcamp with 6 modules and a capstone project in a cross-cultural team.',
    period: '2024',
  },
];

export const TECH_LOGOS = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Python',
  'FastAPI', 'Flask', 'Express.js', 'Docker', 'AWS',
  'MongoDB', 'MySQL', 'TensorFlow', 'LangChain', 'Linux',
  'Nginx', 'Vercel', 'GitHub', 'Figma', 'Tailwind CSS',
] as const;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#work' },
  { label: 'Stack', href: '#tech' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
] as const;

export const SECTIONS = ['hero', 'about', 'work', 'tech', 'experience', 'contact'] as const;

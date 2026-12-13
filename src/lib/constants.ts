// ══════════════════════════════════════════════
// PORTFOLIO CONTENT — All data in one place
// ══════════════════════════════════════════════

const env = process.env;

export const LINKS = {
  githubProfile: env.NEXT_PUBLIC_GITHUB_PROFILE_URL || 'https://github.com',
  summarizerRepo: env.NEXT_PUBLIC_GITHUB_SUMMARIZER_URL || env.NEXT_PUBLIC_GITHUB_PROFILE_URL || 'https://github.com',
  weatherSongRepo: env.NEXT_PUBLIC_GITHUB_WEATHER_RECOMMENDER_URL || env.NEXT_PUBLIC_GITHUB_PROFILE_URL || 'https://github.com',
  linkedin: env.NEXT_PUBLIC_LINKEDIN_URL || 'https://linkedin.com',
  x: env.NEXT_PUBLIC_X_URL || 'https://x.com',
  email: env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@example.com',
} as const;

export const MAIL_TO = `mailto:${LINKS.email}`;

export const SITE = {
  name: 'Saravanabhavan S',
  initials: 'SB',
  title: 'Saravanabhavan S — Backend & AI Developer',
  description: 'Backend-focused developer building scalable systems, GenAI applications, and cloud-based products.',
  roles: ['Backend Developer', 'AI Developer', 'System Architect'] as const,
  tagline: 'Available for opportunities',
} as const;

export const ABOUT = {
  bio: [
    "I am a backend-focused developer passionate about building scalable systems, GenAI applications, and cloud-based products. I enjoy working with APIs, authentication systems, backend architecture, and deployment pipelines.",
    "I have experience developing FastAPI and Node.js applications, integrating frontend and backend systems, and deploying projects using Docker, AWS EC2, Nginx, and Vercel.",
    "I am also interested in AI and GenAI technologies, including LangChain, RAG pipelines, LLM-based applications, vector databases, transcription systems, and analytics dashboards. Currently, I am exploring distributed systems, backend optimization, and advanced AI workflows.",
  ],
  terminal: {
    fileName: 'saravanabhavan.json',
    content: {
      name: 'Saravanabhavan S',
      role: 'Backend & AI Developer',
      location: 'India 🇮🇳',
      languages: ['Python', 'JavaScript', 'C++'],
      interests: ['GenAI', 'System Design', 'Backend Architecture'],
      education: 'Sathyabama Institute of Science and Technology',
      fun_fact: "I debug with print statements and I'm not sorry 🤷",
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
    subtitle: 'URL Shortener — System Design Study',
    description: 'URL shortener built to study system design: hand-written LRU cache, round-robin load balancer with failover, base62 + SHA-256 short codes with collision retry, and write-behind click counting.',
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
  {
    id: 'cybershield',
    title: 'Cyber Shield Network Security',
    subtitle: 'Enterprise Network Architecture',
    description: 'Campus network security architecture: attack surface analysis, VLANs, firewall/ACL policies, DNS filtering and VPN-based secure remote access.',
    highlights: [],
    tech: ['Packet Tracer', 'Firewall', 'VPN', 'DNS Filtering'],
    github: LINKS.githubProfile,
    live: null,
    featured: false,
  },
  {
    id: 'planetarium',
    title: 'AR/VR Planetarium',
    subtitle: 'Interactive 3D Space Experience',
    description: 'Unity planetarium with clickable planets, animated orbits, info panels, a comet system and a realistic 3D environment.',
    highlights: [],
    tech: ['Unity', 'C#', '3D UI'],
    github: LINKS.githubProfile,
    live: null,
    featured: false,
  },
  {
    id: 'cnn',
    title: 'CNN Image Classification',
    subtitle: 'Deep Learning Vision Model',
    description: 'Convolutional neural network for image classification — preprocessing, training, evaluation and prediction.',
    highlights: [],
    tech: ['Python', 'TensorFlow', 'OpenCV', 'NumPy'],
    github: LINKS.githubProfile,
    live: null,
    featured: false,
  },
  {
    id: 'linebot',
    title: 'Line Following Robot',
    subtitle: 'Autonomous Navigation System',
    description: 'Autonomous line-following robot using IR sensors and microcontroller logic to detect path direction and steer motors.',
    highlights: [],
    tech: ['Arduino', 'IR Sensors', 'Embedded C'],
    github: LINKS.githubProfile,
    live: null,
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
    role: 'Infosys Springboard Internship 6.0',
    company: 'Infosys',
    period: '2026',
    description: 'Worked on a GenAI-based auditing platform involving LLM scoring, RAG pipeline, backend APIs, transcription, and dashboard integration.',
    highlights: [
      'Developed GenAI capabilities for automated auditing',
      'Integrated RAG pipelines and LLM scoring workflows',
      'Built backend APIs and connected transcription services',
    ],
    tech: ['Python', 'FastAPI', 'GenAI', 'LLMs', 'RAG'],
    current: true,
  },
  {
    role: 'Cisco Cybersecurity Virtual Internship',
    company: 'Cisco',
    period: '2025',
    description: 'Worked on network security design, attack surface analysis, secure access models, filtering policies, and VPN configuration.',
    highlights: [
      'Designed robust network security architectures',
      'Configured VPNs and implemented DNS filtering',
      'Analyzed attack surfaces and defined firewall policies',
    ],
    tech: ['Network Security', 'Firewalls', 'VPN'],
    current: false,
  },
  {
    role: 'Backend Developer',
    company: 'Startup Project',
    period: '2024',
    description: 'Worked on backend API development, authentication system, funding module, team management module, and database integration.',
    highlights: [
      'Engineered core backend APIs and authentication flows',
      'Developed funding and team management modules',
      'Designed and optimized database schemas',
    ],
    tech: ['Node.js', 'NoSQL', 'Databases', 'Authentication'],
    current: false,
  },
  {
    role: 'IEEE Robotics & Automation Society',
    company: 'IEEE RAS',
    period: '2023 — Present',
    description: 'Active member participating in robotics-related activities and technical events. Organized 5+ technical events, workshops, and student engagement activities.',
    highlights: [
      'Organized 5+ technical events and workshops',
      'Led student engagement activities',
    ],
    tech: ['Robotics', 'IoT', 'Embedded Systems'],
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
    title: 'Sathyabama Luminary Award 2026',
    details: 'Recognized for all-round excellence in academics, technical skills, leadership, and contributions to the student community.',
    period: '2026',
  },
  {
    title: 'IEEE Robotics & Automation Society',
    details: 'Active member and co-organizer of 5+ technical events, workshops, and student engagement activities.',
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

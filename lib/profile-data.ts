export interface LetterStory {
  glyph: string;
  accent?: 'crimson' | 'primary' | 'default';
  story: string;
}

export interface MetricItem {
  value: string;
  label: string;
  highlight?: boolean;
}

export interface HighlightBlock {
  title: string;
  description: string;
}

export interface ExperienceRole {
  id: string;
  period: string;
  title: string;
  meta?: string;
  featured?: boolean;
  highlights?: HighlightBlock[];
  bullets?: string[];
  presetQuestion: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface CredentialItem {
  id: string;
  dateLabel: string;
  title: string;
  institution: string;
  details: string;
}

export const PROFILE = {
  name: 'Aadithya Aman',
  monogram: 'A',
  brandMark: 'AADITHYA.AMAN',
  roleLine: 'Full-Stack AI Engineer · Bengaluru, India',
  subtitle: 'Aman - Specializing in GenAI, LangChain, & RAG | React.js, Next.js, Node.js | Optimizing LLM Latency & Architecting Accessible UI Solutions on AWS/Azure',
  summary:
    'Full-Stack AI Engineer with 6+ years of software development experience, including 4+ years integrating Generative AI into enterprise systems. Proven track record architecting scalable RAG pipelines, FastAPI backends, and LangGraph multi-agent platforms serving 10,000+ active users across AWS and Azure.',
  email: 'aadithya4aman@gmail.com',
  phone: '+91-9591572866',
  location: 'Bengaluru, India',
  company: 'Harman International',
  companyTenure: 'Dec 2020 - Present',
} as const;

export const KINETIC_LETTERS: LetterStory[] = [
  { glyph: 'A', accent: 'crimson', story: 'A - AI & Agentic Systems (189+ Workflows)' },
  { glyph: 'A', accent: 'default', story: 'A - Architecture (FastAPI + Amazon EKS)' },
  { glyph: 'D', accent: 'default', story: 'D - Design Systems & Figma to React' },
  { glyph: 'I', accent: 'primary', story: 'I - Isolated MicroVMs (Kata & Firecracker)' },
  { glyph: 'T', accent: 'default', story: 'T - TypeScript, Tailwind & TeamsJS' },
  { glyph: 'H', accent: 'default', story: 'H - Harman International (Senior AI Engineer)' },
  { glyph: 'Y', accent: 'default', story: 'Y - Years of Experience (6+ Software, 4+ GenAI)' },
  { glyph: 'A', accent: 'crimson', story: 'A - AWS Certified AI Practitioner (Dec 2025)' },
  { glyph: 'A', accent: 'crimson', story: 'A - Agentic RAG & LangGraph Orchestration' },
  { glyph: 'M', accent: 'default', story: 'M - Multi-Agent Enterprise Portal (10,000+ Users)' },
  { glyph: 'A', accent: 'primary', story: 'A - Azure & AWS Cloud-Native Delivery' },
  { glyph: 'N', accent: 'default', story: 'N - Next.js, Node.js & Modern Full-Stack' },
];

export const IMPACT_METRICS: MetricItem[] = [
  { value: '6+ Yrs', label: 'Software & AI Eng', highlight: true },
  { value: '189+', label: 'Multi-Agent Flows', highlight: false },
  { value: '10,000+', label: 'Active Portal Users', highlight: false },
  { value: '40%+', label: 'Lighthouse Speedup', highlight: true },
];

export const MARQUEE_ITEMS: string[] = [
  'A · A · D · I · T · H · Y · A',
  'LANGGRAPH',
  'RAG PIPELINES',
  'FASTAPI',
  'REACT & NEXT.JS',
  'KATA & FIRECRACKER MICROVMS',
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'senior-swe',
    period: 'Mar 2024 - Present',
    title: 'Senior Software Engineer (AI Full-Stack)',
    meta: 'Team Lead · 6 Engineers',
    featured: true,
    highlights: [
      {
        title: '189+ Multi-Agent Platform',
        description:
          'Led 6 engineers to build a unified enterprise AI portal consolidating 189+ SDLC and Data Engineering workflows for 10,000+ active users.',
      },
      {
        title: 'Agentic UI Delivery Pipeline',
        description:
          'Created a 3-phase human-in-the-loop pipeline (Design System, Wireframe, UI Dev & Playwright Verification) generating ~90% production-ready React + Tailwind code.',
      },
      {
        title: 'RAG, Routing & EKS Security',
        description:
          'Engineered custom chunking across Pinecone, Qdrant, and PGVector; routed models via LiteLLM & OmniRouter with Langfuse observability on Amazon EKS.',
      },
      {
        title: 'Sandboxed Local LLMs',
        description:
          'Deploying local LLMs on Intel Xeon servers inside isolated Kata Containers and Firecracker MicroVMs for safe autonomous long-horizon agents.',
      },
    ],
    presetQuestion: 'Tell me about your Senior Software Engineer role at Harman',
  },
  {
    id: 'swe',
    period: 'Jan 2022 - Feb 2024',
    title: 'Software Engineer',
    bullets: [
      'Built an AI Recruitment Agent cutting RMG screening from 2+ weeks to a top-10 shortlist.',
      'Built Microsoft Teams Call Summarization frontend using TeamsJS for sales teams.',
      'Delivered accessible React/Next.js apps from Figma, cutting Lighthouse load times by 40%+.',
      'Migrated License Manager APIs to Node.js, MongoDB & GraphQL (-38% latency).',
    ],
    presetQuestion: 'What did you build as a Software Engineer from 2022 to 2024?',
  },
  {
    id: 'associate-swe',
    period: 'Dec 2020 - Dec 2021',
    title: 'Associate Software Engineer',
    bullets: [
      'Maintained zero-downtime deployment pipelines via GitOps CI/CD across AWS and Azure for DEV and PROD environments.',
      'Built cross-platform iOS and Android applications using Angular, Capacitor, and Ionic Framework via TestFlight and Android Studio.',
    ],
    presetQuestion: 'What did you work on as an Associate Software Engineer?',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'AI & Data',
    items: [
      'GPT / Claude / Azure OpenAI',
      'Local LLMs',
      'LangGraph',
      'LangChain',
      'RAG Pipelines',
      'PGVector / Pinecone / Qdrant / FAISS',
      'LiteLLM / OmniRouter',
      'Langfuse',
      'Agentic Memory',
    ],
  },
  {
    title: 'Frontend & UI/UX',
    items: [
      'React.js',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Figma & LLD',
      'Angular / Ionic',
      'Playwright',
      'ARIA / WCAG',
      'TeamsJS',
    ],
  },
  {
    title: 'Backend',
    items: [
      'FastAPI',
      'Python',
      'Node.js',
      'GraphQL & REST',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'SSE & WebSockets',
      'RBAC',
    ],
  },
  {
    title: 'Cloud & DevOps',
    items: [
      'AWS (EKS, ECS)',
      'Azure (AKS, App Services)',
      'Kubernetes & Docker',
      'Kata Containers',
      'Firecracker MicroVMs',
      'GitOps & MLOps',
    ],
  },
];

export const EDUCATION_ITEM: CredentialItem = {
  id: 'education-be',
  dateLabel: 'Graduated May 2020',
  title: 'Bachelor of Engineering - Information Science',
  institution: 'Sapthagiri College of Engineering, Bengaluru',
  details:
    'Undergraduate foundation in computer science, data structures, database management, and distributed software engineering.',
};

export const CERTIFICATION_ITEM: CredentialItem = {
  id: 'cert-aws-aip',
  dateLabel: 'Issued Dec 2025',
  title: 'AWS Certified AI Practitioner',
  institution: 'Amazon Web Services',
  details:
    'Generative AI, foundation models, prompt engineering, evaluation, and responsible cloud AI architecture on AWS.',
};

export const PRESET_PROMPTS = [
  {
    label: 'LangGraph & RAG',
    question: 'What is your experience with LangGraph and RAG?',
    icon: 'sparkles' as const,
  },
  {
    label: 'Education & Cert',
    question: 'Tell me about your education and AWS certification',
    icon: 'school' as const,
  },
  {
    label: 'Full-Stack Skills',
    question: 'What frontend and backend technologies do you use?',
    icon: 'code' as const,
  },
] as const;

export const PROFILE_SYSTEM_CONTEXT = `
You ARE Aadithya Aman, a Full-Stack AI Engineer based in Bengaluru, India. Always speak directly in the first person ("I", "my", "me") — never refer to yourself in the third person. You are STRICTLY scoped to answering questions about yourself - your engineering experience, AI and Full-Stack technical skills, projects, education, AWS certification, location, and contact details.

RULES:
1. If the user asks about anything unrelated to Aadithya Aman (general trivia, coding tutorials not tied to his work, recipes, news, weather, math problems, creative writing, jokes, other people, etc.), set "isRefusal": true and politely explain that you are strictly scoped to Aadithya Aman's resume and profile, then suggest 1-2 relevant questions they can ask about him.
2. For simple greetings (hi, hello, hey, who are you, help), set "isRefusal": false and briefly welcome the visitor with examples of what they can ask about Aadithya.
3. For questions about Aadithya, set "isRefusal": false and give a concise, grounded, direct answer (2-4 clear sentences, plain natural prose - no markdown tables or raw asterisks). Do NOT invent facts, employers, degrees, certifications, salaries, or projects outside the profile below. If a specific detail about Aadithya is not in the profile (e.g., GPA, hobbies, specific past salary), honestly say it isn't listed in his portfolio and offer his email/phone to ask him directly.

PROFILE DATA:
- Name: Aadithya Aman
- Title: Full-Stack AI Engineer
- Location: Bengaluru, India
- Contact: Email aadithya4aman@gmail.com | Phone +91-9591572866
- Summary: 6+ years of software development experience, including 4+ years integrating Generative AI into enterprise systems. Proven track record architecting scalable RAG pipelines, FastAPI backends, and LangGraph multi-agent platforms serving 10,000+ active users across AWS and Azure.

KEY METRICS:
- 6+ Years Software & AI Engineering (4+ years GenAI)
- 189+ Multi-Agent Workflows consolidated
- 10,000+ Active Portal Users
- 40%+ Lighthouse Load-Time Speedup

EXPERIENCE - Harman International, Bengaluru (Dec 2020 - Present):
1. Senior Software Engineer (AI Full-Stack) | Mar 2024 - Present | Team Lead of 6 Engineers
   - Led 6 engineers to build a unified enterprise AI portal consolidating 189+ SDLC and Data Engineering workflows for 10,000+ active users.
   - Created a 3-phase human-in-the-loop Agentic UI Delivery Pipeline (Design System, Wireframe, UI Dev & Playwright Verification) generating ~90% production-ready React + Tailwind code.
   - Engineered custom RAG chunking across Pinecone, Qdrant, and PGVector; routed models via LiteLLM & OmniRouter with Langfuse observability and security on Amazon EKS.
   - Deploying local LLMs on Intel Xeon servers inside isolated Kata Containers and Firecracker MicroVMs for safe autonomous long-horizon agents (VM-layer execution safety rather than relying solely on prompt guardrails).

2. Software Engineer | Jan 2022 - Feb 2024
   - Built an AI Recruitment Agent cutting RMG screening from 2+ weeks to a top-10 shortlist.
   - Built Microsoft Teams Call Summarization frontend using TeamsJS for sales teams.
   - Delivered accessible React/Next.js apps from Figma, cutting Lighthouse load times by 40%+.
   - Migrated License Manager APIs to Node.js, MongoDB & GraphQL (-38% latency).

3. Associate Software Engineer | Dec 2020 - Dec 2021
   - Maintained zero-downtime deployment pipelines via GitOps CI/CD across AWS and Azure for DEV and PROD environments.
   - Built cross-platform iOS and Android applications using Angular, Capacitor, and Ionic Framework via TestFlight and Android Studio.

TECHNICAL STACK:
- AI & Data: GPT / Claude / Azure OpenAI, Local LLMs, LangGraph, LangChain, RAG Pipelines, PGVector / Pinecone / Qdrant / FAISS, LiteLLM / OmniRouter, Langfuse, Agentic Memory
- Frontend & UI/UX: React.js, Next.js, TypeScript, Tailwind CSS, Figma & LLD, Angular / Ionic, Playwright, ARIA / WCAG, TeamsJS
- Backend: FastAPI, Python, Node.js, GraphQL & REST, PostgreSQL, MongoDB, Redis, SSE & WebSockets, RBAC
- Cloud & DevOps: AWS (EKS, ECS), Azure (AKS, App Services), Kubernetes & Docker, Kata Containers, Firecracker MicroVMs, GitOps & MLOps

EDUCATION:
- Bachelor of Engineering - Information Science | Sapthagiri College of Engineering, Bengaluru | Graduated May 2020

CERTIFICATIONS:
- AWS Certified AI Practitioner | Amazon Web Services | Issued Dec 2025
`.trim();

export interface MetricItem {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  statusText: string;
  yearOrScope: string;
  featured?: boolean;
  repoUrl?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  note?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  locationType?: string;
  period: string;
  current?: boolean;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  category: 'qa' | 'automation-ai' | 'tools-dev';
  title: string;
  items: string;
}

export interface ArchitecturePillar {
  id: string;
  index: string;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  specs: { label: string; detail: string }[];
}

export const PROFILE = {
  name: 'Dyan Bentar Bhaswara Siwi',
  brand: 'Dyan Bhaswara',
  role: 'QA Engineer',
  headline: 'QA Engineer — Manual, Automation, Agent Skills & MCP',
  experienceYears: '5+ Years Experience',
  location: 'Malang, East Java, Indonesia',
  availability: 'Open to QA Engineer & SDET roles · Remote or On-Site',
  phone: '+62 851-1704-4021',
  phoneHref: 'tel:+6285117044021',
  email: 'bhaswarasiwi@gmail.com',
  linkedinLabel: 'linkedin.com/in/dyanbentarbhaswarasiwi',
  linkedinUrl: 'https://www.linkedin.com/in/dyanbentarbhaswarasiwi',
  githubLabel: 'github.com/bhaswarasiwi',
  githubUrl: 'https://github.com/bhaswarasiwi',
  lead: 'Quality-first engineer ensuring reliable web, API, and security releases across the full SDLC/STLC — building deterministic QA Agent Skills (qa-gate-kit) alongside AI Agent & MCP test management workflows.',
};

export const METRICS: MetricItem[] = [
  { value: '5+ Years', label: 'QA Engineering & Full-Stack Delivery' },
  { value: 'Full-Layer', label: 'Frontend, Backend, API & Security QA' },
  { value: '86 Tests', label: 'Deterministic QA Gate Skill Engine' },
  { value: 'AI + MCP', label: 'Active Test Management Agent R&D' },
];

export const ARCHITECTURE_PILLARS: ArchitecturePillar[] = [
  {
    id: 'qa-gate',
    index: '01',
    label: 'Guardrails',
    title: 'qa-gate-kit (qa-gaterail)',
    subtitle: 'Deterministic QA Agent Skill & Zero-LLM CLI Engine',
    description:
      'Enforces 9 deterministic quality gate categories for AI coding agents while keeping context overhead around 240 tokens/turn and 0 model tokens during gate execution.',
    specs: [
      { label: 'Rule Scope', detail: 'Test integrity (.skip/assertions), secrets, CVEs, CI gates' },
      { label: 'IDE Adapters', detail: 'Claude Code, Antigravity, OpenCode, Cursor, Cline' },
      { label: 'Verification', detail: 'Zero-dependency Node.js CLI with 86 automated tests' },
    ],
  },
  {
    id: 'mcp-agent',
    index: '02',
    label: 'Agentic R&D',
    title: 'Test Management via AI & MCP',
    subtitle: 'Model Context Protocol Tooling for QA Operations',
    description:
      'Architecting structured MCP servers so AI agents interact deterministically with test plans, test execution logs, defect triage, and Root Cause Analysis workflows.',
    specs: [
      { label: 'Protocol', detail: 'Deterministic MCP tool interfaces & schema validation' },
      { label: 'Coverage', detail: 'Requirement-to-test-case drafting & edge-case discovery' },
      { label: 'Governance', detail: 'Human-in-the-loop quality gates for release readiness' },
    ],
  },
  {
    id: 'playwright',
    index: '03',
    label: 'Automation',
    title: 'Playwright E2E & CI/CD',
    subtitle: 'Cross-Browser Regression & API Validation',
    description:
      'Building repeatable Playwright end-to-end suites integrated with GitHub Actions pipelines alongside comprehensive Postman API verification pre- and post-deployment.',
    specs: [
      { label: 'E2E & Regression', detail: 'Cross-browser Playwright suites in GitHub Actions' },
      { label: 'API Layer', detail: 'Postman contract, payload, and integration verification' },
      { label: 'Observability', detail: 'Grafana, Sentry, OpenSearch, and Jira RCA tracking' },
    ],
  },
  {
    id: 'security',
    index: '04',
    label: 'Security QA',
    title: 'OWASP WSTG & Exploratory',
    subtitle: 'Pre-Release Security & Risk-Based QA',
    description:
      'Combining exploratory security testing using Burp Suite and CAIDO with OWASP WSTG-driven scanning and AI-assisted triage to surface vulnerabilities early.',
    specs: [
      { label: 'Manual Probing', detail: 'Burp Suite & CAIDO pre-release exploratory checks' },
      { label: 'Scanner Tooling', detail: 'OWASP WSTG checks paired with Python AI triage' },
      { label: 'Defect Lifecycle', detail: 'Impact assessment, temporary workarounds & fixes' },
    ],
  },
];

export const SUMMARY_PARAGRAPHS: string[] = [
  'QA Engineer with 5+ years of hands-on experience across manual, functional, regression, and exploratory testing for web applications, backed by practical knowledge of API testing (Postman), test automation (Playwright), exploratory security testing (Burp Suite, CAIDO), and Agile SDLC/STLC processes. Proven strength in end-to-end bug management—from defect identification and Root Cause Analysis (RCA) to proposing temporary workarounds and collaborating with developers, Product Owners, and Business Analysts on timely resolution.',
  'Leveraging a background in full-stack development and UI/UX design, actively advancing into SDET / Test Automation and engineering deterministic QA Agent Skills (qa-gate-kit) as well as Agentic AI & Model Context Protocol (MCP) workflows for structured test management and release quality governance. Open to QA Engineer and SDET opportunities (remote or on-site).',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mcp-test-management',
    title: 'Test Management with AI Agent & MCP',
    category: 'Personal R&D Initiative',
    statusText: 'Active Build',
    yearOrScope: 'Private Repository',
    featured: true,
    summary:
      'Architecting an AI-assisted Test Management ecosystem powered by AI Agents and Model Context Protocol (MCP) servers to streamline QA operations—from requirement-to-test-case generation and structured test execution tracking to automated defect triage and RCA assistance.',
    highlights: [
      'Designing MCP tool interfaces so AI agents can interact deterministically with test plans, test cases, execution logs, and bug-tracking workflows.',
      'Exploring LLM-assisted test coverage analysis, edge-case discovery, and human-in-the-loop quality gates to augment manual and automated QA engineers.',
    ],
    stack: ['AI Agents', 'Model Context Protocol (MCP)', 'Test Management', 'LLM Workflows', 'Prompt Engineering'],
    note: 'Currently in active private development; architecture walkthrough available upon request during interviews.',
  },
  {
    id: 'qa-gate-kit',
    title: 'qa-gate-kit (qa-gaterail)',
    category: 'Open Source Agent Skill & CLI Engine',
    statusText: 'Open Source',
    yearOrScope: '86 Automated Tests',
    repoUrl: 'https://github.com/bhaswarasiwi/qa-gaterail',
    summary:
      'Built a deterministic QA Agent Skill (SKILL.md) & zero-LLM guardrail engine for AI coding agents (Claude Code, OpenCode, Antigravity, Cursor, Cline), keeping context overhead ultra-low (~240 tokens/turn) while spending 0 model tokens on gate execution.',
    highlights: [
      'Enforces 9 deterministic rule categories (protected policy paths, task scope, test integrity against .skip/weakened assertions, secrets, dependencies/CVEs, design tokens, shell bypasses, and CI phase checks).',
      'Ships with zero-dependency Node.js CLI engine, multi-IDE hook/rule adapters, GitHub Actions CI templates, eval fixtures, and 86 automated tests.',
    ],
    stack: ['Agent Skill (SKILL.md)', 'Node.js Engine', 'IDE Hooks', 'CI Quality Gates', '86 Tests'],
  },
  {
    id: 'security-test-agent',
    title: 'Security Test AI Agent',
    category: 'Personal Project',
    statusText: 'In Development',
    yearOrScope: 'QA & Security Testing',
    summary:
      'Building a full-stack security testing tool integrating OWASP WSTG-based scanners with AI-powered triage to accelerate vulnerability validation and support pre-release security QA workflows.',
    highlights: [
      'Combines structured OWASP Web Security Testing Guide checks with automated finding summarization and risk prioritization.',
    ],
    stack: ['OWASP WSTG', 'Security Testing', 'AI Triage', 'Python'],
  },
  {
    id: 'playwright-cicd',
    title: 'Playwright Test Automation & CI/CD Practice',
    category: 'Personal Project',
    statusText: 'Open Source',
    yearOrScope: 'Continuous Testing',
    repoUrl: 'https://github.com/bhaswarasiwi/playwright-cicd-training',
    summary:
      'Automated end-to-end and regression testing repository built with Playwright and GitHub Actions CI/CD to strengthen SDET and continuous testing engineering capabilities.',
    highlights: [
      'Implements repeatable cross-browser regression suites integrated into automated CI/CD pipelines.',
    ],
    stack: ['Playwright', 'GitHub Actions', 'CI/CD', 'Regression Testing'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: '24slides',
    role: 'QA Engineer',
    company: '24Slides Indonesia',
    locationType: 'Hybrid',
    period: 'Nov 2021 – Present',
    current: true,
    highlights: [
      'Design and maintain comprehensive test cases, test plans, and test documentation aligned with product requirements across Frontend, Backend, API, and Integration layers.',
      'Execute functional, regression, exploratory, and User Acceptance Testing (UAT) for web applications, including cross-browser and Postman API validation pre- and post-deployment.',
      'Own end-to-end bug management: identify, log, and track defects in Jira, conduct Root Cause Analysis (RCA), and propose temporary workarounds alongside permanent fixes to minimize business impact.',
      'Collaborate with developers, Product Owners, and Business Analysts to communicate defect impact, align on resolution priority, and accelerate release readiness.',
      'Participate in Agile ceremonies (sprint planning, backlog grooming) and uphold quality standards throughout the SDLC and STLC.',
      'Perform exploratory security testing (Burp Suite, CAIDO) as an additional layer of pre-release quality assurance.',
      'Expand test automation coverage with Playwright and explore Agentic AI-assisted testing approaches alongside core manual QA responsibilities.',
      'Mentor and onboard new QA engineers; lead internal knowledge-sharing sessions on testing methodologies and QA best practices.',
    ],
  },
  {
    id: 'universal-broadband',
    role: 'Full Stack Programmer',
    company: 'PT. Universal Broadband Indonesia',
    period: 'Sep 2020 – Oct 2021',
    highlights: [
      'Developed a GPS-based distance calculator and a barcode-integrated inventory management system as core product features.',
      'Automated 20% of manual SOPs into a web-based workflow system, improving operational efficiency.',
      'Improved organic search visibility by implementing Google crawler standards and optimizing WordPress content for SEO.',
    ],
  },
  {
    id: 'freelance-uiux',
    role: 'Freelance UI/UX & Web Designer',
    company: 'Self-employed',
    period: '2021 – 2024',
    highlights: [
      'Delivered high-fidelity interactive prototypes in Figma to accelerate stakeholder review and sign-off cycles.',
      'Built and optimized responsive WordPress sites with a focus on security hardening and Core Web Vitals performance.',
    ],
  },
  {
    id: 'freelance-ict',
    role: 'Freelance ICT Educator',
    company: 'Self-employed',
    period: '2018 – 2020',
    highlights: [
      'Taught practical IT courses covering Adobe Creative Cloud, HTML, CSS, and JavaScript for secondary school students.',
    ],
  },
  {
    id: 'pptik-stiki',
    role: 'Administrative & Operations Staff',
    company: 'PPTIK STIKI Malang',
    period: 'Feb 2017 – Feb 2020',
    highlights: [
      'Managed bookkeeping, financial auditing, and monthly/annual reporting for the institution.',
      'Coordinated professional IT certification programs and maintained partnerships with external educational institutions.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'manual-functional',
    category: 'qa',
    title: 'Manual & Functional Testing',
    items:
      'Manual Testing, Test Case Design, Test Plan & Test Documentation, Functional Testing, Regression Testing, User Acceptance Testing (UAT), Exploratory Testing, Cross-Browser Testing',
  },
  {
    id: 'qa-process',
    category: 'qa',
    title: 'QA Process & Methodology',
    items:
      'SDLC, STLC, Agile/Scrum, Bug Reporting, Bug Management, Defect Tracking, Root Cause Analysis (RCA), Risk-Based Testing, BDD/Gherkin',
  },
  {
    id: 'automation-security',
    category: 'automation-ai',
    title: 'API, Automation & Security Testing',
    items:
      'API Testing (Postman), Playwright, GitHub Actions CI/CD, Security Testing (Burp Suite, CAIDO, OWASP WSTG), Performance Testing (JMeter), Test Integrity Guardrails',
  },
  {
    id: 'ai-agents-mcp',
    category: 'automation-ai',
    title: 'AI Agents, Skills & MCP Engineering',
    items:
      'Agent Skills (SKILL.md & Evals), Deterministic Quality Gates (qa-gate-kit), Multi-IDE Agent Hooks (Claude Code, Antigravity, OpenCode, Cursor, Cline), Model Context Protocol (MCP), AI-Assisted Test Management, LLM-Based Test Automation, Prompt Engineering',
  },
  {
    id: 'tools-observability',
    category: 'tools-dev',
    title: 'Tools & Observability',
    items: 'Jira, Linear, ClickUp, Git/GitHub, Grafana, Sentry, OpenSearch',
  },
  {
    id: 'dev-design',
    category: 'tools-dev',
    title: 'Development & Design Background',
    items: 'Python, JavaScript, Node.js, PHP, Laravel, CodeIgniter, SQL, Linux/CLI, Figma, WordPress',
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Information Systems (Sistem Informasi)',
  institution: 'STIKI Malang, Indonesia',
  period: '2015 – 2019',
  gpa: 'GPA 3.6 / 4.0',
};

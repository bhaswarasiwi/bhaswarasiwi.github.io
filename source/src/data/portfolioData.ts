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
  role: 'QA Engineer & SDET',
  headline: 'QA Engineer & SDET — Bug Management, AI Workflow Automation, Agent Skills & MCP',
  experienceYears: '5+ Years Experience',
  location: 'Malang, East Java, Indonesia',
  positioning: 'Quality Engineering, SDET, AI Workflow Automation & Web Audits',
  phone: '+62 851-1704-4021',
  phoneHref: 'tel:+6285117044021',
  email: 'bhaswarasiwi@gmail.com',
  linkedinLabel: 'linkedin.com/in/dyanbentarbhaswarasiwi',
  linkedinUrl: 'https://www.linkedin.com/in/dyanbentarbhaswarasiwi',
  githubLabel: 'github.com/bhaswarasiwi',
  githubUrl: 'https://github.com/bhaswarasiwi',
  lead: 'Quality-first engineer with 5+ years of experience executing tens of thousands of test scenarios, managing thousands of structured test cases, and owning end-to-end bug management (triage, RCA, and release risk mitigation) — alongside building AI workflow automation, deterministic QA Agent Skills (qa-gate-kit), MCP tooling, and high-reliability web applications.',
};

export const METRICS: MetricItem[] = [
  { value: '5+ Years', label: 'Quality Engineering & Full-Stack Web Delivery' },
  { value: '10,000+', label: 'Test Scenarios Executed & Thousands Managed' },
  { value: 'End-to-End', label: 'Bug Management, RCA & Release Risk Control' },
  { value: 'AI + MCP', label: 'AI Workflow Automation & QA Guardrails' },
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
      { label: 'Verification', detail: 'Zero-dependency Node.js CLI verified by 86 automated tests' },
    ],
  },
  {
    id: 'mcp-agent',
    index: '02',
    label: 'Agentic R&D',
    title: 'Test Management via AI & MCP',
    subtitle: 'Model Context Protocol Tooling for QA Operations',
    description:
      'Architecting structured MCP servers so AI agents interact deterministically with large-scale test plans, execution logs, defect triage, and Root Cause Analysis workflows.',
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
    label: 'Security & Web Audits',
    title: 'OWASP WSTG & Quality Audits',
    subtitle: 'Pre-Release Security, Performance & Web Delivery',
    description:
      'Combining exploratory security audits using Burp Suite and CAIDO with OWASP WSTG scanning, Core Web Vitals optimization, and AI-assisted triage to prevent production risk.',
    specs: [
      { label: 'Manual Audits', detail: 'Burp Suite & CAIDO pre-release security checks' },
      { label: 'Scanner Tooling', detail: 'OWASP WSTG checks paired with Python AI triage' },
      { label: 'Defect Lifecycle', detail: 'Impact assessment, temporary workarounds & fixes' },
    ],
  },
];

export const SUMMARY_PARAGRAPHS: string[] = [
  'Quality Assurance Engineer and SDET practitioner with 5+ years of experience safeguarding software reliability and release predictability across web, API, and integration layers. Proven track record designing and managing thousands of structured test cases, executing tens of thousands of functional, regression, UAT, and exploratory scenarios, and owning end-to-end bug management—from reproduction and severity triage to Root Cause Analysis (RCA) and temporary workaround strategies that protect business continuity.',
  'Combining a background in full-stack engineering and UI/UX architecture with modern AI workflow automation, builds and audits production web platforms with strong security and Core Web Vitals standards while engineering deterministic QA Agent Skills (qa-gate-kit), Playwright CI/CD pipelines, and Model Context Protocol (MCP) test management systems that help engineering teams ship faster with measurable quality.',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mcp-test-management',
    title: 'Test Management with AI Agent & MCP',
    category: 'AI Workflow Automation & QA R&D',
    statusText: 'Active Build',
    yearOrScope: 'Private Repository',
    featured: true,
    summary:
      'Architecting an AI-assisted Test Management ecosystem powered by AI Agents and Model Context Protocol (MCP) servers to accelerate requirement-to-test-case design, orchestrate execution across thousands of scenarios, and streamline automated defect triage and RCA.',
    highlights: [
      'Designing deterministic MCP tool interfaces so AI agents interact reliably with test plans, test suites, execution logs, and bug-tracking workflows.',
      'Combining LLM-assisted coverage gap analysis and edge-case discovery with human-in-the-loop quality gates to maintain auditability for engineering leads.',
    ],
    stack: ['AI Agents', 'Model Context Protocol (MCP)', 'AI Workflow Automation', 'Test Management', 'Bug Triage'],
    note: 'In active private development; architecture walkthrough available upon technical discussion.',
  },
  {
    id: 'qa-gate-kit',
    title: 'qa-gate-kit (qa-gaterail)',
    category: 'Open Source Agent Skill & CLI Engine',
    statusText: 'Open Source',
    yearOrScope: 'Zero-LLM Guardrails',
    repoUrl: 'https://github.com/bhaswarasiwi/qa-gaterail',
    summary:
      'Engineered a deterministic QA Agent Skill (SKILL.md) and zero-LLM guardrail engine for AI coding agents (Claude Code, OpenCode, Antigravity, Cursor, Cline), reducing context overhead to ~240 tokens/turn while spending 0 model tokens on gate execution.',
    highlights: [
      'Enforces 9 deterministic rule categories covering protected policy paths, task scope, test integrity (blocking .skip and weakened assertions), secrets, dependency CVEs, design tokens, shell bypasses, and CI phase gates.',
      'Ships with a zero-dependency Node.js CLI engine, multi-IDE hook/rule adapters, GitHub Actions CI templates, behavioral evals, and an 86-test verification suite.',
    ],
    stack: ['Agent Skill (SKILL.md)', 'Node.js CLI', 'IDE Hooks', 'CI Quality Gates', 'Deterministic QA'],
  },
  {
    id: 'security-test-agent',
    title: 'Security Test AI Agent',
    category: 'Security Audit & AI Triage',
    statusText: 'In Development',
    yearOrScope: 'OWASP WSTG + AI',
    summary:
      'Building a full-stack security auditing tool integrating OWASP WSTG-based scanners with AI-powered finding triage to accelerate vulnerability validation and pre-release security reviews.',
    highlights: [
      'Pairs structured OWASP Web Security Testing Guide checks with automated risk prioritization and developer-ready remediation summaries.',
    ],
    stack: ['OWASP WSTG', 'Security Audits', 'AI Triage', 'Python'],
  },
  {
    id: 'playwright-cicd',
    title: 'Playwright Test Automation & CI/CD Suite',
    category: 'SDET & Release Automation',
    statusText: 'Open Source',
    yearOrScope: 'Continuous Testing',
    repoUrl: 'https://github.com/bhaswarasiwi/playwright-cicd-training',
    summary:
      'End-to-end automated regression framework built with Playwright and GitHub Actions CI/CD to validate critical user journeys and shorten release verification cycles.',
    highlights: [
      'Implements repeatable cross-browser regression suites wired into automated CI/CD quality gates.',
    ],
    stack: ['Playwright', 'SDET', 'GitHub Actions', 'CI/CD', 'Regression Testing'],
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
      'Design, govern, and maintain thousands of structured test cases and test plans aligned with product requirements across Frontend, Backend, API, and Integration layers.',
      'Execute tens of thousands of functional, regression, exploratory, and UAT scenarios across release cycles, including cross-browser and Postman API validation pre- and post-deployment.',
      'Own end-to-end bug management in Jira: reproduce and log defects, lead severity/business-impact triage, conduct Root Cause Analysis (RCA), and propose temporary workarounds alongside permanent fixes.',
      'Partner with Engineering Leads, Product Owners, and Business Analysts to align resolution priorities, reduce release risk, and accelerate production sign-off.',
      'Embed quality standards across Agile SDLC and STLC ceremonies (sprint planning, backlog grooming, and release readiness reviews).',
      'Conduct pre-release exploratory security audits (Burp Suite, CAIDO) as an added safeguard against application vulnerabilities.',
      'Expand automated regression coverage using Playwright and architect AI-assisted QA workflows to scale team testing capacity.',
      'Mentor and onboard QA engineers while leading internal knowledge-sharing sessions on testing strategy, bug management, and quality best practices.',
    ],
  },
  {
    id: 'universal-broadband',
    role: 'Full Stack Programmer',
    company: 'PT. Universal Broadband Indonesia',
    period: 'Sep 2020 – Oct 2021',
    highlights: [
      'Engineered a GPS-based distance calculator and a barcode-integrated inventory management system as core operational products.',
      'Automated 20% of manual SOPs into a web-based workflow system, measurably improving operational throughput.',
      'Elevated organic search visibility through technical SEO, Google crawler compliance, and WordPress performance optimization.',
    ],
  },
  {
    id: 'freelance-uiux',
    role: 'Web Designer, UI/UX & Technical Auditor',
    company: 'Independent Consulting & Delivery',
    period: '2021 – 2024',
    highlights: [
      'Delivered end-to-end web platforms and high-fidelity interactive prototypes in Figma to accelerate stakeholder alignment and launch timelines.',
      'Executed website security hardening, technical QA audits, and Core Web Vitals performance tuning for production client sites.',
    ],
  },
  {
    id: 'freelance-ict',
    role: 'ICT Educator',
    company: 'Independent',
    period: '2018 – 2020',
    highlights: [
      'Delivered practical software and web fundamentals curriculum covering HTML, CSS, JavaScript, and Adobe Creative Cloud.',
    ],
  },
  {
    id: 'pptik-stiki',
    role: 'Administrative & Operations Staff',
    company: 'PPTIK STIKI Malang',
    period: 'Feb 2017 – Feb 2020',
    highlights: [
      'Managed institutional bookkeeping, financial auditing, and monthly/annual operational reporting.',
      'Coordinated IT certification programs and maintained partnerships with external educational institutions.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'manual-functional',
    category: 'qa',
    title: 'Quality Engineering & Large-Scale Test Management',
    items:
      'Large-Scale Test Suite Management (1,000+ Cases), High-Volume Scenario Execution (10,000+), Test Strategy & Test Plans, Functional Testing, Regression Testing, User Acceptance Testing (UAT), Exploratory Testing, Cross-Browser Testing',
  },
  {
    id: 'qa-process',
    category: 'qa',
    title: 'Bug Management & Release Governance',
    items:
      'End-to-End Bug Management, Defect Triage & Severity Prioritization, Root Cause Analysis (RCA), Workaround & Risk Mitigation, Release Sign-Off, SDLC, STLC, Agile/Scrum, Risk-Based Testing, BDD/Gherkin',
  },
  {
    id: 'automation-security',
    category: 'automation-ai',
    title: 'SDET, Automation & Security Audits',
    items:
      'Playwright Test Automation, API Testing (Postman), GitHub Actions CI/CD, Security Audits (Burp Suite, CAIDO, OWASP WSTG), Performance Testing (JMeter), Core Web Vitals Audits, Test Integrity Guardrails',
  },
  {
    id: 'ai-agents-mcp',
    category: 'automation-ai',
    title: 'AI Workflow Automation, Agent Skills & MCP',
    items:
      'AI Workflow Automation, Agent Skills (SKILL.md & Evals), Deterministic Quality Gates (qa-gate-kit), Multi-IDE Agent Hooks (Claude Code, Antigravity, OpenCode, Cursor, Cline), Model Context Protocol (MCP), AI-Assisted Test Management, LLM-Based Triage & Prompt Engineering',
  },
  {
    id: 'tools-observability',
    category: 'tools-dev',
    title: 'Observability & Delivery Tooling',
    items: 'Jira, Linear, ClickUp, Git/GitHub, Grafana, Sentry, OpenSearch',
  },
  {
    id: 'dev-design',
    category: 'tools-dev',
    title: 'Web Delivery, Full-Stack & Architecture',
    items: 'End-to-End Web Application Delivery, Python, TypeScript, JavaScript, Node.js, React, PHP, Laravel, CodeIgniter, SQL, Linux/CLI, Figma, WordPress',
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Information Systems (Sistem Informasi)',
  institution: 'STIKI Malang, Indonesia',
  period: '2015 – 2019',
  gpa: 'GPA 3.6 / 4.0',
};

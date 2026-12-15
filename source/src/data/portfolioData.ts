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
  category: 'qa' | 'automation-ai' | 'tools-dev' | 'leadership';
  title: string;
  items: string;
}

export interface PhilosophyPillar {
  index: string;
  title: string;
  detail: string;
}

export const PROFILE = {
  name: 'Dyan Bentar Bhaswara Siwi',
  brand: 'Dyan Bhaswara',
  role: 'QA Engineer & SDET',
  headline: 'QA Engineer & SDET — Bug Management, Shift-Left Analysis, AI Workflow Automation & MCP',
  experienceYears: '5+ Years Experience',
  location: 'Malang, East Java, Indonesia',
  positioning: 'Quality Engineering, SDET, Shift-Left Analysis, AI Workflow Automation & Web Audits',
  phone: '+62 851-1704-4021',
  phoneHref: 'tel:+6285117044021',
  email: 'bhaswarasiwi@gmail.com',
  linkedinLabel: 'linkedin.com/in/dyanbentarbhaswarasiwi',
  linkedinUrl: 'https://www.linkedin.com/in/dyanbentarbhaswarasiwi',
  githubLabel: 'github.com/bhaswarasiwi',
  githubUrl: 'https://github.com/bhaswarasiwi',
  lead: 'Quality-first engineer with 5+ years of experience executing tens of thousands of test scenarios, managing thousands of structured test cases, performing shift-left business & gap analysis, and owning end-to-end bug management (triage, RCA, and risk mitigation) — alongside building AI workflow automation, deterministic QA Agent Skills (qa-gate-kit), MCP tooling, and audited web platforms.',
};

export const METRICS: MetricItem[] = [
  { value: '5+ Years', label: 'Quality Engineering & Full-Stack Web Delivery' },
  { value: '10,000+', label: 'Test Scenarios Executed & Thousands Managed' },
  { value: 'End-to-End', label: 'Bug Management, Shift-Left & Release Control' },
  { value: 'AI + MCP', label: 'Governed AI Workflows & Deterministic Skills' },
];

export const SUMMARY_PARAGRAPHS: string[] = [
  'Quality Assurance Engineer and SDET practitioner with 5+ years of experience safeguarding software reliability and release predictability across web, API, and integration layers. Proven track record in shift-left business requirement analysis—auditing specification and edge-case gaps before development starts—alongside managing thousands of structured test cases, executing tens of thousands of functional, regression, integration, and exploratory scenarios, and owning end-to-end bug management (reproduction, severity triage, Root Cause Analysis, and workaround mitigation).',
  'Combining full-stack engineering and UI/UX foundations with Browser DevTools debugging, Playwright CI/CD automation, and pre-release security audits (Burp Suite, CAIDO, OWASP WSTG). Approaches AI as a disciplined engineering collaborator—not a replacement for human judgment—using AI to sharpen analytical accuracy and build deterministic libraries and guardrails (qa-gate-kit, MCP test management workflows) while maintaining strict human control over architecture, boundaries, and resource governance.',
];

export const OPERATING_PHILOSOPHY: PhilosophyPillar[] = [
  {
    index: '01',
    title: 'Controlled Quality & Shift-Left Mitigation',
    detail:
      'Effective QA begins before code is written: analyzing business needs, spotting requirement and edge-case gaps early, understanding implementation boundaries, and preparing mitigations so releases remain controlled and predictable.',
  },
  {
    index: '02',
    title: 'AI as a Collaborator, Human Judgment in Control',
    detail:
      'AI does not replace engineering judgment—it sharpens analysis, increases accuracy, and enables an individual engineer to build deterministic skills and libraries once difficult to create solo, while humans govern architecture and quality decisions.',
  },
  {
    index: '03',
    title: 'Deterministic Guardrails Over Blind Delegation',
    detail:
      'Rather than delegating everything blindly to LLMs, every AI workflow is bounded by deterministic checks, clear resource ownership, and verifiable test evidence so systems remain trustworthy in production.',
  },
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
      'Partner in shift-left business & requirement analysis: audit product specifications, acceptance criteria, and edge-case gaps before development to align implementation boundaries and prepare risk mitigations.',
      'Design, govern, and maintain thousands of structured test cases while executing tens of thousands of functional, smoke, regression, integration, and exploratory scenarios across Frontend, Backend, API, and Browser DevTools layers.',
      'Own end-to-end bug management in Jira: reproduce and isolate issues via Network/Console/Sentry logs, lead severity/business-impact triage, conduct Root Cause Analysis (RCA), and propose temporary workarounds alongside permanent fixes.',
      'Collaborate closely with Engineering Leads, Product Owners, and Business Analysts to align fix priorities, reduce release risk, and govern production readiness.',
      'Uphold quality gates throughout Agile SDLC and STLC ceremonies (sprint planning, backlog grooming, and release verification).',
      'Conduct pre-release exploratory security audits (Burp Suite, CAIDO) as an added layer of defense against application vulnerabilities.',
      'Expand automated regression coverage using Playwright and design governed AI-assisted QA workflows to multiply testing accuracy and throughput.',
      'Mentor and onboard QA engineers while leading internal knowledge-sharing sessions on test design, bug management, and engineering quality practices.',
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
    id: 'manual-test-design',
    category: 'qa',
    title: 'Manual Testing & Scenario Design Depth',
    items:
      'Large-Scale Test Suite Management (1,000+ Cases), High-Volume Scenario Execution (10,000+), Test Case Design (Equivalence Partitioning, Boundary Value Analysis, Decision Tables, State Transition), Functional Testing, Smoke & Sanity Testing, Regression Testing, Integration Testing, Exploratory & Session-Based Testing, Negative & Edge-Case Testing, Cross-Browser & Responsive Testing',
  },
  {
    id: 'shift-left-bug-mgmt',
    category: 'qa',
    title: 'Shift-Left Business Analysis & Bug Management',
    items:
      'Shift-Left Requirement & Gap Auditing, Business Requirement Analysis for Development Readiness, Acceptance Criteria & Edge-Case Review, End-to-End Bug Management, Defect Reproduction & Severity/Priority Triage, Root Cause Analysis (RCA), Workaround & Release Risk Mitigation, Release Sign-Off, SDLC / STLC, Agile / Scrum, Risk-Based Testing, BDD / Gherkin',
  },
  {
    id: 'sdet-api-automation',
    category: 'automation-ai',
    title: 'SDET, Test Automation & API Engineering',
    items:
      'Playwright (E2E Automation, Page Object Model, Locators & Assertions, Test Fixtures, Trace Viewer), REST API Testing & Contract Validation (Postman Collections, Pre-Request & Assertion Scripts, HTTP Status/Auth/Payload Checks, cURL), GitHub Actions CI/CD Quality Gates, Flaky Test Diagnosis & Reporting, Performance Testing (JMeter)',
  },
  {
    id: 'security-web-audits',
    category: 'automation-ai',
    title: 'Security & Web Quality Audits',
    items:
      'Pre-Release Exploratory Security Audits (Burp Suite, CAIDO), OWASP WSTG Methodology, Request/Response Interception & Auth Edge-Case Probing, Core Web Vitals & Lighthouse Performance Audits, Technical SEO & Accessibility Consistency Checks',
  },
  {
    id: 'ai-agents-mcp',
    category: 'automation-ai',
    title: 'AI Workflow Automation, Agent Skills & MCP',
    items:
      'AI Workflow Automation, Deterministic Agent Skills (SKILL.md & Behavioral Evals), Zero-LLM Quality Guardrails (qa-gate-kit), Multi-IDE Agent Hooks (Claude Code, Antigravity, OpenCode, Cursor, Cline), Model Context Protocol (MCP), AI-Assisted Test Management & Defect Triage, Human-in-the-Loop AI Governance, Prompt Engineering',
  },
  {
    id: 'devtools-observability',
    category: 'tools-dev',
    title: 'Browser DevTools, Observability & Debugging',
    items:
      'Chrome / Edge DevTools (Network Inspector, XHR/Fetch & Payload Debugging, Console Error Triage, Application Storage/Cookies/JWT Inspection, DOM/CSS Layout & Performance Profiling, HAR Trace Analysis), Error & Log Correlation (Grafana, Sentry, OpenSearch), SQL Data & Backend State Verification, Linux / CLI',
  },
  {
    id: 'tooling-fullstack',
    category: 'tools-dev',
    title: 'Delivery Tooling & Web Engineering Stack',
    items:
      'Jira, Linear, ClickUp, Git / GitHub (Branching, PR & CI Reviews), End-to-End Web Application Delivery, TypeScript, JavaScript, Python, Node.js, React, PHP, Laravel, CodeIgniter, Figma, WordPress',
  },
  {
    id: 'leadership-soft-skills',
    category: 'leadership',
    title: 'Engineering Ownership & Soft Skills',
    items:
      'Analytical Root-Cause Thinking, Implementation Boundary Awareness & Proactive Mitigation, Cross-Functional Stakeholder Alignment (Product, Engineering, QA), Clear Defect Impact & Risk Communication, QA Mentorship & Onboarding, Structured Documentation & Knowledge Sharing, Ownership Under Release Pressure, Continuous Learning Mindset',
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Information Systems (Sistem Informasi)',
  institution: 'STIKI Malang, Indonesia',
  period: '2015 – 2019',
  gpa: 'GPA 3.6 / 4.0',
};

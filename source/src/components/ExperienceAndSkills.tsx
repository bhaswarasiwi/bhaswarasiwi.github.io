import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { EDUCATION, EXPERIENCES, PROFILE, SKILL_GROUPS } from '../data/portfolioData';

const EASE_SILK = [0.16, 1, 0.3, 1] as const;

type SkillFilter = 'all' | 'qa' | 'automation-ai' | 'tools-dev' | 'leadership';

const FILTER_TABS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'qa', label: 'QA & Shift-Left' },
  { id: 'automation-ai', label: 'Automation, Audits & AI' },
  { id: 'tools-dev', label: 'DevTools & Stack' },
  { id: 'leadership', label: 'Ownership & Soft Skills' },
];

const EXPERIENCE_LEAD_LABELS: Record<string, string[]> = {
  '24slides': [
    'Shift-Left & Gap Analysis',
    'High-Volume Test Execution',
    'End-to-End Bug Management & RCA',
    'Stakeholder & Risk Alignment',
    'Agile SDLC & STLC Governance',
    'Exploratory Security Audits',
    'Playwright & Governed AI QA',
    'QA Mentorship & Leadership',
  ],
};

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-16 md:py-22 border-t border-[#e4dcd0] dark:border-[#2a241f]"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: EASE_SILK }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12"
      >
        <div className="lg:col-span-4">
          <p className="text-xs font-medium text-[#7a4e2d] dark:text-[#d4a373] mb-2">
            02 &middot; Career Trajectory
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1f1b18] dark:text-[#f3ede4]">
            Professional Experience
          </h2>
        </div>
        <div className="lg:col-span-8 flex items-end">
          <p className="font-editorial italic text-lg text-[#5e554b] dark:text-[#b7aba0]">
            5+ years spanning large-scale test governance, end-to-end bug management, full-stack web delivery, technical auditing, and QA mentorship.
          </p>
        </div>
      </motion.div>

      <div className="divide-y divide-[#e4dcd0] dark:divide-[#2a241f] border-t border-b border-[#e4dcd0] dark:border-[#2a241f]">
        {EXPERIENCES.map((exp, idx) => {
          const leadLabels = EXPERIENCE_LEAD_LABELS[exp.id];
          return (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: idx * 0.04, ease: EASE_SILK }}
              className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
            >
              {/* Left Column: Authoritative Tenure & Organization */}
              <div className="lg:col-span-4">
                <p className="font-mono text-xs tabular-nums text-[#7b6f62] dark:text-[#a69a8d]">
                  {exp.period}
                </p>
                <p className="mt-2 text-base font-semibold text-[#1f1b18] dark:text-[#f3ede4]">
                  {exp.company}
                </p>
                {(exp.locationType || exp.current) && (
                  <p className="mt-1 text-xs font-medium text-[#7a4e2d] dark:text-[#d4a373]">
                    {[exp.locationType, exp.current ? 'Current Role' : null].filter(Boolean).join(' · ')}
                  </p>
                )}
              </div>

              {/* Right Column: Role & Impact Breakdown */}
              <div className="lg:col-span-8">
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1f1b18] dark:text-[#f3ede4]">
                  {exp.role}
                </h3>

                {exp.current && leadLabels ? (
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                    {exp.highlights.map((bullet, i) => (
                      <div key={i} className="border-t border-[#e8e0d5] dark:border-[#26201b] pt-3">
                        <h4 className="text-xs font-semibold text-[#7a4e2d] dark:text-[#d4a373]">
                          {leadLabels[i]}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#4d443b] dark:text-[#c9beb2]">
                          {bullet}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul className="mt-4 space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-[#4d443b] dark:text-[#c9beb2]">
                    {exp.highlights.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1 w-1 rounded-full bg-[#7a4e2d] dark:bg-[#d4a373] shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export function SkillsAndContactSection() {
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('all');

  const visibleSkillGroups =
    skillFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.category === skillFilter);

  return (
    <>
      {/* Technical Skills — Unboxed Hairline Grid */}
      <section
        id="skills"
        className="py-16 md:py-22 border-t border-[#e4dcd0] dark:border-[#2a241f]"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_SILK }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <p className="text-xs font-medium text-[#7a4e2d] dark:text-[#d4a373] mb-2">
              04 &middot; Capabilities
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1f1b18] dark:text-[#f3ede4]">
              Technical Skills
            </h2>
            <p className="mt-2 text-sm text-[#5e554b] dark:text-[#b7aba0]">
              Structured across quality engineering, SDET automation, AI workflows, and web delivery—optimized for executive, technical, and ATS/LLM readability.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#f0e9de] dark:bg-[#1e1a16] p-1 border border-[#e3dacd] dark:border-[#2e2721]"
          >
            {FILTER_TABS.map((tab) => {
              const active = skillFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSkillFilter(tab.id)}
                  className={`relative rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                    active
                      ? 'text-[#1f1b18] dark:text-[#f3ede4]'
                      : 'text-[#6e6357] hover:text-[#1f1b18] dark:text-[#a69a8d] dark:hover:text-[#f3ede4]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-white dark:bg-[#2c2520] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          <AnimatePresence mode="popLayout">
            {visibleSkillGroups.map((group, idx) => (
              <motion.div
                key={group.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, delay: idx * 0.02, ease: EASE_SILK }}
                className="border-t border-[#e4dcd0] dark:border-[#2a241f] pt-5"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-base font-semibold tracking-tight text-[#1f1b18] dark:text-[#f3ede4]">
                    {group.title}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-[#96897b]">
                    0{idx + 1}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5e554b] dark:text-[#b7aba0]">
                  {group.items}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Education — Unboxed Editorial Row */}
      <motion.section
        id="education"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: EASE_SILK }}
        className="py-14 md:py-18 border-t border-[#e4dcd0] dark:border-[#2a241f]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-baseline">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#7a4e2d] dark:text-[#d4a373] mb-2">
              05 &middot; Academic Foundation
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1f1b18] dark:text-[#f3ede4]">
              Education
            </h2>
          </div>

          <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <h3 className="text-lg font-semibold text-[#1f1b18] dark:text-[#f3ede4]">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 text-sm text-[#5e554b] dark:text-[#b7aba0]">
                {EDUCATION.institution}
              </p>
            </div>
            <p className="font-mono text-xs tabular-nums text-[#7b6f62] dark:text-[#a69a8d] whitespace-nowrap">
              {EDUCATION.period} &middot; {EDUCATION.gpa}
            </p>
          </div>
        </div>
      </motion.section>

      {/* Editorial Contact Spread */}
      <motion.section
        id="contact"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: EASE_SILK }}
        className="py-16 md:py-22 border-t border-[#e4dcd0] dark:border-[#2a241f]"
      >
        <div className="rounded-2xl bg-[#f7f2e9]/90 dark:bg-[#1c1815]/90 border border-[#e8dfd2] dark:border-[#2e2721] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#7a4e2d] dark:text-[#d4a373] mb-3">
              06 &middot; Next Conversation
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1f1b18] dark:text-[#f3ede4] text-balance">
              Let&rsquo;s build{' '}
              <span className="font-editorial italic font-normal text-[#7a4e2d] dark:text-[#d4a373]">
                reliable releases
              </span>{' '}
              together.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4d443b] dark:text-[#c9beb2]">
              Available for technical discussions, quality audits, and engineering collaboration around large-scale test
              governance, end-to-end bug management, SDET/Playwright automation, AI workflow automation, deterministic Agent
              Skills, Model Context Protocol (MCP), and production web delivery.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#7a4e2d] hover:bg-[#643e23] dark:bg-[#d4a373] dark:hover:bg-[#dfb386] px-5 py-2.5 text-sm font-medium text-[#faf7f2] dark:text-[#1a1410] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email Me</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6ccc0] dark:border-[#342c25] bg-[#faf7f2] dark:bg-[#14110f] px-4 py-2.5 text-sm font-medium text-[#2f2822] dark:text-[#ece3d8] hover:bg-[#e7dfd2] dark:hover:bg-[#26201b] transition-colors whitespace-nowrap shrink-0"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6ccc0] dark:border-[#342c25] bg-[#faf7f2] dark:bg-[#14110f] px-4 py-2.5 text-sm font-medium text-[#2f2822] dark:text-[#ece3d8] hover:bg-[#e7dfd2] dark:hover:bg-[#26201b] transition-colors whitespace-nowrap shrink-0"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.section>
    </>
  );
}

import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { OPERATING_PHILOSOPHY, PROJECTS, SUMMARY_PARAGRAPHS } from '../data/portfolioData';

const EASE_SILK = [0.16, 1, 0.3, 1] as const;

export function SummaryAndProjects() {
  return (
    <>
      {/* Professional Summary & Operating Philosophy — Unboxed Editorial Spread */}
      <motion.section
        id="summary"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: EASE_SILK }}
        className="py-16 md:py-22 border-t border-[#e4dcd0] dark:border-[#2a241f]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#7a4e2d] dark:text-[#d4a373] mb-2">
              01 &middot; Profile
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1f1b18] dark:text-[#f3ede4] text-balance">
              Professional Summary
            </h2>
            <p className="font-editorial italic text-lg text-[#5e554b] dark:text-[#b7aba0] mt-2.5 leading-snug">
              Aligning shift-left business analysis, large-scale test governance, and bug management with governed AI automation.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-5 text-base sm:text-[17px] leading-[1.78] text-[#3a332d] dark:text-[#d5cabd]">
            {SUMMARY_PARAGRAPHS.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            {/* Concise Operating & AI Governance Perspective */}
            <div className="pt-6 mt-6 border-t border-[#e4dcd0] dark:border-[#2a241f]">
              <p className="text-xs font-medium uppercase tracking-wider text-[#7a4e2d] dark:text-[#d4a373] mb-5">
                Engineering Perspective &amp; AI Governance
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {OPERATING_PHILOSOPHY.map((pillar) => (
                  <div key={pillar.index} className="space-y-1.5">
                    <div className="font-mono text-xs tabular-nums text-[#96897b]">
                      {pillar.index}
                    </div>
                    <h3 className="text-sm font-semibold text-[#1f1b18] dark:text-[#f3ede4] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-[#5e554b] dark:text-[#b7aba0]">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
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
            03 &middot; Selected Work &amp; R&amp;D
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1f1b18] dark:text-[#f3ede4] text-balance">
            QA Engineering, Agent Skills &amp; AI Projects
          </h2>
        </div>
        <div className="lg:col-span-8 flex items-end">
          <p className="text-sm sm:text-base leading-relaxed text-[#5e554b] dark:text-[#b7aba0] max-w-2xl">
            Combining deterministic QA guardrails, Playwright CI/CD automation, security auditing, and AI Agent &amp; Model Context Protocol (MCP) workflow engineering.
          </p>
        </div>
      </motion.div>

      {/* Clean Editorial List — Zero Boxed Clutter */}
      <div className="divide-y divide-[#e4dcd0] dark:divide-[#2a241f] border-t border-b border-[#e4dcd0] dark:border-[#2a241f]">
        {PROJECTS.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: index * 0.05, ease: EASE_SILK }}
            className="py-9 sm:py-11 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12"
          >
            {/* Left Meta Column */}
            <div className="lg:col-span-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#6e6357] dark:text-[#a69a8d]">
                <span className="font-mono tabular-nums text-[#96897b]">0{index + 1}</span>
                <span aria-hidden="true">&middot;</span>
                <span className="font-medium text-[#7a4e2d] dark:text-[#d4a373]">
                  {project.statusText}
                </span>
              </div>
              <p className="mt-1.5 text-sm font-medium text-[#3a332d] dark:text-[#d5cabd]">
                {project.category}
              </p>
              <p className="mt-1 font-mono text-xs tabular-nums text-[#7b6f62] dark:text-[#9c8f81]">
                {project.yearOrScope}
              </p>

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#7a4e2d] dark:text-[#d4a373] hover:underline underline-offset-4"
                >
                  <span>View Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            {/* Right Narrative Column */}
            <div className="lg:col-span-8">
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1f1b18] dark:text-[#f3ede4]">
                {project.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base leading-[1.72] text-[#4d443b] dark:text-[#c9beb2]">
                {project.summary}
              </p>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#5e554b] dark:text-[#b7aba0]">
                {project.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 rounded-full bg-[#7a4e2d] dark:bg-[#d4a373] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {project.note && (
                <p className="mt-4 font-editorial italic text-sm text-[#6e6357] dark:text-[#a69a8d]">
                  {project.note}
                </p>
              )}

              <p className="mt-4 text-xs font-mono text-[#7b6f62] dark:text-[#9c8f81]">
                {project.stack.join(' · ')}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

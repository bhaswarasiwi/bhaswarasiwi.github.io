import { motion } from 'motion/react';
import { ArrowLeft, Download } from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  SUMMARY_PARAGRAPHS,
} from '../data/portfolioData';

interface AtsResumeViewProps {
  onExitAts: () => void;
  onPrintPdf: () => void;
}

export function AtsResumeView({ onExitAts, onPrintPdf }: AtsResumeViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="py-8 md:py-12"
    >
      {/* ATS Preview Toolbar */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#dfd7ca] dark:border-[#2e2721] bg-[#faf7f2] dark:bg-[#1c1815] px-5 py-3.5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExitAts}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4d443b] dark:text-[#c9beb2] hover:text-[#1f1b18] dark:hover:text-[#f3ede4] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio View</span>
          </button>
          <span className="text-[#cfc5b7] dark:text-[#3a3129]" aria-hidden="true">|</span>
          <span className="text-xs text-[#6e6357] dark:text-[#a69a8d]">
            Single-column ATS Resume Preview
          </span>
        </div>

        <button
          type="button"
          onClick={onPrintPdf}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#2c221b] dark:bg-[#d4a373] px-3.5 py-1.5 text-xs font-medium text-[#faf7f2] dark:text-[#1a1410] hover:bg-[#433328] dark:hover:bg-[#dfb386] cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      {/* Single-Column ATS Paper Sheet */}
      <article className="mx-auto max-w-3xl rounded-xl border border-[#dfd7ca] dark:border-[#2e2721] bg-[#faf7f2] dark:bg-[#1c1815] p-8 sm:p-12 print:border-0 print:p-0 print:max-w-none print:bg-white">
        <header className="border-b border-[#cfc5b7] dark:border-[#3a3129] pb-4">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1f1b18] dark:text-[#f3ede4] print:text-slate-900">
            {PROFILE.name}
          </h1>
          <p className="mt-1 text-sm font-medium text-[#4d443b] dark:text-[#c9beb2] print:text-slate-700">
            {PROFILE.headline} &middot; {PROFILE.experienceYears}
          </p>
          <p className="mt-2 text-xs text-[#6e6357] dark:text-[#a69a8d] print:text-slate-700 leading-relaxed">
            {PROFILE.location} &middot; {PROFILE.phone} &middot; {PROFILE.email} &middot;{' '}
            {PROFILE.linkedinLabel} &middot; {PROFILE.githubLabel}
          </p>
        </header>

        <section className="mt-6">
          <h2 className="text-xs font-bold tracking-wider uppercase text-[#1f1b18] dark:text-[#f3ede4] border-b border-[#e4dcd0] dark:border-[#2a241f] pb-1">
            Professional Summary
          </h2>
          <div className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#3a332d] dark:text-[#d5cabd] print:text-slate-800">
            {SUMMARY_PARAGRAPHS.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-xs font-bold tracking-wider uppercase text-[#1f1b18] dark:text-[#f3ede4] border-b border-[#e4dcd0] dark:border-[#2a241f] pb-1">
            Professional Experience
          </h2>
          <div className="mt-3 space-y-4">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#1f1b18] dark:text-[#f3ede4]">
                    {exp.role} &mdash; {exp.company}
                    {exp.locationType ? ` (${exp.locationType})` : ''}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-[#6e6357] dark:text-[#a69a8d]">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-1.5 list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#3a332d] dark:text-[#d5cabd] print:text-slate-800 leading-relaxed">
                  {exp.highlights.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-xs font-bold tracking-wider uppercase text-[#1f1b18] dark:text-[#f3ede4] border-b border-[#e4dcd0] dark:border-[#2a241f] pb-1">
            QA Engineering, Agent Skills &amp; AI Projects
          </h2>
          <div className="mt-3 space-y-3.5">
            {PROJECTS.map((project) => (
              <div key={project.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#1f1b18] dark:text-[#f3ede4]">
                    {project.title}
                  </h3>
                  <span className="text-xs text-[#6e6357] dark:text-[#a69a8d]">
                    {project.category} ({project.statusText})
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-[#3a332d] dark:text-[#d5cabd] print:text-slate-800 leading-relaxed">
                  {project.summary}
                </p>
                <ul className="mt-1 list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#3a332d] dark:text-[#d5cabd] print:text-slate-800 leading-relaxed">
                  {project.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-xs font-bold tracking-wider uppercase text-[#1f1b18] dark:text-[#f3ede4] border-b border-[#e4dcd0] dark:border-[#2a241f] pb-1">
            Technical Skills
          </h2>
          <div className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-[#3a332d] dark:text-[#d5cabd] print:text-slate-800">
            {SKILL_GROUPS.map((group) => (
              <p key={group.id}>
                <strong className="text-[#1f1b18] dark:text-[#f3ede4]">{group.title}:</strong> {group.items}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-xs font-bold tracking-wider uppercase text-[#1f1b18] dark:text-[#f3ede4] border-b border-[#e4dcd0] dark:border-[#2a241f] pb-1">
            Education
          </h2>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-xs sm:text-sm">
            <p className="text-[#1f1b18] dark:text-[#f3ede4] font-medium">
              {EDUCATION.degree} &mdash; {EDUCATION.institution}
            </p>
            <p className="font-mono text-xs tabular-nums text-[#6e6357] dark:text-[#a69a8d]">
              {EDUCATION.period} &middot; {EDUCATION.gpa}
            </p>
          </div>
        </section>
      </article>
    </motion.div>
  );
}

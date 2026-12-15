import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, FileText, LayoutGrid, Moon, Sun } from 'lucide-react';
import { METRICS, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  viewMode: 'editorial' | 'ats';
  onViewModeChange: (mode: 'editorial' | 'ats') => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onCopyEmail: () => void;
  copied: boolean;
}

const EASE_SILK = [0.16, 1, 0.3, 1] as const;

export function HeroSection({
  viewMode,
  onViewModeChange,
  theme,
  onToggleTheme,
  onCopyEmail,
  copied,
}: HeroSectionProps) {
  const fullLead = PROFILE.lead;
  const [typedCount, setTypedCount] = useState<number>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return fullLead.length;
    }
    return 0;
  });

  const isTypingDone = typedCount >= fullLead.length;

  useEffect(() => {
    if (typedCount >= fullLead.length) return;

    const startDelay = typedCount === 0 ? 360 : 14;
    const timer = window.setTimeout(() => {
      // Advance 1-2 characters smoothly for natural cadence
      setTypedCount((prev) => Math.min(fullLead.length, prev + 2));
    }, startDelay);

    return () => window.clearTimeout(timer);
  }, [typedCount, fullLead.length]);

  return (
    <section id="top" className="pt-8 pb-14 md:pt-12 md:pb-20">
      {/* Quiet Top Utility Bar */}
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_SILK }}
        className="no-print mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#ebe3d7] dark:border-[#2a241f] pb-4"
      >
        <p className="text-xs font-medium text-[#6e6357] dark:text-[#a69a8d]">
          {PROFILE.location}{' '}
          <span aria-hidden="true" className="mx-1.5">
            &middot;
          </span>{' '}
          {PROFILE.positioning}
        </p>

        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label="Layout mode"
            className="inline-flex items-center rounded-lg bg-[#f0e9de] dark:bg-[#1e1a16] p-1 border border-[#e3dacd] dark:border-[#2e2721]"
          >
            <button
              type="button"
              onClick={() => onViewModeChange('editorial')}
              aria-pressed={viewMode === 'editorial'}
              className={`relative inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                viewMode === 'editorial'
                  ? 'text-[#1f1b18] dark:text-[#f3ede4]'
                  : 'text-[#6e6357] hover:text-[#1f1b18] dark:text-[#a69a8d] dark:hover:text-[#f3ede4]'
              }`}
            >
              {viewMode === 'editorial' && (
                <motion.span
                  layoutId="view-mode-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-white dark:bg-[#2c2520] shadow-xs"
                />
              )}
              <LayoutGrid className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative z-10">Portfolio</span>
            </button>

            <button
              type="button"
              onClick={() => onViewModeChange('ats')}
              aria-pressed={viewMode === 'ats'}
              className={`relative inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                viewMode === 'ats'
                  ? 'text-[#1f1b18] dark:text-[#f3ede4]'
                  : 'text-[#6e6357] hover:text-[#1f1b18] dark:text-[#a69a8d] dark:hover:text-[#f3ede4]'
              }`}
            >
              {viewMode === 'ats' && (
                <motion.span
                  layoutId="view-mode-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-white dark:bg-[#2c2520] shadow-xs"
                />
              )}
              <FileText className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative z-10">ATS Resume</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#e3dacd] dark:border-[#2e2721] bg-white dark:bg-[#1c1815] text-[#4a4138] dark:text-[#d8cfc3] hover:bg-[#f2ece2] dark:hover:bg-[#26201b] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7a4e2d]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </motion.div>

      {/* Unboxed Editorial Hero */}
      <div className="max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_SILK }}
          className="text-sm font-medium text-[#7a4e2d] dark:text-[#d4a373] tracking-tight mb-5"
        >
          {PROFILE.role}{' '}
          <span aria-hidden="true" className="mx-1.5 text-[#a69a8d]">
            &middot;
          </span>{' '}
          Bug Management, AI Workflow Automation &amp; Web Audits
        </motion.p>

        <h1 className="text-[2.75rem] sm:text-6xl lg:text-[4.5rem] font-semibold tracking-tight text-[#1f1b18] dark:text-[#f3ede4] leading-[1.04] text-balance">
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.68, delay: 0.04, ease: EASE_SILK }}
              className="block"
            >
              Dyan Bentar
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.68, delay: 0.12, ease: EASE_SILK }}
              className="block"
            >
              Bhaswara{' '}
              <span className="font-editorial italic font-normal text-[#7a4e2d] dark:text-[#d4a373]">
                Siwi
              </span>
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE_SILK }}
          className="font-editorial italic text-xl sm:text-2xl text-[#4d443b] dark:text-[#d5cabd] mt-6 leading-snug text-balance max-w-2xl"
        >
          Protecting release velocity and product reliability through large-scale test governance, end-to-end bug management, and AI-driven quality automation.
        </motion.p>

        {/* Zero-layout-shift typewriter lead paragraph */}
        <div className="mt-5 max-w-2xl grid">
          <p
            aria-hidden="true"
            className="col-start-1 row-start-1 invisible select-none text-base sm:text-[17px] leading-[1.75]"
          >
            {fullLead}
          </p>
          <p className="col-start-1 row-start-1 text-base sm:text-[17px] leading-[1.75] text-[#5e554b] dark:text-[#b7aba0]">
            <span>{fullLead.slice(0, typedCount)}</span>
            {!isTypingDone && (
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.75, repeat: Infinity, ease: 'linear' }}
                className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[2px] bg-[#7a4e2d] dark:bg-[#d4a373]"
              />
            )}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.34, ease: EASE_SILK }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-lg bg-[#7a4e2d] hover:bg-[#643e23] dark:bg-[#d4a373] dark:hover:bg-[#dfb386] px-5 py-2.5 text-sm font-medium text-[#faf7f2] dark:text-[#1a1410] transition-all duration-200 active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            <span>Get in Touch</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <a
            href="#experience"
            className="inline-flex items-center gap-2 rounded-lg border border-[#dfd5c7] dark:border-[#342c25] bg-white/80 dark:bg-[#1c1815]/70 px-5 py-2.5 text-sm font-medium text-[#2f2822] dark:text-[#ece3d8] hover:bg-[#f0e9de] dark:hover:bg-[#26201b] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            <span>Explore Experience</span>
          </a>

          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-[#6e6357] dark:text-[#a69a8d] hover:text-[#1f1b18] dark:hover:text-[#f3ede4] hover:bg-[#f0e9de]/70 dark:hover:bg-[#26201b]/60 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#3e5c4b] dark:text-[#84b395]" aria-hidden="true" />
                <span className="text-[#3e5c4b] dark:text-[#84b395]">Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          aria-label="Direct contact channels"
          className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#6e6357] dark:text-[#a69a8d]"
        >
          <li>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-[#1f1b18] dark:hover:text-[#f3ede4] transition-colors"
            >
              {PROFILE.email}
            </a>
          </li>
          <li aria-hidden="true">&middot;</li>
          <li>
            <a
              href={PROFILE.phoneHref}
              className="tabular-nums hover:text-[#1f1b18] dark:hover:text-[#f3ede4] transition-colors"
            >
              {PROFILE.phone}
            </a>
          </li>
          <li aria-hidden="true">&middot;</li>
          <li>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1f1b18] dark:hover:text-[#f3ede4] transition-colors"
            >
              LinkedIn
            </a>
          </li>
          <li aria-hidden="true">&middot;</li>
          <li>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1f1b18] dark:hover:text-[#f3ede4] transition-colors"
            >
              GitHub
            </a>
          </li>
        </motion.ul>
      </div>

      {/* Container-Free Hairline Highlights Strip (highlightable on hover) */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.42, ease: EASE_SILK }}
        className="mt-14 pt-8 border-t border-[#e4dcd0] dark:border-[#2a241f] grid grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {METRICS.map((metric) => (
          <div
            key={metric.label}
            data-highlightable="true"
            className="rounded-lg py-1 lg:border-r lg:last:border-r-0 lg:border-[#e4dcd0] dark:lg:border-[#2a241f] lg:pr-6"
          >
            <div className="font-mono text-2xl sm:text-[1.7rem] font-medium tracking-tight tabular-nums text-[#1f1b18] dark:text-[#f3ede4]">
              {metric.value}
            </div>
            <div className="mt-1.5 text-xs leading-snug text-[#6e6357] dark:text-[#a69a8d]">
              {metric.label}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

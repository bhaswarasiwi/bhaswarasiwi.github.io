import { motion, useScroll, useSpring } from 'motion/react';
import { Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onPrintPdf: () => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'summary', label: 'Summary' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ onPrintPdf, activeSection }: NavbarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#ebe3d7] dark:border-[#2a241f] bg-[#fdfbf6]/88 dark:bg-[#14110f]/82 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-semibold text-base tracking-tight text-[#1f1b18] dark:text-[#f3ede4] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7a4e2d] rounded"
        >
          {PROFILE.brand}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7a4e2d] rounded ${
                  isActive
                    ? 'text-[#1f1b18] dark:text-[#f3ede4]'
                    : 'text-[#6e6357] hover:text-[#1f1b18] dark:text-[#a69a8d] dark:hover:text-[#f3ede4]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#7a4e2d] dark:bg-[#d4a373]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrintPdf}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2c221b] dark:bg-[#d4a373] px-4 py-2 text-xs font-medium text-[#faf7f2] dark:text-[#1a1410] hover:bg-[#433328] dark:hover:bg-[#dfB58a] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7a4e2d]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Save ATS PDF</span>
          </button>
        </div>
      </div>

      {/* Subtle scroll hairline */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="h-[1.5px] origin-left bg-[#7a4e2d]/75 dark:bg-[#d4a373]/75"
      />
    </header>
  );
}

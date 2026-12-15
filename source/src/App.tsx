import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AmbientBackground } from './components/AmbientBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection, SummaryAndProjects } from './components/SummaryAndProjects';
import { ExperienceSection, SkillsAndContactSection } from './components/ExperienceAndSkills';
import { AtsResumeView } from './components/AtsResumeView';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('portfolio-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'light';
  });

  const [viewMode, setViewMode] = useState<'editorial' | 'ats'>('editorial');
  const [activeSection, setActiveSection] = useState<string>('summary');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (viewMode !== 'editorial') return;
    const sectionIds = ['summary', 'experience', 'projects', 'skills', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [viewMode]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handlePrintPdf = () => {
    setViewMode('ats');
    window.setTimeout(() => {
      window.print();
    }, 120);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#fdfbf6] dark:bg-[#14110f] text-[#1f1b18] dark:text-[#f3ede4] selection:bg-[#7a4e2d]/15 selection:text-[#7a4e2d] dark:selection:text-[#d4a373] transition-colors duration-200">
        <AmbientBackground theme={theme} />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#2c221b] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar onPrintPdf={handlePrintPdf} activeSection={activeSection} />

        <main id="main-content" className="relative z-10 mx-auto max-w-5xl px-6">
          {viewMode === 'editorial' ? (
            <>
              <HeroSection
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                theme={theme}
                onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                onCopyEmail={handleCopyEmail}
                copied={copied}
              />
              <SummaryAndProjects />
              <ExperienceSection />
              <ProjectsSection />
              <SkillsAndContactSection />
            </>
          ) : (
            <AtsResumeView
              onExitAts={() => setViewMode('editorial')}
              onPrintPdf={handlePrintPdf}
            />
          )}
        </main>

        <footer className="no-print relative z-10 border-t border-[#ebe3d7] dark:border-[#2a241f]">
          <div className="mx-auto max-w-5xl px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6e6357] dark:text-[#a69a8d]">
            <p>&copy; {new Date().getFullYear()} {PROFILE.name}. Crafted for clarity &amp; ATS readability.</p>
            <p>
              Use <strong className="font-medium text-[#3a332d] dark:text-[#d5cabd]">Save ATS PDF</strong> for a clean single-column resume export.
            </p>
          </div>
        </footer>

        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              role="status"
              aria-live="polite"
              className="no-print fixed bottom-6 right-6 z-50 rounded-lg border border-[#dfd7ca] dark:border-[#342c25] bg-[#2c221b] dark:bg-[#26201b] px-4 py-2.5 text-xs font-medium text-[#faf7f2] shadow-lg"
            >
              Copied {PROFILE.email}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

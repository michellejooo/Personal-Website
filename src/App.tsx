import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ProfileHero } from './components/ProfileHero';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { MoreSection } from './components/MoreSection';
import { Footer } from './components/Footer';
import { NotFoundView } from './components/NotFoundView';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [show404, setShow404] = useState(false);

  // Ensure dark class is removed since darkmode is disabled
  useEffect(() => {
    try {
      localStorage.removeItem('joanna_portfolio_dark_mode');
    } catch {
      // ignore
    }
    document.documentElement.classList.remove('dark');
  }, []);

  // Scroll progress listener
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(currentProgress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (show404) {
    return <NotFoundView onReturnHome={() => setShow404(false)} />;
  }

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#F8FAFC] text-[#202124] transition-colors duration-300 selection:bg-[#4285F4] selection:text-white relative isolate">
      {/* Luminous Glossy Google 4-Color Ambient Mesh & Satin Light Sheen Layer (GPU-composited for smooth mobile scroll) */}
      <div
        className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-google-canvas transform-gpu"
        aria-hidden="true"
      >
        {/* Top-left Google Blue luminous orb */}
        <div className="absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-[#4285F4]/18 blur-3xl hidden sm:block" />
        {/* Top-right Google Red luminous orb */}
        <div className="absolute -top-20 -right-20 w-[380px] h-[380px] rounded-full bg-[#EA4335]/14 blur-3xl hidden sm:block" />
        {/* Mid-left Google Yellow luminous orb */}
        <div className="absolute top-[38%] -left-28 w-[360px] h-[360px] rounded-full bg-[#FBBC04]/16 blur-3xl hidden sm:block" />
        {/* Bottom-right Google Green luminous orb */}
        <div className="absolute -bottom-24 -right-24 w-[440px] h-[440px] rounded-full bg-[#34A853]/16 blur-3xl hidden sm:block" />
        {/* Subtle center-top glossy satin light highlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[85%] max-w-5xl h-64 bg-gradient-to-b from-white/75 via-white/30 to-transparent blur-2xl" />
      </div>

      {/* Top Scroll Progress Indicator (Google 4-Color Spectrum) */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-slate-200/60 z-50 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC04] to-[#34A853] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Sticky Header Navigation */}
      <Navbar />

      {/* Main Page Sections */}
      <main className="w-full max-w-full overflow-x-clip">
        {/* Profile (Hero replacement) */}
        <ProfileHero />

        {/* Technical Skills */}
        <SkillsSection />

        {/* Featured Projects */}
        <ProjectsSection />

        {/* Work & Leadership Experience */}
        <ExperienceSection />

        {/* More: Things That Isn't On My Resume & Spotify Soundtrack */}
        <MoreSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

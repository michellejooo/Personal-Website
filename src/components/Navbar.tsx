import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

export const NAV_ITEMS = [
  { label: 'Profile', href: '#profile' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'More', href: '#more' },
];

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('profile');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [timeString, setTimeString] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString('en-GB', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(targetId);
      setMobileMenuOpen(false);
    }
  };

  return (
    <motion.header
      id="main-navbar"
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-2.5 bg-white/95 sm:bg-white/85 sm:backdrop-blur-lg border-b border-slate-200/80 shadow-[0_4px_20px_-6px_rgba(15,23,42,0.07)]'
          : 'py-4 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sm:gap-8">
        {/* Brand Monogram: JMT */}
        <a
          href="#profile"
          onClick={(e) => handleNavClick(e, '#profile')}
          className="font-heading font-extrabold text-base sm:text-lg text-[#202124] tracking-tight select-none hover:text-[#4285F4] transition-colors shrink-0 cursor-pointer px-1 py-1 whitespace-nowrap"
          id="nav-brand-jmt"
          title={`JMT (Joanna Michelle Tambunan)${timeString ? ` • ${timeString} WIB` : ''}`}
        >
          JMT
        </a>

        {/* Centered Frosted Glass Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 glass-badge p-1.5 rounded-full">
          {NAV_ITEMS.map((item) => {
            const sectionId = item.href.substring(1);
            const isActive = activeSection === sectionId;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`px-4 py-1.5 rounded-full text-xs font-heading font-semibold whitespace-nowrap transition-all duration-200 shrink-0 ${
                  isActive
                    ? 'btn-satin-blue text-white'
                    : 'text-[#5F6368] hover:text-[#202124] hover:bg-slate-100/80'
                }`}
                id={`nav-link-${sectionId}`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Zone: Spacer on desktop for balanced centering + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden md:block w-8" aria-hidden="true" />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex md:hidden p-2 rounded-full glass-badge text-[#202124] hover:text-[#4285F4] transition-colors items-center justify-center min-w-[40px] min-h-[40px] shrink-0 active:scale-95 cursor-pointer"
            aria-label="Toggle navigation menu"
            id="nav-menu-toggle"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 stroke-[2.2]" />
            ) : (
              <Menu className="w-5 h-5 stroke-[2.2]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-slate-200/90 shadow-lg px-4 sm:px-8 py-4 flex flex-col gap-2 transition-all">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {NAV_ITEMS.map((item) => {
                const sectionId = item.href.substring(1);
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-heading font-semibold text-center whitespace-nowrap transition-all ${
                      isActive
                        ? 'btn-satin-blue text-white'
                        : 'text-[#5F6368] bg-slate-50 hover:bg-slate-100 hover:text-[#202124] border border-slate-200/70'
                    }`}
                    id={`menu-overlay-nav-link-${sectionId}`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </motion.header>
  );
};

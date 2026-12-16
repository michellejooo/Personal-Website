import React from 'react';
import { motion } from 'motion/react';
import { NAV_ITEMS } from './Navbar';
import { PROFILE_DATA } from '../data/portfolioData';
import { ArrowUp, Linkedin, Github, Instagram, FileText } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white/65 backdrop-blur-xl border-t border-white/85 ring-1 ring-slate-200/60 py-8 sm:py-10 transition-colors">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.35 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
          {/* Quick Navigation Links */}
          <div className="w-full md:w-auto">
            <h4 className="text-xs font-metadata font-medium tracking-wider text-[#5F6368] mb-3 text-center md:text-left">
              Quick Navigation
            </h4>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-xs">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-[#475569] hover:text-[#4285F4] font-heading font-semibold transition-colors py-1 whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* CV & Back to Top */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={PROFILE_DATA.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-satin py-2.5 px-4 rounded-xl bg-white hover:border-[#4285F4]/45 text-[#202124] hover:text-[#4285F4] text-xs font-heading font-semibold transition-all flex items-center justify-center gap-1.5 border border-slate-200/90 cursor-pointer whitespace-nowrap"
              id="footer-cv-link"
            >
              <FileText className="w-3.5 h-3.5 text-[#4285F4]" />
              <span>CV</span>
            </a>

            <button
              onClick={scrollToTop}
              className="card-satin py-2.5 px-5 rounded-xl bg-white hover:border-[#4285F4]/45 text-[#202124] hover:text-[#4285F4] text-xs font-heading font-semibold transition-all flex items-center justify-center gap-2 group border border-slate-200/90 cursor-pointer whitespace-nowrap"
              id="footer-back-to-top-btn"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Tiny Bottom Social Media Icons (LinkedIn, GitHub, Instagram) */}
        <div className="mt-6 pt-5 border-t border-slate-200/70 flex items-center justify-center gap-2.5">
          <a
            href={PROFILE_DATA.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="w-6 h-6 rounded-md bg-white border border-slate-200 flex items-center justify-center text-[#5F6368] hover:text-white hover:bg-[#4285F4] hover:border-[#4285F4] transition-colors cursor-pointer"
            title="LinkedIn"
            aria-label="LinkedIn Profile"
            id="footer-social-linkedin"
          >
            <Linkedin className="w-3 h-3" />
          </a>

          <a
            href={PROFILE_DATA.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-6 h-6 rounded-md bg-white border border-slate-200 flex items-center justify-center text-[#5F6368] hover:text-white hover:bg-[#202124] hover:border-[#202124] transition-colors cursor-pointer"
            title="GitHub"
            aria-label="GitHub Profile"
            id="footer-social-github"
          >
            <Github className="w-3 h-3" />
          </a>

          <a
            href={PROFILE_DATA.contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="w-6 h-6 rounded-md bg-white border border-slate-200 flex items-center justify-center text-[#5F6368] hover:text-white hover:bg-[#EA4335] hover:border-[#EA4335] transition-colors cursor-pointer"
            title="Instagram"
            aria-label="Instagram Profile"
            id="footer-social-instagram"
          >
            <Instagram className="w-3 h-3" />
          </a>
        </div>
      </motion.div>
    </footer>
  );
};

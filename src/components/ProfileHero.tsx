import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  PROFILE_AVATAR,
  PROFILE_AVATAR_FALLBACK,
  EDUCATION_DATA,
} from '../data/portfolioData';
import {
  GraduationCap,
  ArrowRight,
  Linkedin,
  Compass,
  Database,
  FolderKanban,
  FileText,
} from 'lucide-react';
import { CvModal } from './CvModal';

interface ProfileHeroProps {
  onOpenResume?: () => void;
}

export const ProfileHero: React.FC<ProfileHeroProps> = () => {
  const [avatarSrc, setAvatarSrc] = useState(PROFILE_AVATAR);
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="profile" className="pt-24 sm:pt-28 lg:pt-36 pb-14 lg:pb-20 relative overflow-x-clip">
      {/* Subtle Google 4-color ambient light washes (desktop only to prevent mobile GPU tile glitch) */}
      <div className="hidden sm:block absolute top-16 left-1/4 w-96 h-96 bg-[#4285F4]/7 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="hidden sm:block absolute top-28 right-12 w-72 h-72 bg-[#FBBC04]/8 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="hidden sm:block absolute bottom-8 left-12 w-64 h-64 bg-[#34A853]/6 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Clean White Polaroid Frame with Transparent Acrylic Tape */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: -1.5 }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
            className="lg:col-span-5 flex flex-col items-center lg:items-start justify-center"
          >
            <div className="relative w-full max-w-[290px] sm:max-w-[320px] md:max-w-[340px] mx-auto lg:mx-0 bg-white p-3.5 sm:p-4 pb-8 sm:pb-10 rounded-xl border border-slate-200/90 shadow-[0_20px_42px_-12px_rgba(15,23,42,0.12),0_4px_14px_-4px_rgba(66,133,244,0.08)] transition-all group">
              {/* Frosted Transparent Acrylic Tape at Top Center */}
              <div
                className="acrylic-tape absolute -top-3.5 left-1/2 -translate-x-1/2 w-24 sm:w-28 h-6 rounded-sm rotate-[-1.5deg] pointer-events-none z-10 overflow-hidden"
                aria-hidden="true"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent -skew-x-12" />
              </div>

              {/* Photo Frame Inside Polaroid (Aspect Square) */}
              <div className="relative w-full aspect-square bg-slate-100 overflow-hidden rounded-lg border border-slate-200/70 shadow-inner">
                <img
                  src={avatarSrc}
                  onError={() => {
                    if (avatarSrc !== PROFILE_AVATAR_FALLBACK) {
                      setAvatarSrc(PROFILE_AVATAR_FALLBACK);
                    } else if (avatarSrc !== '/images/joanna_avatar_1785572098877.jpg') {
                      setAvatarSrc('/images/joanna_avatar_1785572098877.jpg');
                    }
                  }}
                  alt="Joanna Michelle Tambunan"
                  className="w-full h-full object-cover object-top transform group-hover:scale-105 transition duration-500"
                  referrerPolicy="no-referrer"
                  id="profile-avatar-img"
                />

                {/* Subtle glass light reflection */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/25 pointer-events-none" />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Glass Greeting Badge, What I'm Focusing On & Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col"
          >
            {/* Soft Frosted Glass Badge */}
            <div className="glass-badge inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-heading font-semibold text-[#202124] w-fit mb-4">
              <span className="inline-flex items-center gap-1" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-[#4285F4]" />
                <span className="w-2 h-2 rounded-full bg-[#EA4335]" />
                <span className="w-2 h-2 rounded-full bg-[#FBBC04]" />
                <span className="w-2 h-2 rounded-full bg-[#34A853]" />
              </span>
              <span>
                Hello, I&apos;m{' '}
                <span className="text-[#4285F4] font-bold">Joanna Tambunan</span>
              </span>
            </div>

            {/* Primary Bold Role & University Headline */}
            <h1
              className="text-2xl sm:text-3xl md:text-[2.25rem] font-heading font-extrabold text-[#202124] tracking-tight leading-[1.18] text-balance"
              id="profile-name-title"
            >
              Information Technology Student{' '}
              <span className="text-[#4285F4]">@ Telkom University</span>
            </h1>

            {/* Currently Roles */}
            <div className="mt-4 space-y-1.5" id="profile-currently-section">
              <p className="text-xs sm:text-sm font-heading font-bold text-[#202124] tracking-tight">
                Currently :
              </p>
              <ul className="space-y-1 text-xs sm:text-sm font-body text-[#475569]">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4285F4] mt-1.5 shrink-0" />
                  <span>Back-End Development Intern, Advanced Software Engineer Lab</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34A853] mt-1.5 shrink-0" />
                  <span>Project Management Member, Chevalier Lab</span>
                </li>
              </ul>
            </div>

            {/* Focus Section Subheading */}
            <div className="mt-5 pt-4 border-t border-slate-200/75 flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#4285F4] shrink-0" />
              <h2 className="text-lg sm:text-xl font-heading font-bold text-[#202124] tracking-tight">
                Focus On :
              </h2>
            </div>

            {/* 2 Focus Pillars: Data Engineering & Project Management */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7" id="profile-focus-section">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-[#4285F4] shrink-0" />
                  <h2 className="text-base sm:text-lg font-heading font-bold text-[#202124] leading-snug">
                    Data Engineering
                  </h2>
                </div>
                <p className="text-xs sm:text-sm font-body text-[#475569] leading-relaxed">
                  Designing scalable data workflows to transform raw data into analysis-ready datasets, while leveraging Python, Pandas, Matplotlib, and SQL to build predictive models, uncover trends, and create clear visualizations for data-driven decisions.
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <FolderKanban className="w-4 h-4 text-[#34A853] shrink-0" />
                  <h2 className="text-base sm:text-lg font-heading font-bold text-[#202124] leading-snug">
                    Project Management
                  </h2>
                </div>
                <p className="text-xs sm:text-sm font-body text-[#475569] leading-relaxed">
                  Coordinating cross-functional teams to drive end-to-end project delivery. From defining clear roadmaps and managing timelines to maintaining systematic documentation and seamless communication for impactful, on-schedule results.
                </p>
              </div>
            </div>

            {/* Call To Action Buttons */}
            <div className="mt-6 sm:mt-7 flex items-center gap-2 sm:gap-3 flex-nowrap sm:flex-wrap">
              <button
                onClick={() => handleScroll('projects')}
                className="btn-satin-blue px-3.5 py-2.5 sm:px-6 sm:py-3 rounded-xl text-white font-heading font-semibold text-[11px] sm:text-sm flex items-center gap-1.5 sm:gap-2 group cursor-pointer active:scale-[0.98] whitespace-nowrap shrink-0"
                id="profile-cta-projects"
              >
                <span>View Projects</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => setIsCvModalOpen(true)}
                className="card-satin px-3 py-2.5 sm:px-5 sm:py-3 rounded-xl border border-slate-200/90 hover:border-[#4285F4]/45 text-[#202124] hover:text-[#4285F4] font-heading font-semibold text-[11px] sm:text-sm flex items-center gap-1.5 sm:gap-2 cursor-pointer active:scale-[0.98] whitespace-nowrap shrink-0"
                id="profile-cta-cv"
              >
                <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#4285F4]" />
                <span>View CV</span>
              </button>

              <a
                href="https://instagram.com/joannamt_"
                target="_blank"
                rel="noopener noreferrer"
                className="card-satin w-9 h-9 sm:w-11 sm:h-11 rounded-xl border border-slate-200/90 hover:border-[#DD2A7B]/45 transition-all flex items-center justify-center group cursor-pointer shrink-0"
                title="Instagram (@joannamt_)"
                aria-label="Instagram Profile"
                id="profile-cta-instagram"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="ig-brand-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#F58529" />
                      <stop offset="32%" stopColor="#EA4335" />
                      <stop offset="68%" stopColor="#DD2A7B" />
                      <stop offset="100%" stopColor="#8134AF" />
                    </linearGradient>
                  </defs>
                  <rect
                    x="2"
                    y="2"
                    width="20"
                    height="20"
                    rx="5"
                    ry="5"
                    stroke="url(#ig-brand-gradient)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
                    stroke="url(#ig-brand-gradient)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="17.5"
                    y1="6.5"
                    x2="17.51"
                    y2="6.5"
                    stroke="url(#ig-brand-gradient)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/joannamt"
                target="_blank"
                rel="noopener noreferrer"
                className="card-satin w-9 h-9 sm:w-11 sm:h-11 rounded-xl border border-slate-200/90 text-[#0A66C2] hover:border-[#0A66C2]/45 transition-all flex items-center justify-center group cursor-pointer shrink-0"
                title="LinkedIn Profile"
                aria-label="LinkedIn Profile"
                id="profile-cta-linkedin"
              >
                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5 text-[#0A66C2] group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Education Section - Clean Borderless Stacked Typography */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4 }}
          className="mt-14 sm:mt-16 max-w-4xl mx-auto"
          id="profile-education-card"
        >
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-200/80">
            <GraduationCap className="w-5 h-5 text-[#4285F4] shrink-0" />
            <h2 className="text-lg sm:text-xl font-heading font-bold text-[#202124] tracking-tight">
              Education
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12">
            {EDUCATION_DATA.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
                className="space-y-1"
              >
                <h3 className="text-base sm:text-lg font-heading font-bold text-[#202124] leading-snug">
                  {edu.institution}
                </h3>
                <p className="text-sm font-heading font-semibold text-[#202124]/90 leading-snug">
                  {edu.major}
                </p>
                <p className="text-xs sm:text-sm font-body text-[#5F6368] pt-0.5">
                  {edu.period}
                  {edu.location ? ` · ${edu.location}` : ''}
                </p>
                {edu.highlight && (
                  <p className="text-xs font-body text-[#64748B] leading-relaxed pt-1">
                    {edu.highlight}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* CV Preview & Download Modal */}
      <CvModal
        isOpen={isCvModalOpen}
        onClose={() => setIsCvModalOpen(false)}
      />
    </section>
  );
};

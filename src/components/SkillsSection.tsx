import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SKILL_GROUPS_DATA, CERTIFICATIONS_DATA } from '../data/portfolioData';
import { Certification } from '../types';
import {
  Code,
  Palette,
  FileCode,
  FileCheck,
  FileText,
  Component,
  Globe,
  Server,
  Cpu,
  Network,
  Layers,
  Terminal,
  Table,
  Binary,
  Database,
  BarChart2,
  PieChart,
  Sheet,
  UserCheck,
  Workflow,
  Activity,
  Share2,
  Sparkles,
  Bot,
  Zap,
  Brain,
  MessageSquare,
  Award,
  ChevronRight,
  Boxes,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  ZoomIn,
  X,
} from 'lucide-react';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Code,
  Palette,
  FileCode,
  FileCheck,
  FileText,
  Component,
  Globe,
  Server,
  Cpu,
  Network,
  Layers,
  Terminal,
  Table,
  Binary,
  Database,
  BarChart2,
  PieChart,
  Sheet,
  UserCheck,
  Workflow,
  Activity,
  Share2,
  Sparkles,
  Bot,
  Zap,
  Brain,
  MessageSquare,
  Award,
  Boxes,
};

const GROUP_ACCENTS = [
  {
    iconBox: 'bg-[#4285F4]/10 text-[#4285F4] border-[#4285F4]/20 group-hover:bg-[#4285F4] group-hover:text-white',
    chevron: 'text-[#4285F4]',
    hoverBorder: 'hover:border-[#4285F4]/40',
    badgeText: 'text-[#4285F4]',
  },
  {
    iconBox: 'bg-[#34A853]/10 text-[#34A853] border-[#34A853]/20 group-hover:bg-[#34A853] group-hover:text-white',
    chevron: 'text-[#34A853]',
    hoverBorder: 'hover:border-[#34A853]/40',
    badgeText: 'text-[#137333]',
  },
  {
    iconBox: 'bg-[#EA4335]/10 text-[#EA4335] border-[#EA4335]/20 group-hover:bg-[#EA4335] group-hover:text-white',
    chevron: 'text-[#EA4335]',
    hoverBorder: 'hover:border-[#EA4335]/40',
    badgeText: 'text-[#C5221F]',
  },
];

export const SkillsSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  return (
    <section id="skills" className="py-16 sm:py-20 relative bg-transparent transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.35 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="glass-badge inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[#4285F4] font-metadata text-[11px] font-medium tracking-wider mb-3">
            <Boxes className="w-3.5 h-3.5" />
            <span>02 · Structured Stack</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-[#202124] tracking-tight text-balance">
            Skills &amp; Expertise
          </h2>
          <p className="mt-2 text-xs sm:text-sm font-body text-[#5F6368]">
            Categorized technical stack, analytical tools, programming languages, and soft skills
          </p>
          <div className="mt-3 w-16 h-1 bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC04] to-[#34A853] mx-auto rounded-full" />
        </motion.div>

        {/* Grouped Skills Cards Grid */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto gap-4 sm:gap-6 items-stretch">
          {SKILL_GROUPS_DATA.map((group, groupIdx) => {
            const GroupIcon = ICON_MAP[group.iconName] || Boxes;
            const accent = GROUP_ACCENTS[groupIdx % GROUP_ACCENTS.length];
            const totalSkillsInGroup = group.subGroups.reduce(
              (acc, sub) => acc + sub.skills.length,
              0
            );

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.3, delay: groupIdx * 0.06 }}
                className={`card-satin rounded-2xl border border-slate-200/85 ${accent.hoverBorder} hover:-translate-y-0.5 flex flex-col group`}
                id={`skill-group-${group.id}`}
              >
                {/* Card Header Strip */}
                <div className="p-4 sm:p-5 border-b border-slate-200/80 bg-slate-50/75 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${accent.iconBox}`}
                    >
                      <GroupIcon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-heading font-bold text-[#202124] tracking-tight leading-snug">
                        {group.title}
                      </h3>
                      <p className="text-[11px] font-body text-[#5F6368] line-clamp-1 mt-0.5">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className={`text-[11px] font-metadata font-medium shrink-0 ${accent.badgeText}`}>
                    {totalSkillsInGroup} skills
                  </span>
                </div>

                {/* Card Body: Structured Sub-groups */}
                <div className="p-4 sm:p-5 space-y-4">
                  {group.subGroups.map((subGroup, subIdx) => (
                    <div key={subIdx} className="space-y-2">
                      {/* Sub-group Label */}
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-heading font-semibold text-[#475569] flex items-center gap-1">
                          <ChevronRight className={`w-3.5 h-3.5 ${accent.chevron}`} />
                          <span>{subGroup.label}</span>
                        </span>
                        <div className="h-px bg-slate-200/80 flex-1" />
                      </div>

                      {/* Clean Compact Skill Chips */}
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {subGroup.skills.map((skill) => (
                          <span
                            key={skill.name}
                            className="px-2.5 py-1 rounded-lg border border-slate-200/90 bg-slate-50/90 text-[#202124] text-[11px] font-metadata font-medium hover:border-[#4285F4]/45 hover:bg-white hover:text-[#4285F4] transition-all select-none whitespace-nowrap"
                          >
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Proof of Skills Sub-section */}
        <div id="proof-of-skills" className="mt-16 sm:mt-20 pt-10 sm:pt-14 border-t border-slate-200/85">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.35 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-xs font-metadata font-medium text-[#34A853] tracking-wider">
              Verified Credentials
            </span>
            <h3 className="mt-1.5 text-2xl sm:text-3xl font-heading font-extrabold text-[#202124] tracking-tight">
              Proof of Skills
            </h3>
            <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm font-body text-[#5F6368]">
              Industry-recognized certifications and professional credentials validating technical competencies
            </p>
            <div className="mt-3 w-16 h-1 bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC04] to-[#34A853] mx-auto rounded-full" />
          </motion.div>

          {/* Compact Horizontal Certificates List */}
          <div className="mt-7 sm:mt-8 max-w-4xl mx-auto space-y-3">
            {CERTIFICATIONS_DATA.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.28, delay: idx * 0.06 }}
                className="card-satin p-3 sm:p-3.5 rounded-2xl border border-slate-200/85 hover:border-[#4285F4]/45 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 group relative"
                id={`proof-cert-${cert.id}`}
              >
                {/* Left: Small Certificate Thumbnail */}
                <div
                  className="w-full sm:w-28 md:w-32 h-24 sm:h-20 rounded-xl overflow-hidden border border-slate-200/85 bg-slate-50 relative flex items-center justify-center shrink-0 cursor-pointer group/img"
                  onClick={() => setSelectedCert(cert)}
                  title="Klik untuk melihat pratinjau sertifikat penuh"
                >
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain p-1 group-hover/img:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <Award className="w-6 h-6 text-[#4285F4]" />
                  )}

                  <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[1px] opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center text-white">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>

                {/* Middle: Core Info (Title, Issuer, Year, Max 2 Compact Skill Tags) */}
                <div className="flex-1 min-w-0">
                  <h4
                    onClick={() => setSelectedCert(cert)}
                    className="text-sm font-heading font-bold text-[#202124] group-hover:text-[#4285F4] leading-snug cursor-pointer transition-colors truncate sm:whitespace-normal sm:line-clamp-1"
                  >
                    {cert.title}
                  </h4>

                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-body text-[#5F6368]">
                    <span className="inline-flex items-center gap-1 text-[#137333] font-medium">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#34A853] shrink-0" />
                      <span>{cert.issuer}</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-metadata text-[11px]">{cert.date}</span>
                  </div>

                  {cert.topics && cert.topics.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {cert.topics.slice(0, 2).map((topic) => (
                        <span
                          key={topic}
                          className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100/90 text-[#334155] text-[10px] font-body font-medium border border-slate-200/80 whitespace-nowrap"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right: Compact Action Buttons */}
                <div className="flex items-center gap-2 shrink-0 sm:pl-2">
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-[#202124] text-[11px] font-heading font-semibold flex items-center gap-1 border border-slate-200/90 transition-colors cursor-pointer whitespace-nowrap"
                      id={`btn-verify-cert-${cert.id}`}
                      title={cert.credentialUrl.endsWith('.pdf') ? 'Open PDF' : 'Verify Credential'}
                    >
                      <ExternalLink className="w-3 h-3 text-[#4285F4]" />
                      <span>{cert.credentialUrl.endsWith('.pdf') ? 'PDF' : 'Verify'}</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="btn-satin-blue px-3 py-1.5 rounded-xl text-white text-[11px] font-heading font-semibold flex items-center gap-1 cursor-pointer active:scale-[0.98] whitespace-nowrap"
                    id={`btn-view-cert-${cert.id}`}
                  >
                    <Award className="w-3 h-3" />
                    <span>View Certificate</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Certification Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white rounded-2xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-[#202124]"
            >
              {/* Modal Header */}
              <div className="px-5 py-3.5 border-b border-slate-200/85 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#4285F4]/10 text-[#4285F4] border border-[#4285F4]/20 flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-heading font-bold text-[#202124] leading-snug">
                      {selectedCert.title}
                    </h3>
                    <p className="text-[11px] font-body text-[#5F6368]">
                      {selectedCert.issuer} · {selectedCert.date}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="p-1.5 rounded-lg bg-white text-[#5F6368] hover:text-[#202124] hover:bg-slate-100 border border-slate-200 cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-4 sm:p-5 overflow-y-auto flex-1 flex flex-col items-center">
                {selectedCert.image ? (
                  <div className="w-full rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50">
                    <img
                      src={selectedCert.image}
                      alt={selectedCert.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-contain max-h-[50vh]"
                    />
                  </div>
                ) : null}

                {selectedCert.description && (
                  <div className="w-full mt-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-body text-[#475569] leading-relaxed">
                    {selectedCert.description}
                  </div>
                )}

                {selectedCert.courses && (
                  <div className="w-full mt-3 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                    <p className="text-xs font-heading font-bold text-[#202124] mb-2.5 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#34A853]" />
                      <span>{selectedCert.courses.length} Specialization Topics / Modules:</span>
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-body text-[#475569]">
                      {selectedCert.courses.map((course, idx) => (
                        <div key={course} className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-[#4285F4]/10 text-[#4285F4] border border-[#4285F4]/20 text-[10px] font-metadata font-semibold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <span>{course}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="px-5 py-3 border-t border-slate-200/85 bg-slate-50 flex items-center justify-between gap-3">
                <span className="text-[11px] font-metadata text-[#64748B] hidden sm:inline">
                  Verify ID: {selectedCert.credentialId}
                </span>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  {selectedCert.credentialUrl && (
                    <a
                      href={selectedCert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-satin-blue px-4 py-2 rounded-xl text-white text-xs font-heading font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>
                        {selectedCert.credentialUrl.endsWith('.pdf')
                          ? 'Open Original PDF Certificate'
                          : 'Verify Official Credential'}
                      </span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    className="px-4 py-2 rounded-xl bg-white text-[#202124] text-xs font-heading font-semibold hover:bg-slate-100 transition-colors cursor-pointer border border-slate-200 whitespace-nowrap"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

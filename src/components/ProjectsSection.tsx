import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectPhotoModal } from './ProjectPhotoModal';
import {
  Github,
  CheckCircle,
  FileText,
  ExternalLink,
  BookOpen,
  Users,
  Eye,
  X,
  Images,
  ChevronDown,
} from 'lucide-react';

const GOOGLE_ACCENTS = [
  {
    color: '#4285F4',
    pillClass: 'bg-[#4285F4]/10 text-[#1A73E8] border-[#4285F4]/25',
    hoverBorder: 'hover:border-[#4285F4]/55',
    activeBorder: 'border-[#4285F4]/65 ring-2 ring-[#4285F4]/15',
  },
  {
    color: '#34A853',
    pillClass: 'bg-[#34A853]/10 text-[#137333] border-[#34A853]/25',
    hoverBorder: 'hover:border-[#34A853]/55',
    activeBorder: 'border-[#34A853]/65 ring-2 ring-[#34A853]/15',
  },
  {
    color: '#FBBC04',
    pillClass: 'bg-[#FBBC04]/15 text-[#B45309] border-[#FBBC04]/35',
    hoverBorder: 'hover:border-[#FBBC04]/70',
    activeBorder: 'border-[#FBBC04]/75 ring-2 ring-[#FBBC04]/20',
  },
  {
    color: '#EA4335',
    pillClass: 'bg-[#EA4335]/10 text-[#C5221F] border-[#EA4335]/25',
    hoverBorder: 'hover:border-[#EA4335]/55',
    activeBorder: 'border-[#EA4335]/65 ring-2 ring-[#EA4335]/15',
  },
];

const getCategoryBadgeStyle = (category: Project['category']) => {
  switch (category) {
    case 'Full Stack':
      return 'bg-[#34A853] text-white';
    case 'Scientific Paper':
      return 'bg-[#EA4335] text-white';
    case 'Data Analytics':
      return 'bg-[#FBBC04] text-[#202124]';
    default:
      return 'bg-[#4285F4] text-white';
  }
};

const getProjectNarrativeParagraphs = (project: Project): string[] => {
  const desc = project.description.trim();
  const longDesc = project.longDescription?.trim() || '';

  if (!longDesc || longDesc === desc) {
    return [desc];
  }

  if (longDesc.startsWith(desc)) {
    const remainder = longDesc.slice(desc.length).trim();
    return remainder ? [desc, remainder] : [longDesc];
  }

  const firstLongSentence = longDesc.split('. ')[0];
  if (firstLongSentence && desc.includes(firstLongSentence)) {
    const idx = desc.indexOf(firstLongSentence);
    const prefix = desc.slice(0, idx).trim();
    return prefix ? [prefix, longDesc] : [longDesc];
  }

  return [desc, longDesc];
};

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [selectedPoster, setSelectedPoster] = useState<{ title: string; image: string } | null>(null);
  const [selectedProjectForPhotos, setSelectedProjectForPhotos] = useState<Project | null>(null);

  const categoriesInProjects = Array.from(new Set(PROJECTS_DATA.map((p) => p.category)));
  const filters = ['All', ...categoriesInProjects];

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (activeFilter === 'All') return true;
    return project.category === activeFilter;
  });

  const toggleProjectExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="projects" className="py-12 sm:py-20 bg-transparent relative transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.35 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-xs font-metadata font-medium text-[#4285F4] tracking-wider">
            03 · Portfolio Showcase
          </span>
          <h2 className="mt-1.5 text-2xl sm:text-4xl font-heading font-extrabold text-[#202124] tracking-tight text-balance">
            Featured Projects
          </h2>
          <p className="mt-2 text-xs sm:text-sm font-body text-[#5F6368]">
            Click any project box to expand and read the full description, features, and tech stack
          </p>
          <div className="mt-3 w-16 h-1 bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC04] to-[#34A853] mx-auto rounded-full" />
        </motion.div>

        {/* Project Filter Tabs */}
        {filters.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.3, delay: 0.05 }}
            className="mt-7 sm:mt-10 flex items-center justify-center"
          >
            <div className="glass-badge inline-flex items-center gap-1 p-1.5 rounded-2xl overflow-x-auto max-w-full">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs font-heading font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    activeFilter === filter
                      ? 'btn-satin-blue text-white'
                      : 'text-[#5F6368] hover:text-[#202124] hover:bg-slate-100/80'
                  }`}
                  id={`project-filter-${filter.replace(/\s+/g, '-').toLowerCase()}`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Compact Square Cards Grid (items-start so expanded card stretches independently) */}
        <div
          className={`mt-7 sm:mt-10 grid gap-5 items-start ${
            filteredProjects.length <= 2
              ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto'
          }`}
        >
          <AnimatePresence>
            {filteredProjects.map((project, idx) => {
              const isExpanded = expandedIds.includes(project.id);
              const accent = GOOGLE_ACCENTS[idx % GOOGLE_ACCENTS.length];
              const paragraphs = getProjectNarrativeParagraphs(project);

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5 }}
                  viewport={{ once: true, amount: 'some' }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    y: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
                    opacity: { duration: 0.28, delay: idx * 0.04 },
                  }}
                  onClick={() => toggleProjectExpand(project.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleProjectExpand(project.id);
                    }
                  }}
                  aria-expanded={isExpanded}
                  className={`relative overflow-hidden rounded-2xl border bg-white/92 sm:bg-white/86 sm:backdrop-blur-md flex flex-col cursor-pointer select-none sm:select-auto transition-[border-color,box-shadow] duration-200 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] ${
                    isExpanded
                      ? `${accent.activeBorder} shadow-[0_16px_36px_-10px_rgba(66,133,244,0.18)]`
                      : `border-slate-200/90 ${accent.hoverBorder} shadow-[0_4px_18px_-6px_rgba(15,23,42,0.06)] hover:shadow-[0_12px_26px_-8px_rgba(66,133,244,0.14)]`
                  }`}
                  id={`project-card-${project.id}`}
                >
                  {/* Google Accent Top Strip */}
                  <div
                    className="h-1 w-full shrink-0"
                    style={{ backgroundColor: accent.color }}
                  />

                  {/* Square Header Thumbnail (constant height prevents layout snap during expansion) */}
                  <div className="relative w-full h-44 overflow-hidden bg-slate-900 shrink-0">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-center"
                      referrerPolicy="no-referrer"
                    />

                    {/* Scrim Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/15 to-transparent" />

                    {/* Status Pill */}
                    <div className="absolute top-2.5 left-2.5 bg-slate-900/75 backdrop-blur-md border border-white/20 text-white text-[10px] font-body font-medium px-2 py-0.5 rounded-full flex items-center gap-1.5 max-w-[56%]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#34A853] shrink-0" />
                      <span className="truncate">{project.status}</span>
                    </div>

                    {/* Category Badge */}
                    <div
                      className={`absolute top-2.5 right-2.5 backdrop-blur-md text-[10px] font-heading font-bold tracking-wide px-2 py-0.5 rounded-lg flex items-center gap-1 shadow-sm ${getCategoryBadgeStyle(
                        project.category
                      )}`}
                    >
                      {project.isScientificPaper && <BookOpen className="w-2.5 h-2.5" />}
                      <span>{project.category}</span>
                    </div>

                    {/* Quick Preview Image Pill Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProjectForPhotos(project);
                      }}
                      className="absolute bottom-2 right-2 px-2 py-1 rounded-lg bg-slate-900/75 hover:bg-[#4285F4] text-white text-[10px] font-heading font-semibold backdrop-blur-md border border-white/20 flex items-center gap-1 transition-colors cursor-pointer"
                      title="Preview Image"
                      id={`btn-photos-${project.id}`}
                    >
                      <Images className="w-3 h-3" />
                      <span>Preview</span>
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    {/* Consistent compact top area so all collapsed cards align as clean square boxes */}
                    <div className="min-h-[96px] flex flex-col justify-start">
                      {(project.organization || project.role) && (
                        <div className="flex items-center gap-1.5 mb-1 text-[10px] font-body text-[#5F6368] truncate">
                          {project.organization && (
                            <span className="font-medium text-[#202124] truncate">
                              {project.organization}
                            </span>
                          )}
                          {project.organization && project.role && <span aria-hidden="true">·</span>}
                          {project.role && (
                            <span className="text-[#4285F4] font-medium shrink-0">
                              {project.role}
                            </span>
                          )}
                        </div>
                      )}

                      <h3
                        className={`font-heading font-bold text-[#202124] group-hover:text-[#4285F4] leading-snug transition-colors ${
                          isExpanded ? 'text-base sm:text-lg' : 'text-sm sm:text-[15px] line-clamp-2'
                        }`}
                      >
                        {project.title}
                      </h3>

                      {/* Smoothly collapsing 2-line preview when expanded */}
                      <motion.div
                        initial={false}
                        animate={{
                          height: isExpanded ? 0 : 'auto',
                          opacity: isExpanded ? 0 : 1,
                          marginTop: isExpanded ? 0 : 6,
                        }}
                        transition={{
                          height: { duration: 0.34, ease: [0.16, 1, 0.3, 1] },
                          opacity: { duration: 0.2, ease: 'easeOut' },
                          marginTop: { duration: 0.34, ease: [0.16, 1, 0.3, 1] },
                        }}
                        className="overflow-hidden"
                      >
                        <p className="text-[11px] sm:text-xs font-body text-[#5F6368] leading-relaxed line-clamp-2">
                          {project.description}
                        </p>
                      </motion.div>
                    </div>

                    {/* Smoothly Expanding Long Description Drawer */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          key="expanded-details"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{
                            height: 'auto',
                            opacity: 1,
                            transition: {
                              height: { duration: 0.48, ease: [0.16, 1, 0.3, 1] },
                              opacity: { duration: 0.34, delay: 0.08, ease: 'easeOut' },
                            },
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            transition: {
                              height: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
                              opacity: { duration: 0.2, ease: 'easeIn' },
                            },
                          }}
                          className="overflow-hidden will-change-[height,opacity]"
                        >
                          <motion.div
                            initial={{ y: 10 }}
                            animate={{ y: 0 }}
                            exit={{ y: 6 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="pt-3 mt-2 border-t border-slate-200/80 space-y-3.5"
                          >
                            {project.paperAuthors && (
                              <div className="flex items-center gap-1.5 text-[11px] font-body text-[#5F6368] italic">
                                <Users className="w-3.5 h-3.5 text-[#4285F4] shrink-0" />
                                <span>Penulis: {project.paperAuthors}</span>
                              </div>
                            )}

                            {/* Full Long Description Paragraphs */}
                            <div className="space-y-2.5">
                              {paragraphs.map((para, pIdx) => (
                                <p
                                  key={pIdx}
                                  className="text-xs font-body text-[#334155] leading-relaxed"
                                >
                                  {para}
                                </p>
                              ))}
                            </div>

                            {/* Full Features List */}
                            {project.features && project.features.length > 0 && (
                              <div className="space-y-1.5 pt-1">
                                <div className="text-[10px] font-metadata font-semibold uppercase tracking-wider text-[#34A853]">
                                  Key Features
                                </div>
                                {project.features.map((feat, fIdx) => (
                                  <div
                                    key={fIdx}
                                    className="flex items-start gap-2 text-[11px] font-body text-[#475569]"
                                  >
                                    <CheckCircle className="w-3.5 h-3.5 text-[#34A853] shrink-0 mt-0.5" />
                                    <span className="leading-snug">{feat}</span>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Full Tech Stack */}
                            <div className="pt-1">
                              <div className="text-[10px] font-metadata font-semibold uppercase tracking-wider text-[#5F6368] mb-1.5">
                                Tech Stack & Tools
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {project.techStack.map((tech) => (
                                  <span
                                    key={tech}
                                    className="px-2 py-0.5 rounded-md bg-slate-100/90 text-[#334155] text-[10px] font-metadata font-medium border border-slate-200/80 whitespace-nowrap"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Full Action Buttons inside Expanded Box */}
                            <div
                              className="flex flex-wrap items-center gap-2 pt-1"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <button
                                type="button"
                                onClick={() => setSelectedProjectForPhotos(project)}
                                className="btn-satin-blue py-1.5 px-3 rounded-xl text-white text-[11px] font-heading font-semibold flex items-center gap-1.5 cursor-pointer active:scale-[0.98]"
                              >
                                <Images className="w-3.5 h-3.5" />
                                <span>Preview Image</span>
                              </button>

                              {project.liveUrl && project.liveUrl !== '#' && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="py-1.5 px-3 rounded-xl bg-[#34A853]/10 text-[#137333] hover:bg-[#34A853] hover:text-white text-[11px] font-heading font-semibold flex items-center gap-1.5 border border-[#34A853]/25 transition-colors"
                                  id={`btn-live-${project.id}`}
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                  <span>Live Demo</span>
                                </a>
                              )}

                              {project.essayUrl && (
                                <a
                                  href={project.essayUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="py-1.5 px-3 rounded-xl bg-slate-100 text-[#202124] hover:bg-slate-200/80 text-[11px] font-heading font-semibold flex items-center gap-1.5 border border-slate-200/90 transition-colors"
                                  id={`btn-essay-${project.id}`}
                                >
                                  <FileText className="w-3.5 h-3.5 text-[#EA4335]" />
                                  <span>Essay</span>
                                </a>
                              )}

                              {project.githubUrl && project.githubUrl !== '#' && (
                                <a
                                  href={project.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="py-1.5 px-3 rounded-xl bg-slate-100 text-[#202124] hover:bg-slate-200/80 text-[11px] font-heading font-semibold flex items-center gap-1.5 border border-slate-200/90 transition-colors"
                                  id={`btn-github-${project.id}`}
                                >
                                  <Github className="w-3.5 h-3.5" />
                                  <span>GitHub</span>
                                </a>
                              )}
                            </div>
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Compact Bottom Strip (Always visible, toggles expand/collapse) */}
                    <div className="mt-2.5 pt-2.5 border-t border-slate-200/75 flex items-center justify-between gap-2 shrink-0">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[10px] font-heading font-semibold ${accent.pillClass}`}
                      >
                        <span>{isExpanded ? 'Show Less' : 'Read More'}</span>
                        <motion.span
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                          className="inline-flex"
                        >
                          <ChevronDown className="w-3 h-3" />
                        </motion.span>
                      </span>

                      {/* Quick External Icons when collapsed */}
                      {!isExpanded && (
                        <div
                          className="flex items-center gap-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {project.liveUrl && project.liveUrl !== '#' && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1 rounded-lg bg-[#34A853]/10 text-[#137333] hover:bg-[#34A853] hover:text-white border border-[#34A853]/25 transition-colors"
                              title="Visit Live Website"
                            >
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}

                          {project.essayUrl && (
                            <a
                              href={project.essayUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1 rounded-lg bg-slate-100 text-[#EA4335] hover:bg-[#EA4335] hover:text-white border border-slate-200 transition-colors"
                              title="Buka Dokumen Essay"
                            >
                              <FileText className="w-3 h-3" />
                            </a>
                          )}

                          {project.githubUrl && project.githubUrl !== '#' && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1 rounded-lg bg-slate-100 text-[#202124] hover:bg-[#202124] hover:text-white border border-slate-200 transition-colors"
                              title="View GitHub Repository"
                            >
                              <Github className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Proof Photos Lightbox Modal */}
      <ProjectPhotoModal
        isOpen={Boolean(selectedProjectForPhotos)}
        onClose={() => setSelectedProjectForPhotos(null)}
        project={selectedProjectForPhotos}
      />

      {/* Poster Lightbox Modal */}
      <AnimatePresence>
        {selectedPoster && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0"
              onClick={() => setSelectedPoster(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-4xl max-h-[92vh] flex flex-col bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 text-[#202124]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-slate-50">
                <div className="flex items-center gap-2 min-w-0 pr-3">
                  <div className="p-1.5 rounded-lg bg-[#4285F4] text-white shrink-0">
                    <Eye className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm sm:text-base font-heading font-bold text-[#202124] truncate">
                    {selectedPoster.title} — Official Project Poster
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPoster(null)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-[#5F6368] hover:text-[#202124] transition-colors border border-slate-200 cursor-pointer shrink-0"
                  title="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-auto p-4 sm:p-6 flex items-center justify-center bg-slate-950">
                <img
                  src={selectedPoster.image}
                  alt={`${selectedPoster.title} Poster`}
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] w-auto max-w-full object-contain rounded-xl shadow-lg border border-white/10"
                />
              </div>

              <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-200 bg-slate-50">
                <span className="text-xs font-body text-[#5F6368] hidden sm:inline">
                  CARES Campus Facility Management Platform Poster
                </span>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <a
                    href={selectedPoster.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-satin-blue px-4 py-2 rounded-xl text-white text-xs font-heading font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Buka Ukuran Asli</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedPoster(null)}
                    className="px-4 py-2 rounded-xl bg-white text-[#202124] text-xs font-heading font-semibold hover:bg-slate-100 transition-colors cursor-pointer border border-slate-200 whitespace-nowrap"
                  >
                    Tutup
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

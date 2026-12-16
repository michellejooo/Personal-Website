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
  ZoomIn,
  Images,
} from 'lucide-react';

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

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedPoster, setSelectedPoster] = useState<{ title: string; image: string } | null>(null);
  const [selectedProjectForPhotos, setSelectedProjectForPhotos] = useState<Project | null>(null);

  const categoriesInProjects = Array.from(new Set(PROJECTS_DATA.map((p) => p.category)));
  const filters = ['All', ...categoriesInProjects];

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (activeFilter === 'All') return true;
    return project.category === activeFilter;
  });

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
            Full-stack web applications, backend services, data research, and interactive digital platforms
          </p>
          <div className="mt-3 w-16 h-1 bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC04] to-[#34A853] mx-auto rounded-full" />
        </motion.div>

        {/* Project Filter Tabs (Interactive Segmented Controls) */}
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

        {/* Projects Cards Grid */}
        <motion.div
          layout
          className={`mt-7 sm:mt-10 grid gap-5 sm:gap-7 ${
            filteredProjects.length <= 2 || filteredProjects.length === 4
              ? 'grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="card-satin rounded-2xl sm:rounded-3xl border border-slate-200/85 flex flex-col hover:border-[#4285F4]/45 hover:-translate-y-0.5 group"
                id={`project-card-${project.id}`}
              >
                {/* Image Thumbnail Container - Click opens proof photos */}
                <div
                  className="relative aspect-[16/10] sm:aspect-video max-h-44 sm:max-h-52 overflow-hidden bg-slate-900 group/thumb cursor-pointer"
                  onClick={() => setSelectedProjectForPhotos(project)}
                  title="Preview Image"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition duration-500"
                    referrerPolicy="no-referrer"
                  />

                  {/* Scrim Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                  {/* Status Tag */}
                  <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-slate-900/75 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-[11px] font-body font-medium px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full flex items-center gap-1.5 max-w-[65%]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#34A853] shrink-0" />
                    <span className="truncate">{project.status}</span>
                  </div>

                  {/* Category Pill */}
                  <div
                    className={`absolute top-2.5 right-2.5 sm:top-3 sm:right-3 backdrop-blur-md text-[10px] font-heading font-bold tracking-wide px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm ${getCategoryBadgeStyle(
                      project.category
                    )}`}
                  >
                    {project.isScientificPaper && <BookOpen className="w-3 h-3" />}
                    <span>{project.category}</span>
                  </div>

                  {/* Hover indicator */}
                  <div className="absolute inset-0 bg-slate-950/45 backdrop-blur-[1px] opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-white text-xs font-heading font-semibold pointer-events-none">
                    <ZoomIn className="w-4 h-4 text-[#8AB4F8]" />
                    <span>Preview Image</span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Quiet Unboxed Metadata */}
                    {(project.organization || project.role || project.isScientificPaper) && (
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-2 text-[11px] font-body text-[#5F6368]">
                        {project.isScientificPaper && (
                          <span className="text-[#EA4335] font-medium">Scientific Paper</span>
                        )}
                        {project.isScientificPaper && project.organization && (
                          <span aria-hidden="true">·</span>
                        )}
                        {project.organization && (
                          <span className="font-medium text-[#202124]">{project.organization}</span>
                        )}
                        {project.role && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#4285F4] font-medium">Role: {project.role}</span>
                          </>
                        )}
                      </div>
                    )}

                    <h3
                      className="text-base sm:text-lg font-heading font-bold text-[#202124] group-hover:text-[#4285F4] leading-snug cursor-pointer transition-colors"
                      onClick={() => setSelectedProjectForPhotos(project)}
                    >
                      {project.title}
                    </h3>

                    {project.paperAuthors && (
                      <div className="mt-1.5 flex items-center gap-1.5 text-[11px] font-body text-[#5F6368] italic">
                        <Users className="w-3 h-3 text-[#4285F4] shrink-0" />
                        <span>Penulis: {project.paperAuthors}</span>
                      </div>
                    )}

                    <p className="mt-2 text-xs font-body text-[#475569] leading-relaxed line-clamp-3 sm:line-clamp-none">
                      {project.description}
                    </p>

                    {/* Features list bullet previews */}
                    {project.features && project.features.length > 0 && (
                      <div className="mt-3 sm:mt-4 space-y-1.5">
                        {project.features.slice(0, 4).map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-[11px] font-body text-[#475569]">
                            <CheckCircle className="w-3.5 h-3.5 text-[#34A853] shrink-0 mt-0.5" />
                            <span className="leading-snug">{feat}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-slate-200/80">
                    {/* Tech Stack Chips */}
                    <div className="flex flex-wrap gap-1.5 mb-3.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-slate-100/90 text-[#334155] text-[10px] font-metadata font-medium border border-slate-200/80 whitespace-nowrap"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Links & Preview Image Button */}
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProjectForPhotos(project)}
                        className="btn-satin-blue flex-1 min-w-[120px] py-2 sm:py-2.5 px-3.5 rounded-xl text-white text-xs font-heading font-semibold flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.98] whitespace-nowrap"
                        title="Preview Image"
                        id={`btn-photos-${project.id}`}
                      >
                        <Images className="w-3.5 h-3.5" />
                        <span>Preview Image</span>
                      </button>

                      {project.liveUrl && project.liveUrl !== '#' && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2 sm:py-2.5 px-3 rounded-xl bg-[#34A853]/10 text-[#137333] hover:bg-[#34A853] hover:text-white text-xs font-heading font-semibold flex items-center justify-center gap-1.5 border border-[#34A853]/25 transition-colors whitespace-nowrap"
                          title="Visit Live Website"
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
                          className="py-2 sm:py-2.5 px-3 rounded-xl bg-slate-100 text-[#202124] hover:bg-slate-200/80 text-xs font-heading font-semibold flex items-center justify-center gap-1.5 border border-slate-200/90 transition-colors whitespace-nowrap"
                          title="Buka Dokumen Essay"
                          id={`btn-essay-${project.id}`}
                        >
                          <FileText className="w-3.5 h-3.5 text-[#EA4335]" />
                          <span className="hidden sm:inline">Essay</span>
                          <ExternalLink className="w-3 h-3 opacity-70" />
                        </a>
                      )}

                      {project.githubUrl && project.githubUrl !== '#' && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2 sm:py-2.5 px-3 rounded-xl bg-slate-100 text-[#202124] hover:bg-slate-200/80 text-xs font-heading font-semibold flex items-center justify-center gap-1.5 border border-slate-200/90 transition-colors whitespace-nowrap"
                          title="View GitHub Repository"
                          id={`btn-github-${project.id}`}
                        >
                          <Github className="w-3.5 h-3.5 text-[#202124]" />
                          <span className="hidden sm:inline">GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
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

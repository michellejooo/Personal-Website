import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  CheckCircle,
  ExternalLink,
  Github,
  FileText,
  Images,
  BookOpen,
  Users,
  Puzzle,
  Sparkles,
  Layers,
} from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
  pieceNumber?: number;
  accentColor?: string;
  onOpenPhotos: (project: Project) => void;
}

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

  // If longDescription begins with description, return longDescription so nothing is repeated
  if (longDesc.startsWith(desc)) {
    const remainder = longDesc.slice(desc.length).trim();
    return remainder ? [desc, remainder] : [longDesc];
  }

  // Handle slight overlap where first sentence matches after a tagline
  const firstLongSentence = longDesc.split('. ')[0];
  if (firstLongSentence && desc.includes(firstLongSentence)) {
    const idx = desc.indexOf(firstLongSentence);
    const prefix = desc.slice(0, idx).trim();
    return prefix ? [prefix, longDesc] : [longDesc];
  }

  return [desc, longDesc];
};

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  isOpen,
  onClose,
  project,
  pieceNumber = 1,
  accentColor = '#4285F4',
  onOpenPhotos,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const paragraphs = getProjectNarrativeParagraphs(project);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/70 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0"
          onClick={onClose}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 18 }}
          transition={{ type: 'spring', duration: 0.36, bounce: 0.14 }}
          className="relative z-10 w-full max-w-3xl max-h-[90vh] flex flex-col bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 text-[#202124] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Google 4-color top accent strip */}
          <div className="h-1.5 w-full bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC04] to-[#34A853] shrink-0" />

          {/* Modal Header */}
          <div className="flex items-start justify-between gap-3 px-4 sm:px-6 py-4 border-b border-slate-200 bg-slate-50/90 shrink-0">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-metadata font-semibold border"
                  style={{
                    backgroundColor: `${accentColor}14`,
                    borderColor: `${accentColor}35`,
                    color: accentColor === '#FBBC04' ? '#B45309' : accentColor,
                  }}
                >
                  <Puzzle className="w-3 h-3" />
                  Piece #{String(pieceNumber).padStart(2, '0')}
                </span>

                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[10px] font-heading font-bold ${getCategoryBadgeStyle(
                    project.category
                  )}`}
                >
                  {project.isScientificPaper && <BookOpen className="w-3 h-3" />}
                  {project.category}
                </span>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[10px] font-body font-medium text-[#334155]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34A853]" />
                  {project.status}
                </span>
              </div>

              <h3 className="text-base sm:text-xl font-heading font-extrabold text-[#202124] leading-snug">
                {project.title}
              </h3>

              {(project.organization || project.role || project.paperAuthors) && (
                <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-body text-[#5F6368]">
                  {project.organization && (
                    <span className="font-medium text-[#202124]">{project.organization}</span>
                  )}
                  {project.organization && project.role && <span aria-hidden="true">·</span>}
                  {project.role && (
                    <span className="font-medium text-[#4285F4]">Role: {project.role}</span>
                  )}
                  {project.paperAuthors && (
                    <span className="inline-flex items-center gap-1 italic text-[#5F6368]">
                      <Users className="w-3.5 h-3.5 text-[#4285F4]" />
                      {project.paperAuthors}
                    </span>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-[#5F6368] hover:text-[#202124] hover:bg-white transition-colors border border-slate-200 cursor-pointer shrink-0"
              title="Close (Esc)"
              id={`btn-close-detail-${project.id}`}
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 sm:space-y-6">
            {/* Interactive Image Banner */}
            <div
              onClick={() => onOpenPhotos(project)}
              className="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 aspect-[16/9] max-h-64 sm:max-h-72 w-full group cursor-pointer shadow-sm"
              title="Preview Image"
            >
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
              <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-white/20 text-white text-xs font-heading font-semibold flex items-center gap-1.5 shadow-lg group-hover:bg-[#4285F4] transition-colors">
                <Images className="w-3.5 h-3.5" />
                <span>Preview Image</span>
              </div>
            </div>

            {/* Full Long Description Section */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-metadata font-semibold uppercase tracking-wider text-[#4285F4]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Project Description</span>
              </div>
              <div className="space-y-3 bg-slate-50/80 border border-slate-200/80 rounded-2xl p-4 sm:p-5">
                {paragraphs.map((para, index) => (
                  <p
                    key={index}
                    className="text-xs sm:text-sm font-body text-[#334155] leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* Key Features */}
            {project.features && project.features.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-metadata font-semibold uppercase tracking-wider text-[#34A853]">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Key Features & Contributions</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200/85 text-xs font-body text-[#334155] shadow-[0_1px_4px_rgba(15,23,42,0.03)]"
                    >
                      <CheckCircle className="w-4 h-4 text-[#34A853] shrink-0 mt-0.5" />
                      <span className="leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Complete Tech Stack & Tools */}
            {project.techStack && project.techStack.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-metadata font-semibold uppercase tracking-wider text-[#5F6368]">
                  <Layers className="w-3.5 h-3.5 text-[#FBBC04]" />
                  <span>Tech Stack & Tools</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 text-[#334155] text-[11px] font-metadata font-medium border border-slate-200/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer Actions */}
          <div className="px-4 sm:px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenPhotos(project)}
                className="btn-satin-blue px-3.5 py-2 rounded-xl text-white text-xs font-heading font-semibold flex items-center gap-1.5 cursor-pointer active:scale-[0.98]"
              >
                <Images className="w-3.5 h-3.5" />
                <span>Preview Image</span>
              </button>

              {project.liveUrl && project.liveUrl !== '#' && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-[#34A853]/10 text-[#137333] hover:bg-[#34A853] hover:text-white text-xs font-heading font-semibold flex items-center gap-1.5 border border-[#34A853]/25 transition-colors"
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
                  className="px-3.5 py-2 rounded-xl bg-white text-[#202124] hover:bg-slate-100 text-xs font-heading font-semibold flex items-center gap-1.5 border border-slate-200 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-[#EA4335]" />
                  <span>Essay</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              )}

              {project.githubUrl && project.githubUrl !== '#' && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-white text-[#202124] hover:bg-slate-100 text-xs font-heading font-semibold flex items-center gap-1.5 border border-slate-200 transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-[#202124]" />
                  <span>GitHub</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-[#202124] text-xs font-heading font-semibold border border-slate-200 transition-colors cursor-pointer ml-auto"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

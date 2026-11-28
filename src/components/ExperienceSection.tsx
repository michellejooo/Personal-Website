import React, { useState } from 'react';
import { motion } from 'motion/react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { ExperienceItem } from '../types';
import {
  Building2,
  Calendar,
  CheckCircle2,
  Images,
} from 'lucide-react';
import { ExperiencePhotoModal } from './ExperiencePhotoModal';

// Google Material 3 4-color node & pastel chip palette cycling across timeline items
const GOOGLE_TIMELINE_THEMES = [
  {
    name: 'blue',
    dotBg: 'bg-[#4285F4]',
    dotRing: 'ring-[#4285F4]/20',
    checkText: 'text-[#4285F4]',
    iconText: 'text-[#4285F4]',
    dateBadge: 'bg-[#E8F0FE] text-[#1967D2] border-[#D2E3FC]',
    chip: 'bg-[#E8F0FE] text-[#1967D2] border-[#D2E3FC]',
    hoverBorder: 'hover:border-[#4285F4]/45',
  },
  {
    name: 'green',
    dotBg: 'bg-[#34A853]',
    dotRing: 'ring-[#34A853]/20',
    checkText: 'text-[#34A853]',
    iconText: 'text-[#34A853]',
    dateBadge: 'bg-[#E6F4EA] text-[#137333] border-[#CEEAD6]',
    chip: 'bg-[#E6F4EA] text-[#137333] border-[#CEEAD6]',
    hoverBorder: 'hover:border-[#34A853]/45',
  },
  {
    name: 'yellow',
    dotBg: 'bg-[#FBBC04]',
    dotRing: 'ring-[#FBBC04]/25',
    checkText: 'text-[#E29400]',
    iconText: 'text-[#B06000]',
    dateBadge: 'bg-[#FEF7E0] text-[#B06000] border-[#FEEFC3]',
    chip: 'bg-[#FEF7E0] text-[#B06000] border-[#FEEFC3]',
    hoverBorder: 'hover:border-[#FBBC04]/60',
  },
  {
    name: 'red',
    dotBg: 'bg-[#EA4335]',
    dotRing: 'ring-[#EA4335]/20',
    checkText: 'text-[#EA4335]',
    iconText: 'text-[#EA4335]',
    dateBadge: 'bg-[#FCE8E6] text-[#C5221F] border-[#FAD2CF]',
    chip: 'bg-[#FCE8E6] text-[#C5221F] border-[#FAD2CF]',
    hoverBorder: 'hover:border-[#EA4335]/45',
  },
];

export const ExperienceSection: React.FC = () => {
  const [selectedGallery, setSelectedGallery] = useState<{
    experience: ExperienceItem;
    images: string[];
    initialIndex: number;
  } | null>(null);

  const openGallery = (experience: ExperienceItem, initialIndex = 0) => {
    const photos =
      experience.images && experience.images.length > 0
        ? experience.images
        : experience.image
        ? [experience.image]
        : [];
    if (photos.length === 0) return;

    setSelectedGallery({
      experience,
      images: photos,
      initialIndex,
    });
  };

  return (
    <section id="experience" className="py-12 sm:py-20 relative bg-transparent transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="glass-badge inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[#4285F4] font-metadata text-[11px] font-medium tracking-wider mb-3">
            <span>04 · Leadership &amp; Track Record</span>
          </div>
          <h2 className="mt-1 text-2xl sm:text-4xl font-heading font-extrabold text-[#202124] tracking-tight text-balance">
            Organizational Experience
          </h2>
          <p className="mt-2 text-xs sm:text-sm font-body text-[#5F6368]">
            Organizational leadership, administrative coordination, and team collaboration roles
          </p>
          <div className="mt-3 w-16 h-1 bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC04] to-[#34A853] mx-auto rounded-full" />
        </div>

        {/* Google Material 3 Vertical Timeline */}
        <div className="relative pl-7 sm:pl-11">
          {/* Continuous Vertical Connecting Timeline Rail */}
          <div
            className="absolute left-[11px] sm:left-[17px] top-3 bottom-3 w-[2.5px] rounded-full bg-gradient-to-b from-[#4285F4] via-[#34A853] via-[#FBBC04] to-[#EA4335] opacity-35"
            aria-hidden="true"
          />

          <div className="space-y-6 sm:space-y-7">
            {EXPERIENCE_DATA.map((item, idx) => {
              const theme = GOOGLE_TIMELINE_THEMES[idx % GOOGLE_TIMELINE_THEMES.length];
              const photos =
                item.images && item.images.length > 0
                  ? item.images
                  : item.image
                  ? [item.image]
                  : [];
              const visiblePhotos = photos.slice(0, 3);
              const extraPhotosCount = Math.max(0, photos.length - 3);

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.25, delay: idx * 0.04 }}
                  className="relative"
                  id={`experience-card-${item.id}`}
                >
                  {/* Google Colored Timeline Indicator Node */}
                  <span
                    className={`absolute -left-7 sm:-left-11 top-6 sm:top-7 w-6 h-6 sm:w-9 sm:h-9 rounded-full bg-white border border-slate-200/80 shadow-sm flex items-center justify-center z-10`}
                    aria-hidden="true"
                  >
                    <span
                      className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full ${theme.dotBg} ring-4 ${theme.dotRing}`}
                    />
                  </span>

                  {/* Clean White Material 3 Card with Subtle Glossy Satin Sheen */}
                  <div
                    className={`card-satin rounded-2xl sm:rounded-3xl bg-white/90 border border-slate-200/85 p-5 sm:p-7 ${theme.hoverBorder} hover:-translate-y-0.5 transition-all group`}
                  >
                    {/* Card Header: Role + Organization on Left, Date Badge on Right */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5 sm:gap-4 pb-3.5 border-b border-slate-100">
                      <div className="min-w-0">
                        <h3 className="text-base sm:text-xl font-heading font-bold text-[#202124] leading-snug">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm font-body font-medium text-[#5F6368] flex items-center gap-1.5">
                          <Building2 className={`w-4 h-4 shrink-0 ${theme.iconText}`} />
                          <span>{item.organization}</span>
                        </p>
                      </div>

                      {/* Top-Right Date Badge */}
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] sm:text-xs font-metadata font-medium shrink-0 self-start whitespace-nowrap ${theme.dateBadge}`}
                      >
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        <span>{item.period}</span>
                      </span>
                    </div>

                    {/* Optional Description */}
                    {item.description && (
                      <p className="mt-3 text-xs sm:text-sm font-body text-[#475569] leading-relaxed">
                        {item.description}
                      </p>
                    )}

                    {/* Responsibilities List with Checkmark Icons matching Timeline Node Color */}
                    {item.responsibilities && item.responsibilities.length > 0 && (
                      <ul className="mt-3.5 space-y-2">
                        {item.responsibilities.map((resp, rIdx) => (
                          <li
                            key={rIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm font-body text-[#475569] leading-relaxed"
                          >
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-0.5 ${theme.checkText}`}
                            />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Bottom Row: Soft Pastel Skill Chips (Left) + Clickable Photo Thumbnails (Right) */}
                    {(item.skillsUsed.length > 0 || photos.length > 0) && (
                      <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col md:flex-row md:items-end justify-between gap-4">
                        {/* Soft Pastel Skill Chips */}
                        {item.skillsUsed && item.skillsUsed.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {item.skillsUsed.map((skill) => (
                              <span
                                key={skill}
                                className={`px-2.5 py-1 rounded-lg border text-[11px] font-body font-medium whitespace-nowrap ${theme.chip}`}
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Documentation Photo Thumbnails Strip at Bottom-Right */}
                        {photos.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2 shrink-0 self-start md:self-end">
                            <button
                              type="button"
                              onClick={() => openGallery(item, 0)}
                              className="text-[11px] font-heading font-semibold text-[#4285F4] hover:text-[#1967D2] transition-colors mr-1 whitespace-nowrap cursor-pointer"
                              title="Preview Image"
                            >
                              Preview Image
                            </button>
                            {visiblePhotos.map((photoUrl, pIdx) => (
                              <button
                                key={`${item.id}-thumb-${pIdx}`}
                                type="button"
                                onClick={() => openGallery(item, pIdx)}
                                className="relative w-14 h-11 sm:w-16 sm:h-12 rounded-xl overflow-hidden border border-slate-200 hover:border-[#4285F4] shadow-xs hover:shadow-md transition-all cursor-pointer group/thumb shrink-0 bg-slate-100"
                                title="Preview Image"
                                id={`exp-thumb-${item.id}-${pIdx}`}
                              >
                                <img
                                  src={photoUrl}
                                  alt={`${item.role} documentation ${pIdx + 1}`}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover group-hover/thumb:scale-110 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-slate-900/0 group-hover/thumb:bg-slate-900/25 transition-colors" />
                              </button>
                            ))}

                            {/* +N Photos Badge when more than 3 photos */}
                            {extraPhotosCount > 0 && (
                              <button
                                type="button"
                                onClick={() => openGallery(item, 3)}
                                className="h-11 sm:h-12 px-3 rounded-xl bg-slate-100 hover:bg-[#E8F0FE] text-[#202124] hover:text-[#1967D2] border border-slate-200 hover:border-[#4285F4]/40 text-xs font-heading font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shadow-2xs"
                                title="Preview Image"
                                id={`exp-more-photos-${item.id}`}
                              >
                                <Images className="w-3.5 h-3.5 text-[#4285F4]" />
                                <span>+{extraPhotosCount} Photos</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fullscreen Documentation Photo Gallery Modal */}
      <ExperiencePhotoModal
        isOpen={Boolean(selectedGallery)}
        onClose={() => setSelectedGallery(null)}
        experience={selectedGallery?.experience ?? null}
        images={selectedGallery?.images ?? []}
        initialIndex={selectedGallery?.initialIndex ?? 0}
      />
    </section>
  );
};

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Calendar,
  Building2,
  ExternalLink,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ExperienceItem } from '../types';

interface ExperiencePhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  experience: ExperienceItem | null;
  images: string[];
  initialIndex?: number;
}

export const ExperiencePhotoModal: React.FC<ExperiencePhotoModalProps> = ({
  isOpen,
  onClose,
  experience,
  images = [],
  initialIndex = 0,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(Math.min(initialIndex, Math.max(0, images.length - 1)));
    }
  }, [isOpen, initialIndex, experience?.id, images.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (images.length > 1) {
          setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (images.length > 1) {
          setCurrentIndex((prev) => (prev + 1) % images.length);
        }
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
  }, [isOpen, images.length, onClose]);

  if (!isOpen || !experience) return null;

  const handleNext = () => {
    if (images.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    if (images.length <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const currentPhoto = images[currentIndex] || '';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 backdrop-blur-xl text-white"
        id={`experience-photo-modal-${experience.id}`}
      >
        {/* Top Fullscreen Gallery Header */}
        <div className="px-4 sm:px-8 py-3.5 sm:py-4 border-b border-white/10 bg-slate-950/60 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-metadata text-slate-300">
              <span className="inline-flex items-center gap-1.5 text-[#8AB4F8] font-medium">
                <Building2 className="w-3.5 h-3.5" />
                <span className="truncate">{experience.organization}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#81C995]" />
                <span>{experience.period}</span>
              </span>
              {images.length > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-white font-semibold">
                    {currentIndex + 1} / {images.length}
                  </span>
                </>
              )}
            </div>
            <h3 className="text-sm sm:text-lg font-heading font-bold text-white truncate mt-0.5">
              {experience.role}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {currentPhoto && (
              <a
                href={currentPhoto}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-heading font-semibold transition-colors flex items-center gap-1.5 border border-white/15 cursor-pointer whitespace-nowrap"
                title="Buka foto resolusi penuh di tab baru"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#8AB4F8]" />
                <span className="hidden sm:inline">Ukuran Penuh</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center justify-center cursor-pointer border border-white/15"
              title="Tutup (Esc)"
              id="close-experience-photo-modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Fullscreen Image Stage */}
        <div
          className="flex-1 relative flex items-center justify-center p-4 sm:p-8 overflow-hidden select-none"
          onClick={onClose}
        >
          <AnimatePresence mode="wait">
            {currentPhoto ? (
              <motion.img
                key={currentPhoto}
                src={currentPhoto}
                alt={`${experience.role} - ${currentIndex + 1}`}
                referrerPolicy="no-referrer"
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl border border-white/10"
              />
            ) : (
              <div className="py-16 text-center text-slate-400 font-body">
                <ImageIcon className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Belum ada foto dokumentasi</p>
              </div>
            )}
          </AnimatePresence>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-md flex items-center justify-center transition-all cursor-pointer shadow-lg active:scale-95 border border-white/20"
                title="Foto Sebelumnya"
                id="modal-prev-photo-btn"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-md flex items-center justify-center transition-all cursor-pointer shadow-lg active:scale-95 border border-white/20"
                title="Foto Berikutnya"
                id="modal-next-photo-btn"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
        </div>

        {/* Bottom Thumbnail Strip */}
        {images.length > 1 && (
          <div className="px-4 sm:px-8 py-3.5 border-t border-white/10 bg-slate-950/70 flex items-center justify-center gap-2.5 overflow-x-auto shrink-0">
            {images.map((photo, i) => (
              <button
                key={`${photo}-${i}`}
                type="button"
                onClick={() => setCurrentIndex(i)}
                className={`relative w-16 h-12 sm:w-20 sm:h-14 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                  i === currentIndex
                    ? 'border-[#4285F4] shadow-[0_0_0_2px_rgba(66,133,244,0.4)] scale-105'
                    : 'border-white/20 opacity-55 hover:opacity-100'
                }`}
                title={`Pilih Foto ${i + 1}`}
              >
                <img
                  src={photo}
                  alt={`Thumbnail ${i + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn, Building2, Users, ExternalLink } from 'lucide-react';
import caresPosterImg from '../assets/images/poster_cares.03.27.jpeg';

interface AseLabModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ASE_PHOTOS = [
  {
    url: '/assets/aistudio/Screenshot_20261101_134205_Instagram_fb503b86.jpg',
    title: 'Pitching Kelompok Grid',
    subtitle: 'Advanced Software Engineering Laboratory',
    caption:
      'Dokumentasi resmi sesi pitching proyek CARES bersama tim Kelompok Grid di Advanced Software Engineering Laboratory Telkom University.',
    tag: 'Official Pitching Session',
  },
  {
    url: caresPosterImg,
    title: 'Official Poster — CARES Platform',
    subtitle: 'Campus Facility Management Platform',
    caption:
      'Poster resmi platform CARES yang dikembangkan di Advanced Software Engineering Laboratory untuk pelaporan fasilitas kampus.',
    tag: 'Flagship Lab Project',
  },
];

export const AseLabModal: React.FC<AseLabModalProps> = ({ isOpen, onClose }) => {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setActivePhotoIndex(0);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentPhoto = ASE_PHOTOS[activePhotoIndex];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/75 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0"
          onClick={onClose}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative z-10 w-full max-w-3xl max-h-[92vh] flex flex-col bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden text-[#202124]"
          onClick={(e) => e.stopPropagation()}
          id="ase-lab-modal-room"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-slate-50 border-b border-slate-200 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0 pr-2">
              <div className="w-8 h-8 rounded-xl bg-[#4285F4]/10 text-[#4285F4] border border-[#4285F4]/20 flex items-center justify-center shrink-0">
                <Building2 className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-metadata font-medium text-[#4285F4]">
                  ASE Lab Room · Kelompok Grid
                </span>
                <h3 className="text-xs sm:text-base font-heading font-bold text-[#202124] truncate">
                  Advanced Software Engineering Laboratory
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-[#5F6368] hover:text-[#202124] hover:bg-white transition-colors border border-slate-200 cursor-pointer shrink-0"
              title="Tutup (Esc)"
              id="close-ase-modal"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-5 flex flex-col gap-3">
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 flex items-center justify-center min-h-[300px] max-h-[58vh] sm:max-h-[62vh] select-none shadow-inner">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentPhoto.url}
                  src={currentPhoto.url}
                  alt={currentPhoto.title}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="w-full h-auto max-h-[56vh] sm:max-h-[60vh] object-contain rounded-xl p-1"
                />
              </AnimatePresence>

              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/75 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-xs font-body font-medium flex items-center gap-1.5 shadow-sm pointer-events-none">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34A853]" />
                <span>{currentPhoto.tag}</span>
              </div>
            </div>

            {/* Photo Caption Strip */}
            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200/85 space-y-1">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h4 className="text-sm sm:text-base font-heading font-bold text-[#202124]">
                  {currentPhoto.title}
                </h4>
                <span className="text-[11px] font-metadata font-medium text-[#4285F4]">
                  {currentPhoto.subtitle}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-body text-[#475569] leading-relaxed">
                {currentPhoto.caption}
              </p>
            </div>

            {/* Thumbnail Selector Strip */}
            {ASE_PHOTOS.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-0.5">
                {ASE_PHOTOS.map((photo, i) => (
                  <button
                    key={photo.url}
                    type="button"
                    onClick={() => setActivePhotoIndex(i)}
                    className={`relative w-20 h-14 sm:w-24 sm:h-16 rounded-lg overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                      i === activePhotoIndex
                        ? 'border-[#4285F4] shadow-md scale-105'
                        : 'border-slate-200 opacity-65 hover:opacity-100 hover:border-[#4285F4]/50'
                    }`}
                    title={photo.title}
                  >
                    <img
                      src={photo.url}
                      alt={photo.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="px-4 sm:px-6 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 text-xs font-body text-[#5F6368]">
              <Users className="w-3.5 h-3.5 text-[#4285F4]" />
              <span className="hidden sm:inline">Kelompok Grid · Telkom University</span>
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <a
                href={currentPhoto.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 sm:py-2 rounded-xl bg-white hover:bg-slate-100 text-[#202124] text-xs font-heading font-semibold flex items-center gap-1.5 border border-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                title="Buka foto resolusi penuh di tab baru"
              >
                <ZoomIn className="w-3.5 h-3.5 text-[#4285F4]" />
                <span className="hidden sm:inline">Ukuran Penuh</span>
                <ExternalLink className="w-3 h-3 opacity-75" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="btn-satin-blue px-4 py-1.5 sm:py-2 rounded-xl text-white text-xs font-heading font-semibold cursor-pointer active:scale-[0.98] whitespace-nowrap"
              >
                Tutup
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

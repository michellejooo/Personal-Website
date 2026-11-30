import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, FileText, Download, ExternalLink } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose }) => {
  const cvUrl = PROFILE_DATA.cvUrl;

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

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0"
          onClick={onClose}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 w-full max-w-4xl max-h-[92vh] flex flex-col bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden text-[#202124]"
          onClick={(e) => e.stopPropagation()}
          id="cv-preview-modal"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-slate-200 bg-slate-50 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0 pr-2">
              <div className="w-8 h-8 rounded-xl bg-[#4285F4]/10 text-[#4285F4] border border-[#4285F4]/20 flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-metadata font-medium text-[#4285F4]">
                  Curriculum Vitae · PDF
                </span>
                <h3 className="text-xs sm:text-base font-heading font-bold text-[#202124] truncate">
                  Joanna Michelle Tambunan
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-[#5F6368] hover:text-[#202124] hover:bg-white transition-colors border border-slate-200 cursor-pointer shrink-0"
              title="Tutup (Esc)"
              aria-label="Close CV modal"
              id="btn-close-cv-modal"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Embedded PDF Viewer */}
          <div className="flex-1 overflow-hidden p-3 sm:p-5 bg-slate-100 flex flex-col gap-3">
            <div className="w-full flex-1 min-h-[340px] h-[58vh] sm:h-[66vh] rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs">
              <iframe
                src={`${cvUrl}#view=FitH`}
                title="CV Joanna Michelle Tambunan"
                className="w-full h-full border-0"
              />
            </div>

            <p className="text-[11px] font-body text-[#5F6368] text-center sm:hidden">
              Jika pratinjau PDF tidak tampil di ponsel, gunakan tombol{' '}
              <span className="font-semibold text-[#202124]">Open PDF</span> atau{' '}
              <span className="font-semibold text-[#4285F4]">Download CV</span> di bawah.
            </p>
          </div>

          {/* Modal Footer */}
          <div className="px-4 sm:px-6 py-3 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-end gap-2 shrink-0">
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-[#202124] text-xs font-heading font-semibold flex items-center gap-1.5 border border-slate-200 transition-colors cursor-pointer whitespace-nowrap"
              id="btn-open-cv-tab"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#4285F4]" />
              <span>Open PDF</span>
            </a>

            <a
              href={cvUrl}
              download="CV_Joanna_Michelle_Tambunan.pdf"
              className="btn-satin-blue px-4 py-2 rounded-xl text-white text-xs font-heading font-semibold flex items-center gap-1.5 cursor-pointer active:scale-[0.98] whitespace-nowrap"
              id="btn-download-cv-pdf"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-[#202124] text-xs font-heading font-semibold border border-slate-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

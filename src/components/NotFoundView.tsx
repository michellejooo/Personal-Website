import React from 'react';
import { motion } from 'motion/react';
import { Home, AlertCircle } from 'lucide-react';

interface NotFoundViewProps {
  onReturnHome: () => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ onReturnHome }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-google-canvas text-[#202124] px-4 py-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-satin max-w-md w-full bg-white p-8 rounded-3xl border border-slate-200 shadow-xl text-center"
      >
        <div className="w-16 h-16 rounded-2xl bg-[#EA4335]/10 text-[#EA4335] flex items-center justify-center mx-auto mb-4 border border-[#EA4335]/20">
          <AlertCircle className="w-8 h-8" />
        </div>

        <span className="text-xs font-metadata font-medium tracking-wider text-[#EA4335]">
          Error 404
        </span>

        <h1 className="mt-2 text-3xl font-heading font-extrabold text-[#202124]">
          Page Not Found
        </h1>

        <p className="mt-3 text-xs font-body text-[#5F6368] leading-relaxed">
          The page or route you are looking for does not exist in Joanna&apos;s IT Portfolio.
        </p>

        <div className="mt-8">
          <button
            onClick={onReturnHome}
            className="btn-satin-blue w-full py-3 rounded-xl text-white text-xs font-heading font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
          >
            <Home className="w-4 h-4" />
            <span>Return to Portfolio Home</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

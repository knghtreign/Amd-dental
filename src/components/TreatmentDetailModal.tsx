import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Calendar, Clock, Sparkles, Shield, ArrowRight } from 'lucide-react';
import { Treatment } from '../types';

interface TreatmentDetailModalProps {
  treatment: Treatment | null;
  isOpen: boolean;
  onClose: () => void;
  onBookTreatment: (treatmentName: string) => void;
}

export const TreatmentDetailModal: React.FC<TreatmentDetailModalProps> = ({
  treatment,
  isOpen,
  onClose,
  onBookTreatment
}) => {
  if (!isOpen || !treatment) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl z-10 border border-[#D6DFDB] my-8"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-all"
            aria-label="Close treatment details"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Image with Tag */}
          <div className="relative h-56 sm:h-72 w-full overflow-hidden">
            <img
              src={treatment.image}
              alt={treatment.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10201D] via-[#10201D]/40 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#193A34] text-xs font-semibold text-[#9A8B68] mb-2 border border-white/10">
                <span>{treatment.category}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {treatment.title}
              </h2>
            </div>
          </div>

          {/* Modal Content */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Short overview */}
            <p className="text-sm sm:text-base text-[#10201D] leading-relaxed font-normal">
              {treatment.fullDescription}
            </p>

            {/* Duration & Ideal For Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-[#F7F9F7] border border-[#D6DFDB]">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#193A34] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#5C6E69]">
                    Estimated Duration
                  </div>
                  <div className="text-sm font-semibold text-[#10201D]">
                    {treatment.duration}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-[#193A34] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#5C6E69]">
                    Recommended For
                  </div>
                  <div className="text-sm font-medium text-[#10201D]">
                    {treatment.idealFor}
                  </div>
                </div>
              </div>
            </div>

            {/* Advantages Checklist */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#5C6E69] mb-3">
                Key Clinical Advantages &amp; Procedures:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {treatment.advantages.map((adv, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#10201D]">
                    <div className="w-4 h-4 rounded-full bg-[#E9EFEC] text-[#193A34] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span>{adv}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions Bar */}
            <div className="pt-4 border-t border-[#D6DFDB] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-[#5C6E69]">
                Consultation includes digital checkup &amp; transparent treatment plan.
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={onClose}
                  className="px-5 py-3 rounded-xl border border-[#D6DFDB] text-xs font-semibold text-[#10201D] hover:bg-[#F7F9F7] transition-all flex-1 sm:flex-initial"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onBookTreatment(treatment.title);
                  }}
                  className="px-6 py-3 rounded-xl bg-[#10201D] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#193A34] transition-all shadow-md flex items-center justify-center gap-2 flex-1 sm:flex-initial"
                >
                  <Calendar className="w-4 h-4 text-[#9A8B68]" />
                  <span>Book for this Treatment</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

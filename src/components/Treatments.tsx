import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TREATMENTS } from '../data/dentalData';
import { Treatment } from '../types';
import { Sparkles, ArrowRight, Clock, ShieldCheck, CheckCircle2, Stethoscope } from 'lucide-react';

interface TreatmentsProps {
  onSelectTreatment: (treatment: Treatment) => void;
  onBookTreatment: (treatmentName: string) => void;
}

export const Treatments: React.FC<TreatmentsProps> = ({
  onSelectTreatment,
  onBookTreatment
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = [
    'All',
    'Endodontics',
    'Implantology',
    'Orthodontics',
    'Prosthodontics',
    'Preventive Care',
    'Aesthetic Dentistry',
    'Oral Surgery'
  ];

  const filteredTreatments =
    activeCategory === 'All'
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.category === activeCategory);

  return (
    <section id="treatments" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#E9EFEC]/60 relative border-t border-[#D6DFDB]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D6DFDB] text-xs font-semibold text-[#193A34] uppercase tracking-wider mb-3">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Comprehensive Dental Specialties</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#10201D] tracking-tight leading-tight">
              Advanced Clinical Treatments
            </h2>
          </div>
          <p className="text-[#5C6E69] text-sm sm:text-base max-w-md font-normal leading-relaxed">
            From single-sitting painless root canals to surgical implants and clear aligners, every treatment is backed by magnification and gentle patient protocols.
          </p>
        </div>

        {/* Category Pill Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-[#10201D] text-white shadow-sm'
                  : 'bg-white text-[#5C6E69] border border-[#D6DFDB] hover:bg-[#F7F9F7] hover:text-[#10201D]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Treatment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTreatments.map((treatment, idx) => (
            <motion.div
              key={treatment.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="bg-white rounded-3xl overflow-hidden border border-[#D6DFDB] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image Container */}
                <div className="relative h-52 overflow-hidden bg-stone-100">
                  <img
                    src={treatment.image}
                    alt={treatment.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70" />
                  
                  {/* Category Pill Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-[#10201D]/80 backdrop-blur-md text-[11px] font-semibold text-[#E9EFEC] uppercase tracking-wider border border-white/10">
                      {treatment.category}
                    </span>
                  </div>

                  {treatment.isPopular && (
                    <div className="absolute top-4 right-4">
                      <span className="px-2.5 py-1 rounded-full bg-[#193A34] text-[10px] font-bold text-[#9A8B68] uppercase tracking-wider">
                        ★ Signature
                      </span>
                    </div>
                  )}

                  {/* Duration on bottom of image */}
                  <div className="absolute bottom-3 left-4 text-white text-xs font-medium flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#9A8B68]" />
                    <span>{treatment.duration}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#10201D] mb-2 group-hover:text-[#193A34] transition-colors leading-snug">
                    {treatment.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C6E69] leading-relaxed line-clamp-3 mb-4">
                    {treatment.shortDescription}
                  </p>

                  <div className="space-y-1.5 mb-4">
                    {treatment.advantages.slice(0, 2).map((adv, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#10201D] font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#193A34] flex-shrink-0" />
                        <span className="truncate">{adv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Card Actions */}
              <div className="px-6 pb-6 pt-2 border-t border-[#D6DFDB]/60 flex items-center justify-between gap-3">
                <button
                  onClick={() => onSelectTreatment(treatment)}
                  className="text-xs font-bold text-[#10201D] hover:text-[#193A34] flex items-center gap-1 transition-colors"
                >
                  <span>Learn Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onBookTreatment(treatment.title)}
                  className="px-3.5 py-2 rounded-lg bg-[#E9EFEC] hover:bg-[#10201D] hover:text-white text-xs font-semibold text-[#193A34] transition-all"
                >
                  Book Visit
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

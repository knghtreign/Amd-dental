import React from 'react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_POINTS } from '../data/dentalData';
import { Microscope, HeartPulse, ShieldCheck, FileCheck, CheckCircle2, Shield } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Microscope':
        return <Microscope className="w-6 h-6 text-[#9A8B68]" />;
      case 'HeartPulse':
        return <HeartPulse className="w-6 h-6 text-[#9A8B68]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#9A8B68]" />;
      case 'FileCheck':
        return <FileCheck className="w-6 h-6 text-[#9A8B68]" />;
      default:
        return <Shield className="w-6 h-6 text-[#9A8B68]" />;
    }
  };

  return (
    <section id="why-us" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#10201D] text-white relative overflow-hidden">
      {/* Soft ambient lighting */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#193A34]/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#9A8B68] uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>The A&amp;M Standard</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Why Patients in Noida Choose A&amp;M Dental Station
          </h2>
          <p className="text-[#E9EFEC]/75 text-base font-normal mt-4 leading-relaxed">
            We focus on microscopic precision, gentle clinical methods, and complete diagnostic transparency to deliver lasting oral health.
          </p>
        </div>

        {/* 4 Pillars Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {WHY_CHOOSE_POINTS.map((point, idx) => (
            <motion.div
              key={point.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="bg-[#193A34]/40 border border-white/10 rounded-3xl p-8 hover:bg-[#193A34]/70 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#10201D] border border-white/10 flex items-center justify-center mb-6 shadow-inner">
                  {getIcon(point.iconName)}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {point.title}
                </h3>
                <p className="text-sm text-[#E9EFEC]/80 font-normal leading-relaxed">
                  {point.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-2 text-xs text-[#9A8B68] font-semibold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-[#9A8B68]" />
                <span>Verified Clinical Protocol</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

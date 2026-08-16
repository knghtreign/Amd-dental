import React from 'react';
import { motion } from 'motion/react';
import { CLINIC_STATS } from '../data/dentalData';
import { AnimatedCounter } from './AnimatedCounter';
import { ShieldCheck, Award } from 'lucide-react';

export const Stats: React.FC = () => {
  return (
    <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-[#10201D] text-white relative overflow-hidden border-y border-[#193A34]">
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[#193A34]/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#9A8B68] text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Clinical Trust &amp; Excellence</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Trusted Dental Care in Sector 70, Noida
          </h2>
        </div>

        {/* 4-Column Number Counting Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {CLINIC_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className={`pt-6 sm:pt-0 ${idx > 0 ? 'sm:pl-8' : ''} flex flex-col justify-between`}
            >
              <div>
                <div className="text-4xl sm:text-5xl font-extrabold text-[#E9EFEC] mb-2 tracking-tight flex items-baseline">
                  <AnimatedCounter
                    value={stat.value}
                    decimals={stat.decimals || 0}
                    suffix={stat.suffix}
                  />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#9A8B68] mb-2">
                  {stat.label}
                </h3>
              </div>
              <p className="text-xs text-[#E9EFEC]/75 font-normal leading-relaxed">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

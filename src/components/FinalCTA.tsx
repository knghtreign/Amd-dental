import React from 'react';
import { motion } from 'motion/react';
import { Phone, Calendar, Star, MapPin, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO } from '../data/dentalData';

interface FinalCTAProps {
  onOpenBooking: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#10201D] text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-[#193A34]/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#9A8B68] uppercase tracking-wider"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Sector 70, Noida • Same-Day Pain Relief</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight"
        >
          Ready to Book Your Visit?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-base sm:text-lg text-[#E9EFEC]/80 max-w-xl mx-auto font-normal leading-relaxed"
        >
          Experience painless microscopic root canals, permanent implants, and comprehensive family dental care in a calm, modern environment.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-[#10201D] text-sm font-bold uppercase tracking-wider hover:bg-[#E9EFEC] transition-all shadow-xl flex items-center justify-center gap-2.5"
          >
            <Calendar className="w-4 h-4 text-[#193A34]" />
            <span>Book an Appointment</span>
          </button>

          <a
            href={`tel:${CLINIC_INFO.phoneRaw}`}
            className="w-full sm:w-auto px-7 py-4 rounded-xl border border-white/20 bg-white/5 text-white text-sm font-semibold hover:bg-white/15 transition-all flex items-center justify-center gap-2.5"
          >
            <Phone className="w-4 h-4 text-[#9A8B68]" />
            <span>Call {CLINIC_INFO.phone}</span>
          </a>
        </motion.div>

        {/* Small trust rating footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-6 text-xs text-[#E9EFEC]/60 flex items-center justify-center gap-2"
        >
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span>4.9 / 5.0 Rating based on 350+ genuine patient reviews</span>
        </motion.div>
      </div>
    </section>
  );
};

import React from 'react';
import { motion } from 'motion/react';
import { Phone, Calendar, Star, ShieldCheck, MapPin, CheckCircle2 } from 'lucide-react';
import { CLINIC_INFO } from '../data/dentalData';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section className="relative pt-6 pb-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#F7F9F7] overflow-hidden">
      {/* Soft background ambient gradient */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#E9EFEC] rounded-full blur-3xl -z-10 opacity-70 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Top Pill / Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E9EFEC] border border-[#D6DFDB] text-xs font-semibold text-[#193A34]"
            >
              <div className="w-2 h-2 rounded-full bg-[#193A34] animate-pulse" />
              <span className="uppercase tracking-wider">A&amp;M Dental Station • Sector 70, Noida</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#10201D] tracking-tight leading-[1.15]"
            >
              Precision Dental Care with <br className="hidden sm:inline" />
              <span className="text-[#193A34]">Microscopic Accuracy</span> &amp; Comfort.
            </motion.h1>

            {/* Short Supporting Copy (1-2 lines) */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-base sm:text-lg text-[#5C6E69] max-w-xl font-normal leading-relaxed"
            >
              Specialized single-sitting root canals, permanent dental implants, and clear aligners in Sector 70, Noida. Led by senior MDS specialists.
            </motion.p>

            {/* Key Service Highlights List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-[#10201D] font-medium"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#193A34] flex-shrink-0" />
                <span>Painless Microscopic Root Canals</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#193A34] flex-shrink-0" />
                <span>Permanent Titanium Implants</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#193A34] flex-shrink-0" />
                <span>Hospital-Grade 4-Tier Sterilization</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#193A34] flex-shrink-0" />
                <span>Transparent Digital Diagnosis</span>
              </div>
            </motion.div>

            {/* Primary & Secondary Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-4"
            >
              <button
                onClick={onOpenBooking}
                className="px-7 py-4 rounded-xl bg-[#10201D] text-white text-sm font-semibold uppercase tracking-wider hover:bg-[#193A34] transition-all shadow-md flex items-center justify-center gap-2.5 group cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#9A8B68]" />
                <span>Book an Appointment</span>
              </button>

              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="px-6 py-4 rounded-xl border border-[#D6DFDB] bg-white text-[#10201D] text-sm font-semibold hover:bg-[#E9EFEC] transition-all flex items-center justify-center gap-2.5 shadow-2xs"
              >
                <Phone className="w-4 h-4 text-[#193A34]" />
                <span>Call Now</span>
              </a>
            </motion.div>

            {/* Real Trust Badge: Google Reviews Rating */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="pt-4 flex items-center gap-4 border-t border-[#D6DFDB]/70"
            >
              <div className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-lg border border-[#D6DFDB] shadow-2xs">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-bold text-[#10201D] ml-1">4.9 / 5.0</span>
              </div>
              <div className="text-xs text-[#5C6E69]">
                <strong className="text-[#10201D] font-semibold">350+ Verified Google Reviews</strong> from patients in Sector 70 &amp; Noida.
              </div>
            </motion.div>
          </motion.div>

          {/* Right Hero Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Main High-End Dental Photography Card */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85"
                alt="Modern Premium Dental Operatory at A&M Dental Station"
                className="w-full h-[420px] sm:h-[480px] object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10201D]/70 via-transparent to-transparent" />
              
              {/* Overlay Bottom Description */}
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#10201D]/80 backdrop-blur-md text-[11px] font-semibold text-[#E9EFEC] mb-2 border border-white/15">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#9A8B68]" />
                  <span>Advanced Microscopic Operatory</span>
                </div>
                <h3 className="text-lg font-bold text-white leading-snug">
                  Clean, Comfortable &amp; Modern Clinic Environment
                </h3>
                <p className="text-xs text-white/80 mt-1 font-light">
                  BH-68, Sector 70, Noida • Walk-ins &amp; Scheduled Visits
                </p>
              </div>
            </div>

            {/* Apple-Style Glass Floating Rating & Doctor Tag */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-6 -left-4 sm:-left-6 glass-card p-4 rounded-2xl max-w-[240px] shadow-xl hidden sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#10201D] text-[#9A8B68] flex items-center justify-center font-bold text-sm">
                  MDS
                </div>
                <div>
                  <div className="text-xs font-bold text-[#10201D]">Dr. Ashish &amp; Team</div>
                  <div className="text-[11px] text-[#5C6E69]">Chief Dental Surgeons</div>
                </div>
              </div>
              <div className="mt-2 text-[11px] text-[#193A34] font-medium border-t border-[#D6DFDB]/60 pt-1.5 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#9A8B68]" />
                <span>Sector 70, Noida</span>
              </div>
            </motion.div>

            {/* Apple-Style Floating Quick Pill on Right */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -top-4 -right-4 sm:-right-6 glass-card px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3"
            >
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
              <div>
                <div className="text-xs font-bold text-[#10201D]">Open Today</div>
                <div className="text-[11px] text-[#5C6E69]">10:00 AM – 8:00 PM</div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

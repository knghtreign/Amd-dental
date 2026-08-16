import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Check, Sparkles, UserCheck, Stethoscope } from 'lucide-react';
import { CLINIC_INFO } from '../data/dentalData';

interface AboutProps {
  onOpenBooking: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenBooking }) => {
  return (
    <section id="about" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#F7F9F7] relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Imagery Grid (High-Quality Clinic & Doctor Imagery) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative">
              {/* Primary Operatory Image */}
              <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80"
                  alt="Dentist consulting with patient in modern dental operatory"
                  className="w-full h-[380px] sm:h-[460px] object-cover"
                  loading="lazy"
                />
              </div>

              {/* Secondary Detail Image Overlaid */}
              <div className="absolute -bottom-8 -right-4 sm:-right-8 w-48 sm:w-60 rounded-2xl overflow-hidden shadow-2xl border-4 border-white hidden sm:block">
                <img
                  src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=600&q=80"
                  alt="Precision dental treatment close-up"
                  className="w-full h-40 sm:h-48 object-cover"
                  loading="lazy"
                />
              </div>

              {/* Experience Badge */}
              <div className="absolute -top-4 -left-4 bg-[#10201D] text-white p-4 rounded-2xl shadow-xl border border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#193A34] text-[#9A8B68] flex items-center justify-center font-bold text-sm">
                  12+
                </div>
                <div>
                  <div className="text-xs font-bold">Years Experience</div>
                  <div className="text-[11px] text-[#9A8B68]">Sector 70, Noida</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Clinic Story & Strengths */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E9EFEC] border border-[#D6DFDB] text-xs font-semibold text-[#193A34] uppercase tracking-wider">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>About A&amp;M Dental Station</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10201D] tracking-tight leading-tight">
              Microscopic Precision &amp; Honest Dental Care in Noida.
            </h2>

            <p className="text-base text-[#5C6E69] leading-relaxed font-normal">
              At A&amp;M Dental Station, we combine specialized surgical expertise with state-of-the-art optical magnification. Whether treating deep tooth infections with single-sitting root canals or restoring missing teeth with permanent titanium implants, our primary goal is to preserve your natural teeth with minimal intervention and maximum comfort.
            </p>

            {/* 4 Concrete Practical Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white border border-[#D6DFDB] shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-[#E9EFEC] flex items-center justify-center text-[#193A34] mb-2 font-bold text-xs">
                  01
                </div>
                <h3 className="text-sm font-bold text-[#10201D] mb-1">
                  Magnified Diagnostics
                </h3>
                <p className="text-xs text-[#5C6E69] leading-relaxed">
                  Optical loupes and apex locators allow us to clean canals with sub-millimeter precision.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#D6DFDB] shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-[#E9EFEC] flex items-center justify-center text-[#193A34] mb-2 font-bold text-xs">
                  02
                </div>
                <h3 className="text-sm font-bold text-[#10201D] mb-1">
                  Pain-Managed Protocols
                </h3>
                <p className="text-xs text-[#5C6E69] leading-relaxed">
                  Gentle topical numbing and targeted local anesthesia make procedures completely painless.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#D6DFDB] shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-[#E9EFEC] flex items-center justify-center text-[#193A34] mb-2 font-bold text-xs">
                  03
                </div>
                <h3 className="text-sm font-bold text-[#10201D] mb-1">
                  4-Tier Sterilization
                </h3>
                <p className="text-xs text-[#5C6E69] leading-relaxed">
                  Autoclaved instruments sealed in single-use sterile pouches opened directly in front of you.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#D6DFDB] shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-[#E9EFEC] flex items-center justify-center text-[#193A34] mb-2 font-bold text-xs">
                  04
                </div>
                <h3 className="text-sm font-bold text-[#10201D] mb-1">
                  Ethical Consultation
                </h3>
                <p className="text-xs text-[#5C6E69] leading-relaxed">
                  We show digital intra-oral photos before starting and explain all options transparently.
                </p>
              </div>
            </div>

            {/* Bottom Button */}
            <div className="pt-3">
              <button
                onClick={onOpenBooking}
                className="px-6 py-3 rounded-xl bg-[#10201D] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#193A34] transition-all shadow-sm"
              >
                Schedule Consultation with Doctor
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

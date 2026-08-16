import React from 'react';
import { motion } from 'motion/react';
import { DOCTORS } from '../data/dentalData';
import { Award, CheckCircle2, Stethoscope, Calendar } from 'lucide-react';

interface DoctorsProps {
  onOpenBooking: () => void;
}

export const Doctors: React.FC<DoctorsProps> = ({ onOpenBooking }) => {
  return (
    <section id="doctors" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#F7F9F7] relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E9EFEC] border border-[#D6DFDB] text-xs font-semibold text-[#193A34] uppercase tracking-wider mb-3">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>Principal Specialists</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#10201D] tracking-tight leading-tight mb-4">
            Meet Your Dental Surgeons
          </h2>
          <p className="text-[#5C6E69] text-base font-normal leading-relaxed">
            Specialist MDS practitioners dedicated to conservative microscopic treatments, pain management, and compassionate family oral healthcare.
          </p>
        </div>

        {/* 2-Column Doctor Profiles */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {DOCTORS.map((doctor, idx) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D6DFDB] shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                  {/* Doctor Portrait */}
                  <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden shadow-md border-2 border-white flex-shrink-0">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute bottom-2 left-2 bg-[#10201D]/80 backdrop-blur-xs text-[#9A8B68] text-[10px] font-bold px-2 py-0.5 rounded">
                      MDS Specialist
                    </div>
                  </div>

                  {/* Name & Credentials */}
                  <div className="text-center sm:text-left space-y-1.5 flex-1">
                    <div className="inline-block text-[11px] font-bold text-[#193A34] bg-[#E9EFEC] px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                      {doctor.experience}
                    </div>
                    <h3 className="text-2xl font-bold text-[#10201D]">
                      {doctor.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#5C6E69] uppercase tracking-wider">
                      {doctor.role}
                    </p>
                    <p className="text-xs text-[#193A34] font-medium pt-1">
                      {doctor.qualifications}
                    </p>
                  </div>
                </div>

                {/* Bio paragraph */}
                <p className="text-sm text-[#5C6E69] font-normal leading-relaxed">
                  {doctor.bio}
                </p>

                {/* Specializations list */}
                <div className="pt-2 border-t border-[#D6DFDB]/60">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#5C6E69] mb-2.5">
                    Focus Areas:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {doctor.specializations.map((spec, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#10201D] font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#193A34] flex-shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Schedule Consultation */}
              <div className="mt-8 pt-4 border-t border-[#D6DFDB]/60">
                <button
                  onClick={onOpenBooking}
                  className="w-full py-3 rounded-xl bg-[#10201D] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#193A34] transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#9A8B68]" />
                  <span>Book Consultation with {doctor.name}</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

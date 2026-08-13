import React from 'react';
import { Calendar, Phone, MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface AppointmentCTAProps {
  onOpenBooking: () => void;
}

export const AppointmentCTA: React.FC<AppointmentCTAProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-16 bg-gradient-to-r from-[#070F1E] via-[#0B192C] to-[#1E2E45] text-white relative overflow-hidden">
      {/* Background Subtle Accent Lines */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/40">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
          <span>A&M Dental Station • Sector 70, Noida</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white tracking-tight max-w-3xl mx-auto">
          Ready to Take Care of Your Smile?
        </h2>

        <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Book an appointment with A&M Dental Station and take the next step toward better oral health. Gentle, precise, and ethical care for your entire family.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold text-base shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30 transition-all duration-300 flex items-center justify-center gap-2.5 group"
            id="cta-section-book-btn"
          >
            <Calendar className="w-5 h-5 text-slate-950" />
            <span>Book Appointment</span>
            <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent('Hello A&M Dental Station, I would like to book a dental appointment.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-5 h-5" />
            <span>Book via WhatsApp</span>
          </a>
        </div>

        <div className="pt-2 text-xs text-slate-400">
          <span>Call Reception Directly: </span>
          <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="text-amber-400 font-bold hover:underline">
            {CLINIC_INFO.phoneDisplay}
          </a>
        </div>

      </div>
    </section>
  );
};

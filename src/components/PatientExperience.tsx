import React from 'react';
import { Heart, MessageSquare, ShieldAlert, Sparkles, CheckCircle2, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface PatientExperienceProps {
  onOpenBooking: () => void;
}

export const PatientExperience: React.FC<PatientExperienceProps> = ({ onOpenBooking }) => {
  const steps = [
    {
      num: "01",
      title: "Warm Welcome & Assessment",
      desc: "Relax in our comfortable waiting area while we listen to your concerns and take detailed notes."
    },
    {
      num: "02",
      title: "Clear & Transparent Discussion",
      desc: "We review digital images together, explaining treatment choices and costs with zero hidden surprises."
    },
    {
      num: "03",
      title: "Painless & Gentle Procedure",
      desc: "Modern local numbing and patient-centered techniques ensure you stay calm and comfortable throughout."
    },
    {
      num: "04",
      title: "Post-Care Guidance & Follow-up",
      desc: "We provide comprehensive instructions and remain readily available for any post-treatment questions."
    }
  ];

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
              <span>Patient First Philosophy</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B192C] font-heading tracking-tight">
              Your Comfort Matters
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              We understand that visiting the dentist can feel overwhelming for many patients. At A&M Dental Station, we have created an environment specifically tailored to ease anxiety and build trust.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={onOpenBooking}
                className="px-6 py-3.5 rounded-xl bg-[#0B192C] text-white font-bold text-sm shadow-md hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Schedule a Comfort Visit</span>
              </button>

              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="px-6 py-3.5 rounded-xl border border-slate-200 text-slate-800 font-bold text-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-amber-600" />
                <span>Speak to Our Reception</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
              <img
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80"
                alt="Gentle patient care at A&M Dental Station"
                className="w-full h-[320px] sm:h-[380px] object-cover"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1000&q=80";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/80 via-transparent to-transparent flex items-end p-6 text-white">
                <div>
                  <h4 className="font-bold text-lg font-heading text-amber-400">Gentle Care for All Ages</h4>
                  <p className="text-xs text-slate-200">Dedicated to soft-spoken, patient-focused dental treatments in Sector 70 Noida.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Step-by-Step Experience Journey Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 hover:bg-amber-50/40 hover:border-amber-300 transition-all duration-300 relative group">
              <div className="text-3xl font-extrabold text-amber-500 font-heading mb-3 opacity-90 group-hover:scale-110 transition-transform">
                {step.num}
              </div>
              <h3 className="text-lg font-bold text-[#0B192C] font-heading mb-2">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

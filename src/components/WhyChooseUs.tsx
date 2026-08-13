import React from 'react';
import { Cpu, Heart, Users, ShieldCheck, Sparkles, Phone, Calendar } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface WhyChooseUsProps {
  onOpenBooking: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenBooking }) => {
  const points = [
    {
      title: "Advanced Dental Technology",
      description: "Equipped with high-precision optics, rotary endodontics, and intraoral digital imaging for accurate diagnosis and gentle treatment.",
      icon: Cpu,
    },
    {
      title: "Gentle & Patient-Focused Care",
      description: "We minimize pain and dental anxiety through compassionate handling, clear explanations, and patient comfort routines.",
      icon: Heart,
    },
    {
      title: "Treatments for Adults & Children",
      description: "A welcoming clinic environment catering to toddlers, teenagers, adults, and seniors under one roof in Sector 70, Noida.",
      icon: Users,
    },
    {
      title: "Ethical & Transparent Advice",
      description: "Honest clinical evaluations without recommending unneeded dental work. We respect your health and trust above all.",
      icon: ShieldCheck,
    },
    {
      title: "Hospital-Grade Sterilization",
      description: "Strict multi-stage autoclave sterilization and disposable barrier protocols to guarantee 100% hygiene for every patient.",
      icon: Sparkles,
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-[#0B192C] text-white relative overflow-hidden">
      {/* Background Subtle Patterns */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
            <span>Our Commitment to You</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
            Why Patients Choose A&M Dental Station
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            We hold ourselves to high ethical and clinical standards, combining state-of-the-art tools with genuine empathy.
          </p>
        </div>

        {/* Features Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((point, index) => {
            const IconComponent = point.icon;
            return (
              <div
                key={index}
                className="bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-800 hover:border-amber-500/50 transition-all duration-300 shadow-lg hover:shadow-2xl flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-slate-950 transition-all duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-white group-hover:text-amber-400 transition-colors">
                    {point.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {point.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center gap-2 text-xs text-amber-400/80 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>A&M Quality Guarantee</span>
                </div>
              </div>
            );
          })}

          {/* Quick Contact Card as 6th Item */}
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 p-6 rounded-2xl shadow-xl flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-900/80">
                Direct Appointment Hotline
              </span>
              <h3 className="text-2xl font-extrabold font-heading text-slate-950">
                Ready to Visit Us in Noida?
              </h3>
              <p className="text-xs font-medium text-slate-900 leading-relaxed">
                Call our reception directly or schedule online. Convenient location at BH-68, Sector 70 Noida.
              </p>
            </div>

            <div className="pt-6 space-y-2.5">
              <button
                onClick={onOpenBooking}
                className="w-full py-3 px-4 rounded-xl bg-slate-950 text-white hover:bg-slate-900 font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Book Appointment Online</span>
              </button>

              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="w-full py-2.5 px-4 rounded-xl bg-white/20 hover:bg-white/30 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-2 text-center"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

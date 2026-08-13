import React from 'react';
import { Cpu, Eye, ShieldCheck, Zap, Sparkles } from 'lucide-react';

export const Technology: React.FC = () => {
  const techFeatures = [
    {
      title: "Microscopic Dental Precision",
      desc: "High magnification optical equipment enables enhanced visualization of complex root canal anatomy and fine tooth structures.",
      icon: Eye
    },
    {
      title: "Rotary Endodontic Equipment",
      desc: "Flexible, motorized titanium instruments for quiet, smooth, and highly efficient root canal canal cleaning.",
      icon: Zap
    },
    {
      title: "Intraoral Diagnostics",
      desc: "Clear visual imaging allowing patients to see detailed views of their teeth for transparent diagnostic discussions.",
      icon: Cpu
    },
    {
      title: "Ultrasonic Hygiene Scaling",
      desc: "High-frequency sonic vibrations that gently break down plaque and calculus without harsh mechanical scraping.",
      icon: Sparkles
    }
  ];

  return (
    <section id="technology" className="py-20 bg-slate-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
              <span>Precision Dentistry</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B192C] font-heading tracking-tight leading-tight">
              Modern Technology. <br />
              <span className="text-amber-600">Precise Dentistry.</span>
            </h2>

            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              At A&M Dental Station, advanced equipment and precision-focused techniques help our dental team provide careful, conservative, and highly effective treatment.
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Microscopic optics allow us to locate micro-calcifications, hidden canals, and subtle structural fractures that might be missed with the naked eye. This level of accuracy leads to higher treatment success rates and better long-term preservation of natural teeth.
            </p>

            {/* Features List */}
            <div className="space-y-4 pt-2">
              {techFeatures.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div 
                    key={idx}
                    className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-sm flex items-start gap-4 hover:border-amber-400 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#0B192C] text-amber-400 flex items-center justify-center shrink-0">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0B192C] text-sm font-heading mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Right Visual Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Glow */}
              <div className="absolute -inset-2 bg-gradient-to-r from-amber-500 to-blue-600 rounded-3xl blur opacity-25" />

              {/* Card & Photo */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-white shadow-2xl bg-[#0B192C]">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80"
                  alt="Microscopic Dental Equipment at A&M Dental Station"
                  className="w-full h-[450px] sm:h-[520px] object-cover"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80";
                  }}
                />

                {/* Overlay Badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-slate-900/90 backdrop-blur-md p-4 rounded-xl border border-amber-500/40 text-white shadow-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/30">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold font-heading text-amber-400">Precision Micro-Endodontics</h4>
                      <p className="text-xs text-slate-300">Saving natural teeth through enhanced magnification & gentle techniques.</p>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

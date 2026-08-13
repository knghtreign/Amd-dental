import React from 'react';
import { ShieldCheck, Cpu, Smile, Users, CheckCircle2, Heart } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export const About: React.FC = () => {
  const highlights = [
    {
      title: "Patient-Focused Care",
      description: "We prioritize your comfort, explaining every option clearly so you make confident decisions.",
      icon: Heart
    },
    {
      title: "Advanced Dental Technology",
      description: "High-magnification optics and modern rotary equipment for extreme accuracy and pain relief.",
      icon: Cpu
    },
    {
      title: "Comfortable Treatment",
      description: "A gentle approach and relaxing environment designed to minimize anxiety for stress-free visits.",
      icon: Smile
    },
    {
      title: "Care for Adults & Children",
      description: "Comprehensive oral care tailored to every age group, from toddlers to senior family members.",
      icon: Users
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Image with Frame */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Background Accent Box */}
              <div className="absolute -bottom-6 -left-6 w-full h-full bg-[#0B192C] rounded-2xl hidden sm:block" />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-amber-500/20 rounded-full blur-2xl" />

              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-white shadow-2xl bg-white z-10">
                <img
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80"
                  alt="A&M Dental Station Clinic Atmosphere"
                  className="w-full h-[400px] sm:h-[480px] object-cover"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80";
                  }}
                />
                
                {/* Gold Highlight Badge */}
                <div className="absolute bottom-6 right-6 bg-[#0B192C] text-white p-4 rounded-xl border border-amber-500/40 shadow-xl max-w-xs">
                  <div className="flex items-center gap-2 mb-1">
                    <ShieldCheck className="w-5 h-5 text-amber-400" />
                    <span className="font-bold text-sm text-amber-400 font-heading">Ethical Standards</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Dedicated to transparent, gentle & reliable dental healthcare in Sector 70, Noida.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column - Text & Highlights */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
                <span>About Our Clinic</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B192C] font-heading tracking-tight leading-tight">
                About A&M Dental Station
              </h2>
            </div>

            <p className="text-lg text-slate-700 font-medium leading-relaxed bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm border-l-4 border-l-amber-500">
              "At A&M Dental Station, we combine advanced dental technology with personalized care to provide comfortable, precise and reliable treatment for every patient."
            </p>

            <p className="text-slate-600 leading-relaxed text-base">
              Located conveniently at BH-68, Sector 70, Noida, our practice was designed with patient well-being at its core. We believe that modern dental care should be gentle, transparent, and built on ethical values. Whether you require micro-endodontic root canal therapy or routine dental check-ups for your children, our team is committed to keeping your smile healthy and radiant.
            </p>

            {/* Feature Points Grid */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div 
                    key={idx}
                    className="p-4 rounded-xl bg-white border border-slate-200/80 hover:border-amber-400/80 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-3.5 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 group-hover:bg-[#0B192C] group-hover:text-amber-400 transition-colors duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0B192C] text-sm font-heading mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Location Pill */}
            <div className="pt-2 flex items-center gap-2 text-xs text-slate-500 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Serving Sector 70 Noida and surrounding Delhi NCR communities</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { Activity, ShieldCheck, Smile, HeartHandshake, Sparkles, Sparkle, CheckCircle2, ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../data/clinicData';
import { ServiceItem } from '../types';
import { ServiceDetailModal } from './ServiceDetailModal';

interface ServicesProps {
  onOpenBookingWithService: (serviceName: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenBookingWithService }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredServices = activeCategory === 'all' 
    ? SERVICES_DATA 
    : SERVICES_DATA.filter(s => s.category === activeCategory);

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity': return <Activity className="w-6 h-6" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
      case 'Smile': return <Smile className="w-6 h-6" />;
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      case 'Sparkle': return <Sparkle className="w-6 h-6" />;
      default: return <CheckCircle2 className="w-6 h-6" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <span>Specialized Dental Care</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B192C] font-heading tracking-tight">
            Our Dental Services
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Painless, precise, and ethical dental procedures tailored for adults and children at A&M Dental Station, Sector 70, Noida.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {[
            { id: 'all', label: 'All Services' },
            { id: 'restorative', label: 'Root Canal & Implants' },
            { id: 'orthodontic', label: 'Braces & Aligners' },
            { id: 'preventive', label: 'Cleaning & Check-ups' },
            { id: 'cosmetic', label: 'Cosmetic & Whitening' },
            { id: 'pediatric', label: 'Kids Dentistry' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-[#0B192C] text-amber-400 shadow-md border border-amber-500/30'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group relative bg-slate-50 hover:bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-amber-400/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Card Icon */}
                <div className="w-12 h-12 rounded-xl bg-[#0B192C] text-amber-400 flex items-center justify-center shadow-md group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-[#0B192C] transition-all duration-300">
                  {renderIcon(service.iconName)}
                </div>

                {/* Service Title */}
                <h3 className="text-xl font-bold text-[#0B192C] font-heading group-hover:text-amber-600 transition-colors">
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className="text-slate-600 text-sm leading-relaxed">
                  {service.shortDesc}
                </p>

                {/* Highlight Bullet */}
                <div className="pt-2 space-y-1.5">
                  {service.benefits.slice(0, 2).map((b, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      <span className="line-clamp-1">{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Actions */}
              <div className="pt-6 mt-6 border-t border-slate-200/60 flex items-center justify-between">
                <button
                  onClick={() => setSelectedService(service)}
                  className="text-xs font-bold text-[#0B192C] hover:text-amber-600 flex items-center gap-1 group/link"
                >
                  <span>Learn Details</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-500 group-hover/link:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => onOpenBookingWithService(service.title)}
                  className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-[#0B192C] text-xs font-bold border border-amber-200 transition-colors"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={onOpenBookingWithService}
      />
    </section>
  );
};

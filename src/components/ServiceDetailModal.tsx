import React from 'react';
import { X, Check, Calendar, ArrowRight, Activity, ShieldCheck, Smile, HeartHandshake, Sparkles, Sparkle, CheckCircle2 } from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceName: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onBookService,
}) => {
  if (!service) return null;

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity': return <Activity className="w-6 h-6 text-amber-500" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-amber-500" />;
      case 'Smile': return <Smile className="w-6 h-6 text-amber-500" />;
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6 text-amber-500" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-amber-500" />;
      case 'Sparkle': return <Sparkle className="w-6 h-6 text-amber-500" />;
      default: return <CheckCircle2 className="w-6 h-6 text-amber-500" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/80 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#0B192C] text-white p-6 relative flex items-start justify-between border-b border-amber-500/30">
          <div className="flex items-center gap-3.5 pr-8">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
              {renderIcon(service.iconName)}
            </div>
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">A&M Dental Station Treatment</span>
              <h3 className="text-xl sm:text-2xl font-extrabold font-heading text-white">{service.title}</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-700">
          <div>
            <h4 className="text-sm font-bold text-[#0B192C] uppercase tracking-wider mb-2 font-heading">
              Overview
            </h4>
            <p className="text-base text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
              {service.fullDesc}
            </p>
          </div>

          {/* Key Benefits */}
          <div>
            <h4 className="text-sm font-bold text-[#0B192C] uppercase tracking-wider mb-3 font-heading">
              Key Patient Benefits
            </h4>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {service.benefits.map((benefit, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3 rounded-lg bg-emerald-50/60 border border-emerald-100/80">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-800 font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Treatment Steps */}
          <div>
            <h4 className="text-sm font-bold text-[#0B192C] uppercase tracking-wider mb-3 font-heading">
              Treatment Process
            </h4>
            <div className="space-y-2">
              {service.procedureSteps.map((step, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-medium">
                  <span className="w-6 h-6 rounded-full bg-[#0B192C] text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer CTA */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            Have questions about {service.title}? Speak directly with our clinic.
          </p>

          <button
            onClick={() => {
              onClose();
              onBookService(service.title);
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#0B192C] hover:bg-[#162740] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 border border-amber-500/30"
          >
            <Calendar className="w-4 h-4 text-amber-400" />
            <span>Book for {service.title}</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </button>
        </div>
      </div>
    </div>
  );
};

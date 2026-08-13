import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Calendar, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface FloatingContactButtonsProps {
  onOpenBooking: () => void;
}

export const FloatingContactButtons: React.FC<FloatingContactButtonsProps> = ({ onOpenBooking }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [dismissedBanner, setDismissedBanner] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Desktop Floating Right Stack */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex flex-col gap-3 items-end animate-fadeIn">
        {/* Floating WhatsApp Button */}
        <a
          href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent('Hello A&M Dental Station, I would like to book a dental appointment.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-2xl flex items-center gap-2 group border border-emerald-400/40 hover:scale-105 transition-all duration-300"
          title="Chat on WhatsApp"
          id="floating-whatsapp-desktop"
        >
          <MessageSquare className="w-5 h-5 text-white" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap">
            WhatsApp Appointment
          </span>
        </a>

        {/* Floating Call Button */}
        <a
          href={`tel:${CLINIC_INFO.phoneRaw}`}
          className="px-4 py-3 rounded-full bg-[#0B192C] hover:bg-slate-800 text-amber-400 font-bold text-xs shadow-2xl flex items-center gap-2 group border border-amber-500/40 hover:scale-105 transition-all duration-300"
          title="Call Clinic"
          id="floating-call-desktop"
        >
          <Phone className="w-5 h-5 text-amber-400" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap">
            Call 099999 70388
          </span>
        </a>
      </div>

      {/* Mobile Floating Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#070F1E]/95 backdrop-blur-md border-t border-amber-500/30 p-2.5 px-4 flex items-center justify-between gap-2 shadow-2xl animate-slideUp">
        <a
          href={`tel:${CLINIC_INFO.phoneRaw}`}
          className="flex-1 py-2.5 px-3 rounded-xl bg-slate-800 text-slate-100 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-700"
          id="mobile-bottom-call-btn"
        >
          <Phone className="w-4 h-4 text-amber-400" />
          <span>Call</span>
        </a>

        <a
          href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent('Hello A&M Dental Station, I would like to book a dental appointment.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5"
          id="mobile-bottom-whatsapp-btn"
        >
          <MessageSquare className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>

        <button
          onClick={onOpenBooking}
          className="flex-1 py-2.5 px-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md"
          id="mobile-bottom-book-btn"
        >
          <Calendar className="w-4 h-4 text-slate-950" />
          <span>Book</span>
        </button>
      </div>
    </>
  );
};

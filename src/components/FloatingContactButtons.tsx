import React, { useState, useEffect } from 'react';
import { Phone, Calendar, MessageSquare, ArrowUp } from 'lucide-react';
import { CLINIC_INFO } from '../data/dentalData';

interface FloatingContactButtonsProps {
  onOpenBooking: () => void;
}

export const FloatingContactButtons: React.FC<FloatingContactButtonsProps> = ({ onOpenBooking }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 350);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent('Hello A&M Dental Station, I would like to inquire about booking a dental appointment.');
    window.open(`https://wa.me/${CLINIC_INFO.whatsapp}?text=${text}`, '_blank');
  };

  return (
    <>
      {/* Floating Desktop / Tablet Action Buttons on bottom right */}
      <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
        {/* Scroll To Top Button */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-md border border-[#D6DFDB] text-[#10201D] flex items-center justify-center shadow-lg hover:bg-white hover:scale-105 transition-all pointer-events-auto"
            aria-label="Scroll to top of page"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        {/* WhatsApp Direct Chat Button */}
        <button
          onClick={handleWhatsApp}
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl hover:scale-105 hover:bg-[#1EBE5D] transition-all pointer-events-auto"
          aria-label="Chat on WhatsApp"
        >
          <MessageSquare className="w-6 h-6 fill-white" />
        </button>
      </div>

      {/* Sticky Mobile Bottom Bar (Call & Book Appointment) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white/95 backdrop-blur-md border-t border-[#D6DFDB] p-3 shadow-2xl flex items-center gap-2">
        <a
          href={`tel:${CLINIC_INFO.phoneRaw}`}
          className="flex-1 py-3 rounded-xl border border-[#D6DFDB] bg-[#F7F9F7] text-[#10201D] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
        >
          <Phone className="w-4 h-4 text-[#193A34]" />
          <span>Call Now</span>
        </a>

        <button
          onClick={onOpenBooking}
          className="flex-1 py-3 rounded-xl bg-[#10201D] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
        >
          <Calendar className="w-4 h-4 text-[#9A8B68]" />
          <span>Book Visit</span>
        </button>
      </div>
    </>
  );
};

import React from 'react';
import { CLINIC_INFO } from '../data/dentalData';
import { MapPin, Phone, Mail, Clock, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer className="bg-[#10201D] text-[#E9EFEC] pt-16 pb-24 sm:pb-12 px-4 sm:px-6 lg:px-8 border-t border-[#193A34]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand & Mission Col */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#193A34] text-[#9A8B68] flex items-center justify-center font-bold text-lg">
                A&amp;M
              </div>
              <div>
                <span className="text-lg font-bold text-white tracking-tight">
                  A&amp;M Dental Station
                </span>
                <p className="text-[11px] text-[#9A8B68] uppercase tracking-wider font-semibold">
                  Precision Dental Clinic, Noida
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#E9EFEC]/75 font-normal leading-relaxed max-w-sm">
              Providing advanced microscopic endodontics, dental implants, clear aligners, and painless family dentistry in Sector 70, Noida. Committed to conservative, ethical, and gentle oral healthcare.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-[#9A8B68]">
              <ShieldCheck className="w-4 h-4 text-[#9A8B68]" />
              <span>Strict 4-Tier Autoclave Sterilization</span>
            </div>
          </div>

          {/* Treatments Links */}
          <div className="lg:col-span-3 space-y-3 text-xs text-[#E9EFEC]/80">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Specialized Treatments
            </h4>
            <ul className="space-y-2">
              <li><a href="#treatments" className="hover:text-[#9A8B68] transition-colors">Microscopic Root Canal (RCT)</a></li>
              <li><a href="#treatments" className="hover:text-[#9A8B68] transition-colors">Permanent Dental Implants</a></li>
              <li><a href="#treatments" className="hover:text-[#9A8B68] transition-colors">Clear Invisible Aligners</a></li>
              <li><a href="#treatments" className="hover:text-[#9A8B68] transition-colors">Zirconia &amp; Ceramic Crowns</a></li>
              <li><a href="#treatments" className="hover:text-[#9A8B68] transition-colors">Ultrasonic Teeth Cleaning</a></li>
              <li><a href="#treatments" className="hover:text-[#9A8B68] transition-colors">Painless Wisdom Tooth Surgery</a></li>
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-3 text-xs text-[#E9EFEC]/80">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[#9A8B68] transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-[#9A8B68] transition-colors">About Clinic</a></li>
              <li><a href="#doctors" className="hover:text-[#9A8B68] transition-colors">Specialist Doctors</a></li>
              <li><a href="#why-us" className="hover:text-[#9A8B68] transition-colors">Why Choose Us</a></li>
              <li><a href="#reviews" className="hover:text-[#9A8B68] transition-colors">Patient Reviews</a></li>
              <li><a href="#location" className="hover:text-[#9A8B68] transition-colors">Location &amp; Hours</a></li>
            </ul>
          </div>

          {/* Clinic Contact & Book */}
          <div className="lg:col-span-2 space-y-3 text-xs text-[#E9EFEC]/80">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Contact &amp; Hours
            </h4>
            <div className="space-y-2">
              <p className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#9A8B68] flex-shrink-0 mt-0.5" />
                <span>BH-68, Sector 70, Noida, UP 201301</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#9A8B68] flex-shrink-0" />
                <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="hover:text-white font-semibold">
                  {CLINIC_INFO.phone}
                </a>
              </p>
              <p className="flex items-start gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#9A8B68] flex-shrink-0 mt-0.5" />
                <span>Mon–Sat: 10AM – 8PM<br />Sunday: By Appointment</span>
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenBooking}
                className="w-full py-2.5 px-3 rounded-lg bg-white text-[#10201D] text-xs font-bold uppercase tracking-wider hover:bg-[#E9EFEC] transition-all text-center shadow-xs"
              >
                Book Visit
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E9EFEC]/60 font-normal">
          <div>
            © {new Date().getFullYear()} A&amp;M Dental Station. All rights reserved. Sector 70, Noida.
          </div>
          <div className="flex gap-6">
            <span>Sterilization Certified</span>
            <span>•</span>
            <span>Digital Dental Practice</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

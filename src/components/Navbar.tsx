import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, Shield, Calendar, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../data/dentalData';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'About', href: '#about' },
    { label: 'Treatments', href: '#treatments' },
    { label: 'Doctors', href: '#doctors' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Location', href: '#location' },
  ];

  return (
    <>
      {/* Top micro announcement bar */}
      <div className="bg-[#10201D] text-[#E9EFEC] text-xs py-2 px-4 border-b border-[#193A34] hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-xs text-[#E9EFEC]">
              <MapPin className="w-3.5 h-3.5 text-[#9A8B68]" />
              <span>{CLINIC_INFO.address}, Noida</span>
            </span>
            <span className="text-white/20">|</span>
            <span className="text-xs text-[#E9EFEC]/90">
              Mon–Sat: 10:00 AM – 8:00 PM
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1 text-[11px] text-[#9A8B68] font-medium bg-[#193A34] px-2 py-0.5 rounded">
              <Shield className="w-3 h-3" />
              <span>Hospital-Grade Sterilization</span>
            </span>
            <a
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className="font-medium text-white hover:text-[#9A8B68] transition-colors flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#9A8B68]" />
              <span>{CLINIC_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Glass Navigation */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'glass-nav py-3.5 shadow-sm'
            : 'bg-[#F7F9F7]/95 backdrop-blur-md py-5 border-b border-[#D6DFDB]/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Clinic Name */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#10201D] text-[#FFFFFF] flex items-center justify-center font-bold text-lg tracking-tight group-hover:bg-[#193A34] transition-colors shadow-sm">
              <span className="text-[#9A8B68]">A&M</span>
            </div>
            <div>
              <div className="font-bold text-lg sm:text-xl tracking-tight text-[#10201D] leading-none">
                A&M Dental Station
              </div>
              <div className="text-[11px] font-medium uppercase tracking-wider text-[#5C6E69] mt-1">
                Precision & Microscopic Dental Care
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#10201D]/85">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#193A34] transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#193A34] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions on Right */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className="px-4 py-2.5 rounded-xl border border-[#D6DFDB] bg-white text-[#10201D] text-xs font-semibold hover:bg-[#E9EFEC] transition-all flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5 text-[#193A34]" />
              <span>Call Now</span>
            </a>

            <button
              onClick={onOpenBooking}
              className="px-5 py-2.5 rounded-xl bg-[#10201D] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#193A34] transition-all shadow-sm flex items-center gap-2"
            >
              <Calendar className="w-3.5 h-3.5 text-[#9A8B68]" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl border border-[#D6DFDB] bg-white text-[#10201D] hover:bg-[#E9EFEC] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-[#D6DFDB] px-6 py-6 shadow-xl animate-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col gap-4 text-base font-medium text-[#10201D]">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 border-b border-[#E9EFEC] hover:text-[#193A34] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-6 pt-4 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3 rounded-xl bg-[#10201D] text-white text-sm font-semibold uppercase tracking-wider text-center shadow-md flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-[#9A8B68]" />
                <span>Book an Appointment</span>
              </button>

              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="w-full py-3 rounded-xl border border-[#D6DFDB] bg-[#F7F9F7] text-[#10201D] text-sm font-semibold text-center flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#193A34]" />
                <span>Call {CLINIC_INFO.phone}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Menu, X, Calendar, MessageSquare, Clock } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const sections = ['home', 'about', 'services', 'why-us', 'technology', 'gallery', 'reviews', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Why Choose Us', href: '#why-us', id: 'why-us' },
    { name: 'Technology', href: '#technology', id: 'technology' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
    { name: 'Reviews', href: '#reviews', id: 'reviews' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Banner - Desktop */}
      <div className={`bg-[#070F1E] text-slate-300 text-xs py-2 px-4 border-b border-slate-800 transition-all duration-300 ${isScrolled ? 'hidden md:hidden' : 'block'}`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <span className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
              <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>{CLINIC_INFO.area}, Noida</span>
            </span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>Mon-Sat: 10:00 AM - 8:30 PM</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href={`tel:${CLINIC_INFO.phoneRaw}`} 
              className="flex items-center gap-1.5 font-semibold text-slate-100 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>{CLINIC_INFO.phoneDisplay}</span>
            </a>
            <span className="text-slate-600">|</span>
            <a 
              href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent('Hello A&M Dental Station, I would like to inquire about dental services.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav 
        className={`transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3 text-slate-900 border-b border-slate-100' 
            : 'bg-white/90 backdrop-blur-sm py-4 text-slate-900 border-b border-slate-200/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3 group"
            id="nav-logo-link"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#0B192C] to-[#1E2E45] flex items-center justify-center text-amber-400 shadow-md border border-amber-500/20 group-hover:scale-105 transition-transform duration-300">
              <span className="font-extrabold text-lg tracking-tight font-heading">A&M</span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="font-extrabold text-lg sm:text-xl text-[#0B192C] tracking-tight font-heading leading-tight">
                  A&M Dental Station
                </span>
              </div>
              <span className="text-[10px] sm:text-xs font-semibold text-amber-600 tracking-wider uppercase">
                Sector 70, Noida
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? 'text-[#0B192C] font-semibold bg-amber-50 border-b-2 border-amber-500' 
                      : 'text-slate-600 hover:text-[#0B192C] hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Desktop Book CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className="p-2.5 rounded-xl border border-slate-200 hover:border-amber-500 hover:text-amber-600 text-slate-700 transition-colors"
              title="Call Clinic"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={onOpenBooking}
              className="px-5 py-2.5 rounded-xl bg-[#0B192C] hover:bg-[#162740] text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2 border border-amber-500/30 group"
              id="header-book-btn"
            >
              <Calendar className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenBooking}
              className="px-3 py-1.5 rounded-lg bg-[#0B192C] text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm"
              id="mobile-header-book-btn"
            >
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>Book</span>
            </button>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-[#0B192C] hover:bg-slate-100 transition-colors focus:outline-none"
              aria-label="Toggle Navigation Menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 shadow-xl px-4 pt-3 pb-6 space-y-2 mt-2 animate-fadeIn">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-4 py-3 rounded-lg text-base font-medium flex items-center justify-between ${
                    activeSection === link.id
                      ? 'bg-amber-50 text-[#0B192C] font-semibold border-l-4 border-amber-500'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{link.name}</span>
                </a>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3 rounded-xl bg-[#0B192C] text-white font-semibold text-center flex items-center justify-center gap-2 shadow-md"
              >
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Book Appointment</span>
              </button>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={`tel:${CLINIC_INFO.phoneRaw}`}
                  className="py-2.5 px-3 rounded-lg border border-slate-200 text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 bg-slate-50"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-600" />
                  <span>Call {CLINIC_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent('Hello A&M Dental Station, I would like to book a dental appointment.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

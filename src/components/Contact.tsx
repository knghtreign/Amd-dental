import React from 'react';
import { MapPin, Phone, MessageSquare, Clock, Navigation, Mail, ExternalLink, Calendar } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface ContactProps {
  onOpenBooking: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenBooking }) => {
  return (
    <section id="contact" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <span>Find & Visit Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B192C] font-heading tracking-tight">
            Contact & Location Details
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Located conveniently in Sector 70 Noida. Reach out to schedule your consultation or visit our practice.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-md space-y-6">
              
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-2xl font-extrabold text-[#0B192C] font-heading">
                  {CLINIC_INFO.name}
                </h3>
                <p className="text-xs text-amber-700 font-bold uppercase tracking-wider mt-0.5">
                  Advanced Dental Practice • Noida
                </p>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0B192C] text-sm font-heading mb-1">
                    Clinic Address
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {CLINIC_INFO.address}
                  </p>
                  <a
                    href={CLINIC_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-amber-700 mt-2"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Get Directions on Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5 pt-2 border-t border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0B192C] text-sm font-heading mb-1">
                    Telephone
                  </h4>
                  <a
                    href={`tel:${CLINIC_INFO.phoneRaw}`}
                    className="text-base font-bold text-slate-900 hover:text-amber-600 transition-colors"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Direct line for appointments & emergencies
                  </p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-3.5 pt-2 border-t border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0B192C] text-sm font-heading mb-1">
                    WhatsApp Desk
                  </h4>
                  <a
                    href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent('Hello A&M Dental Station, I would like to book a dental appointment.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-emerald-700 hover:underline flex items-center gap-1"
                  >
                    <span>{CLINIC_INFO.whatsappFormatted}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Instant appointment booking & inquiries
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3.5 pt-2 border-t border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0B192C] text-sm font-heading mb-1">
                    Clinic Timings
                  </h4>
                  <div className="space-y-1 text-xs text-slate-600">
                    {CLINIC_INFO.openingHours.map((h, i) => (
                      <div key={i} className="flex items-center justify-between gap-4">
                        <span className="font-medium text-slate-800">{h.days}:</span>
                        <span className="font-semibold text-slate-600">{h.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Direct Buttons */}
              <div className="pt-4 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${CLINIC_INFO.phoneRaw}`}
                  className="py-3 px-4 rounded-xl bg-[#0B192C] hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>Call Now</span>
                </a>

                <button
                  onClick={onOpenBooking}
                  className="py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <Calendar className="w-4 h-4 text-slate-950" />
                  <span>Book Online</span>
                </button>
              </div>

            </div>

          </div>

          {/* Right Map Column */}
          <div className="lg:col-span-7">
            <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-lg text-[#0B192C] font-heading">
                    Location Map
                  </h3>
                  <p className="text-xs text-slate-500">BH-68, Sector 70, Noida, Uttar Pradesh 201301</p>
                </div>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1 transition-colors"
                >
                  <span>Open Maps App</span>
                  <ExternalLink className="w-3 h-3 text-amber-600" />
                </a>
              </div>

              {/* Map Embed Container */}
              <div className="w-full h-[380px] sm:h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100 relative">
                <iframe
                  title="A&M Dental Station Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.4123145678!2d77.3820!3d28.5830!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5d31234567f%3A0x123456789abcdef!2sBH-68%2C%20Sector%2070%2C%20Noida%2C%20Uttar%20Pradesh%20201301!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 font-medium flex items-center justify-between">
                <span>📍 Nearby Landmarks: Sector 70 Main Market, Basi Bahuddin Nagar</span>
                <a 
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline text-amber-800"
                >
                  Directions
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

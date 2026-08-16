import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CLINIC_INFO, TREATMENTS } from '../data/dentalData';
import { MapPin, Phone, Mail, Clock, Calendar, CheckCircle2, MessageSquare, ExternalLink, Send } from 'lucide-react';

interface LocationContactProps {
  onOpenBooking: () => void;
}

export const LocationContact: React.FC<LocationContactProps> = ({ onOpenBooking }) => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    treatment: 'Microscopic Root Canal Treatment',
    preferredDate: '',
    preferredTime: 'Morning (10:00 AM - 1:00 PM)',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const handleWhatsAppBooking = () => {
    const message = encodeURIComponent(
      `Hello A&M Dental Station, I would like to book a dental appointment.\n\nName: ${formData.name || 'Patient'}\nPhone: ${formData.phone || ''}\nTreatment: ${formData.treatment}\nPreferred Date: ${formData.preferredDate || 'Earliest available'}\nTime: ${formData.preferredTime}\nNotes: ${formData.notes || 'None'}`
    );
    window.open(`https://wa.me/${CLINIC_INFO.whatsapp}?text=${message}`, '_blank');
  };

  return (
    <section id="location" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#F7F9F7] relative border-t border-[#D6DFDB]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E9EFEC] border border-[#D6DFDB] text-xs font-semibold text-[#193A34] uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>Clinic Location &amp; Appointments</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#10201D] tracking-tight leading-tight mb-4">
            Visit A&amp;M Dental Station
          </h2>
          <p className="text-[#5C6E69] text-base font-normal leading-relaxed">
            Conveniently located in Sector 70, Noida with ample parking and modern operatory facilities.
          </p>
        </div>

        {/* 2-Column Grid: Left Contact Info & Map / Right Appointment Booking Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Address, Hours, Call, Directions & Map */}
          <div className="lg:col-span-5 space-y-6">
            {/* Address & Timings Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D6DFDB] shadow-sm space-y-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#E9EFEC] flex items-center justify-center text-[#193A34] flex-shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#5C6E69]">
                      Clinic Address
                    </h3>
                    <p className="text-sm font-bold text-[#10201D] mt-0.5">
                      {CLINIC_INFO.address}
                    </p>
                    <p className="text-xs text-[#5C6E69] mt-0.5">
                      {CLINIC_INFO.landmark}, {CLINIC_INFO.city}, {CLINIC_INFO.state} {CLINIC_INFO.pincode}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-[#D6DFDB]/60">
                  <div className="w-9 h-9 rounded-xl bg-[#E9EFEC] flex items-center justify-center text-[#193A34] flex-shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#5C6E69]">
                      Clinic Timings
                    </h3>
                    <p className="text-xs font-semibold text-[#10201D] mt-0.5">
                      {CLINIC_INFO.timings.weekdays}
                    </p>
                    <p className="text-xs text-[#5C6E69] mt-0.5">
                      {CLINIC_INFO.timings.sundays}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-[#D6DFDB]/60">
                  <div className="w-9 h-9 rounded-xl bg-[#E9EFEC] flex items-center justify-center text-[#193A34] flex-shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#5C6E69]">
                      Direct Telephone
                    </h3>
                    <a
                      href={`tel:${CLINIC_INFO.phoneRaw}`}
                      className="text-sm font-bold text-[#193A34] hover:underline"
                    >
                      {CLINIC_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Get Directions & Call */}
              <div className="pt-2 grid grid-cols-2 gap-3">
                <a
                  href={CLINIC_INFO.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl bg-[#10201D] text-white text-xs font-bold text-center flex items-center justify-center gap-1.5 hover:bg-[#193A34] transition-all"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#9A8B68]" />
                  <span>Get Directions</span>
                </a>

                <a
                  href={`tel:${CLINIC_INFO.phoneRaw}`}
                  className="py-3 px-4 rounded-xl border border-[#D6DFDB] bg-[#F7F9F7] text-[#10201D] text-xs font-bold text-center flex items-center justify-center gap-1.5 hover:bg-white transition-all"
                >
                  <Phone className="w-3.5 h-3.5 text-[#193A34]" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            {/* Google Map Card */}
            <div className="bg-white rounded-3xl overflow-hidden border border-[#D6DFDB] shadow-sm h-64 relative">
              <iframe
                title="A&M Dental Station Location Map"
                src="https://maps.google.com/maps?q=Sector%2070%20Noida%20A%26M%20Dental%20Station&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Appointment Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-[#D6DFDB] shadow-xl">
            {formSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-[#10201D]">
                  Appointment Request Received
                </h3>
                <p className="text-sm text-[#5C6E69] max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#10201D]">{formData.name}</strong>. Our clinic team will call or message you shortly on <strong className="text-[#10201D]">{formData.phone}</strong> to confirm your exact time slot.
                </p>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={handleWhatsAppBooking}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1EBE5D] transition-all flex items-center justify-center gap-2 shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>Confirm via WhatsApp Instantly</span>
                  </button>

                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl border border-[#D6DFDB] text-xs font-semibold text-[#10201D] hover:bg-[#F7F9F7]"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form
                name="dental-appointment"
                method="POST"
                data-netlify="true"
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <input type="hidden" name="form-name" value="dental-appointment" />

                <div>
                  <h3 className="text-xl font-bold text-[#10201D]">
                    Schedule a Dental Consultation
                  </h3>
                  <p className="text-xs text-[#5C6E69] mt-1">
                    Fill out your details below or book directly via WhatsApp.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5C6E69] mb-1.5">
                      Patient Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-[#F7F9F7] border border-[#D6DFDB] text-sm text-[#10201D] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5C6E69] mb-1.5">
                      Contact Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 99999 70388"
                      className="w-full px-4 py-3 rounded-xl bg-[#F7F9F7] border border-[#D6DFDB] text-sm text-[#10201D] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5C6E69] mb-1.5">
                      Dental Treatment
                    </label>
                    <select
                      name="treatment"
                      value={formData.treatment}
                      onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F7F9F7] border border-[#D6DFDB] text-sm text-[#10201D] focus:bg-white"
                    >
                      {TREATMENTS.map((t) => (
                        <option key={t.id} value={t.title}>
                          {t.title}
                        </option>
                      ))}
                      <option value="General Checkup & Consultation">General Checkup &amp; Consultation</option>
                      <option value="Emergency Toothache Pain Relief">Emergency Toothache Pain Relief</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5C6E69] mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F7F9F7] border border-[#D6DFDB] text-sm text-[#10201D] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5C6E69] mb-1.5">
                    Preferred Time Slot
                  </label>
                  <select
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F9F7] border border-[#D6DFDB] text-sm text-[#10201D] focus:bg-white"
                  >
                    <option value="Morning (10:00 AM - 1:00 PM)">Morning (10:00 AM – 1:00 PM)</option>
                    <option value="Afternoon (1:00 PM - 5:00 PM)">Afternoon (1:00 PM – 5:00 PM)</option>
                    <option value="Evening (5:00 PM - 8:00 PM)">Evening (5:00 PM – 8:00 PM)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5C6E69] mb-1.5">
                    Symptoms or Specific Questions
                  </label>
                  <textarea
                    rows={3}
                    name="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Describe any pain, sensitivity, previous dental work, or specific concerns..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F9F7] border border-[#D6DFDB] text-sm text-[#10201D] focus:bg-white"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="w-full sm:flex-1 py-3.5 px-6 rounded-xl bg-[#10201D] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#193A34] transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4 text-[#9A8B68]" />
                    <span>Request Appointment</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppBooking}
                    className="w-full sm:w-auto py-3.5 px-5 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:bg-[#1EBE5D] transition-all flex items-center justify-center gap-2 shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

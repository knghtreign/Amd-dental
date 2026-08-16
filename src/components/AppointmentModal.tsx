import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, CheckCircle2, Phone, MessageSquare, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO, TREATMENTS } from '../data/dentalData';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTreatment?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  defaultTreatment
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    treatment: defaultTreatment || 'Microscopic Root Canal Treatment',
    preferredDate: '',
    preferredTime: 'Morning (10:00 AM - 1:00 PM)',
    notes: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppInstant = () => {
    const text = encodeURIComponent(
      `Hello A&M Dental Station, I would like to book a dental consultation.\n\nName: ${formData.name || 'Patient'}\nPhone: ${formData.phone || ''}\nTreatment: ${formData.treatment}\nDate: ${formData.preferredDate || 'Earliest available'}\nTime: ${formData.preferredTime}\nNotes: ${formData.notes || 'None'}`
    );
    window.open(`https://wa.me/${CLINIC_INFO.whatsapp}?text=${text}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-xl bg-white rounded-3xl overflow-hidden shadow-2xl z-10 border border-[#D6DFDB] my-8"
        >
          {/* Top Header */}
          <div className="bg-[#10201D] text-white p-6 sm:p-8 relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[11px] font-semibold text-[#9A8B68] uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>A&amp;M Dental Station • Sector 70, Noida</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Book a Dental Appointment
            </h2>
            <p className="text-xs sm:text-sm text-[#E9EFEC]/80 mt-1 font-normal">
              Direct consultation with our specialist MDS dental surgeons.
            </p>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-[#10201D]">
                  Appointment Request Sent!
                </h3>
                <p className="text-sm text-[#5C6E69] leading-relaxed">
                  Thank you, <strong className="text-[#10201D]">{formData.name}</strong>. Our reception team will contact you shortly on <strong className="text-[#10201D]">{formData.phone}</strong> to confirm your slot.
                </p>

                <div className="pt-4 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleWhatsAppInstant}
                    className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1EBE5D] transition-all flex items-center justify-center gap-2 shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>Confirm on WhatsApp Instantly</span>
                  </button>
                  <button
                    onClick={onClose}
                    className="w-full py-3.5 px-4 rounded-xl border border-[#D6DFDB] text-xs font-bold text-[#10201D] hover:bg-[#F7F9F7]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form
                name="appointment-modal"
                method="POST"
                data-netlify="true"
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <input type="hidden" name="form-name" value="appointment-modal" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5C6E69] mb-1">
                      Patient Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ananya Sharma"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9F7] border border-[#D6DFDB] text-sm text-[#10201D] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5C6E69] mb-1">
                      Contact Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 99999 70388"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9F7] border border-[#D6DFDB] text-sm text-[#10201D] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5C6E69] mb-1">
                      Treatment Required
                    </label>
                    <select
                      name="treatment"
                      value={formData.treatment}
                      onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9F7] border border-[#D6DFDB] text-sm text-[#10201D] focus:bg-white"
                    >
                      {TREATMENTS.map((t) => (
                        <option key={t.id} value={t.title}>
                          {t.title}
                        </option>
                      ))}
                      <option value="General Checkup & Consultation">General Checkup &amp; Consultation</option>
                      <option value="Emergency Toothache Relief">Emergency Toothache Relief</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5C6E69] mb-1">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9F7] border border-[#D6DFDB] text-sm text-[#10201D] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5C6E69] mb-1">
                    Preferred Time
                  </label>
                  <select
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9F7] border border-[#D6DFDB] text-sm text-[#10201D] focus:bg-white"
                  >
                    <option value="Morning (10:00 AM - 1:00 PM)">Morning (10:00 AM – 1:00 PM)</option>
                    <option value="Afternoon (1:00 PM - 5:00 PM)">Afternoon (1:00 PM – 5:00 PM)</option>
                    <option value="Evening (5:00 PM - 8:00 PM)">Evening (5:00 PM – 8:00 PM)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5C6E69] mb-1">
                    Notes / Symptoms (Optional)
                  </label>
                  <textarea
                    rows={2}
                    name="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Describe any pain, tooth sensitivity, or specific questions..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9F7] border border-[#D6DFDB] text-sm text-[#10201D] focus:bg-white font-normal"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3.5 px-6 rounded-xl bg-[#10201D] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#193A34] transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4 text-[#9A8B68]" />
                    <span>Confirm Appointment</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppInstant}
                    className="py-3.5 px-5 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:bg-[#1EBE5D] transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

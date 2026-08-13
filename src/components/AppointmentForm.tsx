import React, { useState } from 'react';
import { Calendar, Phone, Mail, User, Clock, MessageSquare, CheckCircle, Send } from 'lucide-react';
import { CLINIC_INFO, SERVICES_DATA } from '../data/clinicData';
import { AppointmentFormData } from '../types';

interface AppointmentFormProps {
  defaultTreatment?: string;
  onSuccessClose?: () => void;
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({
  defaultTreatment = 'General Check-up',
  onSuccessClose
}) => {
  const [formData, setFormData] = useState<AppointmentFormData>({
    fullName: '',
    phone: '',
    email: '',
    preferredDate: '',
    treatment: defaultTreatment,
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate Netlify static form submission or browser handling
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const handleWhatsAppSubmit = () => {
    const message = `Hello A&M Dental Station, I would like to book an appointment:
• Name: ${formData.fullName || 'Not specified'}
• Phone: ${formData.phone || 'Not specified'}
• Preferred Date: ${formData.preferredDate || 'Earliest available'}
• Treatment: ${formData.treatment}
• Message: ${formData.message || 'None'}`;

    const url = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (submitted) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xl text-center space-y-4 animate-fadeIn">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle className="w-10 h-10" />
        </div>
        
        <h3 className="text-2xl font-extrabold text-[#0B192C] font-heading">
          Appointment Request Received!
        </h3>

        <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
          Thank you, <span className="font-bold text-slate-900">{formData.fullName}</span>. Our reception team at A&M Dental Station will call you shortly at <span className="font-bold text-slate-900">{formData.phone}</span> to confirm your slot.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={handleWhatsAppSubmit}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Send Direct WhatsApp Confirmation</span>
          </button>

          <button
            onClick={() => {
              setSubmitted(false);
              if (onSuccessClose) onSuccessClose();
            }}
            className="px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      name="appointment"
      method="POST"
      data-netlify="true"
      onSubmit={handleSubmit}
      className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xl space-y-4"
      id="appointment-booking-form"
    >
      {/* Required hidden input for Netlify static form discovery */}
      <input type="hidden" name="form-name" value="appointment" />

      <div className="border-b border-slate-100 pb-3 mb-2">
        <h3 className="text-xl font-extrabold text-[#0B192C] font-heading flex items-center gap-2">
          <Calendar className="w-5 h-5 text-amber-500" />
          <span>Book Your Appointment</span>
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Fill in your details below or call <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="text-amber-600 font-bold hover:underline">{CLINIC_INFO.phoneDisplay}</a>
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Full Name *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              name="fullName"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="e.g. Rahul Sharma"
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition-all"
            />
          </div>
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Phone Number *
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g. 099999 70388"
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition-all"
            />
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {/* Email */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Email Address (Optional)
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your.email@example.com"
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition-all"
            />
          </div>
        </div>

        {/* Preferred Date */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Preferred Date *
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="date"
              name="preferredDate"
              required
              value={formData.preferredDate}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition-all"
            />
          </div>
        </div>
      </div>

      {/* Preferred Treatment */}
      <div>
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
          Select Treatment *
        </label>
        <select
          name="treatment"
          value={formData.treatment}
          onChange={handleChange}
          className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition-all bg-white"
        >
          {SERVICES_DATA.map(s => (
            <option key={s.id} value={s.title}>{s.title}</option>
          ))}
          <option value="General Consultation">General Consultation</option>
          <option value="Emergency Dental Care">Emergency Dental Care</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
          Additional Notes / Symptoms
        </label>
        <textarea
          name="message"
          rows={3}
          value={formData.message}
          onChange={handleChange}
          placeholder="Briefly describe your dental concern or preferred appointment time window..."
          className="w-full p-3 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition-all resize-none"
        />
      </div>

      {/* Form Buttons */}
      <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-1/2 py-3.5 px-6 rounded-xl bg-[#0B192C] hover:bg-[#162740] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 border border-amber-500/30"
          id="submit-appointment-btn"
        >
          {submitting ? (
            <span>Submitting...</span>
          ) : (
            <>
              <Send className="w-4 h-4 text-amber-400" />
              <span>Submit Appointment</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleWhatsAppSubmit}
          className="w-full sm:w-1/2 py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
          id="whatsapp-appointment-btn"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Book via WhatsApp</span>
        </button>
      </div>

      <p className="text-[11px] text-slate-400 text-center pt-1">
        A&M Dental Station • BH-68, Sector 70, Noida • Phone: 099999 70388
      </p>
    </form>
  );
};

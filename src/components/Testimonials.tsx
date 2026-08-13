import React from 'react';
import { Star, Quote, CheckCircle2, MessageSquare, Sparkles } from 'lucide-react';
import { PATIENT_REVIEWS } from '../data/clinicData';

interface TestimonialsProps {
  onOpenBooking: () => void;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ onOpenBooking }) => {
  return (
    <section id="reviews" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <span>Patient Feedback</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B192C] font-heading tracking-tight">
            Patient Experiences & Reviews
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Read genuine reflections from patients treated at A&M Dental Station in Sector 70, Noida.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {PATIENT_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Top Rating & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-amber-500/20" />
                </div>

                {/* Review Text */}
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Author Details */}
              <div className="pt-6 mt-6 border-t border-slate-200/60 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bold text-[#0B192C] font-heading text-base">
                      {review.patientName}
                    </h4>
                    {review.verified && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" title="Verified Patient" />
                    )}
                  </div>
                  <p className="text-xs text-amber-700 font-medium">
                    {review.treatment} • <span className="text-slate-400">{review.date}</span>
                  </p>
                </div>

                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-amber-100 text-amber-900 rounded-md">
                  Noida Patient
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Callout box for prospective patients */}
        <div className="mt-12 bg-[#0B192C] text-white p-6 sm:p-8 rounded-2xl border border-amber-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-bold font-heading text-white">
              Experience Precise & Compassionate Dental Care
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Join our list of satisfied family members and patients in Sector 70, Noida.
            </p>
          </div>

          <button
            onClick={onOpenBooking}
            className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-md transition-colors shrink-0 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-slate-950" />
            <span>Book Your Consultation</span>
          </button>
        </div>

      </div>
    </section>
  );
};

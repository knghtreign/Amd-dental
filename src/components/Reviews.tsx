import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { REVIEWS, CLINIC_INFO } from '../data/dentalData';
import { Star, CheckCircle2, ChevronLeft, ChevronRight, Quote, MessageSquare } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';

export const Reviews: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="reviews" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#F7F9F7] relative border-t border-[#D6DFDB]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header with Overall Google Rating Summary */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E9EFEC] border border-[#D6DFDB] text-xs font-semibold text-[#193A34] uppercase tracking-wider mb-3">
              <Star className="w-3.5 h-3.5 fill-[#193A34] text-[#193A34]" />
              <span>Verified Patient Experiences</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#10201D] tracking-tight leading-tight">
              Genuine Patient Reviews
            </h2>
          </div>

          {/* Real Google Rating Badge with Count Up */}
          <div className="bg-white p-5 rounded-2xl border border-[#D6DFDB] shadow-sm flex items-center gap-4 self-start md:self-auto">
            <div className="text-3xl sm:text-4xl font-extrabold text-[#10201D]">
              <AnimatedCounter value={4.9} decimals={1} />
            </div>
            <div>
              <div className="flex text-amber-500 mb-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className="text-xs text-[#5C6E69]">
                Based on <strong className="text-[#10201D] font-semibold"><AnimatedCounter value={350} suffix="+" /> Google Reviews</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel / Grid of Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.slice(0, 3).map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D6DFDB] shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Rating & Treatment Tag */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-[#193A34] bg-[#E9EFEC] px-2 py-0.5 rounded">
                    {review.treatment}
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-sm text-[#10201D] leading-relaxed font-normal">
                  "{review.text}"
                </p>
              </div>

              {/* Author & Verification Footer */}
              <div className="pt-6 mt-6 border-t border-[#D6DFDB]/60 flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-[#10201D]">
                    {review.author}
                  </div>
                  <div className="text-[11px] text-[#5C6E69]">
                    {review.location} • {review.date}
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-200">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>Google Verified</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Extended Review Quote Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 bg-[#E9EFEC] rounded-3xl p-6 sm:p-8 border border-[#D6DFDB] flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#10201D] text-white flex items-center justify-center flex-shrink-0">
              <Quote className="w-6 h-6 text-[#9A8B68]" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-[#10201D]">
                Read All 350+ Reviews on Google Maps
              </h4>
              <p className="text-xs text-[#5C6E69]">
                Consistently ranked amongst the highest-rated dental clinics in Sector 70, Noida.
              </p>
            </div>
          </div>

          <a
            href={CLINIC_INFO.googleMapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-white border border-[#D6DFDB] text-xs font-bold text-[#10201D] hover:bg-[#10201D] hover:text-white transition-all shadow-2xs whitespace-nowrap"
          >
            View Google Business Profile →
          </a>
        </motion.div>
      </div>
    </section>
  );
};

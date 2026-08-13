import React, { useState } from 'react';
import { X, ZoomIn, Image as ImageIcon } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/clinicData';
import { GalleryItem } from '../types';

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeLightbox, setActiveLightbox] = useState<GalleryItem | null>(null);

  const filteredImages = activeCategory === 'all'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <span>Clinic Tour</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B192C] font-heading tracking-tight">
            Clinic & Equipment Gallery
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Take a virtual look inside A&M Dental Station's modern operatory, microscopic equipment, and welcoming facility in Sector 70, Noida.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {[
            { id: 'all', label: 'All Photos' },
            { id: 'equipment', label: 'Microscope & Equipment' },
            { id: 'clinic', label: 'Clinic Interior' },
            { id: 'patient', label: 'Patient Care' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-[#0B192C] text-amber-400 shadow-md border border-amber-500/30'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveLightbox(item)}
              className="group relative rounded-2xl overflow-hidden bg-slate-900 cursor-pointer border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 h-64 sm:h-72"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80";
                }}
              />

              {/* Hover Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C] via-[#0B192C]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity flex flex-col justify-end p-5 text-white">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold text-base font-heading text-white group-hover:text-amber-400 transition-colors">
                    {item.title}
                  </h3>
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-amber-400">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-xs text-slate-300 line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeLightbox && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
          onClick={() => setActiveLightbox(null)}
        >
          <div 
            className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Close Bar */}
            <div className="p-4 bg-slate-950 flex items-center justify-between border-b border-slate-800 text-white">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-amber-400" />
                <span className="font-bold text-sm font-heading">{activeLightbox.title}</span>
              </div>
              <button
                onClick={() => setActiveLightbox(null)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                aria-label="Close photo"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Photo View */}
            <div className="bg-black flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={activeLightbox.imageUrl}
                alt={activeLightbox.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            {/* Caption */}
            <div className="p-4 bg-slate-950 text-slate-300 text-xs sm:text-sm border-t border-slate-800">
              <p className="font-medium text-white">{activeLightbox.caption}</p>
              <p className="text-[11px] text-amber-400/80 mt-1 uppercase tracking-wider">A&M Dental Station • Sector 70 Noida</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

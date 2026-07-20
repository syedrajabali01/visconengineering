import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { companyData } from '../data/companyData';
import { GalleryItem } from '../types';
import { Icon } from './Icon';

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Foundation', 'Commercial', 'Residential', 'Infrastructure', 'Design'];

  const filteredGallery = activeCategory === 'All'
    ? companyData.gallery
    : companyData.gallery.filter(item => item.category === activeCategory);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredGallery.length - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev < filteredGallery.length - 1 ? prev + 1 : 0));
  };

  return (
    <section className="w-full py-16 md:py-24 bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[#F57C00] font-mono text-xs uppercase tracking-widest font-semibold block mb-2">
            Visual Evidence
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#0B3C5D] dark:text-blue-400 font-sans">
            Site Progress Gallery
          </h2>
          <div className="h-[2px] w-12 bg-[#F57C00] mx-auto mt-4" />
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400 font-light leading-relaxed">
            Take an inside look at our engineering and excavation sites, finishing works, structural skeletons, and completed residential masterpieces.
          </p>
        </div>

        {/* Categories filters */}
        <div className="flex overflow-x-auto pb-4 mb-10 gap-2 justify-start md:justify-center no-scrollbar" id="gallery-categories-bar">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setLightboxIndex(null); // Reset lightbox tracking on filter change
              }}
              className={`px-4 py-2.5 text-xs font-bold rounded-sm uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                activeCategory === category
                  ? 'bg-[#0B3C5D] text-white'
                  : 'bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/40 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-slate-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" id="gallery-image-grid">
          {filteredGallery.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              onClick={() => setLightboxIndex(index)}
              className="relative h-64 rounded-sm overflow-hidden group cursor-pointer shadow-xs hover:shadow-md border border-gray-100 dark:border-slate-800/40"
              id={`gallery-item-box-${item.id}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              {/* Blur backdrop reveal on hover */}
              <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white" />
              
              {/* Overlay Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-5 text-white translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#F57C00] bg-orange-500/10 px-2 py-0.5 rounded-sm w-fit mb-2">
                  {item.category}
                </span>
                <h3 className="text-sm font-bold tracking-tight font-sans line-clamp-1">{item.title}</h3>
                
                <div className="flex items-center gap-1.5 text-xs text-gray-300 mt-2 font-mono">
                  <Icon name="Compass" size={12} />
                  <span>View Fullsize</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Lightbox Container */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Dim backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxIndex(null)}
                className="absolute inset-0 bg-black/95 backdrop-blur-md"
              />

              {/* Lightbox Content Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative max-w-5xl w-full flex flex-col items-center justify-center z-10"
                id="lightbox-frame"
              >
                {/* Large high-res image */}
                <div className="relative max-h-[75vh] max-w-full rounded-sm overflow-hidden border border-white/10 shadow-2xl flex items-center justify-center">
                  <img
                    src={filteredGallery[lightboxIndex].image}
                    alt={filteredGallery[lightboxIndex].title}
                    className="max-h-[70vh] max-w-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Left / Right Arrow navigation keys (Float overlays) */}
                  <button
                    onClick={handlePrev}
                    className="absolute left-4 p-3 rounded-sm bg-black/50 hover:bg-black/80 text-white hover:text-[#F57C00] transition-colors focus:outline-none hidden sm:block"
                    aria-label="Previous Image"
                    id="lightbox-prev-btn"
                  >
                    <Icon name="ChevronLeft" size={24} />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-4 p-3 rounded-sm bg-black/50 hover:bg-black/80 text-white hover:text-[#F57C00] transition-colors focus:outline-none hidden sm:block"
                    aria-label="Next Image"
                    id="lightbox-next-btn"
                  >
                    <Icon name="ChevronRight" size={24} />
                  </button>
                </div>

                {/* Lightbox Metadata panel */}
                <div className="w-full text-center text-white mt-4 space-y-1 px-4">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-[10px] font-mono text-[#F57C00] uppercase tracking-wider font-bold">
                      {filteredGallery[lightboxIndex].category}
                    </span>
                    <span className="text-gray-500 font-mono text-[10px]">•</span>
                    <span className="text-gray-400 font-mono text-[10px]">
                      {lightboxIndex + 1} of {filteredGallery.length}
                    </span>
                  </div>
                  <h3 className="text-base font-bold font-sans">
                    {filteredGallery[lightboxIndex].title}
                  </h3>
                </div>

                {/* Floating Top controls */}
                <div className="absolute -top-12 right-0 flex items-center space-x-3 text-white z-20">
                  {/* Close Lightbox */}
                  <button
                    onClick={() => setLightboxIndex(null)}
                    className="p-2.5 bg-white/10 hover:bg-white/20 rounded-sm transition-colors focus:outline-none"
                    aria-label="Close Lightbox"
                    id="close-lightbox-btn"
                  >
                    <Icon name="X" size={18} />
                  </button>
                </div>

                {/* Mobile Tap Navigation assist */}
                <div className="flex sm:hidden items-center justify-center gap-6 mt-4">
                  <button
                    onClick={handlePrev}
                    className="p-3 bg-white/10 text-white rounded-sm flex items-center justify-center"
                    id="mobile-lightbox-prev"
                  >
                    <Icon name="ChevronLeft" size={18} />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-3 bg-white/10 text-white rounded-sm flex items-center justify-center"
                    id="mobile-lightbox-next"
                  >
                    <Icon name="ChevronRight" size={18} />
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Gallery;

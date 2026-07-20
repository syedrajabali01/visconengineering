import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { companyData } from '../data/companyData';
import { Icon } from './Icon';

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto scroll testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % companyData.testimonials.length);
    }, 7000); // 7s rotation

    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + companyData.testimonials.length) % companyData.testimonials.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % companyData.testimonials.length);
  };

  return (
    <section className="w-full py-16 md:py-24 bg-white dark:bg-slate-900 transition-colors overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        
        {/* Section Header Title */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[#F57C00] font-mono text-xs uppercase tracking-widest font-semibold block mb-2">
            Client Endorsements
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#0B3C5D] dark:text-blue-400 font-sans">
            Trusted By Construction Leaders
          </h2>
          <div className="h-1 w-16 bg-[#F57C00] mx-auto mt-3 rounded-full" />
        </div>

        {/* Testimonial slider body */}
        <div className="relative bg-slate-50 dark:bg-slate-950 p-8 md:p-12 rounded-2xl border border-gray-100 dark:border-slate-800/40 shadow-sm" id="testimonials-box">
          {/* Decorative quote marks */}
          <div className="absolute top-6 left-6 text-[#0B3C5D]/5 dark:text-blue-500/5 select-none font-serif text-8xl leading-none">
            “
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="space-y-6 flex flex-col md:flex-row items-center md:items-start md:space-x-8 text-center md:text-left"
              id={`testimonial-${companyData.testimonials[activeIndex].id}`}
            >
              {/* Photo Avatar */}
              <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden flex-shrink-0 border-2 border-white dark:border-slate-900 shadow-md">
                <img
                  src={companyData.testimonials[activeIndex].photo}
                  alt={companyData.testimonials[activeIndex].name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Review Text */}
              <div className="space-y-4">
                {/* 5-Star rating system */}
                <div className="flex items-center justify-center md:justify-start space-x-1">
                  {Array.from({ length: companyData.testimonials[activeIndex].rating }).map((_, rIdx) => (
                    <Icon key={rIdx} name="Star" className="text-amber-500 fill-amber-500" size={14} />
                  ))}
                </div>

                <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 font-light leading-relaxed italic">
                  "{companyData.testimonials[activeIndex].review}"
                </p>

                {/* Author Metadata */}
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-base">
                    {companyData.testimonials[activeIndex].name}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                    {companyData.testimonials[activeIndex].role} — <span className="text-[#0B3C5D] dark:text-blue-400">{companyData.testimonials[activeIndex].company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls button overlay */}
          <div className="flex justify-center md:justify-end items-center space-x-3 mt-8 border-t border-gray-100 dark:border-slate-800/40 pt-6">
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-full bg-white dark:bg-slate-900 text-gray-600 dark:text-gray-400 hover:text-[#F57C00] hover:bg-[#F57C00]/5 border border-gray-100 dark:border-slate-800 transition-colors focus:outline-none"
              aria-label="Previous Review"
              id="testimonial-prev"
            >
              <Icon name="ChevronLeft" size={16} />
            </button>
            <div className="text-xs font-mono text-gray-500">
              {activeIndex + 1} / {companyData.testimonials.length}
            </div>
            <button
              onClick={handleNext}
              className="p-2.5 rounded-full bg-white dark:bg-slate-900 text-gray-600 dark:text-gray-400 hover:text-[#F57C00] hover:bg-[#F57C00]/5 border border-gray-100 dark:border-slate-800 transition-colors focus:outline-none"
              aria-label="Next Review"
              id="testimonial-next"
            >
              <Icon name="ChevronRight" size={16} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;

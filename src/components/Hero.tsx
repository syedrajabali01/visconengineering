import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { companyData } from '../data/companyData';
import { Icon } from './Icon';

interface HeroProps {
  setActiveTab: (tab: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ setActiveTab }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Compile slides from background image and additional slides
  const slides = [
    {
      title: companyData.tagline,
      subtitle: companyData.hero.subtitle,
      image: companyData.hero.backgroundImage,
    },
    ...companyData.hero.additionalSlides,
  ];

  // Auto-play the image slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000); // cycle every 6s

    return () => clearInterval(timer);
  }, [slides.length]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-[85vh] min-h-[550px] md:h-[90vh] w-full bg-slate-950 overflow-hidden flex items-center">
      {/* Background Image Slider with Crossfade Transition */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.5, scale: 1 }} // 50% opacity to combine with black background
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${slides[currentSlide].image})`,
            }}
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
        
        {/* Modern Dark/Blue Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-[#0B3C5D]/60 z-10" />
        
        {/* Engineering Pattern Watermark Accent */}
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] z-15" />
      </div>

      {/* Dynamic Slide Content */}
      <div className="relative max-w-7xl mx-auto w-full px-4 md:px-6 z-20 text-white mt-10 md:mt-0">
        <div className="max-w-3xl">
          {/* Tagline/Indicator Accent Line */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
            id="hero-premium-badge"
          >
            <div className="h-[2px] w-12 bg-[#F57C00]"></div>
            <span className="text-[#F57C00] font-bold text-xs uppercase tracking-[0.25em]">
              VISCON ENGINEERING
            </span>
          </motion.div>

          {/* Animated Slide Title */}
          <AnimatePresence mode="wait">
            <motion.h1
              key={`title-${currentSlide}`}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-white font-sans"
              id={`slide-title-${currentSlide}`}
            >
              {slides[currentSlide].title.includes('Future') ? (
                <>
                  {slides[currentSlide].title.split('Future')[0]}
                  <span className="text-[#F57C00]">Future</span>
                  {slides[currentSlide].title.split('Future')[1]}
                </>
              ) : (
                slides[currentSlide].title
              )}
            </motion.h1>
          </AnimatePresence>

          {/* Animated Slide Subtitle */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`subtitle-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed max-w-2xl font-normal"
              id={`slide-desc-${currentSlide}`}
            >
              {slides[currentSlide].subtitle}
            </motion.p>
          </AnimatePresence>

          {/* Slogan & Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <button
              onClick={() => {
                setActiveTab('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#F57C00] hover:bg-[#e67500] text-white font-bold text-xs uppercase tracking-wider py-4 px-8 rounded-sm transition-colors flex items-center gap-2 group cursor-pointer"
              id="hero-get-quote-btn"
            >
              <span>EXPLORE SERVICES</span>
              <Icon name="ChevronRight" size={16} className="transform group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => {
                setActiveTab('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-transparent border-2 border-white text-white font-bold text-xs uppercase tracking-wider py-4 px-8 rounded-sm transition-colors hover:bg-white/10 flex items-center gap-2 cursor-pointer"
              id="hero-contact-btn"
            >
              <span>CONTACT US</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Manual Navigation Arrows */}
      <div className="absolute bottom-6 right-6 z-30 hidden md:flex items-center space-x-3">
        <button
          onClick={handlePrev}
          className="p-3 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white hover:text-[#F57C00] border border-white/10 backdrop-blur-sm transition-all focus:outline-none"
          aria-label="Previous Slide"
          id="hero-prev-slide-btn"
        >
          <Icon name="ChevronLeft" size={18} />
        </button>
        <button
          onClick={handleNext}
          className="p-3 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white hover:text-[#F57C00] border border-white/10 backdrop-blur-sm transition-all focus:outline-none"
          aria-label="Next Slide"
          id="hero-next-slide-btn"
        >
          <Icon name="ChevronRight" size={18} />
        </button>
      </div>

      {/* Progress Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex items-center space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 focus:outline-none ${
              currentSlide === index ? 'w-8 bg-[#F57C00]' : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${index + 1}`}
            id={`hero-dot-${index}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;

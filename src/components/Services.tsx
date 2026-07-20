import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { companyData } from '../data/companyData';
import { Service } from '../types';
import { Icon } from './Icon';

export const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section className="w-full py-16 md:py-24 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#F57C00] font-mono text-xs uppercase tracking-widest font-semibold block mb-2">
            Our Expertise
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#0B3C5D] dark:text-blue-400 font-sans">
            Engineering & Construction Services
          </h2>
          <div className="h-[2px] w-12 bg-[#F57C00] mx-auto mt-4" />
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400 font-light leading-relaxed">
            From luxury residences to massive industrial hubs and heavy civil infrastructure projects, we offer comprehensive contracting and supply services.
          </p>
        </div>

        {/* Services Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {companyData.services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3) }}
              className="bg-slate-50 dark:bg-slate-950 rounded-sm overflow-hidden shadow-xs border border-gray-100 dark:border-slate-800/40 hover:border-orange-500/30 dark:hover:border-orange-500/20 hover:shadow-lg transition-all flex flex-col group h-full"
              id={`service-card-${service.id}`}
            >
              {/* Image Header with Hover and Icon overlay */}
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-slate-950/40" />
                
                {/* Float Icon Badge */}
                <div className="absolute top-4 left-4 p-3 bg-white dark:bg-slate-900 text-[#0B3C5D] dark:text-blue-400 rounded-sm shadow-md group-hover:bg-[#F57C00] group-hover:text-white transition-all">
                  <Icon name={service.iconName} size={18} />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 font-sans tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-light mb-4">
                    {service.shortDescription}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedService(service)}
                  className="mt-2 w-full bg-[#0B3C5D]/5 dark:bg-blue-400/5 hover:bg-[#F57C00]/10 dark:hover:bg-[#F57C00]/15 text-[#0B3C5D] dark:text-blue-400 hover:text-[#F57C00] text-xs font-bold uppercase tracking-wider py-2.5 rounded-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  id={`learn-more-${service.id}`}
                >
                  <span>Learn More</span>
                  <Icon name="ChevronRight" size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal Overlay Details Drawer */}
        <AnimatePresence>
          {selectedService && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Blur backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedService(null)}
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative bg-white dark:bg-slate-900 rounded-sm w-full max-w-2xl overflow-hidden shadow-2xl border border-gray-100 dark:border-slate-800/60 z-10"
                id="service-detail-modal"
              >
                {/* Header Image banner */}
                <div className="relative h-60 w-full">
                  <img
                    src={selectedService.image}
                    alt={selectedService.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-950/50" />
                  
                  {/* Close modal button */}
                  <button
                    onClick={() => setSelectedService(null)}
                    className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-black text-white rounded-sm transition-colors focus:outline-none"
                    aria-label="Close Details"
                    id="close-service-modal"
                  >
                    <Icon name="X" size={18} />
                  </button>

                  <div className="absolute bottom-6 left-6 text-white flex items-center gap-3">
                    <div className="p-3 bg-[#F57C00] rounded-sm shadow-lg">
                      <Icon name={selectedService.iconName} size={22} className="text-white" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-orange-200 uppercase block font-semibold">Specialized Capability</span>
                      <h3 className="text-xl md:text-2xl font-extrabold tracking-tight text-white font-sans">{selectedService.title}</h3>
                    </div>
                  </div>
                </div>

                {/* Content text */}
                <div className="p-6 md:p-8 space-y-4 max-h-[50vh] overflow-y-auto">
                  <h4 className="font-semibold text-gray-900 dark:text-white text-base">Service Overview</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 font-light leading-relaxed">
                    {selectedService.longDescription}
                  </p>

                  <div className="border-t border-gray-100 dark:border-slate-800/50 pt-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-3">Our Engineering Benchmarks</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-500 dark:text-gray-400 font-light">
                      <div className="flex items-center gap-2">
                        <Icon name="Check" className="text-emerald-500 font-bold" size={14} />
                        <span>Premium raw material supply chain (Grade-A)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Icon name="Check" className="text-emerald-500 font-bold" size={14} />
                        <span>Seismic design & environmental resistance tests</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Icon name="Check" className="text-emerald-500 font-bold" size={14} />
                        <span>ASTM/ISO compliant construction procedures</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Icon name="Check" className="text-emerald-500 font-bold" size={14} />
                        <span>Zero structural failures guarantee limit</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="p-4 md:p-6 bg-slate-50 dark:bg-slate-950 border-t border-gray-100 dark:border-slate-800/50 flex flex-col sm:flex-row gap-3 justify-end">
                  <button
                    onClick={() => setSelectedService(null)}
                    className="border border-gray-200 dark:border-slate-800 hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300 text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-sm transition-colors"
                  >
                    Back to Services
                  </button>
                  <button
                    onClick={() => {
                      setSelectedService(null);
                      const contactForm = document.getElementById('contact-subject-select');
                      if (contactForm) {
                        (contactForm as HTMLSelectElement).value = selectedService.title;
                      }
                      const contactSection = document.getElementById('main-sticky-navbar');
                      if (contactSection) {
                        // We will set page to Contact
                        const contactBtn = document.getElementById('nav-item-contact') || document.getElementById('mobile-nav-item-contact');
                        if (contactBtn) {
                          contactBtn.click();
                        }
                      }
                    }}
                    className="bg-[#F57C00] hover:bg-[#e67500] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-sm transition-colors"
                    id="service-cta-book"
                  >
                    Inquire For This Service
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

export default Services;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { companyData } from '../data/companyData';
import { Icon } from './Icon';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>("faq-1"); // Open first FAQ by default

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="w-full py-16 md:py-24 bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        
        {/* Section Header Title */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[#F57C00] font-mono text-xs uppercase tracking-widest font-semibold block mb-2">
            Common Inquiries
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0B3C5D] dark:text-blue-400 font-sans">
            Frequently Asked Questions
          </h2>
          <div className="h-[2px] w-12 bg-[#F57C00] mx-auto mt-3" />
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 font-light leading-relaxed">
            Got questions about building regulations, material supply timelines, or custom blueprints? Check our official answers below.
          </p>
        </div>

        {/* FAQ Accordion list */}
        <div className="space-y-4" id="faq-accordion-list">
          {companyData.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white dark:bg-slate-900 rounded-sm overflow-hidden border border-gray-100 dark:border-slate-800/40 shadow-xs hover:shadow-sm transition-all"
                id={`faq-accordion-${faq.id}`}
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                  id={`faq-trigger-${faq.id}`}
                >
                  <span className="text-sm md:text-base font-bold text-gray-900 dark:text-white pr-4 font-sans tracking-tight">
                    {faq.question}
                  </span>
                  <div className={`p-1.5 rounded-sm flex-shrink-0 transition-transform duration-300 ${
                    isOpen ? 'bg-[#F57C00] text-white rotate-180' : 'bg-slate-100 dark:bg-slate-800 text-gray-500'
                  }`}>
                    <Icon name={isOpen ? 'Minus' : 'Plus'} size={14} />
                  </div>
                </button>

                {/* Accordion Body details */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 pb-6 md:px-6 md:pb-8 pt-0 border-t border-gray-50 dark:border-slate-800/30">
                        <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 font-light leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;

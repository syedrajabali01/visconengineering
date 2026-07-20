import React from 'react';
import { motion } from 'motion/react';
import { companyData } from '../data/companyData';
import { Icon } from './Icon';

export const Procurement: React.FC = () => {
  return (
    <section className="w-full py-16 md:py-24 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#F57C00] font-mono text-xs uppercase tracking-widest font-semibold block mb-2">
            Material Sourcing & Supply Chain
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#0B3C5D] dark:text-blue-400 font-sans">
            Procurement & Bulk Construction Supply
          </h2>
          <div className="h-[2px] w-12 bg-[#F57C00] mx-auto mt-4" />
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400 font-light leading-relaxed">
            Eliminate structural supply delays. We procure and distribute commercial-grade materials, safety machinery, and hardware items directly to industrial and commercial development grids globally.
          </p>
        </div>

        {/* Procurement Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16" id="procurement-bento-grid">
          {companyData.procurement.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-50 dark:bg-slate-950 p-8 rounded-sm border border-gray-100 dark:border-slate-800/40 hover:border-orange-500/20 transition-all flex flex-col justify-between"
              id={`procurement-card-${category.id}`}
            >
              <div>
                <div className="flex items-center gap-3.5 mb-6">
                  <div className="p-3 bg-[#0B3C5D] text-white rounded-sm">
                    {/* Choose icon based on category */}
                    <Icon
                      name={
                        category.category === 'Raw Materials'
                          ? 'Grid'
                          : category.category === 'Electrical & Plumbing'
                          ? 'Cpu'
                          : category.category === 'Finishing & Hardware'
                          ? 'Layout'
                          : 'Wrench'
                      }
                      size={20}
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 uppercase block tracking-wider font-semibold">{category.category}</span>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white font-sans">{category.name}</h3>
                  </div>
                </div>

                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed font-light mb-6">
                  {category.description}
                </p>

                {/* Sub items bullet checklist */}
                <ul className="space-y-2.5 mb-8">
                  {category.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start text-xs text-gray-600 dark:text-gray-400 font-light gap-2.5">
                      <div className="p-0.5 bg-[#F57C00]/10 text-[#F57C00] rounded-sm mt-0.5">
                        <Icon name="Check" size={12} className="font-bold" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Quote button */}
              <button
                onClick={() => {
                  const subjectInput = document.getElementById('contact-subject-select') as HTMLSelectElement;
                  if (subjectInput) {
                    subjectInput.value = 'Procurement & Supply';
                  }
                  const contactBtn = document.getElementById('nav-item-contact') || document.getElementById('mobile-nav-item-contact');
                  if (contactBtn) {
                    contactBtn.click();
                  }
                }}
                className="w-full bg-white dark:bg-slate-900 hover:bg-[#F57C00] hover:text-white dark:hover:bg-[#F57C00] text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-slate-800 text-xs font-bold uppercase tracking-wider py-3 rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Icon name="ShoppingCart" size={14} />
                <span>Request Price Catalog</span>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Global Supply chain features */}
        <div className="bg-[#0B3C5D] rounded-sm p-8 md:p-12 text-white shadow-xl relative overflow-hidden flex flex-col lg:flex-row items-center gap-8">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/60 via-slate-900/10 to-transparent pointer-events-none" />
          
          <div className="lg:w-2/3 space-y-4 relative z-10">
            <span className="text-[#F57C00] font-mono text-xs uppercase tracking-widest font-bold">Guaranteed Delivery Milestones</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-sans text-white">Need Customized Bulk Procurement?</h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
              We coordinate custom cargo transport, mill tests, certification papers, and site-level unloading. Sourcing premium materials including cement, hardware items, machinery, safety equipment, and general supplies.
            </p>
          </div>
          
          <div className="lg:w-1/3 w-full flex justify-start lg:justify-end relative z-10">
            <button
              onClick={() => {
                const subjectSelect = document.getElementById('contact-subject-select') as HTMLSelectElement;
                if (subjectSelect) {
                  subjectSelect.value = 'Procurement & Supply';
                }
                const contactBtn = document.getElementById('nav-item-contact') || document.getElementById('mobile-nav-item-contact');
                if (contactBtn) {
                  contactBtn.click();
                }
              }}
              className="bg-[#F57C00] hover:bg-[#e67500] text-white text-xs font-bold uppercase tracking-wider py-4 px-8 rounded-sm transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>Contact Sourcing Desk</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Procurement;

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { companyData } from '../data/companyData';
import { AnimatedCounter } from './AnimatedCounter';
import { Icon } from './Icon';

export const About: React.FC = () => {
  const [activeHistoryIndex, setActiveHistoryIndex] = useState(companyData.history.length - 1);

  return (
    <section className="w-full bg-slate-50 dark:bg-slate-950 transition-colors py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Page Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#F57C00] font-mono text-xs uppercase tracking-widest font-semibold block mb-2">
            Who We Are
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#0B3C5D] dark:text-blue-400 font-sans">
            Viscon Engineering & Tech
          </h2>
          <div className="h-[2px] w-12 bg-[#F57C00] mx-auto mt-4" />
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400 font-light leading-relaxed">
            Leading international construction and supply chain management with structural mastery.
          </p>
        </div>

        {/* Company Overview & Grid Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
            id="about-text-column"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Engineering Masterclass Built on Principles & Safety
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-light">
              {companyData.detailedIntro}
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-light">
              We leverage modern technology, rigorous quality testing frameworks (ASTM, ISO), and deep structural safety compliance (OSHA) to carry out construction from initial blueprints to final handover key delivery.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="flex items-start space-x-3">
                <div className="p-2.5 bg-[#0B3C5D]/10 dark:bg-blue-500/10 text-[#0B3C5D] dark:text-blue-400 rounded-sm">
                  <Icon name="ShieldCheck" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Grade-A Contractor</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Certified for major works</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="p-2.5 bg-[#F57C00]/10 text-[#F57C00] rounded-sm">
                  <Icon name="ShoppingCart" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Direct Supplier</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Bulk materials & machinery</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Visual Presentation side column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
            id="about-visual-column"
          >
            <div className="relative rounded-sm overflow-hidden shadow-2xl border-4 border-white dark:border-slate-900">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop"
                alt="Viscon Engineers working on site"
                className="w-full h-[380px] object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent flex items-end p-6">
                <div className="text-white">
                  <span className="text-[#F57C00] font-mono text-xs uppercase tracking-wider font-bold">Rigorous Quality Checks</span>
                  <p className="text-sm font-light mt-1">Every structural pillar cured, vibrated, and slump-tested on site.</p>
                </div>
              </div>
            </div>
            
            {/* Elegant overlapping detail card */}
            <div className="absolute -bottom-6 -left-6 bg-[#0B3C5D] text-white p-6 rounded-sm hidden sm:block max-w-[240px] shadow-lg">
              <span className="text-3xl font-extrabold text-[#F57C00]">100%</span>
              <p className="text-sm font-medium mt-1">Compliance Rate</p>
              <p className="text-xs text-gray-300 font-light mt-1">On structural load limits and municipality building bylaws.</p>
            </div>
          </motion.div>
        </div>

        {/* Animated Statistics Section */}
        <div className="bg-white dark:bg-slate-900 rounded-sm p-8 md:p-12 shadow-md border border-gray-100 dark:border-slate-800/40 grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {companyData.stats.map((stat) => (
            <div key={stat.id} className="text-center flex flex-col items-center space-y-2" id={`stat-box-${stat.id}`}>
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-sm text-[#F57C00] mb-2">
                <Icon name={stat.iconName} size={24} />
              </div>
              <span className="text-3xl md:text-4xl font-extrabold text-[#0B3C5D] dark:text-blue-400 block font-mono">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
              </span>
              <span className="text-xs md:text-sm font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider font-sans">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Mission and Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-sm shadow-sm border border-gray-100 dark:border-slate-800/40 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-[4px] h-full bg-[#0B3C5D]" />
            <div className="flex items-center space-x-3 mb-4">
              <Icon name="Compass" className="text-[#0B3C5D] dark:text-blue-400" size={24} />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Our Mission</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-light text-sm">
              {companyData.mission}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-sm shadow-sm border border-gray-100 dark:border-slate-800/40 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-[4px] h-full bg-[#F57C00]" />
            <div className="flex items-center space-x-3 mb-4">
              <Icon name="Award" className="text-[#F57C00]" size={24} />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Our Vision</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-light text-sm">
              {companyData.vision}
            </p>
          </div>
        </div>

        {/* Core Values Bento Grid */}
        <div className="mb-24">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h3 className="text-2xl font-bold text-[#0B3C5D] dark:text-blue-400">Our Pillars of Integrity</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 font-light">The foundational core values driving our engineering divisions daily.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {companyData.coreValues.map((value) => (
              <div
                key={value.id}
                className="bg-white dark:bg-slate-900 p-6 rounded-sm shadow-xs border border-gray-100 dark:border-slate-800/40 hover:shadow-md hover:border-[#F57C00]/25 transition-all group"
                id={`core-value-${value.id}`}
              >
                <div className="p-3 bg-[#0B3C5D]/5 dark:bg-blue-500/5 text-[#0B3C5D] dark:text-blue-400 rounded-sm w-fit group-hover:bg-[#F57C00] group-hover:text-white transition-colors">
                  <Icon name={value.iconName} size={20} />
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white text-base mt-4">
                  {value.title}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mt-2 font-light">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Company History & Milestones */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-12">
            <h3 className="text-2xl font-bold text-[#0B3C5D] dark:text-blue-400">Our History & Milestones</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 font-light">Trace our growth trajectory from residential contracting to a grade-A firm.</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Center line for desktop */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-slate-800 -translate-x-1/2" />

            <div className="space-y-12">
              {companyData.history.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={idx}
                    className={`relative flex flex-col md:flex-row items-start md:items-center ${
                      isEven ? 'md:flex-row-reverse' : ''
                    }`}
                    id={`history-item-${item.year}`}
                  >
                    {/* Circle Node indicator */}
                    <div
                      onClick={() => setActiveHistoryIndex(idx)}
                      className={`absolute left-4 md:left-1/2 w-5 h-5 rounded-sm border-2 cursor-pointer -translate-x-1/2 z-20 flex items-center justify-center transition-all ${
                        activeHistoryIndex === idx
                          ? 'bg-[#F57C00] border-[#F57C00] scale-110 shadow-md'
                          : 'bg-white dark:bg-slate-900 border-gray-300 dark:border-slate-700'
                      }`}
                    >
                      {activeHistoryIndex === idx && <Icon name="Check" size={10} className="text-white" />}
                    </div>

                    {/* Timeline Content card */}
                    <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${isEven ? 'md:text-right md:pr-10' : 'md:pl-10'}`}>
                      <div
                        onClick={() => setActiveHistoryIndex(idx)}
                        className={`bg-white dark:bg-slate-900 p-6 rounded-sm border transition-all cursor-pointer text-left ${
                          activeHistoryIndex === idx
                            ? 'shadow-md border-[#F57C00]/40 ring-1 ring-[#F57C00]/10'
                            : 'shadow-xs border-gray-100 dark:border-slate-800/40 hover:border-gray-200'
                        }`}
                      >
                        <span className="inline-block px-3 py-1 bg-[#0B3C5D] text-white text-[10px] uppercase tracking-wider font-bold rounded-sm mb-3">
                          {item.year}
                        </span>
                        <h4 className="text-base font-bold text-gray-900 dark:text-white">
                          {item.title}
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 font-light leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;

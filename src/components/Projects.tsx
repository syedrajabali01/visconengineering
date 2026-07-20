import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { companyData } from '../data/companyData';
import { Project } from '../types';
import { Icon } from './Icon';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  // Filter out unique categories for tabs + "All"
  const categories = ['All', 'Houses', 'Villas', 'Plazas', 'Commercial Buildings', 'Roads', 'Bridges', 'Industrial Projects'];

  const filteredProjects = activeCategory === 'All'
    ? companyData.projects
    : companyData.projects.filter(p => p.category === activeCategory);

  return (
    <section className="w-full py-16 md:py-24 bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[#F57C00] font-mono text-xs uppercase tracking-widest font-semibold block mb-2">
            Our Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#0B3C5D] dark:text-blue-400 font-sans">
            Featured Construction Projects
          </h2>
          <div className="h-[2px] w-12 bg-[#F57C00] mx-auto mt-4" />
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400 font-light leading-relaxed">
            Discover a legacy of durability. Each project illustrates our dedication to spatial design, structural safety, and execution excellence.
          </p>
        </div>

        {/* Filter Categories Bar with Horizontal Scroll for mobile */}
        <div className="flex overflow-x-auto pb-4 mb-10 gap-2 justify-start md:justify-center no-scrollbar" id="project-categories-bar">
          {categories.map((category) => (
            <button
              key={category}
              id={`project-filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setActiveCategory(category)}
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

        {/* Filtered Projects Grid with AnimatePresence */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="projects-gallery-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: Project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="bg-white dark:bg-slate-900 rounded-sm overflow-hidden shadow-xs border border-gray-100 dark:border-slate-800/40 hover:shadow-md hover:border-orange-500/20 transition-all flex flex-col h-full group"
                id={`project-card-${project.id}`}
              >
                {/* Project Image Banner */}
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  {/* Floating category badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-[#F57C00] text-white text-[10px] font-bold uppercase rounded-sm shadow-sm">
                    {project.category}
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 gap-1.5 font-mono">
                      <Icon name="MapPin" className="text-[#0B3C5D] dark:text-blue-400" size={13} />
                      <span>{project.location}</span>
                    </div>

                    <h3 className="text-base font-bold text-gray-900 dark:text-white tracking-tight font-sans">
                      {project.name}
                    </h3>
                    
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-light">
                      {project.description}
                    </p>
                  </div>

                  {/* Metadata footer */}
                  <div className="mt-6 pt-4 border-t border-gray-100 dark:border-slate-800/50 flex justify-between items-center text-xs font-semibold text-gray-600 dark:text-gray-400 font-mono">
                    <span className="flex items-center gap-1">
                      <Icon name="Calendar" size={12} className="text-[#F57C00]" />
                      <span>Year: {project.completionYear}</span>
                    </span>
                    <span className="text-[#0B3C5D] dark:text-blue-400 flex items-center gap-0.5">
                      <span>Completed</span>
                      <Icon name="Check" size={12} className="text-emerald-500" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty Result Fallback */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-sm border border-dashed border-gray-200 dark:border-slate-800">
            <Icon name="Compass" size={48} className="text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-800 dark:text-white">No projects found</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">We are actively launching projects in this segment. Keep checking back!</p>
          </div>
        )}

      </div>
    </section>
  );
};

export default Projects;

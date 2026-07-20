import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { Procurement } from './components/Procurement';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Icon } from './components/Icon';
import { companyData } from './data/companyData';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Initialize Dark Mode based on system preference or localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else if (savedTheme === 'light') {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setDarkMode(prefersDark);
      if (prefersDark) {
        document.documentElement.classList.add('dark');
      }
    }

    // Simulate luxury construction loading splash screen
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  // Monitor scroll height to show/hide Scroll-to-Top Button
  useEffect(() => {
    const handleScrollVisibility = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScrollVisibility);
    return () => window.removeEventListener('scroll', handleScrollVisibility);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col transition-colors duration-300 font-sans antialiased relative">
      
      {/* 1. Splash Screen Loader */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loading-splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-100 bg-slate-950 flex flex-col items-center justify-center space-y-6"
            id="loading-splash-screen"
          >
            {/* Geometric Spinning Crane/Cube Outline */}
            <div className="relative flex items-center justify-center">
              <div className="w-16 h-16 border-4 border-t-[#F57C00] border-r-[#0B3C5D] border-b-[#F57C00] border-l-[#0B3C5D]/30 rounded-full animate-spin" />
              <div className="absolute p-3 bg-slate-900 rounded-full">
                <Icon name="Building2" className="text-[#F57C00]" size={24} />
              </div>
            </div>
            
            <div className="text-center space-y-1.5 animate-pulse">
              <span className="block font-bold text-white text-lg tracking-widest font-sans">
                VISCON
              </span>
              <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                Engineering & Tech
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Main Navigation bar (Sticky) */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      {/* 3. Page breadcrumb bar (Only visible on non-home screens to support easy nested navigation hierarchy) */}
      {activeTab !== 'home' && (
        <div className="bg-[#0B3C5D]/10 dark:bg-slate-900 py-3.5 px-4 md:px-6 border-b border-gray-150 dark:border-slate-850/40" id="breadcrumbs-bar">
          <div className="max-w-7xl mx-auto flex items-center space-x-2 text-xs font-medium font-sans">
            <button
              onClick={() => {
                setActiveTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-gray-500 dark:text-gray-400 hover:text-[#0B3C5D] transition-colors cursor-pointer"
            >
              Home
            </button>
            <Icon name="ChevronRight" size={12} className="text-gray-400" />
            <span className="text-[#0B3C5D] dark:text-[#F57C00] uppercase font-bold tracking-wide">
              {activeTab === 'about' ? 'About Us' : activeTab === 'services' ? 'Services' : activeTab === 'projects' ? 'Projects' : activeTab === 'procurement' ? 'Procurement & Supply' : activeTab === 'gallery' ? 'Gallery' : 'Contact Us'}
            </span>
          </div>
        </div>
      )}

      {/* 4. Active Section Body Render (Switch State Machine) */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
          >
            {activeTab === 'home' && (
              <div id="home-view-group">
                {/* Full screen slider hero banner */}
                <Hero setActiveTab={setActiveTab} />

                {/* About Viscon Preview */}
                <section className="py-16 md:py-24 bg-white dark:bg-slate-900">
                  <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="relative">
                      <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-slate-50 dark:border-slate-800">
                        <img
                          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800&auto=format&fit=crop"
                          alt="Skyscraper Construction Site"
                          className="w-full h-80 object-cover"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                        />
                      </div>
                      <div className="absolute -bottom-4 -right-4 p-5 bg-[#0B3C5D] rounded-xl text-white shadow-lg hidden sm:block">
                        <span className="text-2xl font-black text-[#F57C00]">8+ Years</span>
                        <p className="text-[10px] font-bold text-gray-300 uppercase tracking-wider">Engineering Excellence</p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <span className="text-[#F57C00] font-mono text-xs uppercase tracking-widest font-bold">About Viscon</span>
                      <h2 className="text-3xl font-extrabold text-[#0B3C5D] dark:text-blue-400 font-sans tracking-tight">
                        Building the Future with Quality & Innovation
                      </h2>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-light">
                        {companyData.shortIntro} Our focus remains centered on delivering structural longevity, complying with ISO standards, and supplying bulk materials safely.
                      </p>
                      <button
                        onClick={() => {
                          setActiveTab('about');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="bg-[#0B3C5D] hover:bg-[#072F4A] dark:bg-blue-600 dark:hover:bg-blue-700 text-white text-xs font-semibold uppercase tracking-wider py-3 px-6 rounded-md shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
                        id="read-more-about"
                      >
                        <span>Read More About Us</span>
                        <Icon name="ChevronRight" size={14} />
                      </button>
                    </div>
                  </div>
                </section>

                {/* Featured Services Preview Section */}
                <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-950">
                  <div className="max-w-7xl mx-auto px-4 md:px-6">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                      <span className="text-[#F57C00] font-mono text-xs uppercase tracking-widest font-bold block mb-2">Capabilities</span>
                      <h2 className="text-2xl md:text-3xl font-extrabold text-[#0B3C5D] dark:text-blue-400 font-sans tracking-tight">
                        Our Specialized Engineering Services
                      </h2>
                      <div className="h-0.5 w-12 bg-[#F57C00] mx-auto mt-3" />
                    </div>

                    {/* Show only first 3 high-demand services on home page */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {companyData.services.slice(0, 3).map((service) => (
                        <div
                          key={service.id}
                          className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-xs border border-gray-100 dark:border-slate-800/40 hover:shadow-md transition-all flex flex-col justify-between"
                        >
                          <div className="relative h-44">
                            <img
                              src={service.image}
                              alt={service.title}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                              loading="lazy"
                            />
                            <div className="absolute top-4 left-4 p-2.5 bg-white dark:bg-slate-900 text-[#0B3C5D] dark:text-blue-400 rounded-lg shadow-sm">
                              <Icon name={service.iconName} size={16} />
                            </div>
                          </div>
                          <div className="p-6">
                            <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">{service.title}</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400 font-light line-clamp-2 leading-relaxed">{service.shortDescription}</p>
                            <button
                              onClick={() => {
                                setActiveTab('services');
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                              className="text-xs font-bold text-[#F57C00] hover:text-orange-600 flex items-center gap-1.5 mt-4 cursor-pointer"
                            >
                              <span>Learn More</span>
                              <Icon name="ChevronRight" size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="text-center mt-12">
                      <button
                        onClick={() => {
                          setActiveTab('services');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="bg-white dark:bg-slate-900 hover:bg-[#F57C00] hover:text-white text-[#0B3C5D] dark:text-blue-400 border border-gray-200 dark:border-slate-800 text-xs font-semibold uppercase tracking-wider py-3.5 px-8 rounded-md transition-all cursor-pointer"
                        id="view-all-services-btn"
                      >
                        View All 14 Services
                      </button>
                    </div>
                  </div>
                </section>

                {/* Why Choose Viscon Grid */}
                <section className="py-16 md:py-24 bg-white dark:bg-slate-900">
                  <div className="max-w-7xl mx-auto px-4 md:px-6">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                      <span className="text-[#F57C00] font-mono text-xs uppercase tracking-widest font-bold block mb-2">Our Advantage</span>
                      <h2 className="text-2xl md:text-3xl font-extrabold text-[#0B3C5D] dark:text-blue-400 font-sans tracking-tight">
                        Why Choose Viscon Engineering
                      </h2>
                      <div className="h-0.5 w-12 bg-[#F57C00] mx-auto mt-3" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                      {companyData.whyChooseUs.map((feature) => (
                        <div
                          key={feature.id}
                          className="bg-slate-50 dark:bg-slate-950 p-6 rounded-xl border border-gray-100 dark:border-slate-800/40 hover:border-[#F57C00]/30 transition-all flex gap-4"
                        >
                          <div className="p-3 bg-white dark:bg-slate-900 text-[#F57C00] rounded-xl shadow-xs h-fit">
                            <Icon name={feature.iconName} size={18} />
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">{feature.title}</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400 font-light leading-relaxed">{feature.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Interactive Testimonial Slider */}
                <Testimonials />

                {/* Dynamic FAQ Accordion */}
                <FAQ />

                {/* Call To Action Banner */}
                <section className="bg-[#0B3C5D] text-white py-16 text-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200)` }} referrerPolicy="no-referrer" />
                  <div className="relative max-w-4xl mx-auto px-4 md:px-6 space-y-6 z-10">
                    <span className="text-[#F57C00] font-mono text-xs uppercase tracking-widest font-bold block">Tender Inquiries</span>
                    <h2 className="text-3xl font-extrabold tracking-tight font-sans text-white">Let’s Construct Your Vision Together</h2>
                    <p className="text-sm text-gray-300 leading-relaxed font-light max-w-xl mx-auto">
                      Submit your project outline, required services, material lists, or technical specifications. Our structural engineers will review and compile a detailed estimate.
                    </p>
                    <div className="pt-2">
                      <button
                        onClick={() => {
                          setActiveTab('contact');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="bg-[#F57C00] hover:bg-[#E65100] text-white text-xs font-bold uppercase tracking-wider py-3.5 px-8 rounded-md shadow-lg hover:shadow-orange-500/25 transition-colors cursor-pointer"
                        id="footer-cta-estimate"
                      >
                        Request Estimate Tender
                      </button>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {activeTab === 'about' && <About />}
            {activeTab === 'services' && <Services />}
            {activeTab === 'projects' && <Projects />}
            {activeTab === 'procurement' && <Procurement />}
            {activeTab === 'gallery' && <Gallery />}
            {activeTab === 'contact' && <Contact />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 5. Footer (Persistent) */}
      <Footer activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* 6. Scroll To Top FAB Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="scrollTopBtn"
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            onClick={handleScrollToTop}
            className="fixed bottom-6 right-6 p-3 bg-[#F57C00] hover:bg-[#E65100] text-white rounded-full shadow-lg hover:shadow-orange-500/30 transition-all z-40 focus:outline-none cursor-pointer"
            aria-label="Scroll to top"
            id="scroll-to-top-fab"
          >
            <Icon name="ArrowUp" size={18} />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}

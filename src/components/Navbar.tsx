import React, { useState, useEffect } from 'react';
import { companyData } from '../data/companyData';
import { Icon } from './Icon';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  darkMode,
  toggleDarkMode,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scroll height to make navbar sticky and high-contrast
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'procurement', label: 'Procurement & Supply' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="w-full flex flex-col z-50">
      {/* Top bar with quick contact info */}
      <div className="bg-[#0B3C5D] text-white text-xs py-2 px-4 border-b border-blue-900/30 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <a href={`tel:${companyData.phoneRaw}`} className="flex items-center hover:text-[#F57C00] transition-colors gap-1.5" id="nav-phone-link">
              <Icon name="Phone" className="text-[#F57C00]" size={14} />
              <span>{companyData.phone}</span>
            </a>
            <a href={`mailto:${companyData.email}`} className="flex items-center hover:text-[#F57C00] transition-colors gap-1.5" id="nav-email-link">
              <Icon name="Mail" className="text-[#F57C00]" size={14} />
              <span>{companyData.email}</span>
            </a>
            <div className="flex items-center text-gray-300 gap-1.5">
              <Icon name="Clock" className="text-[#F57C00]" size={14} />
              <span>{companyData.officeHours}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-gray-400 font-mono text-[10px] uppercase">ESTD {companyData.foundedYear}</span>
            <div className="h-3 w-[1px] bg-blue-900"></div>
            <div className="flex items-center space-x-3 text-gray-300">
              <a href={companyData.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-[#F57C00] transition-colors" aria-label="Facebook">
                <Icon name="Facebook" size={13} />
              </a>
              <a href={companyData.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#F57C00] transition-colors" aria-label="LinkedIn">
                <Icon name="Linkedin" size={13} />
              </a>
              <a href={companyData.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#F57C00] transition-colors" aria-label="Instagram">
                <Icon name="Instagram" size={13} />
              </a>
              <a href={companyData.socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-[#F57C00] transition-colors" aria-label="YouTube">
                <Icon name="Youtube" size={13} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation header */}
      <nav
        id="main-sticky-navbar"
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'sticky top-0 bg-white/95 dark:bg-slate-900/95 shadow-md backdrop-blur-md py-3'
            : 'bg-white dark:bg-slate-900 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
          {/* Company Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2 text-left focus:outline-none"
            id="brand-logo-btn"
          >
            <div className="w-10 h-10 bg-[#0B3C5D] text-white flex items-center justify-center rounded-sm font-black italic">
              <span className="text-xl">V</span>
            </div>
            <div>
              <span className="block text-lg md:text-xl font-bold text-[#0B3C5D] dark:text-blue-400 font-sans tracking-tight leading-none">
                VISCON
              </span>
              <span className="block text-[10px] md:text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest mt-0.5">
                Engineering & Tech
              </span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 rounded-sm font-sans text-xs uppercase tracking-wider font-semibold transition-all ${
                  activeTab === item.id
                    ? 'text-[#F57C00] bg-orange-500/5'
                    : 'text-gray-700 dark:text-gray-300 hover:text-[#0B3C5D] dark:hover:text-white'
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#F57C00]" />
                )}
              </button>
            ))}
          </div>

          {/* Right action controls */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-sm text-gray-500 dark:text-gray-400 hover:bg-gray-150 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Theme"
              id="theme-toggle-btn"
            >
              <Icon name={darkMode ? 'Sun' : 'Moon'} size={18} />
            </button>

            {/* Turnkey Call to Action */}
            <button
              onClick={() => handleNavClick('contact')}
              className="bg-[#F57C00] hover:bg-[#e67500] text-white text-xs font-bold uppercase tracking-wider py-2.5 px-5 rounded-sm transition-colors flex items-center gap-1.5"
              id="cta-quote-btn"
            >
              <span>Get a Quote</span>
            </button>
          </div>

          {/* Mobile controls & toggle hamburger */}
          <div className="flex items-center space-x-2 lg:hidden">
            {/* Dark Mode for mobile */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Theme"
              id="theme-toggle-mobile"
            >
              <Icon name={darkMode ? 'Sun' : 'Moon'} size={18} />
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 focus:outline-none"
              aria-label="Toggle Menu"
              id="mobile-hamburger-btn"
            >
              <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer (Overlay) */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity duration-300 lg:hidden ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div
          className={`fixed top-0 bottom-0 right-0 w-4/5 max-w-sm bg-white dark:bg-slate-900 shadow-2xl p-6 flex flex-col justify-between transition-transform duration-300 transform ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-[#0B3C5D] text-white flex items-center justify-center rounded-sm font-black italic">
                  <span className="text-sm">V</span>
                </div>
                <div>
                  <span className="block text-sm font-bold text-[#0B3C5D] dark:text-blue-400">
                    VISCON
                  </span>
                  <span className="block text-[8px] font-bold text-gray-500 uppercase tracking-widest">
                    Engineering & Tech
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1.5 rounded-sm bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400"
                id="close-mobile-menu-btn"
              >
                <Icon name="X" size={18} />
              </button>
            </div>

            <div className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`mobile-nav-item-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left w-full px-4 py-2.5 rounded-sm font-bold text-xs uppercase tracking-wider transition-all ${
                    activeTab === item.id
                      ? 'bg-orange-500/10 text-[#F57C00]'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-100 dark:border-slate-800 pt-6">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full bg-[#F57C00] hover:bg-[#e67500] text-white text-center font-bold text-xs uppercase tracking-wider py-3 rounded-sm transition-colors flex items-center justify-center gap-2"
              id="mobile-quote-cta"
            >
              <span>Get a Free Quote</span>
            </button>
            
            <div className="mt-4 flex justify-around text-gray-500 dark:text-gray-400">
              <a href={`tel:${companyData.phoneRaw}`} className="p-2 hover:text-[#0B3C5D] transition-colors">
                <Icon name="Phone" size={18} />
              </a>
              <a href={`mailto:${companyData.email}`} className="p-2 hover:text-[#0B3C5D] transition-colors">
                <Icon name="Mail" size={18} />
              </a>
              <a href={companyData.socialLinks.facebook} className="p-2 hover:text-[#0B3C5D] transition-colors">
                <Icon name="Facebook" size={18} />
              </a>
              <a href={companyData.socialLinks.linkedin} className="p-2 hover:text-[#0B3C5D] transition-colors">
                <Icon name="Linkedin" size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

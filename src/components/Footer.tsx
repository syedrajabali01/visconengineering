import React, { useState } from 'react';
import { companyData } from '../data/companyData';
import { Icon } from './Icon';

interface FooterProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ activeTab, setActiveTab }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => {
      setNewsletterSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="bg-slate-950 text-gray-300 font-sans pt-16 pb-8 border-t border-slate-900 z-10 relative">
      {/* Grid structure */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-slate-900 pb-12">
        
        {/* Column 1: Company Logo & Brand Summary (cols: 4) */}
        <div className="lg:col-span-4 space-y-4" id="footer-brand-column">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-[#0B3C5D] rounded-sm text-white flex items-center justify-center">
              <Icon name="Building2" className="text-[#F57C00]" size={18} />
            </div>
            <div>
              <span className="block text-base font-bold text-white tracking-tight">
                VISCON
              </span>
              <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-widest -mt-1">
                Engineering & Tech
              </span>
            </div>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed font-light max-w-sm">
            {companyData.shortIntro} Sourcing Grade-53 materials, executing high-load concrete castings, and designing infrastructure for private and municipal grids.
          </p>

          {/* Social Links Row */}
          <div className="flex items-center space-x-3 pt-2">
            <a
              href={companyData.socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-sm bg-slate-900 hover:bg-[#F57C00] hover:text-white transition-all"
              aria-label="Facebook"
            >
              <Icon name="Facebook" size={14} />
            </a>
            <a
              href={companyData.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-sm bg-slate-900 hover:bg-[#F57C00] hover:text-white transition-all"
              aria-label="LinkedIn"
            >
              <Icon name="Linkedin" size={14} />
            </a>
            <a
              href={companyData.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-sm bg-slate-900 hover:bg-[#F57C00] hover:text-white transition-all"
              aria-label="Instagram"
            >
              <Icon name="Instagram" size={14} />
            </a>
            <a
              href={companyData.socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-sm bg-slate-900 hover:bg-[#F57C00] hover:text-white transition-all"
              aria-label="YouTube"
            >
              <Icon name="Youtube" size={14} />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links (cols: 2) */}
        <div className="lg:col-span-2 space-y-4" id="footer-links-column">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider border-l-2 border-[#F57C00] pl-2">
            Quick Links
          </h4>
          <ul className="space-y-2 text-xs font-light text-gray-400">
            <li>
              <button onClick={() => handleNavClick('home')} className="hover:text-white transition-colors cursor-pointer">
                Home Portfolio
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('about')} className="hover:text-white transition-colors cursor-pointer">
                About Overview
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('services')} className="hover:text-white transition-colors cursor-pointer">
                Engineering Services
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('projects')} className="hover:text-white transition-colors cursor-pointer">
                Projects Showcase
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('procurement')} className="hover:text-white transition-colors cursor-pointer">
                Procurement & Supply
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('gallery')} className="hover:text-white transition-colors cursor-pointer">
                Site Gallery
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Services quick selection (cols: 3) */}
        <div className="lg:col-span-3 space-y-4" id="footer-services-column">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider border-l-2 border-[#F57C00] pl-2">
            Services
          </h4>
          <ul className="space-y-2 text-xs font-light text-gray-400">
            <li>
              <button onClick={() => handleNavClick('services')} className="hover:text-white transition-colors text-left cursor-pointer">
                House & Smart Villa Construction
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('services')} className="hover:text-white transition-colors text-left cursor-pointer">
                Commercial Towers & Plaza Construction
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('services')} className="hover:text-white transition-colors text-left cursor-pointer">
                Asphalt Highway & Road Networks
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('services')} className="hover:text-white transition-colors text-left cursor-pointer">
                Suspension Bridge Construction
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('services')} className="hover:text-white transition-colors text-left cursor-pointer">
                Industrial Plant Engineering
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('services')} className="hover:text-white transition-colors text-left cursor-pointer">
                BIM Architectural & Structural Design
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter Subscription (cols: 3) */}
        <div className="lg:col-span-3 space-y-4" id="footer-newsletter-column">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider border-l-2 border-[#F57C00] pl-2">
            Stay Updated
          </h4>
          <p className="text-xs text-gray-400 leading-relaxed font-light">
            Subscribe to our engineering newsletter for raw material pricing index trends and completed case studies.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="space-y-2 pt-1">
            <div className="relative">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="info@yourcompany.com"
                className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-sm p-3 pr-10 focus:outline-none focus:border-[#F57C00]"
                required
                id="footer-email-input"
              />
              <button
                type="submit"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#F57C00] cursor-pointer"
                aria-label="Subscribe Button"
                id="footer-subscribe-arrow"
              >
                <Icon name="Send" size={13} />
              </button>
            </div>
            {newsletterSubscribed && (
              <p className="text-emerald-500 font-mono text-[10px] animate-pulse">
                ✓ Newsletter subscription successful!
              </p>
            )}
          </form>
        </div>

      </div>

      {/* Under footer trademark row */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-light gap-4">
        <div id="footer-copyright-text">
          © 2026 {companyData.companyName}. All Rights Reserved.
        </div>
        
        <div className="flex items-center space-x-4">
          <button onClick={() => handleNavClick('contact')} className="hover:text-white transition-colors cursor-pointer">
            Sitemap
          </button>
          <span>•</span>
          <button onClick={() => handleNavClick('about')} className="hover:text-white transition-colors cursor-pointer">
            Privacy Policy
          </button>
          <span>•</span>
          <button onClick={() => handleNavClick('contact')} className="hover:text-white transition-colors cursor-pointer">
            Terms of Service
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

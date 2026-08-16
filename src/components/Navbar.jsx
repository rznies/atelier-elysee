import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Navbar({ activePage, setActivePage, openConsultation }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'portfolio', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'Lifestyle' },
    { id: 'journal', label: 'News' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`hidden md:block fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-[#FAF8F5]/92 backdrop-blur-md border-b border-[#E5DFD3]/80 shadow-sm'
          : 'py-4 sm:py-5 bg-transparent'
      }`}
      style={{ paddingTop: 'max(env(safe-area-inset-top), 0.75rem)' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 flex items-center justify-between">
        {/* Brand Logo - Size 2: text-2xl */}
        <button
          onClick={() => handleNavClick('home')}
          className="text-left group cursor-pointer focus:outline-none flex items-baseline space-x-1.5 select-none"
          aria-label="Atelier Élysée Home"
        >
          <span className="font-display text-2xl font-normal tracking-tight text-[#141413]">
            Élysée
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#141413]" />
        </button>

        {/* Desktop Nav Links - Size 1: text-sm */}
        <nav className="flex items-center space-x-8 lg:space-x-9">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`text-sm transition-colors relative py-1 cursor-pointer select-none ${
                activePage === link.id
                  ? 'text-[#141413] font-medium'
                  : 'text-[#5A5650] font-light hover:text-[#141413]'
              }`}
            >
              {link.label}
              {activePage === link.id && (
                <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#141413] rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Right Action: VIP CTA */}
        <div className="flex items-center space-x-3 lg:space-x-4">
          <button
            onClick={openConsultation}
            className="btn-pill-dark text-sm font-normal flex items-center space-x-1.5 cursor-pointer shadow-sm"
          >
            <span>Consultation</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}

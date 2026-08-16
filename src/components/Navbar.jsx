import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar({ activePage, setActivePage, openConsultation, currency, setCurrency }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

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
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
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
          <nav className="hidden md:flex items-center space-x-8 lg:space-x-9">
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

          {/* Right Action: Currency Pill & VIP CTA */}
          <div className="hidden sm:flex items-center space-x-3 lg:space-x-4">
            {/* Currency Switcher */}
            <div className="flex items-center bg-[#F2EFE9] rounded-full p-0.5 text-sm text-[#5A5650] border border-[#E5DFD3]/60">
              {['INR', 'USD', 'EUR', 'GBP'].map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`px-2.5 py-1 rounded-full transition-all cursor-pointer text-sm select-none ${
                    currency === c
                      ? 'bg-[#141413] text-[#FAF8F5] font-normal shadow-sm'
                      : 'font-light hover:text-[#141413]'
                  }`}
                >
                  {c === 'INR' ? '₹' : c === 'USD' ? '$' : c === 'EUR' ? '€' : '£'}
                </button>
              ))}
            </div>

            {/* Inquire CTA Button */}
            <button
              onClick={openConsultation}
              className="btn-pill-dark text-sm font-normal flex items-center space-x-1.5 cursor-pointer shadow-sm"
            >
              <span>Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Actions: Currency Mini Pill + Burger Menu Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => {
                const order = ['INR', 'USD', 'EUR', 'GBP'];
                const nextIdx = (order.indexOf(currency) + 1) % order.length;
                setCurrency(order[nextIdx]);
              }}
              className="px-2.5 py-1 bg-[#F2EFE9] text-[#141413] rounded-full text-xs font-normal border border-[#E5DFD3] select-none"
              aria-label="Switch currency"
            >
              {currency === 'INR' ? '₹ INR' : currency === 'USD' ? '$ USD' : currency === 'EUR' ? '€ EUR' : '£ GBP'}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full text-[#141413] hover:bg-[#F2EFE9] transition-colors cursor-pointer select-none"
              aria-label="Toggle navigation drawer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Magazine Full-Screen Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#FAF8F5]/98 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-8 pt-24 pb-8 md:hidden animate-fade-in h-[100dvh] overflow-y-auto">
          <div className="space-y-8 mt-4">
            <div className="flex justify-between items-center pb-3 border-b border-[#E5DFD3]">
              <span className="text-xs uppercase tracking-widest text-[#5A5650] font-normal">
                Atelier Directory
              </span>
              <span className="text-xs text-[#9E7D53] font-mono">
                New Delhi • Mumbai • Dubai
              </span>
            </div>

            {/* Large Editorial Nav Links */}
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-left font-display text-2xl py-2 flex items-center justify-between border-b border-[#E5DFD3]/40 cursor-pointer select-none transition-colors ${
                    activePage === link.id
                      ? 'text-[#141413] font-medium pl-2 border-l-2 border-l-[#141413]'
                      : 'text-[#5A5650] font-light hover:text-[#141413]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-5 h-5 text-[#8A857D]" />
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Actions inside Drawer */}
          <div className="pt-6 border-t border-[#E5DFD3] space-y-4" style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 1rem)' }}>
            {/* Currency Selector */}
            <div className="flex items-center justify-between bg-[#F2EFE9] p-1.5 rounded-2xl border border-[#E5DFD3]">
              <span className="text-xs font-light text-[#5A5650] pl-2">Currency:</span>
              <div className="flex space-x-1">
                {['INR', 'USD', 'EUR', 'GBP'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setCurrency(c)}
                    className={`px-3 py-1.5 text-xs rounded-xl cursor-pointer select-none transition-all ${
                      currency === c
                        ? 'bg-[#141413] text-[#FAF8F5] font-normal shadow-sm'
                        : 'text-[#5A5650] font-light hover:text-[#141413]'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Direct VIP Consultation Button */}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openConsultation();
              }}
              className="w-full py-4 bg-[#141413] text-[#FAF8F5] rounded-full text-sm uppercase tracking-wider font-normal flex items-center justify-center space-x-2 cursor-pointer shadow-xl select-none"
            >
              <span>Schedule Private VIP Consultation</span>
              <ArrowUpRight className="w-4 h-4 text-[#C5A880]" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

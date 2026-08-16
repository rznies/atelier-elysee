import React, { useState, useEffect, useRef } from 'react';
import { Home, LayoutGrid, Plus, Sparkles, Menu as MenuIcon, X, ArrowUpRight } from 'lucide-react';
import useLockBody from '../hooks/useLockBody';

const TAB_ICON_CLS = 'w-6 h-6';
const TAB_LABEL_CLS = 'text-[10px] leading-none';

export default function MobileTabBar({ activePage, setActivePage, openConsultation }) {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);

  useLockBody(menuOpen);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastY.current && y > 80) {
        setHidden(true);
      } else if (y < lastY.current || y <= 80) {
        setHidden(false);
      }
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigate = (id) => {
    setMenuOpen(false);
    setActivePage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeMenu = () => setMenuOpen(false);

  const tabBase = (id) => {
    const active = activePage === id;
    return `tap-press flex flex-col items-center justify-center py-2 gap-1 cursor-pointer select-none w-full ${
      active ? 'text-[#141413] font-medium' : 'text-[#68645E] font-normal'
    }`;
  };

  const sheetLinks = [
    { id: 'contact', label: 'Contact' },
    { id: 'about', label: 'Lifestyle' },
    { id: 'journal', label: 'News' },
  ];

  const socials = ['Instagram', 'Facebook', 'LinkedIn', 'Pinterest'];

  return (
    <>
      <nav
        className={`fixed bottom-0 inset-x-0 z-40 md:hidden transition-transform duration-300 ease-out ${
          hidden && !menuOpen ? 'translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="bg-[#FAF8F5]/92 backdrop-blur-xl border-t border-[#E5DFD3]/70 shadow-[0_-10px_34px_rgba(20,20,19,0.08)]">
          <div
            className="grid grid-cols-5 items-end px-1 pt-2"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            {/* Home */}
            <button onClick={() => navigate('home')} className={tabBase('home')} aria-label="Home" aria-current={activePage === 'home' ? 'page' : undefined}>
              <Home className={TAB_ICON_CLS} />
              <span className={TAB_LABEL_CLS}>Home</span>
            </button>

            {/* Projects */}
            <button onClick={() => navigate('portfolio')} className={tabBase('portfolio')} aria-label="Projects" aria-current={activePage === 'portfolio' ? 'page' : undefined}>
              <LayoutGrid className={TAB_ICON_CLS} />
              <span className={TAB_LABEL_CLS}>Projects</span>
            </button>

            {/* Center-Raised Consultation CTA */}
            <div className="flex flex-col items-center justify-end">
              <button
                onClick={openConsultation}
                aria-label="Inquire — schedule a consultation"
                className="tap-press -mt-9 w-[3.75rem] h-[3.75rem] rounded-full bg-[#141413] text-[#FAF8F5] flex items-center justify-center shadow-[0_10px_28px_rgba(20,20,19,0.38)] border-2 border-[#C5A880]/70"
              >
                <Plus className="w-6 h-6" />
              </button>
              <span className={`${TAB_LABEL_CLS} mt-1 mb-1.5 text-[#141413] font-medium`}>Inquire</span>
            </div>

            {/* Services */}
            <button onClick={() => navigate('services')} className={tabBase('services')} aria-label="Services" aria-current={activePage === 'services' ? 'page' : undefined}>
              <Sparkles className={TAB_ICON_CLS} />
              <span className={TAB_LABEL_CLS}>Services</span>
            </button>

            {/* Menu */}
            <button onClick={() => setMenuOpen(true)} className={tabBase('menu')} aria-label="Open menu" aria-expanded={menuOpen}>
              <MenuIcon className={TAB_ICON_CLS} />
              <span className={TAB_LABEL_CLS}>Menu</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Menu Bottom Sheet */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
            onClick={closeMenu}
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 inset-x-0 bg-[#FAF8F5] rounded-t-4xl px-6 pt-2.5 animate-slide-up flex flex-col max-h-[88dvh] overflow-y-auto"
            style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 1.5rem)' }}
          >
            <div className="w-10 h-1 rounded-full bg-[#E5DFD3] mx-auto mb-5" />

            <div className="flex items-center justify-between mb-6">
              <span className="font-display text-2xl font-normal tracking-tight text-[#141413]">Élysée</span>
              <button
                onClick={closeMenu}
                className="p-2 -mr-2 rounded-full text-[#141413] hover:bg-[#F2EFE9] transition-colors cursor-pointer select-none"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-between pb-3 border-b border-[#E5DFD3]">
              <span className="text-xs uppercase tracking-widest text-[#5A5650] font-normal">
                Atelier Directory
              </span>
              <span className="text-xs text-[#7A5C33] font-mono">
                New Delhi • Mumbai • Dubai
              </span>
            </div>

            <nav className="flex flex-col mt-4">
              {sheetLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => navigate(link.id)}
                  className={`tap-press text-left font-display text-2xl py-3 flex items-center justify-between border-b border-[#E5DFD3]/40 cursor-pointer select-none transition-colors ${
                    activePage === link.id
                      ? 'text-[#141413] font-medium pl-2 border-l-2 border-l-[#141413]'
                      : 'text-[#5A5650] font-light'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-5 h-5 text-[#8A857D]" />
                </button>
              ))}
            </nav>

            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-6">
              {socials.map((s) => (
                <a
                  key={s}
                  href={`#${s.toLowerCase()}`}
                  className="text-sm text-[#68645E] font-light hover:text-[#141413] transition-colors select-none"
                >
                  {s}
                </a>
              ))}
            </div>

            <button
              onClick={() => {
                setMenuOpen(false);
                openConsultation();
              }}
              className="mt-8 w-full py-4 bg-[#141413] text-[#FAF8F5] rounded-full text-sm uppercase tracking-wider font-normal flex items-center justify-center space-x-2 cursor-pointer shadow-xl select-none tap-press"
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

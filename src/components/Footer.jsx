import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check } from 'lucide-react';
import { unsplashSrcSet } from '../utils/image';

export default function Footer({ setActivePage, openConsultation }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setEmail(''), 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] text-[#FAF8F5] relative overflow-hidden">
      {/* 1. FULL-SCREEN "ENGAGE WITH US IN CONVERSATION" SECTION */}
      <section className="md:min-h-[100dvh] flex items-center justify-center py-20 sm:py-24 px-5 sm:px-8 md:px-12 border-b border-[#1A1918] relative">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <span className="px-3.5 py-1.5 rounded-full bg-[#141413] border border-[#2A2927] text-[#C5A880] text-xs sm:text-sm font-light tracking-wider uppercase inline-block">
              Private Architectural Dialogue
            </span>

            {/* Size 3: text-5xl */}
            <h2 className="font-display text-4xl sm:text-5xl font-normal tracking-tight text-[#FAF8F5] leading-[1.08]">
              Engage with Us in Conversation.
            </h2>

            <p className="text-sm text-[#A09A90] max-w-xl font-light leading-relaxed">
              In a global world based on communication, an architectural atelier must look beyond its borders, open up to new experiences, and dare to be different. Meeting the brightest minds of one's time is the most effective way to nurture creativity.
            </p>

            <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                onClick={openConsultation}
                className="btn-pill-dark bg-[#FAF8F5] text-[#050505] hover:bg-[#C5A880] hover:text-[#050505] font-normal text-sm uppercase tracking-wider py-3.5 px-8 cursor-pointer shadow-xl transition-all duration-300 justify-center select-none active:scale-95"
              >
                <span>Initiate Private Dialogue</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  setActivePage('portfolio');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3.5 rounded-full border border-[#2A2927] hover:border-white text-white text-sm font-light transition-all cursor-pointer text-center select-none active:scale-95"
              >
                Explore Archives
              </button>
            </div>
          </div>

          {/* Right Featured Studio Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl sm:rounded-4xl overflow-hidden aspect-[16/10] sm:aspect-[4/3] lg:aspect-[5/4] border border-[#242321] shadow-2xl group img-zoom-wrapper">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85"
                srcSet={unsplashSrcSet("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85")}
                sizes="(max-width: 1024px) 100vw, 40vw"
                alt="The Dhan Mill Atelier New Delhi"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 sm:p-8 space-y-1.5 sm:space-y-2">
                <span className="text-xs sm:text-sm text-[#C5A880] font-light uppercase tracking-wider">Flagship Atelier</span>
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-[#FAF8F5] font-light">The Dhan Mill • New Delhi</span>
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXACT FULL-SCREEN FOOTER (Matching Reference Layout on Mobile & Desktop) */}
      <section className="md:min-h-[100dvh] flex flex-col justify-between py-12 sm:py-16 md:py-20 px-5 sm:px-8 md:px-12 lg:px-16 max-w-[1400px] mx-auto w-full">
        {/* TOP ROW: Giant Brand Wordmark + Philosophy Motto */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pt-4 pb-8 sm:pb-16">
          <div>
            <div className="font-display font-light text-[20vw] sm:text-[18vw] lg:text-[13rem] xl:text-[14.5rem] tracking-tight text-[#FAF8F5] leading-[0.8] select-none">
              Élysée
            </div>
          </div>
          <div className="lg:max-w-xs xl:max-w-sm pb-1 lg:pb-4">
            <p className="text-sm sm:text-base text-[#A09A90] font-light leading-relaxed">
              Architecture that transcends time,<br className="hidden sm:inline" /> crafted with purpose and detail.
            </p>
          </div>
        </div>

        {/* THIN HORIZONTAL DIVIDER */}
        <div className="w-full border-t border-[#1F1E1D]" />

        {/* MIDDLE SECTION: 2-Column Mobile Grid, 4-Column Desktop Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 py-8 sm:py-16">
          {/* COLUMN 1: ABOUT */}
          <div className="col-span-1 lg:col-span-3 space-y-3 sm:space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] font-normal text-[#FAF8F5]">ABOUT</p>
            <ul className="text-xs sm:text-sm text-[#8A857D] font-light divide-y divide-[#181716]">
              <li className="py-2 sm:py-2.5 first:pt-0">
                <button
                  onClick={() => { setActivePage('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-white transition-colors cursor-pointer text-left w-full select-none"
                >
                  Our Story & Heritage
                </button>
              </li>
              <li className="py-2 sm:py-2.5">
                <button
                  onClick={() => { setActivePage('portfolio'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-white transition-colors cursor-pointer text-left w-full select-none"
                >
                  Delhi & NCR Residences
                </button>
              </li>
              <li className="py-2 sm:py-2.5">
                <button
                  onClick={() => { setActivePage('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-white transition-colors cursor-pointer text-left w-full select-none"
                >
                  Sustainability & Sourcing
                </button>
              </li>
              <li className="py-2 sm:py-2.5">
                <button
                  onClick={() => { setActivePage('journal'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-white transition-colors cursor-pointer text-left w-full select-none"
                >
                  Essays & Publications
                </button>
              </li>
              <li className="py-2 sm:py-2.5 last:pb-0">
                <button
                  onClick={() => { setActivePage('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-white transition-colors cursor-pointer text-left w-full select-none"
                >
                  Contact Ateliers
                </button>
              </li>
            </ul>
          </div>

          {/* COLUMN 2: CLIENT SERVICES */}
          <div className="col-span-1 lg:col-span-3 space-y-3 sm:space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] font-normal text-[#FAF8F5]">CLIENT SERVICES</p>
            <ul className="text-xs sm:text-sm text-[#8A857D] font-light divide-y divide-[#181716]">
              <li className="py-2 sm:py-2.5 first:pt-0">
                <button
                  onClick={() => { setActivePage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-white transition-colors cursor-pointer text-left w-full select-none"
                >
                  Investment Estimates
                </button>
              </li>
              <li className="py-2 sm:py-2.5">
                <button
                  onClick={() => { setActivePage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-white transition-colors cursor-pointer text-left w-full select-none"
                >
                  Italian Quarry Logistics
                </button>
              </li>
              <li className="py-2 sm:py-2.5">
                <button
                  onClick={() => { setActivePage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-white transition-colors cursor-pointer text-left w-full select-none"
                >
                  Turnkey Handover
                </button>
              </li>
              <li className="py-2 sm:py-2.5">
                <button
                  onClick={() => { setActivePage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-white transition-colors cursor-pointer text-left w-full select-none"
                >
                  Terms of Engagement
                </button>
              </li>
              <li className="py-2 sm:py-2.5 last:pb-0">
                <button
                  onClick={() => { setActivePage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-white transition-colors cursor-pointer text-left w-full select-none"
                >
                  Confidentiality & NDA
                </button>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: SOCIAL MEDIA */}
          <div className="col-span-1 lg:col-span-2 space-y-3 sm:space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] font-normal text-[#FAF8F5]">SOCIAL MEDIA</p>
            <ul className="text-xs sm:text-sm text-[#8A857D] font-light divide-y divide-[#181716]">
              <li className="py-2 sm:py-2.5 first:pt-0"><a href="#instagram" className="hover:text-white transition-colors block select-none">Instagram</a></li>
              <li className="py-2 sm:py-2.5"><a href="#facebook" className="hover:text-white transition-colors block select-none">Facebook</a></li>
              <li className="py-2 sm:py-2.5"><a href="#linkedin" className="hover:text-white transition-colors block select-none">LinkedIn</a></li>
              <li className="py-2 sm:py-2.5 last:pb-0"><a href="#pinterest" className="hover:text-white transition-colors block select-none">Pinterest</a></li>
            </ul>
          </div>

          {/* COLUMN 4: PRIVATE GAZETTE */}
          <div className="col-span-2 lg:col-span-4 space-y-3 sm:space-y-4 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#181716]">
            <p className="text-xs uppercase tracking-[0.18em] font-normal text-[#FAF8F5]">PRIVATE GAZETTE</p>
            <p className="text-xs sm:text-sm text-[#8A857D] font-light leading-relaxed">
              Receive private invitations to previews and archival monographs.
            </p>

            <div className="pt-2">
              {subscribed ? (
                <div className="p-3 bg-[#141413] border border-[#C5A880]/60 rounded-full text-xs sm:text-sm text-[#C5A880] inline-flex items-center space-x-2 px-5">
                  <Check className="w-4 h-4" />
                  <span>Subscribed to Private Gazette</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center bg-[#111110] border border-[#242321] rounded-full p-1 max-w-md focus-within:border-[#FAF8F5]/40 transition-colors">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address..."
                    required
                    className="bg-transparent px-4 py-2 text-base sm:text-sm text-[#FAF8F5] placeholder-[#5A5650] focus:outline-none flex-1 font-light"
                  />
                  <button
                    type="submit"
                    className="px-5 sm:px-6 py-2 bg-[#F6F2EA] hover:bg-white text-[#050505] rounded-full text-xs sm:text-sm font-normal transition-all cursor-pointer whitespace-nowrap shadow-sm select-none active:scale-95"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* THIN HORIZONTAL DIVIDER */}
        <div className="w-full border-t border-[#1F1E1D]" />

        {/* BOTTOM ROW: Copyright & Return to Top */}
        <div className="pt-6 pb-[calc(4.5rem_+_env(safe-area-inset-bottom))] md:pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs sm:text-sm text-[#8A857D] font-light">
          <div className="space-y-0.5">
            <p>© 2026 Atelier Élysée Private Limited, New Delhi.</p>
            <p>All rights reserved.</p>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-3 text-xs sm:text-sm uppercase tracking-[0.2em] text-[#FAF8F5] hover:text-[#C5A880] transition-colors cursor-pointer font-light group self-end sm:self-center select-none active:scale-95"
          >
            <span>RETURN TO TOP</span>
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#2A2927] group-hover:border-[#FAF8F5] flex items-center justify-center transition-colors">
              <ArrowUp className="w-4 h-4 text-[#FAF8F5]" />
            </div>
          </button>
        </div>
      </section>
    </footer>
  );
}

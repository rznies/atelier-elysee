import React, { useEffect, useRef } from 'react';
import { teamMembers, studioOffices } from '../data/team';
import gsap from 'gsap';
import { unsplashSrcSet } from '../utils/image';

export default function About({ openConsultation }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gsap-about-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".gsap-about-grid",
            start: "top 80%",
            once: true
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-32 pb-24 space-y-24 max-w-7xl mx-auto px-6 md:px-12">
      {/* 1. Hero Header */}
      <div className="space-y-6 max-w-4xl">
        <span className="px-3.5 py-1 rounded-full bg-[#EAE3D9] text-[#141413] text-sm font-light tracking-wide inline-block">
          Lifestyle & Heritage
        </span>
        {/* Size 3: text-5xl */}
        <h1 className="heading-hero text-5xl font-normal text-[#141413]">
          Crafting Spaces That Stand the Test of Time.
        </h1>
        <p className="text-sm text-[#5A5650] font-light leading-relaxed">
          Founded by Éléonore Vance and Mateo Rossi, Atelier Élysée transforms raw architectural materials into serene living sanctuaries across New Delhi, Mumbai, and Dubai.
        </p>
      </div>

      {/* 2. Banner */}
      <div className="relative rounded-4xl sm:rounded-5xl overflow-hidden shadow-2xl border border-[#E5DFD3] aspect-[4/3] md:aspect-[21/9]">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85"
          srcSet={unsplashSrcSet("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85")}
          sizes="(max-width: 1440px) 100vw, 1440px"
          alt="Studio Atmosphere"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </div>

      {/* 3. Principles Bento */}
      <div className="space-y-8">
        {/* Size 3: text-5xl */}
        <h2 className="heading-section text-5xl font-normal text-[#141413]">
          Our Three Guiding Tenets
        </h2>

        <div className="gsap-about-grid grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="gsap-about-card bg-[#FFFFFF] border border-[#E5DFD3] rounded-4xl p-8 space-y-3 shadow-sm">
            {/* Size 2: text-2xl */}
            <span className="font-display text-2xl text-[#141413] font-normal">01</span>
            <h3 className="font-display text-sm font-normal text-[#141413]">Monolithic Silence</h3>
            <p className="text-sm text-[#5A5650] leading-relaxed font-light">
              By uncluttering sightlines and emphasizing monumental volumes of stone and wood, we create residences that act as serene sanctuaries from urban noise.
            </p>
          </div>

          <div className="gsap-about-card bg-[#FFFFFF] border border-[#E5DFD3] rounded-4xl p-8 space-y-3 shadow-sm">
            {/* Size 2: text-2xl */}
            <span className="font-display text-2xl text-[#141413] font-normal">02</span>
            <h3 className="font-display text-sm font-normal text-[#141413]">Tactile Truth</h3>
            <p className="text-sm text-[#5A5650] leading-relaxed font-light">
              No artificial veneers. We celebrate the raw weight of Roman travertine, the open grain of fumed European oak, and hand-applied lime plaster.
            </p>
          </div>

          <div className="gsap-about-card bg-[#FFFFFF] border border-[#E5DFD3] rounded-4xl p-8 space-y-3 shadow-sm">
            {/* Size 2: text-2xl */}
            <span className="font-display text-2xl text-[#141413] font-normal">03</span>
            <h3 className="font-display text-sm font-normal text-[#141413]">Biophilic Light</h3>
            <p className="text-sm text-[#5A5650] leading-relaxed font-light">
              We orchestrate natural daylight across every season, carving deep shadow reveals and gentle evening reflections that shift dynamically.
            </p>
          </div>
        </div>
      </div>

      {/* 4. Leadership */}
      <div className="space-y-8">
        {/* Size 3: text-5xl */}
        <h2 className="heading-section text-5xl font-normal text-[#141413]">
          Founding Principals
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, idx) => (
            <div key={idx} className="space-y-3 group">
              <div className="relative rounded-3xl overflow-hidden aspect-[3/4] border border-[#E5DFD3] img-zoom-wrapper">
                <img
                  src={member.image}
                  srcSet={unsplashSrcSet(member.image)}
                  sizes="(max-width: 640px) 50vw, 25vw"
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-[#141413]/80 backdrop-blur-md text-[#FAF8F5] text-sm font-light px-2.5 py-1 rounded-full">
                  {member.location}
                </div>
              </div>

              <div>
                <h3 className="font-display text-sm font-normal text-[#141413]">
                  {member.name}
                </h3>
                <p className="text-sm text-[#5A5650] font-light mt-0.5">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. International Ateliers */}
      <div className="space-y-8">
        {/* Size 3: text-5xl */}
        <h2 className="heading-section text-5xl font-normal text-[#141413]">
          Our Ateliers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {studioOffices.map((office, idx) => (
            <div
              key={idx}
              className="bg-[#FFFFFF] border border-[#E5DFD3] rounded-3xl p-6 space-y-3 shadow-sm"
            >
              <div className="flex justify-between items-center">
                {/* Size 2: text-2xl */}
                <h3 className="font-display text-2xl font-normal text-[#141413]">{office.city}</h3>
                <span className="text-sm font-mono text-[#5A5650] font-light">{office.timezone}</span>
              </div>
              <p className="text-sm text-[#5A5650] leading-relaxed font-light">{office.address}</p>
              <div className="pt-2 border-t border-[#E5DFD3] text-sm text-[#5A5650] space-y-1 font-light">
                <p><strong className="text-[#141413] font-normal">Tel:</strong> {office.tel}</p>
                <p><strong className="text-[#141413] font-normal">Desk:</strong> {office.email}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

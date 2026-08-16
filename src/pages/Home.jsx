import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { projectsData } from '../data/projects';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { unsplashSrcSet } from '../utils/image';

export default function Home({
  setActivePage,
  setSelectedProject,
  openConsultation
}) {
  const [activeBeforeAfter, setActiveBeforeAfter] = useState('camellias');
  const [stats, setStats] = useState({ products: 0, projects: 0, patrons: 0 });
  const [collectionIndex, setCollectionIndex] = useState(0);

  const containerRef = useRef(null);
  const statsRef = useRef(null);
  const heroImgRef = useRef(null);
  const carouselRef = useRef(null);

  const beforeAfterOptions = {
    camellias: {
      title: "The Camellias Sky Penthouse — 9,800 sq. ft. Duplex",
      before: projectsData[0].beforeImage,
      after: projectsData[0].afterImage,
      beforeLabel: "Pre-Renovation: Raw Concrete & Voids",
      afterLabel: "Atelier Élysée: Honed Travertine & Smoked Oak"
    },
    lutyens: {
      title: "The Lutyens' Bungalow Estate — New Delhi",
      before: projectsData[1].beforeImage,
      after: projectsData[1].afterImage,
      beforeLabel: "Historical Dilapidation & Damp Plaster",
      afterLabel: "Atelier Élysée: Restored Marmorino & Arches"
    }
  };

  // 6 Curated Collection Cards
  const collectionProjects = [
    {
      id: "mondrian",
      name: "Mondrian",
      category: "Living System",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
      heightClass: "aspect-[4/3]",
      projectRef: projectsData[0]
    },
    {
      id: "nirnia-kitchen",
      name: "Nirnia",
      category: "Architectural Kitchen",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
      heightClass: "aspect-[4/3] md:aspect-[3/4]",
      projectRef: projectsData[1]
    },
    {
      id: "artex",
      name: "Artex",
      category: "Double-Height Gallery",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
      heightClass: "aspect-[4/3]",
      projectRef: projectsData[2]
    },
    {
      id: "brera",
      name: "Brera",
      category: "Lounge Salon",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85",
      heightClass: "aspect-[4/3] md:aspect-[3/4]",
      projectRef: projectsData[3]
    },
    {
      id: "alea-pro",
      name: "Alea Pro",
      category: "Monolithic Marble Island",
      image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1000&q=85",
      heightClass: "aspect-[4/3]",
      projectRef: projectsData[4]
    },
    {
      id: "nirnia-lounge",
      name: "Nirnia",
      category: "Private Library",
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
      heightClass: "aspect-[4/3] md:aspect-[3/4]",
      projectRef: projectsData[5]
    }
  ];

  // GSAP ScrollTrigger & Numeric Count-up Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero Image Smooth Scale-In
      if (heroImgRef.current) {
        gsap.fromTo(
          heroImgRef.current,
          { scale: 1.06, opacity: 0.85 },
          { scale: 1, opacity: 1, duration: 1.6, ease: "power2.out" }
        );
      }

      // 2. Animated Stats Counters
      if (statsRef.current) {
        ScrollTrigger.create({
          trigger: statsRef.current,
          start: "top 88%",
          onEnter: () => {
            const proxy = { prod: 0, proj: 0, patr: 0 };
            gsap.to(proxy, {
              prod: 500,
              proj: 20,
              patr: 50,
              duration: 2.2,
              ease: "power3.out",
              onUpdate: () => {
                setStats({
                  products: Math.round(proxy.prod),
                  projects: Math.round(proxy.proj),
                  patrons: Math.round(proxy.patr)
                });
              }
            });
          },
          once: true
        });
      }

      // 3. Staggered Bento Cards Reveal
      gsap.fromTo(
        ".gsap-bento-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".gsap-bento-grid",
            start: "top 82%",
            once: true
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || !el.children.length) return;
    const firstItem = el.children[0];
    const gap = parseFloat(getComputedStyle(el).columnGap || getComputedStyle(el).gap) || 0;
    const itemWidth = firstItem.getBoundingClientRect().width + gap;
    if (!itemWidth) return;
    const index = Math.round(el.scrollLeft / itemWidth);
    setCollectionIndex(Math.min(Math.max(index, 0), collectionProjects.length - 1));
  };

  return (
    <div ref={containerRef} className="space-y-20 sm:space-y-28 md:space-y-32">
      {/* 1. HERO SECTION: MONUMENTAL, PROMINENT ARCHITECTURAL CANVAS */}
      <section className="pt-[calc(1rem_+_env(safe-area-inset-top))] sm:pt-24 md:pt-28 px-4 sm:px-6 md:px-10 max-w-[1440px] mx-auto">
        <div className="relative rounded-3xl sm:rounded-4xl md:rounded-[40px] overflow-hidden h-[88svh] sm:h-[82vh] md:h-[88vh] min-h-[500px] max-h-[920px] w-full shadow-2xl border border-[#E5DFD3] group">
          {/* Main Hero Architectural Image */}
          <img
            ref={heroImgRef}
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2600&q=92"
            srcSet={unsplashSrcSet("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2600&q=92")}
            sizes="(max-width: 1440px) 100vw, 1440px"
            alt="The Camellias Sky Penthouse — Atelier Élysée"
            fetchpriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-1000 ease-out"
          />

          {/* Subtle soft bottom shadow */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />

          {/* Mobile Headline Overlay */}
          <div className="absolute inset-x-0 bottom-0 p-6 z-10 md:hidden">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C5A880] font-light block">
              Atelier Élysée
            </span>
            <h1 className="font-display text-3xl font-normal text-[#FAF8F5] leading-[1.08] mt-2 max-w-sm">
              Contemporary Haute Interior Architecture
            </h1>
          </div>

          {/* Floating Action: Explore Selected Works (Desktop) */}
          <div className="absolute bottom-6 sm:bottom-10 right-6 sm:right-10 z-10 hidden md:block">
            <button
              onClick={() => {
                setActivePage('portfolio');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group bg-[#FAF8F5]/95 hover:bg-white text-[#141413] backdrop-blur-md transition-all duration-300 text-sm font-normal py-3 px-6 sm:px-7 rounded-full inline-flex items-center space-x-3 cursor-pointer shadow-2xl hover:shadow-[0_16px_36px_rgba(0,0,0,0.25)] hover:scale-[1.03] border border-white/90 select-none active:scale-95"
            >
              <span>Explore Selected Works</span>
              <span className="w-7 h-7 rounded-full bg-[#141413] text-[#FAF8F5] flex items-center justify-center group-hover:bg-[#9E7D53] group-hover:rotate-45 transition-all duration-300">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. ASYMMETRIC BENTO: "MODERN MINIMALIST" & "GALLERY OF ELEGANCE" */}
      <section className="px-4 sm:px-8 md:px-12 max-w-7xl mx-auto">
        <div className="gsap-bento-grid grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-stretch">
          {/* Left Large Photo with Non-Overflowing Cutout White Badge */}
          <div className="gsap-bento-card lg:col-span-8 relative rounded-3xl sm:rounded-4xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] border border-[#E5DFD3] shadow-lg group img-zoom-wrapper">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85"
              srcSet={unsplashSrcSet("https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85")}
              sizes="(max-width: 1024px) 100vw, 66vw"
              alt="Living Room Salon"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            {/* Cutout White Card */}
            <div className="absolute bottom-0 left-0 bg-[#FAF8F5] p-5 sm:p-8 rounded-tr-3xl border-t border-r border-[#E5DFD3] max-w-[280px] sm:max-w-sm space-y-1.5 sm:space-y-2">
              <span className="px-3 py-0.5 sm:py-1 rounded-full bg-[#EAE3D9] text-[#141413] text-xs sm:text-sm font-light tracking-wide inline-block">
                Georgeus Interior
              </span>
              {/* Size 2: text-2xl */}
              <h2 className="font-display text-xl sm:text-2xl font-normal text-[#141413] leading-tight">
                Modern <br />
                Minimalist
              </h2>
            </div>
          </div>

          {/* Right Stacked Cards */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-5 sm:gap-6">
            {/* Top Beige Card */}
            <div className="gsap-bento-card bg-[#F4EFEA] p-6 sm:p-8 rounded-3xl sm:rounded-4xl border border-[#E5DFD3] space-y-3 flex-1 flex flex-col justify-center">
              <span className="px-3.5 py-1 rounded-full bg-white text-[#141413] text-sm font-light tracking-wide inline-block self-start border border-[#E5DFD3]">
                Aesthetic
              </span>
              <p className="text-sm text-[#5A5650] font-light">
                Aesthetic furniture where every piece tells a story of style
              </p>
              {/* Size 2: text-2xl */}
              <h2 className="font-display text-xl sm:text-2xl font-normal text-[#141413] leading-tight">
                Into a gallery <br />
                of elegance
              </h2>
            </div>

            {/* Bottom Image Card with Direct Circle Arrow */}
            <div className="gsap-bento-card relative rounded-3xl sm:rounded-4xl overflow-hidden aspect-[16/10] sm:aspect-[16/11] border border-[#E5DFD3] group img-zoom-wrapper flex-1">
              <img
                src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=85"
                srcSet={unsplashSrcSet("https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=85")}
                sizes="(max-width: 1024px) 50vw, 33vw"
                alt="Outdoor Armchair Living"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3.5 py-1 rounded-full bg-[#141413]/70 backdrop-blur-md text-[#FAF8F5] text-sm font-light tracking-wide inline-block">
                  Best Furniture
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <p className="text-sm font-light text-white max-w-[170px] sm:max-w-[180px] drop-shadow-sm">
                  Indulge in the artistry of everyday living
                </p>
                <button
                  onClick={() => {
                    setActivePage('portfolio');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="btn-circle-arrow"
                  aria-label="View Projects"
                >
                  <ArrowUpRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STATS BAR: 2x2 GRID ON MOBILE, 4-COLUMN ON DESKTOP */}
      <section ref={statsRef} className="px-4 sm:px-8 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 py-8 border-y border-[#E5DFD3]">
          <div className="border-r border-b md:border-b-0 border-[#E5DFD3]/60 pb-4 md:pb-0 pr-4">
            {/* Size 2: text-2xl */}
            <p className="font-display text-2xl font-normal text-[#141413] tabular-nums">{stats.products}+</p>
            <p className="text-sm text-[#5A5650] font-light mt-1">Products & Slabs</p>
          </div>
          <div className="border-b md:border-b-0 md:border-r border-[#E5DFD3]/60 pb-4 md:pb-0 pl-2 md:pl-0 pr-4">
            <p className="font-display text-2xl font-normal text-[#141413] tabular-nums">{stats.projects}+</p>
            <p className="text-sm text-[#5A5650] font-light mt-1">Projects Completed</p>
          </div>
          <div className="border-r border-[#E5DFD3]/60 pr-4 pt-2 md:pt-0">
            <p className="font-display text-2xl font-normal text-[#141413] tabular-nums">{stats.patrons}+</p>
            <p className="text-sm text-[#5A5650] font-light mt-1">Satisfied Patrons</p>
          </div>
          <div className="pl-2 md:pl-0 pt-2 md:pt-0">
            <p className="font-display text-2xl font-normal text-[#141413]">1<sup>st</sup></p>
            <p className="text-sm text-[#5A5650] font-light mt-1">Top 1 in Delhi NCR</p>
          </div>
        </div>
      </section>

      {/* 4. "MODERN STYLE TIMELESS CHARM" */}
      <section className="px-4 sm:px-8 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          {/* Left Large Photo */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl sm:rounded-4xl overflow-hidden aspect-[4/3] border border-[#E5DFD3] shadow-xl img-zoom-wrapper">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85"
                srcSet={unsplashSrcSet("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85")}
                sizes="(max-width: 1024px) 100vw, 50vw"
                alt="Contemporary Living Room Suite"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm uppercase tracking-widest text-[#5A5650] font-light">
              Elegance • Timeless
            </p>
            {/* Size 3: text-5xl */}
            <h2 className="heading-section text-4xl sm:text-5xl font-normal text-[#141413]">
              Modern Style <br />
              Timeless Charm
            </h2>
            <p className="text-sm text-[#5A5650] font-light leading-relaxed max-w-lg">
              Discover Élysée's 2026 preview, featuring bespoke sofas, chairs, and armchairs embodying diverse lifestyle concepts, alongside striking marble tables, coffee tables, and sideboards.
            </p>
            <div>
              <button
                onClick={() => {
                  setActivePage('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-pill-dark text-sm font-normal cursor-pointer"
              >
                <span>About Us</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. "EXPLORE OUR PROUDLY COLLECTION" (SWIPEABLE SNAP CAROUSEL ON MOBILE, 3-COL MASONRY ON DESKTOP) */}
      <section className="px-4 sm:px-8 md:px-12 max-w-7xl mx-auto space-y-8 sm:space-y-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
          <div>
            {/* Size 3: text-5xl */}
            <h2 className="heading-section text-4xl sm:text-5xl font-normal text-[#141413]">
              Explore Our Proudly <br />
              Collection
            </h2>
          </div>
          <div className="max-w-xs space-y-3 sm:text-right">
            <button
              onClick={() => {
                setActivePage('portfolio');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="btn-pill-dark text-sm font-normal cursor-pointer"
            >
              <span>View More</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <p className="text-sm text-[#5A5650] font-light leading-relaxed hidden sm:block">
              Élysée will showcase its vision of contemporary architecture, interior design trends, and innovative living at Salone del Mobile.Milano 2026.
            </p>
          </div>
        </div>

        {/* Mobile Swipeable Snap Carousel + Desktop Masonry Grid */}
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="flex md:grid md:grid-cols-3 overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-8 pb-4 no-scrollbar"
        >
          {collectionProjects.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                setSelectedProject(item.projectRef);
                setActivePage('project-detail');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`min-w-[85vw] sm:min-w-[45vw] md:min-w-0 snap-center relative rounded-3xl sm:rounded-4xl overflow-hidden ${item.heightClass} border border-[#E5DFD3] shadow-md group cursor-pointer img-zoom-wrapper flex-shrink-0`}
            >
              <img
                src={item.image}
                srcSet={unsplashSrcSet(item.image)}
                sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 33vw"
                alt={item.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              {/* Bottom Card Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent flex items-end justify-between p-6">
                <div>
                  <span className="text-sm uppercase tracking-wider text-[#C5A880] font-light block">
                    {item.category}
                  </span>
                  {/* Size 2: text-2xl */}
                  <h3 className="font-display text-2xl font-normal text-[#FAF8F5] drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)]">
                    {item.name}
                  </h3>
                </div>

                <div className="btn-circle-arrow">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel Indicator Dots */}
        <div className="flex md:hidden justify-center items-center space-x-1.5 pt-2">
          {collectionProjects.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                collectionIndex === i ? 'w-6 bg-[#141413]' : 'w-1.5 bg-[#D6D0C4]'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 6. INTERACTIVE BEFORE & AFTER TRANSFORMATION SLIDER */}
      <section className="px-4 sm:px-8 md:px-12 max-w-7xl mx-auto space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="px-3.5 py-1 rounded-full bg-[#EAE3D9] text-[#141413] text-sm font-light tracking-wide inline-block">
            Architectural Metamorphosis
          </span>
          {/* Size 3: text-5xl */}
          <h2 className="heading-section text-3xl sm:text-5xl font-normal text-[#141413]">
            From Raw Concrete to Finished Masterpiece
          </h2>
          <p className="text-sm text-[#5A5650] font-light">
            Drag the handle below to compare pre-construction voids against completed luxury spaces.
          </p>

          <div className="inline-flex p-1 bg-[#F2EFE9] rounded-full mt-2">
            <button
              onClick={() => setActiveBeforeAfter('camellias')}
              className={`px-4 py-1.5 rounded-full text-sm font-light transition-all cursor-pointer select-none ${
                activeBeforeAfter === 'camellias' ? 'bg-[#141413] text-[#FAF8F5] font-normal' : 'text-[#5A5650]'
              }`}
            >
              The Camellias Penthouse
            </button>
            <button
              onClick={() => setActiveBeforeAfter('lutyens')}
              className={`px-4 py-1.5 rounded-full text-sm font-light transition-all cursor-pointer select-none ${
                activeBeforeAfter === 'lutyens' ? 'bg-[#141413] text-[#FAF8F5] font-normal' : 'text-[#5A5650]'
              }`}
            >
              Lutyens' Delhi Bungalow
            </button>
          </div>
        </div>

        <BeforeAfterSlider
          beforeImage={beforeAfterOptions[activeBeforeAfter].before}
          afterImage={beforeAfterOptions[activeBeforeAfter].after}
          beforeLabel={beforeAfterOptions[activeBeforeAfter].beforeLabel}
          afterLabel={beforeAfterOptions[activeBeforeAfter].afterLabel}
          aspectRatio="aspect-[4/3] sm:aspect-[16/9]"
        />
      </section>
    </div>
  );
}

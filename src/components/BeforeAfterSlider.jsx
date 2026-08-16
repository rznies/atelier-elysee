import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MoveHorizontal, Sparkles, Layers } from 'lucide-react';
import { unsplashSrcSet } from '../utils/image';

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Raw Structural Shell / Pre-Renovation",
  afterLabel = "Completed Atelier Élysée Masterpiece",
  aspectRatio = "aspect-[4/3] sm:aspect-[16/9]"
}) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  }, []);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  useEffect(() => {
    const onMouseMove = (e) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    };

    const onTouchMove = (e) => {
      if (!isDragging || !e.touches[0]) return;
      handleMove(e.touches[0].clientX);
    };

    const onMouseUpGlobal = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUpGlobal);
      window.addEventListener('touchmove', onTouchMove, { passive: true });
      window.addEventListener('touchend', onMouseUpGlobal);
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUpGlobal);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onMouseUpGlobal);
    };
  }, [isDragging, handleMove]);

  return (
    <div className="relative select-none overflow-hidden rounded-3xl border border-[#E5DFD3] shadow-xl group">
      <div
        ref={containerRef}
        className={`relative w-full ${aspectRatio} overflow-hidden cursor-ew-resize touch-pan-y`}
        onClick={(e) => handleMove(e.clientX)}
        onTouchStart={handleMouseDown}
      >
        {/* AFTER IMAGE (Underneath, Full Width) */}
        <img
          src={afterImage}
          srcSet={unsplashSrcSet(afterImage)}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 66vw"
          alt="After Transformation"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        />

        {/* AFTER LABEL BADGE - Size 1: text-sm */}
        <div className="absolute top-3 sm:top-4 right-3 sm:right-4 z-10 pointer-events-none">
          <span className="px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-[#141413]/85 backdrop-blur-md border border-[#C5A880]/60 text-[#FAF8F5] text-xs sm:text-sm font-light tracking-wider uppercase flex items-center space-x-1.5 shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            <span className="hidden sm:inline">{afterLabel}</span>
            <span className="sm:hidden">After</span>
          </span>
        </div>

        {/* BEFORE IMAGE (Clipped on top) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={beforeImage}
            srcSet={unsplashSrcSet(beforeImage)}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 66vw"
            alt="Before Renovation"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover select-none"
            style={{
              width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%',
              maxWidth: 'none'
            }}
          />

          {/* BEFORE LABEL BADGE - Size 1: text-sm */}
          <div className="absolute top-3 sm:top-4 left-3 sm:left-4 z-10 pointer-events-none">
            <span className="px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-[#141413]/80 backdrop-blur-md border border-white/20 text-[#FAF8F5] text-xs sm:text-sm font-light tracking-wider uppercase flex items-center space-x-1.5 shadow-lg">
              <Layers className="w-3.5 h-3.5 text-[#A09A90]" />
              <span className="hidden sm:inline">{beforeLabel}</span>
              <span className="sm:hidden">Before</span>
            </span>
          </div>
        </div>

        {/* DRAGGABLE DIVIDER LINE & HANDLE */}
        <div
          className="absolute top-0 bottom-0 z-20 pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Vertical Golden Line */}
          <div className="absolute top-0 bottom-0 -left-[1px] w-[2px] bg-[#FAF8F5] shadow-[0_0_12px_rgba(0,0,0,0.6)]" />

          {/* Golden Center Drag Knob (48px for thumb comfort) */}
          <div
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
            className="pointer-events-auto absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#141413] border-2 border-[#C5A880] text-[#FAF8F5] flex items-center justify-center shadow-2xl cursor-grab active:cursor-grabbing hover:scale-110 active:scale-95 transition-transform duration-150 select-none"
            style={{ touchAction: 'none' }}
          >
            <MoveHorizontal className="w-5 h-5 text-[#C5A880]" />
          </div>
        </div>

        {/* Quick Click Preset Controls */}
        <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-1.5 sm:space-x-2 bg-[#141413]/85 backdrop-blur-md px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border border-white/10 text-xs sm:text-sm">
          <button
            onClick={(e) => { e.stopPropagation(); setSliderPosition(0); }}
            className={`px-2.5 py-1 rounded-full text-xs uppercase tracking-wider font-light cursor-pointer select-none transition-colors ${
              sliderPosition === 0 ? 'bg-[#C5A880] text-[#141413] font-normal' : 'text-[#FAF8F5]/80 hover:text-white'
            }`}
          >
            After
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setSliderPosition(50); }}
            className={`px-2.5 py-1 rounded-full text-xs uppercase tracking-wider font-light cursor-pointer select-none transition-colors ${
              sliderPosition === 50 ? 'bg-[#C5A880] text-[#141413] font-normal' : 'text-[#FAF8F5]/80 hover:text-white'
            }`}
          >
            50 / 50
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setSliderPosition(100); }}
            className={`px-2.5 py-1 rounded-full text-xs uppercase tracking-wider font-light cursor-pointer select-none transition-colors ${
              sliderPosition === 100 ? 'bg-[#C5A880] text-[#141413] font-normal' : 'text-[#FAF8F5]/80 hover:text-white'
            }`}
          >
            Before
          </button>
        </div>
      </div>
    </div>
  );
}

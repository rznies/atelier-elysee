import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import useLockBody from '../hooks/useLockBody';
import { unsplashSrcSet } from '../utils/image';

export default function LightboxModal({ images, activeIndex, isOpen, onClose, setActiveIndex }) {
  useLockBody(isOpen);

  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, images.length, onClose, setActiveIndex]);

  if (!isOpen || !images || images.length === 0) return null;

  const currentImage = images[activeIndex] || images[0];

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const handlePointerDown = (e) => {
    touchStartX.current = e.clientX;
    touchStartY.current = e.clientY;
  };

  const handlePointerUp = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.clientX - touchStartX.current;
    const dy = e.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        setActiveIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
      } else {
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
      }
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8 animate-fade-in"
      style={{ paddingTop: 'max(env(safe-area-inset-top), 1rem)', paddingBottom: 'max(env(safe-area-inset-bottom), 1rem)' }}
    >
      {/* Top Header - Size 1: text-sm */}
      <div className="flex justify-between items-center text-white/80 z-10">
        <span className="text-sm uppercase tracking-[0.2em] font-mono text-[#C5A880] font-light">
          Plate {activeIndex + 1} of {images.length}
        </span>
        <button
          onClick={onClose}
          className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          aria-label="Close Lightbox"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Image View */}
      <div
        className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
        style={{ touchAction: 'pan-y' }}
        onClick={(e) => e.stopPropagation()}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <img
          key={activeIndex}
          src={currentImage.url}
          srcSet={unsplashSrcSet(currentImage.url)}
          sizes="(max-width: 1024px) 100vw, 80vw"
          alt={currentImage.caption || "Project Image"}
          decoding="async"
          className="max-h-[80vh] max-w-full object-contain rounded-lg shadow-2xl animate-fade-in"
        />

        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          className="absolute left-4 p-3 rounded-full bg-black/60 hover:bg-[#C5A880] text-white hover:text-[#141413] transition-all cursor-pointer shadow-lg backdrop-blur-sm hidden md:flex"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-4 p-3 rounded-full bg-black/60 hover:bg-[#C5A880] text-white hover:text-[#141413] transition-all cursor-pointer shadow-lg backdrop-blur-sm hidden md:flex"
          aria-label="Next image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Dots Indicator */}
      <div className="flex md:hidden justify-center items-center space-x-1.5 my-3 z-10" onClick={(e) => e.stopPropagation()}>
        {images.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === activeIndex ? 'w-6 bg-[#C5A880]' : 'w-1.5 bg-white/30'
            }`}
          />
        ))}
      </div>

      {/* Caption at Bottom - Size 1: text-sm */}
      <div className="text-center max-w-3xl mx-auto z-10" onClick={(e) => e.stopPropagation()}>
        <p className="text-sm text-white/90 font-light tracking-wide bg-black/40 px-6 py-2 rounded-full backdrop-blur-sm inline-block">
          {currentImage.caption}
        </p>
      </div>
    </div>
  );
}

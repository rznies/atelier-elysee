import React, { useState } from 'react';
import { X, MapPin, Sparkles, Check, Layers } from 'lucide-react';

export default function MaterialModal({ material, isOpen, onClose }) {
  const [requestedSample, setRequestedSample] = useState(false);

  if (!isOpen || !material) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-[#FAF8F5] border border-[#E5DFD3] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#F4EFEA] text-[#141413] hover:bg-[#EAE3D9] transition-colors cursor-pointer"
          aria-label="Close material modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-6">
          <div className="flex items-center space-x-2 text-sm uppercase tracking-widest text-[#9E7D53] font-light">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Materiality Dossier</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            <div className="relative rounded-2xl overflow-hidden aspect-square border border-[#E5DFD3] shadow-inner group">
              <img
                src={material.textureUrl}
                alt={material.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-3 left-3 bg-[#141413]/80 backdrop-blur-md text-[#FAF8F5] text-sm uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center space-x-1 font-light">
                <MapPin className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>{material.origin}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-sm uppercase tracking-[0.2em] text-[#5A5650] font-light">{material.category}</span>
                {/* Size 2: text-2xl */}
                <h3 className="font-serif text-2xl text-[#141413] mt-0.5 font-normal">{material.name}</h3>
              </div>

              <p className="text-sm text-[#5A5650] leading-relaxed font-light">
                {material.description}
              </p>

              <div className="p-3.5 bg-[#F4EFEA] rounded-xl border border-[#E5DFD3]">
                <p className="text-sm uppercase tracking-wider text-[#9E7D53] font-light flex items-center space-x-1">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Tactile Quality & Acoustic Resonance</span>
                </p>
                <p className="text-sm text-[#5A5650] mt-1 font-light italic">
                  "{material.tactileNote}"
                </p>
              </div>

              {requestedSample ? (
                <div className="p-3 bg-[#141413] text-[#C5A880] rounded-xl text-sm flex items-center space-x-2 font-normal">
                  <Check className="w-4 h-4" />
                  <span>Physical Specimen Box requested for your design audit.</span>
                </div>
              ) : (
                <button
                  onClick={() => setRequestedSample(true)}
                  className="w-full py-3 bg-[#141413] hover:bg-[#2A2926] text-[#FAF8F5] rounded-xl text-sm uppercase tracking-[0.15em] font-normal transition-colors cursor-pointer"
                >
                  Request Quarry Swatch Specimen
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { journalArticles } from '../data/journal';
import useLockBody from '../hooks/useLockBody';
import { unsplashSrcSet } from '../utils/image';

export default function Journal({ openConsultation }) {
  const [selectedArticle, setSelectedArticle] = useState(null);

  useLockBody(!!selectedArticle);

  const leadArticle = journalArticles[0];
  const otherArticles = journalArticles.slice(1);

  return (
    <div className="pt-32 pb-24 space-y-24 max-w-7xl mx-auto px-6 md:px-12">
      {/* 1. Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="px-3.5 py-1 rounded-full bg-[#EAE3D9] text-[#141413] text-sm font-light tracking-wide inline-block">
          News & Dispatches
        </span>
        {/* Size 3: text-5xl */}
        <h1 className="heading-hero text-5xl font-normal text-[#141413]">
          Essays on Materiality, Light & Modern Living
        </h1>
        <p className="text-sm text-[#5A5650] font-light leading-relaxed">
          Critical dispatches from our principals on quarry sourcing in Tuscany, acoustic warmth in double-height volumes, and modern Italian joinery.
        </p>
      </div>

      {/* 2. Featured Lead Article */}
      {leadArticle && (
        <div
          onClick={() => setSelectedArticle(leadArticle)}
          className="bg-[#FFFFFF] border border-[#E5DFD3] hover:border-[#141413] rounded-4xl overflow-hidden shadow-lg transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 cursor-pointer group"
        >
          <div className="lg:col-span-7 aspect-[16/10] overflow-hidden img-zoom-wrapper">
            <img
              src={leadArticle.image}
              srcSet={unsplashSrcSet(leadArticle.image)}
              sizes="(max-width: 1024px) 100vw, 58vw"
              alt={leadArticle.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-sm text-[#5A5650] font-mono font-light">
                <span className="text-[#141413] font-normal uppercase">{leadArticle.category}</span>
                <span>•</span>
                <span>{leadArticle.date}</span>
                <span>•</span>
                <span>{leadArticle.readTime}</span>
              </div>

              {/* Size 2: text-2xl */}
              <h2 className="font-display text-2xl font-normal text-[#141413] leading-tight">
                {leadArticle.title}
              </h2>

              <p className="text-sm text-[#5A5650] font-light leading-relaxed">
                {leadArticle.excerpt}
              </p>
            </div>

            <div className="pt-6 border-t border-[#E5DFD3] flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-[#141413]">{leadArticle.author}</p>
                <p className="text-sm text-[#5A5650] font-light">{leadArticle.authorRole}</p>
              </div>
              <span className="text-sm font-normal text-[#141413] flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                <span>Read Essay</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 3. Articles Grid */}
      <div className="space-y-8">
        {/* Size 2: text-2xl */}
        <h2 className="heading-section text-2xl font-normal text-[#141413]">
          Recent Articles & Notes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {otherArticles.map((article) => (
            <div
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              className="bg-[#FFFFFF] border border-[#E5DFD3] hover:border-[#141413] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              <div className="space-y-4">
                <div className="aspect-[16/10] overflow-hidden img-zoom-wrapper">
                  <img
                    src={article.image}
                    srcSet={unsplashSrcSet(article.image)}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    alt={article.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-6 space-y-2">
                  <div className="flex items-center space-x-2 text-sm text-[#5A5650] font-mono font-light">
                    <span className="text-[#141413] uppercase font-normal">{article.category}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-display text-sm font-normal text-[#141413] leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#5A5650] line-clamp-2 font-light leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-4 border-t border-[#E5DFD3] mt-4 flex items-center justify-between text-sm">
                <span className="text-[#5A5650] font-light">{article.author}</span>
                <span className="font-normal text-[#141413] flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                  <span>Read</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Reading Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-6 animate-fade-in">
          <div
            className="bg-[#FAF8F5] border border-[#E5DFD3] rounded-t-3xl sm:rounded-4xl max-w-3xl w-full p-6 sm:p-12 shadow-2xl relative max-h-[88dvh] overflow-y-auto"
            style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 1.5rem)' }}
          >
            <div className="sm:hidden w-10 h-1 rounded-full bg-[#E5DFD3] mx-auto mb-4" />
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-6 right-6 p-2.5 rounded-full bg-[#F4EFEA] text-[#141413] hover:bg-[#EAE3D9] transition-colors cursor-pointer"
              aria-label="Close article"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div className="flex items-center space-x-3 text-sm text-[#5A5650] font-mono font-light">
                <span className="text-[#141413] uppercase font-normal">{selectedArticle.category}</span>
                <span>•</span>
                <span>{selectedArticle.date}</span>
              </div>

              {/* Size 2: text-2xl */}
              <h2 className="heading-section text-2xl font-normal text-[#141413]">
                {selectedArticle.title}
              </h2>

              <div className="rounded-3xl overflow-hidden aspect-[16/9] border border-[#E5DFD3]">
                <img
                  src={selectedArticle.image}
                  srcSet={unsplashSrcSet(selectedArticle.image)}
                  sizes="(max-width: 640px) 100vw, 768px"
                  alt={selectedArticle.title}
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-sm text-[#5A5650] font-light leading-relaxed space-y-4">
                <p className="font-display text-sm text-[#141413] font-normal italic">
                  "{selectedArticle.excerpt}"
                </p>
                <p>
                  In the realm of haute spatial architecture, every surface is an acoustic and optical dialogue. When we strip away excessive ornamentation, what remains must possess absolute honesty. Stone carries the weight of geological centuries; timber holds the organic memory of the forest; light weaves them into a living sanctuary.
                </p>
              </div>

              <div className="pt-6 border-t border-[#E5DFD3] flex justify-between items-center">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-6 py-2.5 bg-[#F4EFEA] text-[#141413] rounded-full text-sm font-normal cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setSelectedArticle(null);
                    openConsultation();
                  }}
                  className="btn-pill-dark text-sm font-normal cursor-pointer"
                >
                  Discuss a Project
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

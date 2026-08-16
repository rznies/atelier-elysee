import React from 'react';
import { ArrowLeft, ArrowUpRight, MapPin, Maximize2, ChevronRight } from 'lucide-react';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { projectsData } from '../data/projects';
import { unsplashSrcSet } from '../utils/image';

export default function ProjectDetail({
  project,
  setActivePage,
  setSelectedProject,
  openConsultation,
  openLightbox
}) {
  if (!project) {
    return (
      <div className="pt-40 pb-20 text-center space-y-4">
        <p className="text-2xl font-display font-normal">Project not found.</p>
        <button
          onClick={() => setActivePage('portfolio')}
          className="btn-pill-dark text-sm font-normal"
        >
          Back to Projects
        </button>
      </div>
    );
  }

  const currentIndex = projectsData.findIndex((p) => p.id === project.id);
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  return (
    <div className="pt-28 pb-24 space-y-16 max-w-7xl mx-auto px-6 md:px-12">
      {/* Back Link */}
      <div className="flex justify-between items-center pb-4 border-b border-[#E5DFD3]">
        <button
          onClick={() => {
            setActivePage('portfolio');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center space-x-2 text-sm font-normal text-[#5A5650] hover:text-[#141413] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </button>

        <span className="text-sm font-mono text-[#68645E] font-light">
          {currentIndex + 1} / {projectsData.length}
        </span>
      </div>

      {/* Header */}
      <div className="space-y-6">
        <div className="flex items-center space-x-3 text-sm font-light text-[#5A5650]">
          <span className="px-3 py-1 bg-[#F4EFEA] rounded-full text-[#141413] font-normal">{project.category}</span>
          <span>•</span>
          <span className="flex items-center space-x-1">
            <MapPin className="w-3.5 h-3.5 text-[#9E7D53]" />
            <span>{project.location}</span>
          </span>
          <span>•</span>
          <span>{project.year}</span>
        </div>

        {/* Size 3: text-5xl */}
        <h1 className="heading-hero text-5xl font-normal text-[#141413]">
          {project.title}
        </h1>

        <p className="text-sm text-[#5A5650] font-light max-w-3xl leading-relaxed">
          {project.overview}
        </p>

        {/* Key Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-[#FFFFFF] border border-[#E5DFD3] rounded-3xl shadow-sm">
          <div>
            <span className="text-sm uppercase font-light text-[#5A5650] block">Gross Floor Area</span>
            {/* Size 2: text-2xl */}
            <span className="font-display text-2xl text-[#141413] font-normal">{project.area}</span>
          </div>
          <div>
            <span className="text-sm uppercase font-light text-[#5A5650] block">Timeline</span>
            <span className="font-display text-2xl text-[#141413] font-normal">{project.timeline}</span>
          </div>
          <div>
            <span className="text-sm uppercase font-light text-[#5A5650] block">Investment</span>
            <span className="font-display text-2xl text-[#141413] font-normal">{project.budget}</span>
          </div>
          <div>
            <span className="text-sm uppercase font-light text-[#5A5650] block">Scope</span>
            <span className="font-display text-2xl text-[#141413] font-normal">Full Architecture</span>
          </div>
        </div>
      </div>

      {/* Hero Showcase Image */}
      <div className="relative rounded-4xl sm:rounded-5xl overflow-hidden shadow-2xl border border-[#E5DFD3] aspect-[4/3] md:aspect-[16/9] group">
        <img
          src={project.heroImage}
          srcSet={unsplashSrcSet(project.heroImage)}
          sizes="(max-width: 1440px) 100vw, 1440px"
          alt={project.title}
          fetchpriority="high"
          decoding="async"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end justify-between p-6 sm:p-10">
          <p className="text-sm text-white/90 font-light max-w-xl">
            {project.gallery[0]?.caption || project.tagline}
          </p>
          <button
            onClick={() => openLightbox(project.gallery, 0)}
            className="btn-pill-dark bg-white/20 backdrop-blur-md text-white hover:bg-white hover:text-[#141413] text-sm font-normal py-2 px-4 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5 mr-1" />
            <span>Open Gallery ({project.gallery.length})</span>
          </button>
        </div>
      </div>

      {/* Before & After Renovation */}
      {project.beforeImage && project.afterImage && (
        <div className="pt-8 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            {/* Size 2: text-2xl */}
            <h2 className="heading-section text-2xl font-normal text-[#141413]">
              Interactive Spatial Transformation
            </h2>
            <p className="text-sm text-[#5A5650] font-light">
              Drag the slider to compare pre-construction state vs finished interior.
            </p>
          </div>

          <BeforeAfterSlider
            beforeImage={project.beforeImage}
            afterImage={project.afterImage}
            beforeLabel="Pre-Renovation Condition"
            afterLabel="Atelier Élysée Finished State"
          />
        </div>
      )}

      {/* Materials Sourced */}
      <div className="space-y-6 pt-6">
        {/* Size 2: text-2xl */}
        <h2 className="heading-section text-2xl font-normal text-[#141413]">
          Materials Selected for {project.title}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {project.materials.map((mat, idx) => (
            <div
              key={idx}
              className="p-6 bg-[#FFFFFF] border border-[#E5DFD3] rounded-3xl space-y-2 shadow-sm"
            >
              <span className="text-sm font-mono text-[#7A5C33] uppercase font-light">Plate 0{idx + 1}</span>
              <h3 className="font-display text-sm text-[#141413] font-normal">{mat.name}</h3>
              <p className="text-sm text-[#5A5650] leading-relaxed font-light">{mat.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Full Photo Gallery */}
      <div className="space-y-6 pt-6">
        {/* Size 2: text-2xl */}
        <h2 className="heading-section text-2xl font-normal text-[#141413]">
          Residence Gallery
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {project.gallery.map((img, idx) => (
            <div
              key={idx}
              onClick={() => openLightbox(project.gallery, idx)}
              className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-[#E5DFD3] cursor-pointer group shadow-sm img-zoom-wrapper"
            >
              <img
                src={img.url}
                srcSet={unsplashSrcSet(img.url)}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                alt={img.caption}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity flex items-end p-4 text-white">
                <p className="text-sm font-light">{img.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Next Project & Inquiry CTA */}
      <div className="pt-12 border-t border-[#E5DFD3] flex flex-col sm:flex-row justify-between items-center gap-6">
        <button
          onClick={openConsultation}
          className="btn-pill-dark text-sm font-normal py-3 px-8 cursor-pointer shadow-lg w-full sm:w-auto justify-center"
        >
          <span>Commission a Similar Residence</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>

        {nextProject && (
          <button
            onClick={() => {
              setSelectedProject(nextProject);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center space-x-4 p-3 pr-6 bg-[#FFFFFF] border border-[#E5DFD3] hover:border-[#141413] rounded-3xl transition-all group cursor-pointer w-full sm:w-auto"
          >
            <img
              src={nextProject.heroImage}
              srcSet={unsplashSrcSet(nextProject.heroImage)}
              sizes="80px"
              alt={nextProject.title}
              loading="lazy"
              decoding="async"
              className="w-14 h-14 rounded-2xl object-cover"
            />
            <div className="text-left">
              <span className="text-sm uppercase text-[#68645E] font-light block">Next Project</span>
              <span className="font-display text-sm font-normal text-[#141413]">
                {nextProject.title}
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#8A857D] group-hover:translate-x-1 transition-transform ml-auto" />
          </button>
        )}
      </div>
    </div>
  );
}

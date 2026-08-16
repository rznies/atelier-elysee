import React, { useState, useMemo, useEffect, useRef } from 'react';
import { LayoutGrid, List, Search, ArrowUpRight, MapPin } from 'lucide-react';
import { projectsData } from '../data/projects';
import gsap from 'gsap';
import { unsplashSrcSet } from '../utils/image';

export default function Portfolio({ setActivePage, setSelectedProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const containerRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchQuery), 250);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const categories = ['All', 'Penthouses', 'Private Villas', 'Heritage Estates', 'Boutique Commercial'];

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchCategory = selectedCategory === 'All' || project.category === selectedCategory;
      const matchSearch =
        project.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        project.location.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        project.overview.toLowerCase().includes(debouncedSearch.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [selectedCategory, debouncedSearch]);

  // Animate projects on filter/category change
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gsap-portfolio-card",
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power2.out" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [selectedCategory, debouncedSearch, viewMode]);

  const handleSelectProject = (project) => {
    setSelectedProject(project);
    setActivePage('project-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div ref={containerRef} className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="px-3.5 py-1 rounded-full bg-[#EAE3D9] text-[#141413] text-sm font-light tracking-wide inline-block">
          Archival Collection
        </span>
        {/* Size 3: text-5xl */}
        <h1 className="heading-hero text-5xl font-normal text-[#141413]">
          Selected Works & Projects
        </h1>
        <p className="text-sm text-[#5A5650] font-light leading-relaxed">
          An archival showcase of high-touch residential transformations, historic palazzos, and luxury penthouses executed with uncompromising spatial discipline.
        </p>
      </div>

      {/* Filter Bar & Search & View Toggle */}
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 pb-6 border-b border-[#E5DFD3]">
        {/* Category Pills - Size 1: text-sm */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#141413] text-[#FAF8F5] font-normal'
                  : 'bg-[#F2EFE9] text-[#5A5650] hover:bg-[#E5DFD3] font-light'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search & Layout Toggle - Size 1: text-sm */}
        <div className="flex items-center space-x-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A857D]" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#FFFFFF] border border-[#E5DFD3] rounded-full pl-9 pr-4 py-2 text-base sm:text-sm text-[#141413] font-light focus:outline-none focus:border-[#141413]"
            />
          </div>

          <div className="hidden md:flex items-center bg-[#F2EFE9] rounded-full p-1 border border-[#E5DFD3]">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-full cursor-pointer transition-colors ${
                viewMode === 'grid' ? 'bg-[#141413] text-[#FAF8F5]' : 'text-[#8A857D] hover:text-[#141413]'
              }`}
              aria-label="Grid view"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-full cursor-pointer transition-colors ${
                viewMode === 'list' ? 'bg-[#141413] text-[#FAF8F5]' : 'text-[#8A857D] hover:text-[#141413]'
              }`}
              aria-label="List view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Projects Showcase */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-20 space-y-4">
          <p className="font-display text-2xl font-normal text-[#141413]">No residences match your criteria.</p>
          <p className="text-sm text-[#5A5650] font-light">Try a different search term or category.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setDebouncedSearch('');
              setSelectedCategory('All');
            }}
            className="btn-pill-dark text-sm font-normal cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => handleSelectProject(project)}
              className="gsap-portfolio-card group cursor-pointer space-y-4"
            >
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-[#E5DFD3] shadow-md img-zoom-wrapper">
                <img
                  src={project.heroImage}
                  srcSet={unsplashSrcSet(project.heroImage)}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-[#141413]/80 backdrop-blur-md text-[#FAF8F5] text-sm font-light px-3 py-1 rounded-full">
                  {project.category}
                </div>
                <div className="absolute bottom-4 right-4 btn-circle-arrow">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-sm text-[#5A5650] font-light">
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-[#9E7D53]" />
                    <span>{project.location}</span>
                  </span>
                  <span>{project.year}</span>
                </div>
                {/* Size 2: text-2xl */}
                <h2 className="font-display text-2xl font-normal text-[#141413] group-hover:text-[#9E7D53] transition-colors mt-1">
                  {project.title}
                </h2>
                <p className="text-sm text-[#5A5650] line-clamp-2 mt-1 font-light leading-relaxed">
                  {project.tagline}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => handleSelectProject(project)}
              className="gsap-portfolio-card bg-[#FFFFFF] border border-[#E5DFD3] hover:border-[#141413] p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 cursor-pointer hover:shadow-lg transition-all group"
            >
              <div className="flex items-center space-x-6 w-full md:w-auto">
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden flex-shrink-0 border border-[#E5DFD3]">
                    <img
                      src={project.heroImage}
                      srcSet={unsplashSrcSet(project.heroImage)}
                      sizes="160px"
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                </div>
                <div>
                  <div className="flex items-center space-x-3 text-sm text-[#5A5650] font-light">
                    <span className="text-[#141413] font-normal">{project.category}</span>
                    <span>•</span>
                    <span>{project.location}</span>
                    <span>•</span>
                    <span>{project.year}</span>
                  </div>
                  {/* Size 2: text-2xl */}
                  <h3 className="font-display text-2xl font-normal text-[#141413] group-hover:text-[#9E7D53] transition-colors mt-1">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#5A5650] max-w-xl font-light mt-1 hidden sm:block">
                    {project.tagline}
                  </p>
                </div>
              </div>

              <div className="btn-circle-arrow">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

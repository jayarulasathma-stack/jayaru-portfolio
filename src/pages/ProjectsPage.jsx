import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar } from 'lucide-react';
import CornerBrackets from '../components/CornerBrackets';
import { projectsData } from '../data/projectsData';

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = [
    'All',
    'SaaS Product',
    'Portfolio Website',
    'Food App',
    'UX Strategy',
    'B2B Product',
    'UI Design',
  ];

  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category.toLowerCase().includes(activeFilter.toLowerCase()) || activeFilter.toLowerCase().includes(p.category.toLowerCase()));

  const featured = projectsData.filter((p) => p.featured);

  return (
    <div className="relative w-full overflow-hidden">
      <div className="bg-noise absolute inset-0 z-0 pointer-events-none" />

      {/* Projects Page Header */}
      <section className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 pt-8 md:pt-14 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#1f1f21] text-xs font-mono text-white/50">
          <span className="text-[#FF4F22]">[ CASE STUDIES & PORTFOLIO ]</span>
          <div className="flex items-center gap-2">
            <Calendar size={14} className="text-[#FF4F22]" />
            <span>ARCHIVE: 2015 – 2025</span>
          </div>
        </div>

        <div className="py-12 md:py-16 text-center max-w-3xl mx-auto">
          <h1 className="font-oswald text-6xl sm:text-8xl md:text-[112px] font-semibold tracking-[-4.48px] uppercase text-white leading-none mb-4">
            Projects
          </h1>
          <p className="text-sm sm:text-base text-white/60 leading-relaxed max-w-xl mx-auto">
            A curated collection of selected digital products, platforms, and interactive experiences crafted over a decade of design practice.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pb-8 border-b border-[#1f1f21]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-1.5 text-xs font-mono transition-all relative ${
                activeFilter === cat
                  ? 'bg-[#FF4F22] text-white font-semibold'
                  : 'bg-[#161618] text-white/60 hover:text-white border border-[#1f1f21]'
              }`}
            >
              {activeFilter === cat && <CornerBrackets color="border-white" />}
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Section (when 'All' is active) */}
      {activeFilter === 'All' && (
        <section className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 pb-20">
          <div className="mb-8">
            <h2 className="font-oswald text-3xl sm:text-4xl font-semibold text-white tracking-tight">
              Featured Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Major Card 1 */}
            <div className="md:col-span-7">
              <Link
                to={`/projects/${featured[0]?.slug}`}
                className="group block bg-[#161618] border border-[#1f1f21] relative overflow-hidden transition-all duration-300 hover:border-[#FF4F22]"
              >
                <CornerBrackets color="border-[#FF4F22]" />
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#1d1d1f] relative">
                  <img
                    src={featured[0]?.image}
                    alt={featured[0]?.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-[#111113]/80 backdrop-blur-md px-3 py-1 text-xs font-mono text-white uppercase border border-[#1f1f21]">
                    {featured[0]?.category}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-oswald text-3xl font-medium text-white group-hover:text-[#FF4F22] transition-colors">
                      {featured[0]?.title}
                    </h3>
                    <div className="w-9 h-9 border border-white/20 flex items-center justify-center text-white group-hover:bg-[#FF4F22] group-hover:border-[#FF4F22] transition-colors">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                  <p className="text-sm text-white/50 leading-relaxed">
                    {featured[0]?.shortDesc}
                  </p>
                </div>
              </Link>
            </div>

            {/* Minor Cards Stack */}
            <div className="md:col-span-5 flex flex-col gap-8">
              {featured.slice(1, 3).map((proj) => (
                <Link
                  key={proj.id}
                  to={`/projects/${proj.slug}`}
                  className="group block bg-[#161618] border border-[#1f1f21] relative overflow-hidden transition-all duration-300 hover:border-[#FF4F22]"
                >
                  <CornerBrackets color="border-[#FF4F22]" />
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#1d1d1f] relative">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 bg-[#111113]/80 backdrop-blur-md px-2.5 py-0.5 text-[11px] font-mono text-white uppercase border border-[#1f1f21]">
                      {proj.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-oswald text-xl font-medium text-white group-hover:text-[#FF4F22] transition-colors">
                        {proj.title}
                      </h3>
                      <ArrowUpRight size={16} className="text-white/60 group-hover:text-[#FF4F22]" />
                    </div>
                    <p className="text-xs text-white/50 line-clamp-2 leading-relaxed">
                      {proj.shortDesc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Projects Grid */}
      <section className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 pb-24 border-t border-[#1f1f21] pt-16">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="font-oswald text-3xl sm:text-4xl font-semibold text-white tracking-tight">
            All Projects ({filteredProjects.length})
          </h2>
          <span className="text-xs font-mono text-white/40">EXPLORE ARCHIVE</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.slug}`}
              className="group block bg-[#161618] border border-[#1f1f21] relative overflow-hidden transition-all duration-300 hover:border-[#FF4F22] flex flex-col justify-between"
            >
              <CornerBrackets color="border-[#FF4F22]" />

              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#1d1d1f] relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-[#111113]/80 backdrop-blur-md px-2.5 py-0.5 text-[11px] font-mono text-white uppercase border border-[#1f1f21]">
                    {project.category}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-oswald text-xl font-medium text-white group-hover:text-[#FF4F22] transition-colors">
                      {project.title}
                    </h3>
                    <div className="w-7 h-7 border border-white/20 flex items-center justify-center text-white group-hover:bg-[#FF4F22] group-hover:border-[#FF4F22] transition-colors shrink-0">
                      <ArrowUpRight size={14} />
                    </div>
                  </div>
                  <p className="text-xs text-white/50 leading-relaxed line-clamp-2">
                    {project.shortDesc}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-[#232326] flex items-center justify-between text-[11px] font-mono text-white/40">
                <span>YEAR: {project.year}</span>
                <span>{project.role}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

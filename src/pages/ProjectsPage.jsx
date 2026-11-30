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



      {/* All Projects Grid */}
      <section className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 pb-24 border-t border-[#1f1f21] pt-16">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="font-oswald text-3xl sm:text-4xl font-semibold text-white tracking-tight">
            All Projects
          </h2>
          <span className="text-xs font-mono text-white/40">EXPLORE ARCHIVE</span>
        </div>

        <div className="py-20 text-center border border-dashed border-[#232326] bg-[#161618]/50">
          <p className="text-sm font-mono text-white/50 uppercase tracking-wider mb-2">
            No projects available yet
          </p>
          <p className="text-xs text-white/30">
            Check back soon for upcoming works and case studies.
          </p>
        </div>
      </section>
    </div>
  );
}

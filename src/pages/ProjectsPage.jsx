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
            All Projects (1)
          </h2>
          <span className="text-xs font-mono text-white/40">EXPLORE ARCHIVE</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="group block bg-[#161618] border border-[#1f1f21] relative overflow-hidden transition-all duration-300 hover:border-[#FF4F22] flex flex-col justify-between">
            <CornerBrackets color="border-[#FF4F22]" />

            <div>
              <div className="aspect-[16/10] w-full overflow-hidden bg-black relative">
                <video
                  src={`${import.meta.env.BASE_URL}assets/featured-project.mp4`}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-[#111113]/80 backdrop-blur-md px-2.5 py-0.5 text-[11px] font-mono text-white uppercase border border-[#1f1f21]">
                  Web Development
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-oswald text-xl font-medium text-white group-hover:text-[#FF4F22] transition-colors">
                    Featured Project Showcase
                  </h3>
                  <div className="w-7 h-7 border border-white/20 flex items-center justify-center text-white group-hover:bg-[#FF4F22] group-hover:border-[#FF4F22] transition-colors shrink-0">
                    <ArrowUpRight size={14} />
                  </div>
                </div>
                <p className="text-xs text-white/50 leading-relaxed line-clamp-2">
                  Interactive web application showcase featuring responsive design, high performance, and modern visual aesthetics.
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2 border-t border-[#232326] flex items-center justify-between text-[11px] font-mono text-white/40">
              <span>YEAR: 2025</span>
              <span>DEV &amp; DESIGN</span>
            </div>
          </div>

          {/* Animated Coming Soon Card */}
          <div className="group bg-[#161618] border border-[#232326] relative overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-[#FF4F22]/70">
            <CornerBrackets color="border-[#FF4F22]/60" />

            <div className="aspect-[16/10] w-full overflow-hidden bg-[#121214] relative flex items-center justify-center">
              {/* Animated looping glowing orb background */}
              <div className="absolute w-44 h-44 rounded-full bg-[#FF4F22]/15 blur-2xl animate-pulse pointer-events-none" />
              <div className="absolute inset-0 bg-[radial-gradient(#FF4F22_1px,transparent_1px)] [background-size:16px_16px] opacity-15" />

              <div className="relative z-10 flex flex-col items-center gap-3 text-center px-4">
                <div className="flex items-center gap-2 px-3 py-1 bg-[#FF4F22]/10 border border-[#FF4F22]/30 text-[#FF4F22] text-[11px] font-mono uppercase tracking-widest rounded-full">
                  <span className="w-2 h-2 rounded-full bg-[#FF4F22] animate-ping" />
                  <span>IN THE LAB</span>
                </div>
                <h4 className="font-oswald text-2xl sm:text-3xl font-semibold tracking-wider text-white uppercase animate-pulse">
                  MORE PROJECTS
                  <span className="block text-[#FF4F22]">COMING SOON</span>
                </h4>
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-oswald text-xl font-medium text-white transition-colors">
                  Upcoming Works
                </h3>
                <span className="w-2 h-2 rounded-full bg-[#FF4F22] animate-ping" />
              </div>
              <p className="text-xs text-white/50 leading-relaxed line-clamp-2">
                New digital experiences, interactive web applications, and creative experiments are currently in active development.
              </p>
            </div>

            <div className="px-6 pb-6 pt-2 border-t border-[#232326] flex items-center justify-between text-[11px] font-mono text-white/40">
              <span className="text-[#FF4F22]">STATUS: COOKING</span>
              <span>2025 RELEASES</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import CornerBrackets from '../components/CornerBrackets';
import { projectsData } from '../data/projectsData';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = projectsData.find((p) => p.slug === id || p.id === id) || projectsData[0];

  // Find next project for footer navigation
  const currentIndex = projectsData.findIndex((p) => p.id === project.id);
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  return (
    <div className="relative w-full overflow-hidden">
      <div className="bg-noise absolute inset-0 z-0 pointer-events-none" />

      {/* Header & Breadcrumb */}
      <section className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 pt-8 md:pt-14 pb-12">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs font-mono text-white/50 hover:text-[#FF4F22] mb-8 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>BACK TO ALL PROJECTS</span>
        </Link>

        {/* Title & Metadata Strip */}
        <div className="mb-10">
          <h1 className="font-oswald text-5xl sm:text-7xl md:text-8xl font-semibold uppercase text-white tracking-tight leading-none mb-6">
            {project.title}
          </h1>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 p-6 bg-[#161618] border border-[#1f1f21] relative text-xs font-mono">
            <CornerBrackets color="border-[#FF4F22]" />
            <div>
              <span className="text-white/40 block mb-1">CATEGORY:</span>
              <span className="text-white font-medium">{project.category}</span>
            </div>
            <div>
              <span className="text-white/40 block mb-1">YEAR:</span>
              <span className="text-white font-medium">{project.year}</span>
            </div>
            <div>
              <span className="text-white/40 block mb-1">ROLE:</span>
              <span className="text-white font-medium">{project.role}</span>
            </div>
            <div>
              <span className="text-white/40 block mb-1">PLATFORM:</span>
              <span className="text-white font-medium">{project.platform}</span>
            </div>
          </div>
        </div>

        {/* Hero Showcase Image */}
        <div className="relative aspect-[16/9] w-full bg-[#1d1d1f] border border-[#1f1f21] overflow-hidden mb-16">
          <CornerBrackets color="border-[#FF4F22]" />
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Overview & Core Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-8 border-t border-[#1f1f21]">
          <div className="lg:col-span-4">
            <h3 className="font-oswald text-2xl font-semibold text-[#FF4F22] uppercase tracking-wide mb-2">
              Project Overview
            </h3>
            <p className="text-xs font-mono text-white/40">CONTEXT & VISION</p>
          </div>
          <div className="lg:col-span-8">
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed font-normal">
              {project.overview}
            </p>
          </div>
        </div>

        {/* The Challenge & The Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-12 border-t border-[#1f1f21]">
          <div className="p-8 bg-[#161618] border border-[#1f1f21] relative">
            <CornerBrackets color="border-white/20" />
            <h3 className="font-oswald text-3xl font-semibold text-white tracking-tight mb-4">
              The Challenge
            </h3>
            <p className="text-sm text-white/60 leading-relaxed">
              {project.challenge}
            </p>
          </div>

          <div className="p-8 bg-[#161618] border border-[#1f1f21] relative">
            <CornerBrackets color="border-[#FF4F22]" />
            <h3 className="font-oswald text-3xl font-semibold text-white tracking-tight mb-4">
              The Solution
            </h3>
            <p className="text-sm text-white/60 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Visual Showcase Gallery */}
        <div className="py-12 border-t border-[#1f1f21]">
          <div className="mb-8">
            <h3 className="font-oswald text-3xl font-semibold text-white tracking-tight">
              Design Exploration & Details
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {project.gallery.map((imgUrl, idx) => (
              <div key={idx} className="relative aspect-[4/3] bg-[#1d1d1f] border border-[#1f1f21] overflow-hidden group">
                <CornerBrackets color="border-white/20" />
                <img
                  src={imgUrl}
                  alt={`${project.title} detail ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Results Metrics */}
        {project.results && project.results.length > 0 && (
          <div className="py-12 border-t border-[#1f1f21]">
            <h3 className="font-oswald text-2xl font-semibold text-[#FF4F22] uppercase tracking-wide mb-6">
              Key Results & Impact
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {project.results.map((res, i) => (
                <div key={i} className="p-6 bg-[#161618] border border-[#1f1f21] relative">
                  <CornerBrackets color="border-white/20" />
                  <span className="font-oswald text-5xl font-semibold text-white block mb-2">
                    {res.metric}
                  </span>
                  <span className="text-xs text-white/60 font-mono">{res.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Next Project Footer Link */}
        <div className="pt-16 pb-8 border-t border-[#1f1f21]">
          <span className="text-xs font-mono text-white/40 uppercase block mb-3">NEXT CASE STUDY</span>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="group flex items-center justify-between p-8 bg-[#161618] border border-[#1f1f21] hover:border-[#FF4F22] transition-colors relative"
          >
            <CornerBrackets color="border-[#FF4F22]" />
            <div>
              <span className="text-xs font-mono text-[#FF4F22] uppercase block mb-1">{nextProject.category}</span>
              <h4 className="font-oswald text-3xl sm:text-4xl font-semibold text-white group-hover:text-[#FF4F22] transition-colors">
                {nextProject.title}
              </h4>
            </div>
            <div className="w-12 h-12 border border-white/20 flex items-center justify-center text-white group-hover:bg-[#FF4F22] group-hover:border-[#FF4F22] transition-colors">
              <ArrowUpRight size={24} />
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}

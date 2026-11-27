import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Star } from 'lucide-react';
import CornerBrackets from '../components/CornerBrackets';
import RevealOnScroll from '../components/RevealOnScroll';
import TextReveal from '../components/TextReveal';
import { projectsData } from '../data/projectsData';
import { statsData, clientLogos, servicesData } from '../data/siteData';

export default function HomePage() {
  const featuredProjects = projectsData.slice(0, 3);

  return (
    <div className="relative w-full overflow-hidden">
      {/* Noise background texture */}
      <div className="bg-noise absolute inset-0 z-0 pointer-events-none" />

      {/* Hero Section */}
      <section className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 pt-8 md:pt-14 pb-20">
        {/* Availability pill & metadata */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#1f1f21] text-xs sm:text-sm text-white/50 font-mono">
          <div className="flex items-center gap-2">
            <Calendar size={14} className="text-[#FF4F22]" />
            <span>AVAILABLE FOR PROJECTS — 2025</span>
          </div>
          <div className="flex items-center gap-6">
            <span>KALUTARA, SRI LANKA</span>


          </div>
        </div>

        {/* Giant Hero Title & Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-10 pb-16">
          {/* Main Title & Bio */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="relative mb-6">
              <h1
                className="animate-hero-up font-oswald text-6xl sm:text-8xl md:text-[110px] lg:text-[124px] font-semibold tracking-[-4px] uppercase text-white leading-[0.9]"
                style={{ animationDelay: '0ms' }}
              >
                Jayaru
              </h1>
              <p
                className="animate-hero-up mt-4 text-xs tracking-widest text-[#FF4F22] uppercase font-mono"
                style={{ animationDelay: '120ms' }}
              >
                [ WEB DEVELOPER • GAME DEVELOPER • 3D DESIGNER ]
              </p>
            </div>

            <p
              className="animate-hero-up text-lg sm:text-xl text-white/70 max-w-xl font-normal leading-relaxed mt-4"
              style={{ animationDelay: '240ms' }}
            >
              As a multidisciplinary developer and a member of Nevucore, I bring ideas to life through web development, game development, 3D design, and artificial intelligence. I’m passionate about building innovative digital experiences, exploring emerging technologies, and creating solutions that combine creativity with technology.
            </p>

            <div
              className="animate-hero-up flex flex-wrap items-center gap-4 mt-8"
              style={{ animationDelay: '360ms' }}
            >
              <Link
                to="/about"
                className="relative inline-flex items-center justify-center px-6 py-3 bg-[#FF4F22] text-white text-sm font-medium hover:bg-[#e03f15] transition-all group"
              >
                <CornerBrackets color="border-white" />
                <span>More About Me</span>
              </Link>
              <Link
                to="/projects"
                className="relative inline-flex items-center justify-center px-6 py-3 border border-white/20 text-white text-sm font-medium hover:border-[#FF4F22] hover:text-[#FF4F22] transition-all"
              >
                <CornerBrackets color="border-[#FF4F22]" />
                <span>View Portfolio</span>
              </Link>
            </div>

            {/* Social links row */}
            <div
              className="animate-hero-up flex items-center gap-6 mt-12 text-sm text-white/40"
              style={{ animationDelay: '480ms' }}
            >
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
              <span>/</span>
              <a href="https://x.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">X.com</a>
              <span>/</span>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Instagram</a>
            </div>
          </div>

          {/* Hero Profile Image with Brutalist Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              className="animate-hero-scale relative w-full max-w-[420px] aspect-[4/5] bg-[#1d1d1f] overflow-hidden border border-[#1f1f21]"
              style={{ animationDelay: '200ms' }}
            >
              <CornerBrackets color="border-[#FF4F22]" />
              <img
                src={`${import.meta.env.BASE_URL}assets/jayaru-portrait.png`}
                alt="Jayaru Portrait"
                className="w-full h-full object-cover object-top hover:scale-105 transition-all duration-500"
              />
              <div className="absolute bottom-3 left-3 bg-[#111113]/80 backdrop-blur-md px-3 py-1.5 border border-[#1f1f21] text-xs font-mono text-white/80">
                JAYARU · SRI LANKA
              </div>
            </div>
          </div>
        </div>

        {/* Selected Clients Strip */}
        <RevealOnScroll className="pt-8 border-t border-[#1f1f21]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <span className="text-xs uppercase font-mono tracking-widest text-white/40">
              Selected Clients & Collaborators
            </span>
            <div className="flex flex-wrap items-center gap-8 sm:gap-12">
              {clientLogos.map((client, idx) => (
                <div key={idx} className="flex items-center gap-2 group">
                  <span className="text-base sm:text-lg font-medium text-white/40 group-hover:text-white transition-colors">
                    {client.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* Stats & Trust Section */}
      <section className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 py-16 border-t border-[#1f1f21]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Trust Rating Card */}
          <RevealOnScroll className="lg:col-span-4 flex">
            <div className="w-full p-8 bg-[#161618] border border-[#1f1f21] relative flex flex-col justify-between">
              <CornerBrackets />
              <div>
                <div className="flex items-center gap-1 text-[#FF4F22] mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#FF4F22" />
                  ))}
                </div>
                <h3 className="font-oswald text-4xl font-semibold text-white tracking-tight mb-2">
                  96+ Satisfaction
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  Trusted by clients worldwide — building long-term trust through clear communication,
                  rigorous design, and reliable delivery.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#232326] flex items-center justify-between">
                <span className="text-xs font-mono text-white/40">5.0 CLIENT RATING</span>
                <span className="text-xs text-[#FF4F22] font-semibold">VERIFIED FEEDBACK</span>
              </div>
            </div>
          </RevealOnScroll>

          {/* 4 Stats Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {statsData.map((stat, idx) => (
              <RevealOnScroll key={idx} delay={idx * 100} className="flex">
                <div className="w-full p-6 bg-[#161618] border border-[#1f1f21] relative hover:border-[#FF4F22]/50 transition-colors">
                  <CornerBrackets color="border-white/20" />
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="font-oswald text-5xl font-semibold text-white tracking-tight">
                      {stat.number}
                    </span>
                    {stat.badge && (
                      <span className="text-[#FF4F22] font-mono text-lg font-bold">{stat.badge}</span>
                    )}
                  </div>
                  <h4 className="text-base font-medium text-white mb-2">{stat.label}</h4>
                  <p className="text-xs text-white/50 leading-relaxed">{stat.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Works Section */}
      <section className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 py-16 border-t border-[#1f1f21]">
        <RevealOnScroll className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs uppercase font-mono tracking-widest text-[#FF4F22] block mb-2">
              [ Selected Projects ]
            </span>
            <h2 className="font-oswald text-4xl sm:text-5xl font-semibold text-white tracking-tight">
              Featured Works
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-[#FF4F22] transition-colors"
          >
            <span>View All Projects</span>
            <ArrowUpRight size={16} />
          </Link>
        </RevealOnScroll>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project, idx) => (
            <RevealOnScroll key={project.id} delay={idx * 120}>
              <Link
                to={`/projects/${project.slug}`}
                className="group block h-full bg-[#161618] border border-[#1f1f21] relative overflow-hidden transition-all duration-300 hover:border-[#FF4F22]"
              >
                <CornerBrackets color="border-[#FF4F22]" />

                {/* Project Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1d1d1f]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-[#111113]/80 backdrop-blur-md px-3 py-1 text-[11px] font-mono text-white uppercase border border-[#1f1f21]">
                    {project.category}
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-oswald text-2xl font-medium text-white group-hover:text-[#FF4F22] transition-colors">
                      {project.title}
                    </h3>
                    <div className="w-8 h-8 rounded-none border border-white/20 flex items-center justify-center text-white group-hover:bg-[#FF4F22] group-hover:border-[#FF4F22] transition-colors">
                      <ArrowUpRight size={16} />
                    </div>
                  </div>
                  <p className="text-sm text-white/50 line-clamp-2 leading-relaxed">
                    {project.shortDesc}
                  </p>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Services / Capabilities Section */}
      <section className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 py-16 border-t border-[#1f1f21]">
        <div className="mb-12">
          <TextReveal delay={0}>
            <span className="text-xs uppercase font-mono tracking-widest text-[#FF4F22] block mb-2">
              [ Core Capabilities ]
            </span>
          </TextReveal>
          <TextReveal delay={100}>
            <h2 className="font-oswald text-4xl sm:text-5xl font-semibold text-white tracking-tight">
              How I Can Help
            </h2>
          </TextReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {servicesData.map((service, idx) => (
            <div key={idx} className="w-full p-8 bg-[#161618] border border-[#1f1f21] relative flex flex-col justify-between">
              <CornerBrackets color="border-white/20" />
              <div>
                <TextReveal delay={idx * 120}>
                  <span className="font-mono text-xs text-[#FF4F22] block mb-4">0{idx + 1} / SERVICE</span>
                </TextReveal>
                <TextReveal delay={idx * 120 + 80}>
                  <h3 className="font-oswald text-2xl font-semibold text-white mb-3">{service.title}</h3>
                </TextReveal>
                <TextReveal delay={idx * 120 + 160}>
                  <p className="text-sm text-white/60 leading-relaxed mb-6">{service.desc}</p>
                </TextReveal>
              </div>
              <ul className="space-y-2 pt-6 border-t border-[#232326]">
                {service.deliverables.map((item, i) => (
                  <li key={i}>
                    <TextReveal delay={idx * 120 + 220 + i * 60}>
                      <div className="text-xs text-white/40 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#FF4F22] rounded-full" />
                        <span>{item}</span>
                      </div>
                    </TextReveal>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

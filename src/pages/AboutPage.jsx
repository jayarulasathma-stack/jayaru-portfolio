import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Plus, Minus, CheckCircle2 } from 'lucide-react';
import CornerBrackets from '../components/CornerBrackets';
import { workHistory, clientLogos, faqList } from '../data/siteData';

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="relative w-full overflow-hidden">
      <div className="bg-noise absolute inset-0 z-0 pointer-events-none" />

      {/* Hero Header */}
      <section className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 pt-8 md:pt-14 pb-16">
        <div className="border-b border-[#1f1f21] pb-6 mb-10 flex items-center justify-between text-xs font-mono text-white/50">
          <span className="text-[#FF4F22]">[ ABOUT JAYARU ]</span>
          <span>1+ YEARS EXPERIENCE · DIGITAL PRODUCTS</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <h1 className="font-oswald text-5xl sm:text-7xl lg:text-[88px] font-semibold text-white tracking-tight uppercase leading-[0.95] mb-8">
              <span className="block overflow-hidden">
                <span className="block animate-about-reveal-white" style={{ animationDelay: '0ms' }}>
                  Designer.
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="block animate-about-reveal-muted" style={{ animationDelay: '180ms' }}>
                  Creator.
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="block animate-about-reveal-white" style={{ animationDelay: '360ms' }}>
                  Problem Solver.
                </span>
              </span>
            </h1>

            <div className="space-y-6 text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
              <p className="animate-hero-up font-medium text-white text-xl" style={{ animationDelay: '450ms' }}>
                Hi, I'm Jayaru — a creative designer and digital enthusiast passionate about turning ideas into meaningful digital experiences.
              </p>
              <p className="animate-hero-up text-white/60" style={{ animationDelay: '600ms' }}>
                With 1 year of hands-on experience, I've been developing my skills in graphic design, web development, and video editing. I enjoy exploring new ideas, experimenting with creative concepts, and building things that look great and work smoothly.
              </p>
              <p className="animate-hero-up text-white/60" style={{ animationDelay: '750ms' }}>
                I'm always learning, improving my craft, and pushing my creative limits to create something better with every project.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="relative inline-flex items-center justify-center px-8 py-3.5 bg-[#FF4F22] text-white text-sm font-medium hover:bg-[#e03f15] transition-all"
              >
                <CornerBrackets color="border-white" />
                <span>Book a Free Call</span>
              </Link>
              <a
                href="#experience"
                className="relative inline-flex items-center justify-center px-6 py-3.5 border border-[#1f1f21] text-white text-sm font-medium hover:border-white/30 transition-all"
              >
                <span>View Work History</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[420px] aspect-[3/4] bg-[#1d1d1f] border border-[#1f1f21] overflow-hidden">
              <CornerBrackets />
              <img
                src={`${import.meta.env.BASE_URL}assets/about-philosophy.jpg`}
                alt="Jayaru at work"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-[#111113]/90 backdrop-blur-md p-4 border border-[#1f1f21]">
                <p className="text-xs font-mono text-[#FF4F22] uppercase mb-1">Philosophy</p>
                <p className="text-xs text-white/80">"Clarity precedes beauty. If it's hard to use, it's not finished."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Clients Strip */}
      <section className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 py-12 border-t border-[#1f1f21]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <span className="text-xs uppercase font-mono tracking-widest text-white/40">
            Selected Brands & Clients
          </span>
          <div className="flex flex-wrap items-center gap-8">
            {clientLogos.map((client, idx) => (
              <span key={idx} className="text-lg font-medium text-white/40 hover:text-white transition-colors">
                {client.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Experience / Work History */}
      <section id="experience" className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 py-16 border-t border-[#1f1f21]">
        <div className="mb-12">
          <span className="text-xs uppercase font-mono tracking-widest text-[#FF4F22] block mb-2">
            [ Career Timeline ]
          </span>
          <h2 className="font-oswald text-4xl sm:text-5xl font-semibold text-white tracking-tight">
            Work History
          </h2>
        </div>

        <div className="space-y-6">
          {workHistory.map((item, idx) => (
            <div
              key={idx}
              className="p-8 bg-[#161618] border border-[#1f1f21] relative hover:border-[#FF4F22]/50 transition-colors"
            >
              <CornerBrackets color="border-white/20" />
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-oswald text-2xl font-medium text-white">
                    {item.role}
                  </h3>
                  <span className="text-sm text-[#FF4F22] font-mono">{item.company}</span>
                </div>
                <div className="text-xs font-mono text-white/40 md:text-right">
                  <p>{item.period}</p>
                  <p>{item.location}</p>
                </div>
              </div>
              <p className="text-sm text-white/60 leading-relaxed max-w-3xl">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 py-16 border-t border-[#1f1f21]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <span className="text-xs uppercase font-mono tracking-widest text-[#FF4F22] block mb-2">
              [ Common Inquiries ]
            </span>
            <h2 className="font-oswald text-4xl sm:text-5xl font-semibold text-white tracking-tight mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              No complicated jargon here — just honest answers to common questions about how I work,
              what I offer, and what to expect.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {faqList.map((faq, idx) => (
              <div
                key={idx}
                className="bg-[#161618] border border-[#1f1f21] overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 text-white hover:text-[#FF4F22] transition-colors"
                >
                  <span className="font-medium text-base sm:text-lg">{faq.question}</span>
                  <span className="text-[#FF4F22] shrink-0">
                    {openFaq === idx ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-6 text-sm text-white/60 leading-relaxed border-t border-[#1f1f21] pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

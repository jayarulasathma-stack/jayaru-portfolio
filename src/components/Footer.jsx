import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CornerBrackets from './CornerBrackets';
import TextReveal from './TextReveal';
import RevealOnScroll from './RevealOnScroll';

export default function Footer() {
  const showcaseRef = useRef(null);
  const [showcaseInView, setShowcaseInView] = useState(false);

  useEffect(() => {
    const node = showcaseRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowcaseInView(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const showcaseCards = [
    { src: `${import.meta.env.BASE_URL}assets/showcase-1.jpg`, rot: '-rotate-2' },
    { src: `${import.meta.env.BASE_URL}assets/showcase-2.jpg`, rot: 'rotate-3' },
    { src: `${import.meta.env.BASE_URL}assets/showcase-3.jpg`, rot: '-rotate-3' },
    { src: `${import.meta.env.BASE_URL}assets/showcase-4.jpg`, rot: 'rotate-2' },
    { src: `${import.meta.env.BASE_URL}assets/showcase-5.jpg`, rot: '-rotate-2' },
    { src: `${import.meta.env.BASE_URL}assets/showcase-6.jpg`, rot: 'rotate-3' },
  ];
  return (
    <footer className="relative w-full border-t border-[#1f1f21] bg-[#111113] overflow-hidden pt-16 md:pt-24 pb-12">
      {/* Decorative background grid line */}
      <div className="absolute inset-x-0 top-0 h-px bg-[#1f1f21]" />

      {/* Marquee Header: "Get in touch" with theme color loop animation */}
      <div className="w-full overflow-hidden mb-12 select-none pointer-events-none opacity-95">
        <div className="animate-marquee-track items-center gap-8 whitespace-nowrap">
          {[...Array(12)].map((_, i) => (
            <React.Fragment key={i}>
              <span
                style={{ animationDelay: `${(i % 4) * 0.75}s` }}
                className="font-oswald text-6xl sm:text-8xl md:text-[112px] font-semibold tracking-[-4.48px] uppercase leading-none transition-colors animate-theme-color-loop"
              >
                Get in touch
              </span>
              <div className="w-3.5 h-3.5 rounded-full bg-[#FF4F22] shrink-0 animate-pulse" />
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Rotating visual showcase preview row */}
      <div ref={showcaseRef} className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 mb-16 overflow-x-auto no-scrollbar">
        <div className="flex items-center justify-center gap-4 py-4 min-w-[900px] relative">
          {showcaseCards.map((card, idx) => (
            <div
              key={idx}
              style={{
                transitionDelay: `${idx * 110}ms`,
                transitionDuration: '700ms',
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className={`w-[180px] h-[220px] bg-[#1d1d1f] relative overflow-hidden border border-white/10 shrink-0 transform transition-all hover:rotate-0 hover:scale-105 hover:z-20 ${
                card.rot
              } ${
                showcaseInView
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-12 scale-90'
              }`}
            >
              <img src={card.src} alt={`Jayaru web development and design showcase ${idx + 1}`} className="w-full h-full object-cover" />
              <CornerBrackets />
            </div>
          ))}

          {/* Script hint "Hover" */}
          <div
            style={{
              transitionDelay: `${showcaseCards.length * 110 + 100}ms`,
              transitionDuration: '600ms',
            }}
            className={`absolute top-2 left-[280px] flex items-center gap-2 pointer-events-none transition-all ${
              showcaseInView ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            <span className="font-script text-2xl text-white">Hover</span>
            <img src={`${import.meta.env.BASE_URL}assets/ece7b.svg`} alt="Arrow" className="w-8 h-8 -rotate-45 opacity-80" />
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pt-8 pb-14 border-t border-[#1f1f21]">
          {/* Col 1: Heading & Talk Button */}
          <div className="md:col-span-5 flex flex-col items-start gap-6">
            <h3 className="font-oswald text-3xl md:text-4xl text-white/40 leading-snug tracking-tight">
              <TextReveal delay={0}>
                <span>A good idea needs a good start.</span>
              </TextReveal>
              <TextReveal delay={100}>
                <span className="text-white block">I can help with that.</span>
              </TextReveal>
            </h3>
            <TextReveal delay={200}>
              <Link
                to="/contact"
                className="relative inline-flex items-center justify-center px-8 py-3.5 bg-[#FF4F22] text-white text-base font-medium hover:bg-[#e03f15] transition-all group"
              >
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white" />
                <span>Let’s Talk</span>
              </Link>
            </TextReveal>
          </div>

          {/* Col 2: Links, Contact, Socials, Location */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {/* Quick Links */}
            <div>
              <TextReveal delay={80}>
                <h4 className="text-white text-lg font-medium tracking-tight mb-4">Quick links</h4>
              </TextReveal>
              <ul className="space-y-2.5 text-sm text-white/50">
                {[
                  { name: 'Home', path: '/' },
                  { name: 'About', path: '/about' },
                  { name: 'Projects', path: '/projects' },
                  { name: 'News', path: '/articles' },
                  { name: 'Contact', path: '/contact' },
                ].map((item, i) => (
                  <li key={item.name}>
                    <TextReveal delay={140 + i * 50}>
                      <Link to={item.path} className="flex items-center gap-2 hover:text-white transition-colors">
                        <span className="w-1 h-1 rounded-full bg-[#FF4F22]" />
                        <span>{item.name}</span>
                      </Link>
                    </TextReveal>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Details */}
            <div>
              <TextReveal delay={120}>
                <h4 className="text-white text-lg font-medium tracking-tight mb-4">Contact</h4>
              </TextReveal>
              <div className="space-y-2 text-sm text-white/50">
                <TextReveal delay={180}>
                  <p>078-2828721</p>
                </TextReveal>
                <TextReveal delay={230}>
                  <a href="mailto:jayarulasathma@gmail.com" className="hover:text-white block transition-colors">
                    jayarulasathma@gmail.com
                  </a>
                </TextReveal>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <TextReveal delay={160}>
                <h4 className="text-white text-lg font-medium tracking-tight mb-4">Social</h4>
              </TextReveal>
              <ul className="space-y-2.5 text-sm text-white/50">
                {[
                  { name: 'WhatsApp', url: 'https://wa.me/94782828721' },
                  { name: 'LinkedIn', url: 'https://linkedin.com' },
                  { name: 'Instagram', url: 'https://instagram.com' },
                  { name: 'Facebook', url: 'https://facebook.com' },
                ].map((item, i) => (
                  <li key={item.name}>
                    <TextReveal delay={220 + i * 50}>
                      <a href={item.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                        <span className="w-1 h-1 rounded-full bg-[#FF4F22]" />
                        <span>{item.name}</span>
                      </a>
                    </TextReveal>
                  </li>
                ))}
              </ul>
            </div>

            {/* Location */}
            <div>
              <TextReveal delay={200}>
                <h4 className="text-white text-lg font-medium tracking-tight mb-4">Location</h4>
              </TextReveal>
              <TextReveal delay={260}>
                <p className="text-sm text-white/50 leading-relaxed">
                  Currently based in Kalutara, Sri Lanka.
                </p>
              </TextReveal>
            </div>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <RevealOnScroll delay={150}>
          <div className="pt-8 border-t border-[#1f1f21] flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 gap-4">
            <p>© 2025 Jayaru. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </RevealOnScroll>

        {/* Large Decorative JAYARU text */}
        <RevealOnScroll delay={250}>
          <div className="mt-8 select-none pointer-events-none overflow-hidden">
            <span className="font-oswald text-[12vw] font-bold text-white/[0.07] tracking-tight uppercase leading-none block text-center">
              JAYARU
            </span>
          </div>
        </RevealOnScroll>
      </div>
    </footer>
  );
}

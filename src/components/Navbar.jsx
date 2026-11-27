import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      } else {
        setScrollProgress(0);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'News', path: '/articles' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full pt-4 md:pt-6 pb-4 px-4 sm:px-6 md:px-12 backdrop-blur-md bg-[#111113]/85 transition-all">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between">
        {/* Brand / Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF4F22] group-hover:scale-125 transition-transform" />
          <span className="font-oswald text-xl tracking-tight font-semibold text-white uppercase">
            Jayaru
          </span>
        </Link>

        {/* Desktop Navbar pill */}
        <nav className="hidden md:flex items-center justify-center border border-[#1f1f21] bg-[#111113]/90 px-8 py-2.5 rounded-none relative">
          <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-[#FF4F22]" />
          <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-[#FF4F22]" />
          <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-[#FF4F22]" />
          <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-[#FF4F22]" />

          <ul className="flex items-center gap-8 lg:gap-11 text-[15px] font-medium tracking-[-0.15px]">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className={`transition-colors py-1 ${
                    isActive(link.path)
                      ? 'text-[#FF4F22] font-semibold'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right CTA / Status indicator */}
        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-mono text-white/50 border border-[#1f1f21] px-3 py-1.5 bg-[#171719]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4F22] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF4F22]"></span>
            </span>
            <span>AVAILABLE FOR WORK</span>
          </div>
          <Link
            to="/contact"
            className="relative px-4 py-1.5 bg-[#FF4F22] text-white text-[13px] font-medium hover:bg-[#e03f15] transition-colors"
          >
            <div className="absolute top-0 left-0 w-1 h-1 border-t border-l border-white" />
            <div className="absolute top-0 right-0 w-1 h-1 border-t border-r border-white" />
            <div className="absolute bottom-0 left-0 w-1 h-1 border-b border-l border-white" />
            <div className="absolute bottom-0 right-0 w-1 h-1 border-b border-r border-white" />
            Let's Talk
          </Link>
        </div>

        {/* Mobile Hamburger toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-white border border-[#1f1f21] bg-[#161618]"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-3 border border-[#1f1f21] bg-[#141416] p-5 shadow-2xl relative">
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#FF4F22]" />
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#FF4F22]" />
          <ul className="flex flex-col gap-4 text-base">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-1 ${
                    isActive(link.path)
                      ? 'text-[#FF4F22] font-semibold'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li className="pt-2 border-t border-[#232326]">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="block text-center w-full py-2.5 bg-[#FF4F22] text-white font-medium hover:bg-[#e03f15]"
              >
                Let's Talk
              </Link>
            </li>
          </ul>
        </div>
      )}

      {/* Scroll Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/[0.06] overflow-hidden pointer-events-none">
        <div
          className="h-full bg-[#FF4F22] transition-[width] duration-150 ease-out shadow-[0_0_8px_#FF4F22]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}

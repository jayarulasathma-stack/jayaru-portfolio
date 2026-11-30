import React, { useState, useRef, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ChevronDown, Sparkles } from 'lucide-react';
import CornerBrackets from '../components/CornerBrackets';
import { clientLogos, faqList } from '../data/siteData';

const SERVICE_OPTIONS = [
  'Product Design',
  'Design Systems',
  'Brand & Web',
  'UX Audit & Advisory',
];

const BUDGET_OPTIONS = [
  '< $10k',
  '$10k – $25k',
  '$25k – $50k',
  '$50k+',
];

function AnimatedSelect({ label, value, options, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-xs font-mono text-white/50 uppercase mb-2">
        {label}
      </label>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className={`w-full bg-[#111113] border px-4 py-3 text-white text-sm flex items-center justify-between transition-colors duration-200 focus:outline-none ${
          isOpen ? 'border-[#FF4F22]' : 'border-[#232326] hover:border-white/30'
        }`}
      >
        <span>{value}</span>
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#FF4F22]' : 'text-white/50'
          }`}
        />
      </button>

      <div
        className={`absolute left-0 right-0 mt-1.5 bg-[#161618] border border-[#232326] shadow-2xl z-30 origin-top transition-all duration-200 ease-out ${
          isOpen
            ? 'opacity-100 scale-y-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 scale-y-95 -translate-y-2 pointer-events-none'
        }`}
      >
        {options.map((option) => {
          const isSelected = option === value;
          return (
            <button
              key={option}
              type="button"
              onClick={() => {
                onChange(option);
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 text-sm transition-all duration-150 flex items-center justify-between ${
                isSelected
                  ? 'bg-[#FF4F22]/15 text-[#FF4F22] font-medium'
                  : 'text-white/80 hover:bg-[#1f1f22] hover:text-white hover:pl-5'
              }`}
            >
              <span>{option}</span>
              {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#FF4F22]" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Product Design',
    budget: '$10k – $25k',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [inView, setInView] = useState(false);
  const gridRef = useRef(null);

  useEffect(() => {
    const node = gridRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isFormFilled = Boolean(
    formData.name.trim() &&
    formData.email.trim() &&
    formData.message.trim()
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '9446dffe-65ad-48ce-a8be-35c3e342c386',
          subject: `New Portfolio Inquiry from ${formData.name}`,
          from_name: formData.name,
          ...formData,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
      } else {
        setSubmitError(result.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setSubmitError('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative w-full overflow-hidden">
      <div className="bg-noise absolute inset-0 z-0 pointer-events-none" />

      <section className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 pt-8 md:pt-14 pb-20">
        <div className="border-b border-[#1f1f21] pb-6 mb-10 flex items-center justify-between text-xs font-mono text-white/50">
          <span className="text-[#FF4F22]">[ INITIATE COLLABORATION ]</span>
          <span>RESPONSE WITHIN 24 HOURS</span>
        </div>

        {/* Title */}
        <div className="py-8 max-w-3xl">
          <h1 className="font-oswald text-5xl sm:text-7xl md:text-[90px] font-semibold uppercase text-white tracking-tight leading-none mb-6">
            Let’s Connect &<br />Talk Design
          </h1>
          <p className="text-base sm:text-lg text-white/60 leading-relaxed max-w-xl">
            I love working with people who care about doing good work. If you have an idea, a product,
            or a project you need help bringing to life — I’m all ears.
          </p>
        </div>

        {/* Contact Grid */}
        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8">
          {/* Left Column: Direct info & Availability (Animated slide in from Left) */}
          <div
            className={`lg:col-span-5 space-y-8 transition-all duration-1000 ease-out ${
              inView
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="p-8 bg-[#161618] border border-[#1f1f21] relative space-y-6">
              <CornerBrackets />
              <h3 className="font-oswald text-2xl font-medium text-white tracking-tight">
                Direct Contact
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-4">
                  <Mail className="text-[#FF4F22] shrink-0 mt-0.5" size={18} />
                  <div>
                    <span className="text-xs font-mono text-white/40 block">EMAIL INQUIRIES</span>
                    <a href="mailto:jayarulasathma@gmail.com" className="text-white hover:text-[#FF4F22] transition-colors font-medium">
                      jayarulasathma@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="text-[#FF4F22] shrink-0 mt-0.5" size={18} />
                  <div>
                    <span className="text-xs font-mono text-white/40 block">DIRECT PHONE</span>
                    <a href="tel:+94782828721" className="text-white hover:text-[#FF4F22] transition-colors font-medium">
                      078-2828721
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="text-[#FF4F22] shrink-0 mt-0.5" size={18} />
                  <div>
                    <span className="text-xs font-mono text-white/40 block">STUDIO LOCATION</span>
                    <p className="text-white/70">Kalutara, Sri Lanka</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#232326]">
                <div className="flex items-center gap-2 text-xs font-mono text-[#FF4F22]">
                  <span className="w-2 h-2 rounded-full bg-[#FF4F22] animate-ping" />
                  <span>ACCEPTING Q1/Q2 BOOKINGS</span>
                </div>
              </div>
            </div>

            {/* Social handles box */}
            <div className="p-8 bg-[#161618] border border-[#1f1f21] relative">
              <CornerBrackets color="border-white/20" />
              <h4 className="text-xs font-mono uppercase text-white/40 mb-4 tracking-widest">
                FOLLOW & NETWORK
              </h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-3 bg-[#111113] border border-[#1f1f21] text-white hover:border-[#0A66C2] hover:text-[#0A66C2] transition-colors text-center font-medium">
                  LinkedIn
                </a>
                <a href="https://wa.me/94782828721" target="_blank" rel="noreferrer" className="p-3 bg-[#111113] border border-[#1f1f21] text-white hover:border-[#25D366] hover:text-[#25D366] transition-colors text-center font-medium">
                  WhatsApp
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-3 bg-[#111113] border border-[#1f1f21] text-white hover:border-[#EF4444] hover:text-[#EF4444] transition-colors text-center font-medium">
                  Instagram
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-3 bg-[#111113] border border-[#1f1f21] text-white hover:border-[#1877F2] hover:text-[#1877F2] transition-colors text-center font-medium">
                  Facebook
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form (Animated slide in from Right) */}
          <div
            className={`lg:col-span-7 transition-all duration-1000 ease-out delay-200 ${
              inView
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="p-8 sm:p-12 bg-[#161618] border border-[#1f1f21] relative">
              <CornerBrackets color="border-[#FF4F22]" />

              {submitted ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#FF4F22]/20 border border-[#FF4F22] flex items-center justify-center mx-auto text-[#FF4F22]">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="font-oswald text-3xl font-semibold text-white uppercase">
                    Message Sent Successfully
                  </h3>
                  <p className="text-sm text-white/60 max-w-md mx-auto leading-relaxed">
                    Thank you, {formData.name || 'friend'}! I have received your message and will review your project brief within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-6 py-2.5 border border-white/20 text-xs font-mono uppercase text-white hover:border-[#FF4F22] hover:text-[#FF4F22]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="font-oswald text-3xl font-medium text-white mb-6">
                    Send a Message
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono text-white/50 uppercase mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full bg-[#111113] border border-[#232326] px-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF4F22] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-white/50 uppercase mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@company.com"
                        className="w-full bg-[#111113] border border-[#232326] px-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF4F22] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <AnimatedSelect
                      label="Service Needed"
                      value={formData.projectType}
                      options={SERVICE_OPTIONS}
                      onChange={(val) => setFormData({ ...formData, projectType: val })}
                    />

                    <AnimatedSelect
                      label="Budget Range"
                      value={formData.budget}
                      options={BUDGET_OPTIONS}
                      onChange={(val) => setFormData({ ...formData, budget: val })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-white/50 uppercase mb-2">
                      Tell me about your project *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly describe your goals, timeline, and current stage..."
                      className="w-full bg-[#111113] border border-[#232326] px-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF4F22] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`relative w-full py-4 text-white font-medium text-base transition-all duration-300 flex items-center justify-center gap-2 group overflow-hidden ${
                      isFormFilled
                        ? 'bg-[#FF4F22] hover:bg-[#e03f15] shadow-[0_0_25px_rgba(255,79,34,0.45)] scale-[1.01] animate-pulse ring-2 ring-[#FF4F22]/50'
                        : 'bg-[#FF4F22]/80 hover:bg-[#FF4F22]'
                    }`}
                  >
                    <CornerBrackets color="border-white" />
                    {isFormFilled && (
                      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                    )}
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    {isFormFilled ? (
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-black/30 border border-white/40 text-xs font-oswald font-bold text-white animate-spin">
                        J
                      </span>
                    ) : (
                      <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Clients strip */}
        <div className="pt-20 border-t border-[#1f1f21] mt-20">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <span className="text-xs uppercase font-mono tracking-widest text-white/40">
              Trusted by industry leaders
            </span>
            <div className="flex flex-wrap items-center gap-8">
              {clientLogos.map((c, i) => (
                <span key={i} className="text-lg font-medium text-white/30 hover:text-white transition-colors">
                  {c.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

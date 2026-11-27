import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import CornerBrackets from '../components/CornerBrackets';

export default function NotFoundPage() {
  return (
    <div className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div className="bg-noise absolute inset-0 z-0 pointer-events-none" />

      <div className="relative z-10 max-w-xl mx-auto px-6 py-20 text-center">
        <div className="p-12 bg-[#161618] border border-[#1f1f21] relative">
          <CornerBrackets color="border-[#FF4F22]" />

          <span className="font-oswald text-8xl sm:text-9xl font-bold text-[#FF4F22] block leading-none mb-4">
            404
          </span>

          <h1 className="font-oswald text-3xl sm:text-4xl font-semibold uppercase text-white tracking-tight mb-4">
            Page Not Found
          </h1>

          <p className="text-sm text-white/60 leading-relaxed max-w-md mx-auto mb-8">
            Looks like this page took a wrong turn. But no worries — the rest of the site is still here and ready to explore.
          </p>

          <Link
            to="/"
            className="relative inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#FF4F22] text-white text-sm font-medium hover:bg-[#e03f15] transition-all group"
          >
            <CornerBrackets color="border-white" />
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back To Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

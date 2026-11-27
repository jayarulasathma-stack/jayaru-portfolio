import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Clock, Calendar } from 'lucide-react';
import CornerBrackets from '../components/CornerBrackets';
import { articlesData } from '../data/articlesData';

export default function ArticleDetailPage() {
  const { id } = useParams();
  const article = articlesData.find((a) => a.slug === id || a.id === id) || articlesData[0];

  const currentIndex = articlesData.findIndex((a) => a.id === article.id);
  const nextArticle = articlesData[(currentIndex + 1) % articlesData.length];

  return (
    <div className="relative w-full overflow-hidden">
      <div className="bg-noise absolute inset-0 z-0 pointer-events-none" />

      <article className="relative z-10 max-w-[900px] mx-auto px-4 sm:px-6 md:px-8 pt-8 md:pt-14 pb-20">
        {/* Back Link */}
        <Link
          to="/articles"
          className="inline-flex items-center gap-2 text-xs font-mono text-white/50 hover:text-[#FF4F22] mb-8 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>BACK TO ALL ARTICLES</span>
        </Link>

        {/* Article Header */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-white/50 mb-6">
            <span className="bg-[#FF4F22] text-white px-3 py-1 uppercase font-semibold">
              {article.category}
            </span>
            <div className="flex items-center gap-1.5">
              <Calendar size={13} className="text-[#FF4F22]" />
              <span>{article.date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={13} className="text-[#FF4F22]" />
              <span>{article.readTime}</span>
            </div>
          </div>

          <h1 className="font-oswald text-4xl sm:text-6xl md:text-7xl font-semibold uppercase text-white tracking-tight leading-tight mb-6">
            {article.title}
          </h1>

          <p className="text-lg sm:text-xl text-white/70 leading-relaxed font-normal border-l-2 border-[#FF4F22] pl-6 italic">
            "{article.excerpt}"
          </p>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full bg-[#1d1d1f] border border-[#1f1f21] overflow-hidden mb-12">
          <CornerBrackets color="border-[#FF4F22]" />
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Body Content */}
        <div className="space-y-12 py-8 border-t border-[#1f1f21]">
          {article.content.map((sec, idx) => (
            <div key={idx} className="space-y-4">
              <h2 className="font-oswald text-2xl sm:text-3xl font-medium text-white tracking-tight">
                {sec.heading}
              </h2>
              {sec.subheading && (
                <h3 className="text-base sm:text-lg text-[#FF4F22] font-medium font-mono">
                  {sec.subheading}
                </h3>
              )}
              <p className="text-base sm:text-lg text-white/70 leading-relaxed font-normal">
                {sec.text}
              </p>
            </div>
          ))}
        </div>

        {/* Author Footer Box */}
        <div className="mt-16 p-8 bg-[#161618] border border-[#1f1f21] relative flex flex-col sm:flex-row items-center gap-6">
          <CornerBrackets color="border-white/20" />
          <div className="w-16 h-16 rounded-full overflow-hidden bg-[#1d1d1f] border border-[#FF4F22] shrink-0">
            <img src={`${import.meta.env.BASE_URL}assets/jayaru-portrait.png`} alt="Jayaru" className="w-full h-full object-cover object-top" />
          </div>
          <div>
            <span className="text-xs font-mono text-[#FF4F22] uppercase block mb-1">WRITTEN BY</span>
            <h4 className="font-oswald text-xl font-medium text-white mb-1">Jayaru</h4>
            <p className="text-xs text-white/50">
              Senior Digital Product Designer & Design Engineer. Passionate about minimalist brutalist systems,
              clarity, and human-centric software.
            </p>
          </div>
        </div>

        {/* Next Article */}
        <div className="mt-12 pt-8 border-t border-[#1f1f21]">
          <span className="text-xs font-mono text-white/40 uppercase block mb-2">NEXT ARTICLE</span>
          <Link
            to={`/articles/${nextArticle.slug}`}
            className="group flex items-center justify-between p-6 bg-[#161618] border border-[#1f1f21] hover:border-[#FF4F22] transition-colors"
          >
            <div>
              <span className="text-xs font-mono text-[#FF4F22] uppercase block">{nextArticle.category}</span>
              <h5 className="font-oswald text-2xl font-medium text-white group-hover:text-[#FF4F22] transition-colors">
                {nextArticle.title}
              </h5>
            </div>
            <ArrowUpRight size={20} className="text-white/40 group-hover:text-[#FF4F22]" />
          </Link>
        </div>
      </article>
    </div>
  );
}

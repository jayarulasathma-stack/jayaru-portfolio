import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import CornerBrackets from '../components/CornerBrackets';
import { articlesData } from '../data/articlesData';

export default function ArticlesPage() {
  const featuredArticle = articlesData[0];
  const regularArticles = articlesData.slice(1);

  return (
    <div className="relative w-full overflow-hidden">
      <div className="bg-noise absolute inset-0 z-0 pointer-events-none" />

      {/* Header */}
      <section className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 pt-8 md:pt-14 pb-16">
        <div className="border-b border-[#1f1f21] pb-6 mb-10 flex items-center justify-between text-xs font-mono text-white/50">
          <span className="text-[#FF4F22]">[ WRITING & PERSPECTIVES ]</span>
          <div className="flex items-center gap-2">
            <BookOpen size={14} className="text-[#FF4F22]" />
            <span>DESIGN, SYSTEMS & RESEARCH</span>
          </div>
        </div>

        <div className="py-10 max-w-3xl">
          <h1 className="font-oswald text-6xl sm:text-8xl md:text-[100px] font-semibold tracking-tight uppercase text-white leading-none mb-6">
            Words Behind The Work
          </h1>
          <p className="text-base sm:text-lg text-white/60 leading-relaxed max-w-xl">
            Reflections on product strategy, interface design, user research, and the subtle mechanics of craft.
          </p>
        </div>

        {/* Featured Blog Card */}
        {featuredArticle && (
          <div className="mt-8 mb-16">
            <Link
              to={`/articles/${featuredArticle.slug}`}
              className="group block bg-[#161618] border border-[#1f1f21] relative overflow-hidden transition-all duration-300 hover:border-[#FF4F22]"
            >
              <CornerBrackets color="border-[#FF4F22]" />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-12">
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="bg-[#FF4F22] text-white text-xs font-mono px-3 py-1 uppercase">
                        {featuredArticle.category}
                      </span>
                      <span className="text-xs font-mono text-white/40">{featuredArticle.date}</span>
                      <span className="text-xs font-mono text-white/40">· {featuredArticle.readTime}</span>
                    </div>

                    <h2 className="font-oswald text-3xl sm:text-5xl font-semibold text-white tracking-tight leading-tight group-hover:text-[#FF4F22] transition-colors mb-4">
                      {featuredArticle.title}
                    </h2>

                    <p className="text-sm sm:text-base text-white/60 leading-relaxed mb-6">
                      {featuredArticle.excerpt}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 text-sm text-[#FF4F22] font-semibold group-hover:underline">
                    <span>Read Full Blog</span>
                    <ArrowUpRight size={16} />
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="aspect-[4/3] w-full bg-[#1d1d1f] border border-[#1f1f21] overflow-hidden">
                    <img
                      src={featuredArticle.image}
                      alt={featuredArticle.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* Articles Grid */}
        <div className="pt-12 border-t border-[#1f1f21]">
          <h3 className="font-oswald text-3xl font-semibold text-white tracking-tight mb-8">
            All Articles
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {regularArticles.map((article) => (
              <Link
                key={article.id}
                to={`/articles/${article.slug}`}
                className="group block p-8 bg-[#161618] border border-[#1f1f21] relative hover:border-[#FF4F22] transition-colors flex flex-col justify-between"
              >
                <CornerBrackets color="border-white/20" />
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-white/40 mb-4">
                    <span className="text-[#FF4F22]">{article.category}</span>
                    <span>{article.date}</span>
                  </div>

                  <h4 className="font-oswald text-2xl font-medium text-white group-hover:text-[#FF4F22] transition-colors mb-3">
                    {article.title}
                  </h4>

                  <p className="text-xs text-white/50 leading-relaxed line-clamp-3 mb-6">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#232326] flex items-center justify-between text-xs font-medium text-white/80 group-hover:text-[#FF4F22]">
                  <span>{article.readTime}</span>
                  <ArrowUpRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

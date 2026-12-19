import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Calendar,
  Clock,
  MapPin,
  Search,
  ChevronRight,
  Sparkles,
  FileText,
  ArrowLeft
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';
import blogsData from '../data/blogs.json';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(blogsData.map((b) => b.category)));
    return ['All', ...cats];
  }, []);

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogsData.filter((b) => {
      const matchesCat = selectedCategory === 'All' || b.category === selectedCategory;
      const matchesSearch =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.locationTag.toLowerCase().includes(q) ||
        b.keywords.some((k) => k.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Group filtered blogs by publish date (2 blogs per day)
  const groupedByDate = useMemo(() => {
    return filteredBlogs.reduce((acc, post) => {
      if (!acc[post.date]) acc[post.date] = [];
      acc[post.date].push(post);
      return acc;
    }, {});
  }, [filteredBlogs]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-[#8CC63F] selection:text-slate-950">
      <Navbar
        onOpenEstimate={() => {}}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Hero Header */}
      <section className="pt-36 pb-16 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#8CC63F]/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-xs font-mono text-slate-400 hover:text-[#8CC63F] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#8CC63F]/10 border border-[#8CC63F]/30 text-[#8CC63F] text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>2 Daily In-Depth Guides • ~3,500 Words Each</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
              Walker General Contractors <br className="hidden sm:inline" />
              <span className="text-[#8CC63F]">North Vancouver &amp; BC Construction Blog</span>
            </h1>

            <p className="text-slate-300 text-base leading-relaxed">
              Published twice daily (Morning &amp; Afternoon Editions) by Kyle Walker and the WGC team. Deep-dive 3,500-word local guides covering North Vancouver renovation costs, custom home building, laneway houses, municipal permits, and BC Energy Step Code compliance.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="sticky top-[72px] z-30 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                  selectedCategory === cat
                    ? 'bg-[#8CC63F] border-[#8CC63F] text-slate-950 shadow-md shadow-[#8CC63F]/20'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search local keywords, neighborhoods, topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-72 bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8CC63F]"
            />
          </div>
        </div>
      </section>

      {/* Daily Blog Feed (2 per day) */}
      <main className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {Object.keys(groupedByDate).length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-3">
            <p className="text-slate-300 font-semibold">No articles matched your search.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-lg bg-[#8CC63F] text-slate-950 font-bold text-xs uppercase"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          Object.entries(groupedByDate).map(([date, posts]) => (
            <div key={date} className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2.5">
                  <Calendar className="w-5 h-5 text-[#8CC63F]" />
                  <h2 className="text-xl font-heading font-bold text-white">
                    Daily Edition: {date}
                  </h2>
                </div>
                <span className="text-xs font-mono text-[#8CC63F] bg-[#8CC63F]/10 border border-[#8CC63F]/30 px-3 py-1 rounded-full">
                  {posts.length} Published Today
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {posts.map((post) => (
                  <article
                    key={post.slug}
                    className="group bg-slate-900/80 border border-slate-800 hover:border-[#8CC63F]/60 rounded-2xl overflow-hidden shadow-xl transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                        <div className="absolute top-4 left-4 flex items-center space-x-2">
                          <span className="bg-[#8CC63F] text-slate-950 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md">
                            {post.edition}
                          </span>
                          <span className="bg-slate-950/90 text-slate-200 border border-slate-700 text-[10px] font-mono px-2.5 py-1 rounded-md">
                            {post.category}
                          </span>
                        </div>

                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-slate-300">
                          <span className="inline-flex items-center space-x-1 text-[#8CC63F]">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{post.locationTag}</span>
                          </span>
                          <span className="inline-flex items-center space-x-1 bg-slate-950/80 px-2 py-0.5 rounded">
                            <FileText className="w-3 h-3 text-[#8CC63F]" />
                            <span>{post.wordCount.toLocaleString()} words</span>
                          </span>
                        </div>
                      </div>

                      <div className="p-6 space-y-4">
                        <Link to={`/blog/${post.slug}`}>
                          <h3 className="text-xl font-heading font-extrabold text-white group-hover:text-[#8CC63F] transition-colors leading-snug">
                            {post.title}
                          </h3>
                        </Link>

                        <p className="text-slate-400 text-sm leading-relaxed">
                          {post.excerpt}
                        </p>

                        {/* High-Click Keywords */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {post.keywords.slice(0, 3).map((kw, i) => (
                            <span
                              key={i}
                              className="text-[10px] font-mono bg-slate-950 text-slate-300 border border-slate-800 px-2 py-0.5 rounded"
                            >
                              #{kw}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                      <div className="flex items-center space-x-3 text-xs text-slate-400 font-mono">
                        <span className="inline-flex items-center space-x-1">
                          <Clock className="w-3.5 h-3.5 text-[#8CC63F]" />
                          <span>{post.readTimeMinutes} min read</span>
                        </span>
                      </div>

                      <Link
                        to={`/blog/${post.slug}`}
                        className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-[#8CC63F] text-slate-950 font-bold text-xs uppercase tracking-wider hover:bg-[#7CB334] transition-colors"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Read Full Guide</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))
        )}
      </main>

      <Footer onOpenContact={() => setIsContactOpen(true)} />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        initialEstimateData={null}
      />
    </div>
  );
}

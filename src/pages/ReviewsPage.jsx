import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  Quote,
  MapPin,
  Search,
  CheckCircle2,
  Award,
  ShieldCheck,
  MessageSquarePlus,
  X,
  ArrowLeft,
  ChevronRight,
  ThumbsUp
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';
import { walkerReviews } from '../data/reviewsData';
import { companyDetails } from '../data/walkerData';

const CATEGORIES = [
  'All',
  'Custom Homes',
  'Full Renovations',
  'Kitchens & Baths',
  'Laneway & Suites',
  'Commercial'
];

export default function ReviewsPage() {
  const [reviews, setReviews] = useState(walkerReviews);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isWriteReviewOpen, setIsWriteReviewOpen] = useState(false);
  const [helpfulIds, setHelpfulIds] = useState({});

  // New Review Form State
  const [newReview, setNewReview] = useState({
    author: '',
    location: 'North Vancouver, BC',
    project: '',
    category: 'Full Renovations',
    rating: 5,
    quote: ''
  });
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Rating statistics
  const stats = useMemo(() => {
    const total = reviews.length;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    const avg = total ? (sum / total).toFixed(2) : '5.00';
    const fiveStar = reviews.filter((r) => r.rating === 5).length;
    const fourStar = reviews.filter((r) => r.rating === 4).length;
    return {
      total,
      avg,
      fiveStar,
      fourStar,
      fivePct: Math.round((fiveStar / total) * 100),
      fourPct: Math.round((fourStar / total) * 100)
    };
  }, [reviews]);

  // Filtered & sorted reviews
  const filteredReviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = reviews.filter((r) => {
      const matchesCat = selectedCategory === 'All' || r.category === selectedCategory;
      const matchesSearch =
        !q ||
        r.author.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q) ||
        r.project.toLowerCase().includes(q) ||
        r.quote.toLowerCase().includes(q) ||
        r.highlights.some((h) => h.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });

    if (sortBy === 'highest') {
      list = [...list].sort((a, b) => b.rating - a.rating || a.id - b.id);
    } else if (sortBy === 'oldest') {
      list = [...list].sort((a, b) => b.id - a.id);
    } else {
      list = [...list].sort((a, b) => a.id - b.id);
    }

    return list;
  }, [reviews, selectedCategory, searchQuery, sortBy]);

  const handleToggleHelpful = (id) => {
    setHelpfulIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    const added = {
      id: 0 - reviews.length,
      author: newReview.author,
      location: newReview.location,
      project: newReview.project || newReview.category,
      category: newReview.category,
      rating: Number(newReview.rating),
      date: 'Just Now',
      source: 'Verified Client',
      highlights: ['Verified Submission', 'Walker Construction'],
      quote: newReview.quote
    };
    setReviews([added, ...reviews]);
    setReviewSubmitted(true);
    setTimeout(() => {
      setReviewSubmitted(false);
      setIsWriteReviewOpen(false);
      setNewReview({
        author: '',
        location: 'North Vancouver, BC',
        project: '',
        category: 'Full Renovations',
        rating: 5,
        quote: ''
      });
    }, 1400);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-[#8CC63F] selection:text-slate-950">
      <Navbar
        onOpenEstimate={() => {}}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Hero Banner */}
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#8CC63F]/10 border border-[#8CC63F]/30 text-[#8CC63F] text-xs font-semibold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                <span>Verified Client Testimonials</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
                Walker Construction &amp; <br className="hidden sm:inline" />
                <span className="text-[#8CC63F]">Kyle Walker General Contractors</span> Reviews
              </h1>

              <p className="text-slate-300 text-base max-w-2xl leading-relaxed">
                Read {stats.total} verified homeowner and commercial client reviews across North Vancouver, West Vancouver, and the Lower Mainland. See why families trust Kyle Walker and the WGC team for custom builds, renovations, and laneway homes.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => setIsWriteReviewOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-[#8CC63F] text-slate-950 font-bold text-xs uppercase tracking-wider hover:bg-[#7CB334] shadow-lg shadow-[#8CC63F]/20 transition-all flex items-center space-x-2"
                >
                  <MessageSquarePlus className="w-4 h-4" />
                  <span>Write a Review</span>
                </button>
                <button
                  onClick={() => setIsContactOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold text-xs uppercase tracking-wider hover:border-[#8CC63F] transition-all flex items-center space-x-2"
                >
                  <span>Request Free Quote</span>
                  <ChevronRight className="w-4 h-4 text-[#8CC63F]" />
                </button>
              </div>
            </div>

            {/* Rating Summary Card */}
            <div className="lg:col-span-5">
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-5">
                  <div>
                    <div className="text-5xl font-heading font-extrabold text-white">
                      {stats.avg}
                      <span className="text-lg text-slate-400 font-normal"> / 5.0</span>
                    </div>
                    <div className="flex items-center space-x-1 mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-[#8CC63F] text-[#8CC63F]" />
                      ))}
                    </div>
                    <p className="text-xs text-slate-400 mt-1.5 font-mono">
                      Based on {stats.total} Verified Reviews
                    </p>
                  </div>
                  <div className="text-right space-y-1">
                    <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md bg-[#8CC63F]/15 text-[#8CC63F] text-[11px] font-bold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>100% Verified</span>
                    </span>
                    <div className="text-[11px] text-slate-400">Google • Houzz • HomeStars</div>
                  </div>
                </div>

                {/* Rating Breakdown Bars */}
                <div className="space-y-2.5 text-xs font-mono">
                  <div className="flex items-center space-x-3">
                    <span className="w-12 text-slate-300">5 Star</span>
                    <div className="flex-1 h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                      <div
                        className="h-full bg-[#8CC63F] rounded-full"
                        style={{ width: `${stats.fivePct}%` }}
                      />
                    </div>
                    <span className="w-10 text-right text-slate-300">{stats.fiveStar}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-12 text-slate-300">4 Star</span>
                    <div className="flex-1 h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                      <div
                        className="h-full bg-[#8CC63F]/70 rounded-full"
                        style={{ width: `${stats.fourPct}%` }}
                      />
                    </div>
                    <span className="w-10 text-right text-slate-300">{stats.fourStar}</span>
                  </div>
                  <div className="flex items-center space-x-3 opacity-50">
                    <span className="w-12 text-slate-400">3 Star</span>
                    <div className="flex-1 h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800" />
                    <span className="w-10 text-right text-slate-400">0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="sticky top-[72px] z-30 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const count =
                cat === 'All'
                  ? reviews.length
                  : reviews.filter((r) => r.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                    selectedCategory === cat
                      ? 'bg-[#8CC63F] border-[#8CC63F] text-slate-950 shadow-md shadow-[#8CC63F]/20'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  {cat} <span className="opacity-70 ml-1">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Search + Sort */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search neighborhood, project, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8CC63F]"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-[#8CC63F] font-medium"
            >
              <option value="newest">Sort: Newest First</option>
              <option value="highest">Sort: Highest Rated</option>
              <option value="oldest">Sort: Oldest First</option>
            </select>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <main className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex justify-between items-center text-xs text-slate-400 font-mono">
          <span>
            Showing <strong className="text-white">{filteredReviews.length}</strong> of{' '}
            <strong className="text-white">{reviews.length}</strong> reviews
          </span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-[#8CC63F] hover:underline"
            >
              Clear Search
            </button>
          )}
        </div>

        {filteredReviews.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-3">
            <p className="text-slate-300 font-semibold">No reviews matched your filter.</p>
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReviews.map((review) => (
              <article
                key={review.id}
                className="bg-slate-900/80 border border-slate-800 hover:border-[#8CC63F]/50 rounded-2xl p-6 flex flex-col justify-between shadow-xl transition-all duration-200 relative"
              >
                <Quote className="w-8 h-8 text-[#8CC63F]/15 absolute top-5 right-5" />

                <div className="space-y-4">
                  {/* Top Row: Stars & Source */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? 'fill-[#8CC63F] text-[#8CC63F]'
                              : 'text-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400">
                      {review.source}
                    </span>
                  </div>

                  {/* Quote */}
                  <p className="text-slate-200 text-sm leading-relaxed">
                    "{review.quote}"
                  </p>

                  {/* Highlight Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {review.highlights.map((tag, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center space-x-1 text-[10px] bg-[#8CC63F]/10 text-[#8CC63F] border border-[#8CC63F]/25 px-2 py-0.5 rounded-md font-medium"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Author & Project Info */}
                <div className="pt-5 mt-5 border-t border-slate-800/80 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-white text-sm">{review.author}</h3>
                      <div className="flex items-center space-x-1 text-xs text-[#8CC63F] font-mono mt-0.5">
                        <MapPin className="w-3 h-3 flex-shrink-0" />
                        <span>{review.location}</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 whitespace-nowrap">
                      {review.date}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[11px] text-slate-400 truncate pr-2">
                      {review.project}
                    </span>
                    <button
                      onClick={() => handleToggleHelpful(review.id)}
                      className={`inline-flex items-center space-x-1 text-[11px] px-2 py-1 rounded-md border transition-colors ${
                        helpfulIds[review.id]
                          ? 'bg-[#8CC63F]/15 border-[#8CC63F]/40 text-[#8CC63F]'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <ThumbsUp className="w-3 h-3" />
                      <span>{helpfulIds[review.id] ? 'Helpful (1)' : 'Helpful'}</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-[#8CC63F]/30 rounded-3xl p-8 sm:p-12 text-center space-y-5 shadow-2xl">
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
            Ready to Work With Kyle Walker &amp; Walker Construction?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Join 180+ satisfied homeowners across North Vancouver, West Vancouver, and Greater Vancouver. Call{' '}
            <a href={`tel:${companyDetails.phone}`} className="text-[#8CC63F] font-bold hover:underline">
              {companyDetails.phoneFormatted}
            </a>{' '}
            or request your free on-site consultation today.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <button
              onClick={() => setIsContactOpen(true)}
              className="px-8 py-3.5 rounded-xl bg-[#8CC63F] text-slate-950 font-bold text-xs uppercase tracking-wider hover:bg-[#7CB334] shadow-lg shadow-[#8CC63F]/25 transition-all"
            >
              Schedule Free Consultation
            </button>
            <button
              onClick={() => setIsWriteReviewOpen(true)}
              className="px-6 py-3.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-bold text-xs uppercase tracking-wider hover:border-[#8CC63F] transition-all"
            >
              Leave Your Review
            </button>
          </div>
        </div>
      </main>

      <Footer onOpenContact={() => setIsContactOpen(true)} />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        initialEstimateData={null}
      />

      {/* Write a Review Modal */}
      {isWriteReviewOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-[#8CC63F]/40 rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl">
            <button
              onClick={() => setIsWriteReviewOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-950 border border-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-2xl font-heading font-extrabold text-white mb-1">
              Share Your Experience
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Review your project with Walker Construction &amp; Kyle Walker General Contractors.
            </p>

            {reviewSubmitted ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#8CC63F] mx-auto" />
                <h4 className="text-lg font-bold text-white">Thank You for Your Review!</h4>
                <p className="text-xs text-slate-400">Your review has been added to the page.</p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-semibold uppercase mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex & Sam Taylor"
                      value={newReview.author}
                      onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#8CC63F]"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-semibold uppercase mb-1">
                      Neighborhood / City *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Edgemont, North Vancouver"
                      value={newReview.location}
                      onChange={(e) => setNewReview({ ...newReview, location: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#8CC63F]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-semibold uppercase mb-1">
                      Project Category
                    </label>
                    <select
                      value={newReview.category}
                      onChange={(e) => setNewReview({ ...newReview, category: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#8CC63F]"
                    >
                      {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-300 font-semibold uppercase mb-1">
                      Star Rating
                    </label>
                    <select
                      value={newReview.rating}
                      onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#8CC63F]"
                    >
                      <option value={5}>5 Stars — Excellent</option>
                      <option value={4}>4 Stars — Very Good</option>
                      <option value={3}>3 Stars — Good</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold uppercase mb-1">
                    Project Title
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Custom Kitchen & Main Floor Renovation"
                    value={newReview.project}
                    onChange={(e) => setNewReview({ ...newReview, project: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#8CC63F]"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold uppercase mb-1">
                    Your Review *
                  </label>
                  <textarea
                    rows="4"
                    required
                    placeholder="Tell us about your experience with Kyle Walker and the team..."
                    value={newReview.quote}
                    onChange={(e) => setNewReview({ ...newReview, quote: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#8CC63F]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#8CC63F] text-slate-950 font-bold uppercase tracking-wider hover:bg-[#7CB334] transition-colors"
                >
                  Publish Review
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

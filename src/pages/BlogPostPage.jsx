import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  FileText,
  ChevronRight,
  Phone,
  ShieldCheck,
  BookOpen
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';
import blogsData from '../data/blogs.json';
import { companyDetails } from '../data/walkerData';

export default function BlogPostPage() {
  const { slug } = useParams();
  const [isContactOpen, setIsContactOpen] = useState(false);

  const post = blogsData.find((b) => b.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-heading font-bold">Article Not Found</h1>
          <Link to="/blog" className="text-[#8CC63F] font-bold hover:underline">
            &larr; Back to All Daily Guides
          </Link>
        </div>
      </div>
    );
  }

  const relatedPosts = blogsData.filter((b) => b.slug !== post.slug).slice(0, 3);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      '@type': 'Person',
      name: post.author
    },
    publisher: {
      '@type': 'Organization',
      name: companyDetails.name
    },
    keywords: post.keywords.join(', '),
    wordCount: post.wordCount
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#8CC63F] selection:text-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <Navbar
        onOpenEstimate={() => {}}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Article Hero */}
      <header className="pt-32 pb-14 bg-slate-950 text-white border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
            <Link to="/" className="hover:text-[#8CC63F]">Home</Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-[#8CC63F]">Blog</Link>
            <span>/</span>
            <span className="text-[#8CC63F]">{post.category}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-[#8CC63F] text-slate-950 text-xs font-extrabold uppercase px-3 py-1 rounded-md">
              {post.edition}
            </span>
            <span className="bg-slate-900 border border-slate-700 text-slate-300 text-xs font-mono px-3 py-1 rounded-md inline-flex items-center space-x-1">
              <MapPin className="w-3.5 h-3.5 text-[#8CC63F]" />
              <span>{post.locationTag}</span>
            </span>
            <span className="bg-slate-900 border border-slate-700 text-slate-300 text-xs font-mono px-3 py-1 rounded-md inline-flex items-center space-x-1">
              <FileText className="w-3.5 h-3.5 text-[#8CC63F]" />
              <span>{post.wordCount.toLocaleString()} Words</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight leading-tight">
            {post.title}
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-mono text-slate-400 border-t border-slate-800 pt-5">
            <span>By <strong className="text-white">{post.author}</strong></span>
            <span className="inline-flex items-center space-x-1.5">
              <Calendar className="w-4 h-4 text-[#8CC63F]" />
              <span>{post.date}</span>
            </span>
            <span className="inline-flex items-center space-x-1.5">
              <Clock className="w-4 h-4 text-[#8CC63F]" />
              <span>{post.readTimeMinutes} min read</span>
            </span>
          </div>
        </div>
      </header>

      {/* Main Content + Sidebar */}
      <main className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Article Body */}
          <div className="lg:col-span-8 space-y-8">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-72 sm:h-96 object-cover rounded-3xl shadow-xl border border-slate-200"
            />

            <article
              className="prose prose-lg prose-slate max-w-none prose-headings:font-heading prose-headings:font-extrabold prose-headings:text-slate-900 prose-a:text-[#8CC63F] prose-a:font-semibold"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Keyword Tags */}
            <div className="pt-8 border-t border-slate-200">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Localized Search Topics
              </h4>
              <div className="flex flex-wrap gap-2">
                {post.keywords.map((kw, i) => (
                  <span
                    key={i}
                    className="text-xs font-mono bg-slate-100 text-slate-700 border border-slate-200 px-3 py-1 rounded-lg"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            {/* Table of Contents */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
              <h3 className="font-heading font-bold text-slate-900 text-base flex items-center space-x-2">
                <BookOpen className="w-4 h-4 text-[#8CC63F]" />
                <span>In This Guide</span>
              </h3>
              <ul className="space-y-2.5 text-xs">
                {post.toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-slate-600 hover:text-[#8CC63F] font-medium flex items-start space-x-1.5 transition-colors"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#8CC63F] shrink-0 mt-0.5" />
                      <span>{item.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Internal Links Card */}
            <div className="bg-slate-950 text-white rounded-2xl p-6 space-y-4 shadow-xl border border-slate-800">
              <div className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#8CC63F] uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>Quick Site Links</span>
              </div>
              <h3 className="font-heading font-bold text-lg">
                Plan Your North Shore Project
              </h3>
              <div className="space-y-2 text-xs">
                <Link
                  to={post.serviceLink}
                  className="block p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-[#8CC63F] transition-colors font-semibold"
                >
                  Explore Featured Service &rarr;
                </Link>
                <Link
                  to={post.locationLink}
                  className="block p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-[#8CC63F] transition-colors font-semibold"
                >
                  View {post.locationTag} Page &rarr;
                </Link>
                <Link
                  to="/reviews"
                  className="block p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-[#8CC63F] transition-colors font-semibold"
                >
                  Read 20 Verified Client Reviews &rarr;
                </Link>
                <a
                  href="/#estimator"
                  className="block p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-[#8CC63F] transition-colors font-semibold"
                >
                  Launch Cost Calculator &rarr;
                </a>
              </div>

              <button
                onClick={() => setIsContactOpen(true)}
                className="w-full py-3.5 rounded-xl bg-[#8CC63F] text-slate-950 font-bold text-xs uppercase tracking-wider hover:bg-[#7CB334] transition-colors"
              >
                Request Free Consultation
              </button>

              <a
                href={`tel:${companyDetails.phone}`}
                className="flex items-center justify-center space-x-2 text-xs font-mono text-[#8CC63F] font-bold hover:underline pt-1"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Kyle: {companyDetails.phoneFormatted}</span>
              </a>
            </div>
          </aside>
        </div>

        {/* Related Daily Guides */}
        <section className="mt-20 pt-12 border-t border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-heading font-extrabold text-slate-900">
              More Daily Construction Guides
            </h2>
            <Link
              to="/blog"
              className="text-xs font-bold uppercase tracking-wider text-[#8CC63F] hover:underline"
            >
              View All Articles &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                to={`/blog/${rel.slug}`}
                className="group bg-slate-50 border border-slate-200 hover:border-[#8CC63F] rounded-2xl p-5 transition-all space-y-3"
              >
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span>{rel.date}</span>
                  <span className="text-[#8CC63F] font-bold">{rel.wordCount.toLocaleString()} words</span>
                </div>
                <h3 className="font-heading font-bold text-slate-900 group-hover:text-[#8CC63F] transition-colors text-base leading-snug">
                  {rel.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2">{rel.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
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

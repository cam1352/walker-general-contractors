import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function ContextualFAQ({
  title = 'Frequently Asked Questions',
  subtitle = 'Answers to the most common questions from local homeowners.',
  badge = 'Local FAQ',
  faqs = [],
  dark = false
}) {
  const [openId, setOpenId] = useState(faqs[0]?.id || null);

  if (!faqs || faqs.length === 0) return null;

  // JSON-LD FAQPage Schema for SEO rich results
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  return (
    <section
      className={`py-14 px-6 sm:px-8 rounded-3xl border my-12 ${
        dark
          ? 'bg-slate-900/70 border-slate-800 text-slate-100'
          : 'bg-slate-50 border-slate-200 text-slate-900'
      }`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mb-8 space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#8CC63F]/15 border border-[#8CC63F]/30 text-[#8CC63F] text-xs font-bold uppercase tracking-wider">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>{badge}</span>
        </div>
        <h2
          className={`text-2xl sm:text-3xl font-heading font-extrabold tracking-tight ${
            dark ? 'text-white' : 'text-slate-900'
          }`}
        >
          {title}
        </h2>
        <p className={`text-sm sm:text-base ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
          {subtitle}
        </p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className={`rounded-xl border overflow-hidden transition-all duration-200 ${
                dark
                  ? isOpen
                    ? 'bg-slate-950 border-[#8CC63F] shadow-md'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  : isOpen
                    ? 'bg-white border-[#8CC63F] shadow-md'
                    : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                aria-expanded={isOpen}
              >
                <span
                  className={`font-bold text-sm sm:text-base pr-6 ${
                    dark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {faq.question}
                </span>
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-[#8CC63F] shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-5 pb-5">
                  <p
                    className={`text-sm leading-relaxed ${
                      dark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

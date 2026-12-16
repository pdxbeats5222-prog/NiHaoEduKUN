import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  MessageCircle,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import {
  SEO_GUIDE_PAGES,
  COUNTRY_AND_TOPIC_NAV_LINKS,
  buildGuideWhatsAppUrl,
} from '../constants/seoPages';

interface SeoGuidePageProps {
  slug: string;
}

export default function SeoGuidePage({ slug }: SeoGuidePageProps) {
  const page = SEO_GUIDE_PAGES[slug];

  if (!page) {
    return null;
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const whatsappUrl = buildGuideWhatsAppUrl(page.whatsappTopic);

  return (
    <div className="w-full bg-white text-[#1d1d1f]">
      <SEOHead
        title={page.title}
        description={page.description}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: page.breadcrumbName, path: page.slug },
        ]}
        jsonLd={[faqSchema]}
      />

      {/* Hero Section (Above the Fold with Single H1 & WhatsApp Free Consultation CTA) */}
      <section className="relative pt-32 pb-16 sm:pb-20 bg-gradient-to-b from-[#f8fafc] via-[#fbfcfd] to-white border-b border-slate-200/70 overflow-hidden">
        <div className="absolute inset-0 architectural-grid-bg pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Visible Breadcrumb Trail */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-[#5a5a5c]">
            <Link to="/" className="hover:text-red-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#1d1d1f]">{page.breadcrumbName}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-200/80 text-red-700 text-xs font-bold mb-5">
                <span className="w-2 h-2 rounded-full bg-red-600" />
                <span>{page.badge}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#1d1d1f] leading-[1.1] mb-5">
                {page.h1}
              </h1>

              <p className="text-base sm:text-lg text-[#5a5a5c] leading-relaxed mb-6 max-w-2xl">
                {page.heroSummary}
              </p>

              <ul className="space-y-2.5 mb-8">
                {page.heroHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-semibold text-[#1d1d1f]">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Above-the-fold Conversion Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#128C7E] text-white px-7 py-4 rounded-full font-bold text-base shadow-lg shadow-emerald-500/20 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2.5"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  <span>Free Consultation on WhatsApp</span>
                </a>
                <Link
                  to="/contact"
                  className="bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white px-7 py-4 rounded-full font-bold text-base shadow-lg shadow-red-500/20 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Match My Budget &amp; Program</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[2.2rem] bg-white p-3 shadow-xl border border-slate-200/80">
                <div className="relative rounded-[1.8rem] overflow-hidden aspect-[4/3] bg-slate-100">
                  <img
                    src={page.heroImage}
                    alt={page.heroImageAlt}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-4 py-3.5 flex items-center justify-between text-xs text-[#5a5a5c]">
                  <span className="font-bold text-[#1d1d1f]">Hangzhou Direct Advisory Desk</span>
                  <span className="font-semibold text-emerald-700">+86 15968141445</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Facts / Cost & Eligibility Table */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1d1d1f] tracking-tight mb-3">
              {page.keyFactsTitle}
            </h2>
            <p className="text-base sm:text-lg text-[#5a5a5c] leading-relaxed">
              {page.keyFactsLead}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {page.keyFacts.map((fact) => (
              <div
                key={fact.label}
                className="p-6 rounded-3xl bg-[#f8fafc] border border-slate-200/80 shadow-xs"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-red-700 mb-1.5">
                  {fact.label}
                </p>
                <p className="text-xl font-extrabold text-[#1d1d1f] mb-1.5 tabular-nums">
                  {fact.value}
                </p>
                {fact.note && (
                  <p className="text-xs sm:text-sm text-[#5a5a5c] leading-relaxed">
                    {fact.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Content Sections (Each Starts With Direct 2-Sentence Answer for AI & Google) */}
      <section className="py-16 sm:py-24 bg-[#f8fafc] border-b border-slate-200/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {page.sections.map((sec, idx) => (
            <article
              key={sec.id}
              id={sec.id}
              className="bg-white rounded-[2rem] p-7 sm:p-10 border border-slate-200/80 shadow-xs"
            >
              <span className="inline-block text-xs font-mono font-bold text-red-700 mb-2">
                SECTION 0{idx + 1}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight mb-4">
                {sec.heading}
              </h2>

              {/* Direct 2-sentence answer highlighted cleanly for AI answer engines */}
              <p className="text-base sm:text-lg font-medium text-[#1d1d1f] bg-[#f8fafc] border-l-4 border-red-600 pl-4 py-3 pr-4 rounded-r-xl mb-5 leading-relaxed">
                {sec.directAnswer}
              </p>

              <div className="space-y-4 text-base text-[#5a5a5c] leading-relaxed">
                {sec.paragraphs.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-6 space-y-3 pt-5 border-t border-slate-100">
                  {sec.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-sm sm:text-base text-[#1d1d1f]">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 6-Question FAQ Section */}
      <section id="faq" className="py-16 sm:py-24 bg-white border-b border-slate-200/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex p-3 bg-red-50 border border-red-100 rounded-2xl mb-4">
              <HelpCircle className="w-7 h-7 text-red-600" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1d1d1f] tracking-tight mb-3">
              {page.faqHeading}
            </h2>
            <p className="text-base sm:text-lg text-[#5a5a5c] leading-relaxed max-w-2xl mx-auto">
              {page.faqLead}
            </p>
          </div>

          <div className="space-y-5">
            {page.faqs.map((faq) => (
              <div
                key={faq.question}
                className="bg-[#f8fafc] p-6 sm:p-8 rounded-3xl border border-slate-200/80"
              >
                <h3 className="text-lg sm:text-xl font-bold text-[#1d1d1f] mb-2.5">
                  {faq.question}
                </h3>
                <p className="text-sm sm:text-base text-[#5a5a5c] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Study in China Pages (Real <a href> Internal Links) */}
      <section className="py-16 bg-[#f8fafc] border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-8">
            <BookOpen className="w-5 h-5 text-red-600" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight">
              Related Study in China Guides
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {page.relatedLinks.map((rel) => (
              <Link
                key={rel.path}
                to={rel.path}
                className="bg-white p-6 rounded-3xl border border-slate-200/80 hover:border-red-400 shadow-xs hover:shadow-lg transition-all group flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-bold text-[#1d1d1f] group-hover:text-red-600 transition-colors mb-2">
                    {rel.title}
                  </h3>
                  <p className="text-sm text-[#5a5a5c] leading-relaxed mb-4">
                    {rel.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600">
                  Read Full Guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200/80">
            <p className="text-xs font-bold uppercase tracking-wider text-[#5a5a5c] mb-3">
              All Country &amp; Program Admissions Guides
            </p>
            <div className="flex flex-wrap gap-2.5">
              {COUNTRY_AND_TOPIC_NAV_LINKS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    item.path === page.slug
                      ? 'bg-[#1d1d1f] text-white border-[#1d1d1f]'
                      : 'bg-[#f8fafc] text-[#1d1d1f] border-slate-200 hover:border-red-500 hover:text-red-600'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Conversion Banner with WhatsApp Free Consultation Button */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#18181b] to-[#27272a] text-white rounded-[2.5rem] p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
                100% Free Admissions Assessment · Hangzhou HQ
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold !text-white tracking-tight mb-3">
                Ready to Apply to China for 2027?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Chat directly with our Hangzhou advisory team on WhatsApp (+86 15968141445) for a free eligibility review, scholarship matching, and step-by-step visa guidance.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>Free Consultation</span>
              </a>
              <Link
                to="/contact"
                className="px-6 py-4 rounded-full bg-white hover:bg-slate-100 text-[#1d1d1f] font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>Application Form</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

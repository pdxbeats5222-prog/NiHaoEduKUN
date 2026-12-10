import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  Clock,
  Award,
  Home as HomeIcon,
  MessageCircle,
  X,
  CheckCircle2,
  Shield,
  Users,
  FileText,
  CreditCard,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import {
  LATEST_LANGUAGE_PROGRAMS,
  LanguageProgram,
  buildProgramWhatsAppUrl,
} from '../constants/languagePrograms';
import { ChineseEducationCrest } from './ChineseEducationCrest';

type FilterKey = 'all' | 'hangzhou' | 'guangzhou' | 'other' | 'scholarship';

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Programs' },
  { key: 'hangzhou', label: 'Hangzhou' },
  { key: 'guangzhou', label: 'Guangzhou' },
  { key: 'other', label: 'Other Cities' },
  { key: 'scholarship', label: 'Scholarship Available' },
];

export default function LatestLanguagePrograms() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [selectedProgram, setSelectedProgram] = useState<LanguageProgram | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  // Open specific program modal when navigated from notification or shared link (?program=NH-U1041)
  useEffect(() => {
    const code = searchParams.get('program');
    if (code) {
      const matched = LATEST_LANGUAGE_PROGRAMS.find(
        (p) => p.code.toLowerCase() === code.toLowerCase()
      );
      if (matched) {
        setSelectedProgram(matched);
        const sectionEl = document.getElementById('latest-programs');
        if (sectionEl) {
          setTimeout(() => {
            sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 120);
        }
      }
    }
  }, [searchParams]);

  // Close modal on Escape key
  useEffect(() => {
    if (!selectedProgram) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProgram]);

  const handleCloseModal = () => {
    setSelectedProgram(null);
    if (searchParams.has('program')) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('program');
      setSearchParams(nextParams, { replace: true });
    }
  };

  const getFilterCount = (key: FilterKey) => {
    if (key === 'all') return LATEST_LANGUAGE_PROGRAMS.length;
    if (key === 'hangzhou') {
      return LATEST_LANGUAGE_PROGRAMS.filter((p) => p.city === 'Hangzhou').length;
    }
    if (key === 'guangzhou') {
      return LATEST_LANGUAGE_PROGRAMS.filter((p) => p.city === 'Guangzhou').length;
    }
    if (key === 'other') {
      return LATEST_LANGUAGE_PROGRAMS.filter(
        (p) => p.city !== 'Hangzhou' && p.city !== 'Guangzhou'
      ).length;
    }
    return LATEST_LANGUAGE_PROGRAMS.filter((p) => p.hasScholarship).length;
  };

  const filteredPrograms = useMemo(() => {
    switch (activeFilter) {
      case 'hangzhou':
        return LATEST_LANGUAGE_PROGRAMS.filter((p) => p.city === 'Hangzhou');
      case 'guangzhou':
        return LATEST_LANGUAGE_PROGRAMS.filter((p) => p.city === 'Guangzhou');
      case 'other':
        return LATEST_LANGUAGE_PROGRAMS.filter(
          (p) => p.city !== 'Hangzhou' && p.city !== 'Guangzhou'
        );
      case 'scholarship':
        return LATEST_LANGUAGE_PROGRAMS.filter((p) => p.hasScholarship);
      default:
        return LATEST_LANGUAGE_PROGRAMS;
    }
  }, [activeFilter]);

  return (
    <div id="latest-programs" className="mt-20 pt-16 border-t border-slate-200/80 scroll-mt-28">
      {/* Section Header with Chinese Seal Motif */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 text-xs font-semibold text-red-700 mb-3">
            <ChineseEducationCrest className="w-5 h-5 text-red-600 shrink-0" />
            <span>Latest 2027 &amp; Rolling Intakes</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="chinese-stamp px-2 py-0.5 text-[11px] border-red-600 text-red-700 bg-red-50/80 font-serif">
              语言进修
            </span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-bold text-[#1d1d1f] tracking-tight text-balance mb-3">
            Latest Non-Degree Chinese Language Programs
          </h3>
          <p className="text-base sm:text-lg text-[#5a5a5c] leading-relaxed">
            Compare all 7 verified university language intakes across Hangzhou, Guangzhou, Bengbu, and Lanzhou. Inspect full eligibility details or apply directly via WhatsApp with your program code.
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm text-[#5a5a5c] tabular-nums shrink-0">
          <span>
            <strong className="text-[#1d1d1f] font-bold">7</strong> Open Programs
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>
            <strong className="text-amber-700 font-bold">4</strong> With Scholarships
          </span>
        </div>
      </div>

      {/* City / Intake Interactive Filter Tabs */}
      <div className="mb-10 overflow-x-auto scrollbar-hide pb-1">
        <div
          role="tablist"
          aria-label="Filter Chinese language programs by city or scholarship"
          className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/75 backdrop-blur-xl border border-slate-200/80 shadow-[0_4px_20px_rgba(15,23,42,0.04)]"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.key;
            const count = getFilterCount(tab.key);
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.key)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                  isActive
                    ? 'bg-[#1d1d1f] text-white shadow-sm'
                    : 'text-[#5a5a5c] hover:text-[#1d1d1f] hover:bg-slate-100/80'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-xs font-mono tabular-nums ${
                    isActive ? 'text-amber-300' : 'text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Glassmorphism Program Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPrograms.map((program) => (
          <motion.article
            key={program.code}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="relative rounded-[1.75rem] bg-white/75 backdrop-blur-xl border border-slate-200/85 shadow-[0_8px_30px_rgba(15,23,42,0.04)] hover:shadow-[0_18px_42px_rgba(15,23,42,0.08)] hover:border-red-200/90 transition-all duration-200 flex flex-col justify-between overflow-hidden group"
          >
            {/* Subtle Chinese red-gold top hairline accent */}
            <div
              className={`h-1 w-full ${
                program.hasScholarship
                  ? 'bg-gradient-to-r from-red-600 via-amber-500 to-amber-400'
                  : 'bg-gradient-to-r from-slate-800 via-slate-600 to-red-600/80'
              }`}
            />

            <div className="p-6 sm:p-7 flex flex-col flex-grow">
              {/* Top Row: Program Code + Location + Scholarship Indicator */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2 text-xs font-medium text-[#5a5a5c] flex-wrap">
                  <span className="font-mono font-bold text-red-700 tracking-tight tabular-nums">
                    {program.code}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="inline-flex items-center gap-1 text-[#1d1d1f] font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-red-600 shrink-0" />
                    {program.city}
                  </span>
                  <span className="text-slate-400">({program.province})</span>
                </div>

                {program.hasScholarship && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200/90 px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0">
                    <Award className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    Scholarship
                  </span>
                )}
              </div>

              {/* Title */}
              <h4 className="text-lg sm:text-xl font-bold text-[#1d1d1f] leading-snug mb-5 group-hover:text-red-700 transition-colors">
                {program.title}
              </h4>

              {/* Core Structured Details */}
              <dl className="space-y-3.5 text-sm border-t border-slate-200/70 pt-4 mb-6 flex-grow">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-xs font-semibold text-[#5a5a5c] flex items-center gap-1.5 shrink-0 pt-0.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    Intake
                  </dt>
                  <dd className="text-right font-semibold text-[#1d1d1f] text-xs sm:text-sm leading-snug">
                    {program.intake}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 pt-3 border-t border-slate-100">
                  <dt className="text-xs font-semibold text-[#5a5a5c] flex items-center gap-1.5 shrink-0 pt-0.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    Duration
                  </dt>
                  <dd className="text-right font-semibold text-[#1d1d1f] text-xs sm:text-sm tabular-nums">
                    {program.duration}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 pt-3 border-t border-slate-100">
                  <dt className="text-xs font-semibold text-[#5a5a5c] flex items-center gap-1.5 shrink-0 pt-0.5">
                    <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                    Tuition Fee
                  </dt>
                  <dd className="text-right font-bold text-red-700 text-xs sm:text-sm tabular-nums leading-snug">
                    {program.tuition}
                  </dd>
                </div>

                {program.hasScholarship && (
                  <div className="pt-3 border-t border-slate-100">
                    <dt className="text-xs font-semibold text-amber-800 mb-1 flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      Scholarship Offer
                    </dt>
                    <dd className="text-xs text-amber-950/90 leading-relaxed font-medium bg-amber-50/75 border border-amber-200/70 rounded-xl px-3 py-2">
                      {program.scholarship}
                    </dd>
                  </div>
                )}

                <div className="pt-3 border-t border-slate-100">
                  <dt className="text-xs font-semibold text-[#5a5a5c] mb-1 flex items-center gap-1.5">
                    <HomeIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    Accommodation
                  </dt>
                  <dd className="text-xs text-[#5a5a5c] leading-relaxed tabular-nums">
                    {program.accommodation}
                  </dd>
                </div>
              </dl>

              {/* Card Action Footer */}
              <div className="pt-4 border-t border-slate-200/70 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedProgram(program)}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100/90 hover:bg-slate-200/90 text-[#1d1d1f] text-xs font-bold transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                >
                  <Info className="w-3.5 h-3.5 shrink-0" />
                  View Full Details
                </button>
                <a
                  href={buildProgramWhatsAppUrl(program)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-700 hover:to-amber-600 text-white text-xs font-bold shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                  Apply / Inquire Now
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Full Program Details Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="program-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-2xl bg-white/95 backdrop-blur-2xl rounded-[2rem] border border-white/60 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="bg-[#18181b] px-6 sm:px-8 py-6 flex items-start justify-between gap-4 relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-xs font-medium text-amber-300 mb-2 flex-wrap">
                    <span className="font-mono font-bold tracking-tight tabular-nums">
                      {selectedProgram.code}
                    </span>
                    <span aria-hidden="true" className="text-white/30">·</span>
                    <span>
                      {selectedProgram.city}, {selectedProgram.province}
                    </span>
                    {selectedProgram.hasScholarship && (
                      <>
                        <span aria-hidden="true" className="text-white/30">·</span>
                        <span className="text-emerald-300 font-semibold">
                          Scholarship Available
                        </span>
                      </>
                    )}
                  </div>
                  <h3
                    id="program-modal-title"
                    className="text-xl sm:text-2xl font-bold !text-white leading-snug"
                  >
                    {selectedProgram.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={handleCloseModal}
                  aria-label="Close program details"
                  className="relative z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                {/* Key Specifications Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/80">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#5a5a5c] mb-1">
                      <Calendar className="w-4 h-4 text-red-600" />
                      Intake &amp; Duration
                    </div>
                    <p className="text-sm font-bold text-[#1d1d1f]">
                      {selectedProgram.intake}
                    </p>
                    <p className="text-xs text-[#5a5a5c] mt-0.5 tabular-nums">
                      Duration: {selectedProgram.duration}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/80">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#5a5a5c] mb-1">
                      <Users className="w-4 h-4 text-red-600" />
                      Age Limit &amp; Deadline
                    </div>
                    <p className="text-sm font-bold text-[#1d1d1f] tabular-nums">
                      Age: {selectedProgram.ageLimit}
                    </p>
                    <p className="text-xs text-[#5a5a5c] mt-0.5 leading-snug">
                      Deadline: {selectedProgram.deadline}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/80">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#5a5a5c] mb-1">
                      <CreditCard className="w-4 h-4 text-red-600" />
                      Tuition &amp; Application Fee
                    </div>
                    <p className="text-sm font-bold text-red-700 tabular-nums">
                      {selectedProgram.tuition}
                    </p>
                    <p className="text-xs text-[#5a5a5c] mt-0.5 tabular-nums">
                      Application Fee: {selectedProgram.applicationFee}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/80">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#5a5a5c] mb-1">
                      <Shield className="w-4 h-4 text-red-600" />
                      Medical Insurance
                    </div>
                    <p className="text-sm font-bold text-[#1d1d1f] tabular-nums">
                      {selectedProgram.insurance}
                    </p>
                    <p className="text-xs text-[#5a5a5c] mt-0.5">
                      Mandatory international student coverage
                    </p>
                  </div>
                </div>

                {/* Scholarship Section */}
                <div
                  className={`p-5 rounded-2xl border ${
                    selectedProgram.hasScholarship
                      ? 'bg-amber-50/80 border-amber-200'
                      : 'bg-[#f8fafc] border-slate-200/80'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 mb-1.5">
                    <Award className="w-4 h-4 text-amber-600" />
                    Scholarship Details
                  </div>
                  <p className="text-sm font-semibold text-[#1d1d1f] leading-relaxed">
                    {selectedProgram.scholarship}
                  </p>
                </div>

                {/* Accommodation Section */}
                <div className="p-5 rounded-2xl bg-[#f8fafc] border border-slate-200/80">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5a5a5c] mb-1.5">
                    <HomeIcon className="w-4 h-4 text-red-600" />
                    Accommodation Options
                  </div>
                  <p className="text-sm font-medium text-[#1d1d1f] leading-relaxed tabular-nums">
                    {selectedProgram.accommodation}
                  </p>
                </div>

                {/* Highlights / Class Levels (HSK 3/4/5 tracks & notes) */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5a5a5c] mb-3">
                    <FileText className="w-4 h-4 text-red-600" />
                    Program Tracks &amp; Key Highlights
                  </div>
                  <ul className="space-y-2.5">
                    {selectedProgram.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#1d1d1f] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Modal Footer CTAs */}
              <div className="px-6 sm:px-8 py-5 bg-[#f8fafc] border-t border-slate-200/80 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={buildProgramWhatsAppUrl(selectedProgram)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-sm py-3.5 px-5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  Apply via WhatsApp ({selectedProgram.code})
                </a>
                <Link
                  to="/contact"
                  onClick={handleCloseModal}
                  state={{
                    program: 'Chinese Language Program',
                    message: `I would like to apply for ${selectedProgram.code} – ${selectedProgram.title} (${selectedProgram.city}, ${selectedProgram.intake}).`,
                  }}
                  className="px-5 py-3.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-[#1d1d1f] font-bold text-sm transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  Inquiry Form
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

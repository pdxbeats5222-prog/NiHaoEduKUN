import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  Globe,
  Bell,
  ChevronDown,
  Video,
  Award,
  MapPin,
  MessageCircle,
  ArrowRight,
  Calendar,
  Newspaper,
  GraduationCap,
  FileCheck2,
  Landmark,
  Flame,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { LATEST_LANGUAGE_PROGRAMS, buildProgramWhatsAppUrl } from '../constants/languagePrograms';
import {
  STUDY_CHINA_NEWS,
  buildNewsWhatsAppUrl,
  type NewsCategory,
} from '../constants/notificationNews';
import { BookVideoCallModal } from './BookVideoCallModal';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [notifTab, setNotifTab] = useState<'news' | 'programs'>('news');
  const [expandedNewsId, setExpandedNewsId] = useState<string | null>(
    STUDY_CHINA_NEWS[0]?.id ?? null
  );
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const notifContainerRef = useRef<HTMLDivElement>(null);
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const totalNotifCount = STUDY_CHINA_NEWS.length + LATEST_LANGUAGE_PROGRAMS.length;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isNotifOpen) return;
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('[data-notif-trigger="true"]')) {
        return;
      }
      if (
        notifContainerRef.current &&
        !notifContainerRef.current.contains(event.target as Node)
      ) {
        setIsNotifOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isNotifOpen]);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setIsLangMenuOpen(false);
  };

  const handleToggleNotifications = () => {
    setIsMobileMenuOpen(false);
    setIsLangMenuOpen(false);
    setIsNotifOpen((prev) => !prev);
  };

  const handleOpenProgramInWebsite = (programCode?: string) => {
    setIsNotifOpen(false);
    setIsMobileMenuOpen(false);
    const targetUrl = programCode
      ? `/?program=${encodeURIComponent(programCode)}#latest-programs`
      : '/#latest-programs';
    navigate(targetUrl);
    setTimeout(() => {
      const el = document.getElementById('latest-programs');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const handleGoToDeadlines = () => {
    setIsNotifOpen(false);
    setIsMobileMenuOpen(false);
    navigate('/#deadlines');
    setTimeout(() => {
      const el = document.getElementById('deadlines');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const handleNavigateTarget = (target: string) => {
    setIsNotifOpen(false);
    setIsMobileMenuOpen(false);
    navigate(target);
    const hashIndex = target.indexOf('#');
    if (hashIndex !== -1) {
      const hashId = target.slice(hashIndex + 1);
      setTimeout(() => {
        const el = document.getElementById(hashId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 140);
    }
  };

  const getCategoryMeta = (category: NewsCategory) => {
    switch (category) {
      case 'CSC Scholarship':
        return { color: 'text-red-700', Icon: Award };
      case 'Provincial Aid':
        return { color: 'text-amber-700', Icon: Landmark };
      case 'Visa & JW202':
        return { color: 'text-emerald-700', Icon: FileCheck2 };
      case '2027 Intake':
        return { color: 'text-orange-700', Icon: Flame };
      default:
        return { color: 'text-blue-700', Icon: GraduationCap };
    }
  };

  const navLinks = [
    { name: t('Home'), path: '/' },
    { name: t('Services'), path: '/services' },
    { name: t('About'), path: '/about' },
    { name: t('Resources'), path: '/resources' },
    { name: t('Partners', { defaultValue: 'Partners' }), path: '/become-a-partner' },
  ];

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी' },
    { code: 'zh', name: '中文' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
    { code: 'ru', name: 'Русский' },
    { code: 'ar', name: 'العربية' },
    { code: 'pt', name: 'Português' },
    { code: 'th', name: 'ภาษาไทย' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 sm:pt-6 pointer-events-none">
      <div 
        className={`mx-auto w-full max-w-7xl pointer-events-auto transition-all duration-500 relative ${
          isScrolled || location.pathname !== '/'
            ? 'bg-white/40 backdrop-blur-2xl saturate-200 border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.08)] rounded-full py-2 px-6'
            : 'bg-white/20 backdrop-blur-lg border border-white/30 shadow-[0_4px_24px_rgba(0,0,0,0.04)] rounded-full py-3 px-6 sm:px-8'
        }`}
      >
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 cursor-pointer group">
            <motion.img 
              src="https://lh3.googleusercontent.com/u/0/d/1mOhv5T049YvaZY11iRie6C5Yxuk0XQC2" 
              alt="Nihao.edu Logo" 
              referrerPolicy="no-referrer"
              className="h-12 w-auto object-contain" 
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (target.src !== '/logo2.png') {
                  target.src = '/logo2.png';
                }
              }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              animate={{
                y: [0, -4, 0],
              }}
              transition={{
                y: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                scale: { type: "spring", stiffness: 300 },
                rotate: { type: "spring", stiffness: 300 }
              }}
            />
            <span className="text-xl font-bold tracking-tight text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors">
              Nihao.edu
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-sm font-semibold transition-colors text-[#1d1d1f] hover:text-[#0071e3]"
              >
                {link.name}
              </Link>
            ))}
            
            <div className="flex items-center gap-4 pl-4 border-l border-gray-200/50">
              {/* Language Switcher */}
              <div className="relative">
                <button 
                  onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                  className="flex items-center gap-1.5 p-2 text-[#1d1d1f] hover:text-[#0071e3] transition-colors rounded-full hover:bg-white/50 group"
                >
                  <Globe className="w-5 h-5 text-gray-500 group-hover:text-[#0071e3]" />
                  <span className="text-xs font-bold uppercase">{i18n.language.split('-')[0]}</span>
                  <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isLangMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isLangMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-36 bg-white/95 backdrop-blur-xl border border-white/50 shadow-2xl rounded-2xl overflow-hidden py-1 max-h-80 overflow-y-auto"
                    >
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => changeLanguage(lang.code)}
                          className={`w-full text-left px-4 py-2.5 text-sm font-semibold transition-colors flex items-center justify-between group ${
                            i18n.language.startsWith(lang.code) ? 'text-[#0071e3] bg-blue-50/50' : 'text-[#1d1d1f] hover:bg-gray-50'
                          }`}
                        >
                          {lang.name}
                          {i18n.language.startsWith(lang.code) && <div className="w-1.5 h-1.5 rounded-full bg-[#0071e3]" />}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button 
                type="button"
                data-notif-trigger="true"
                onClick={handleToggleNotifications}
                aria-label="Open Study in China news and latest program notifications"
                aria-expanded={isNotifOpen}
                className="relative p-2 text-[#1d1d1f] hover:text-[#0071e3] transition-colors rounded-full hover:bg-white/50 group cursor-pointer"
              >
                <Bell className="w-5 h-5 text-gray-600 group-hover:text-red-600 group-hover:rotate-12 transition-transform" />
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-red-600 text-white text-[10px] font-bold rounded-full border-2 border-white flex items-center justify-center tabular-nums">
                  {totalNotifCount}
                </span>
              </button>

              <Link
                to="/contact"
                className="bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white px-5 py-2 rounded-full text-xs font-bold shadow-md shadow-red-500/20 hover:shadow-lg hover:shadow-red-500/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap"
              >
                {t('Get Your Place')}
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <button 
              type="button"
              onClick={() => changeLanguage(i18n.language.startsWith('en') ? 'zh' : 'en')}
              className="p-1.5 text-[#1d1d1f] flex items-center gap-1"
            >
              <Globe className="w-4 h-4 text-gray-500" />
              <span className="text-[11px] font-bold uppercase">{i18n.language.split('-')[0]}</span>
            </button>
            <button 
              type="button"
              data-notif-trigger="true"
              onClick={handleToggleNotifications}
              aria-label="Open Study in China news and latest program notifications"
              aria-expanded={isNotifOpen}
              className="relative p-1.5 text-[#1d1d1f] hover:text-red-600 transition-colors rounded-full cursor-pointer"
            >
              <Bell className="w-4 h-4 text-gray-600" />
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 bg-red-600 text-white text-[9px] font-bold rounded-full border border-white flex items-center justify-center tabular-nums">
                {totalNotifCount}
              </span>
            </button>
            <button
              type="button"
              className="p-1.5"
              onClick={() => {
                setIsNotifOpen(false);
                setIsMobileMenuOpen(!isMobileMenuOpen);
              }}
            >
              {isMobileMenuOpen ? (
                <X className="text-[#1d1d1f] w-6 h-6" />
              ) : (
                <Menu className="text-[#1d1d1f] w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Study in China News & Latest Programs Notification Panel (Desktop & Mobile) */}
      <div ref={notifContainerRef} className="mx-auto w-full max-w-7xl relative">
        <AnimatePresence>
          {isNotifOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-auto absolute right-0 mt-3 w-full sm:w-[460px] max-w-[calc(100vw-2rem)] bg-white/95 backdrop-blur-2xl border border-slate-200/90 shadow-[0_24px_64px_rgba(15,23,42,0.16)] rounded-[1.75rem] overflow-hidden z-50"
            >
              {/* Panel Header */}
              <div className="bg-[#18181b] px-5 py-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold text-amber-300 tracking-wide">
                    Study in China · CSC & 2027 Alerts
                  </p>
                  <h3 className="text-base font-bold !text-white leading-tight mt-0.5">
                    News, Scholarships & Intakes
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsNotifOpen(false)}
                  aria-label="Close notifications"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Segmented Tab Switcher */}
              <div className="px-3.5 py-2.5 bg-[#f8fafc] border-b border-slate-200/80 grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setNotifTab('news')}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    notifTab === 'news'
                      ? 'bg-[#18181b] text-white shadow-sm'
                      : 'bg-white text-[#5a5a5c] hover:text-[#1d1d1f] border border-slate-200/80'
                  }`}
                >
                  <Newspaper className="w-3.5 h-3.5 shrink-0" />
                  <span>News & CSC</span>
                  <span
                    className={`ml-0.5 text-[10px] font-bold tabular-nums ${
                      notifTab === 'news' ? 'text-amber-300' : 'text-red-600'
                    }`}
                  >
                    ({STUDY_CHINA_NEWS.length})
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setNotifTab('programs')}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    notifTab === 'programs'
                      ? 'bg-[#18181b] text-white shadow-sm'
                      : 'bg-white text-[#5a5a5c] hover:text-[#1d1d1f] border border-slate-200/80'
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                  <span>Language Programs</span>
                  <span
                    className={`ml-0.5 text-[10px] font-bold tabular-nums ${
                      notifTab === 'programs' ? 'text-amber-300' : 'text-red-600'
                    }`}
                  >
                    ({LATEST_LANGUAGE_PROGRAMS.length})
                  </span>
                </button>
              </div>

              {/* Scrollable Notification Feed */}
              <div className="max-h-[58vh] overflow-y-auto divide-y divide-slate-100">
                {notifTab === 'news'
                  ? STUDY_CHINA_NEWS.map((item) => {
                      const isExpanded = expandedNewsId === item.id;
                      const { color, Icon } = getCategoryMeta(item.category);

                      return (
                        <div
                          key={item.id}
                          className="p-4 hover:bg-[#f8fafc] transition-colors"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedNewsId(isExpanded ? null : item.id)
                            }
                            aria-expanded={isExpanded}
                            className="w-full text-left cursor-pointer group"
                          >
                            <div className="flex items-center justify-between gap-2 mb-1.5">
                              <div className="flex items-center gap-1.5 text-[11px] flex-wrap">
                                <span
                                  className={`inline-flex items-center gap-1 font-bold ${color}`}
                                >
                                  <Icon className="w-3 h-3 shrink-0" />
                                  {item.category}
                                </span>
                                <span aria-hidden="true" className="text-slate-300">
                                  ·
                                </span>
                                <span className="text-[#5a5a5c] font-medium tabular-nums">
                                  {item.date}
                                </span>
                                {item.isHot && (
                                  <>
                                    <span aria-hidden="true" className="text-slate-300">
                                      ·
                                    </span>
                                    <span className="font-extrabold text-red-600 tracking-wide">
                                      NEW
                                    </span>
                                  </>
                                )}
                              </div>
                              <ChevronDown
                                className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                                  isExpanded ? 'rotate-180 text-[#1d1d1f]' : ''
                                }`}
                              />
                            </div>

                            <p className="text-sm font-bold text-[#1d1d1f] group-hover:text-red-700 transition-colors leading-snug">
                              {item.title}
                            </p>
                            <p className="text-xs text-[#5a5a5c] mt-1 leading-relaxed">
                              {item.summary}
                            </p>
                          </button>

                          {isExpanded && (
                            <div className="mt-3 pt-3 border-t border-slate-200/70 space-y-2">
                              <ul className="space-y-1.5 text-xs text-[#3a3a3c] leading-relaxed">
                                {item.details.map((point, idx) => (
                                  <li key={idx} className="flex items-start gap-2">
                                    <span
                                      aria-hidden="true"
                                      className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-600 shrink-0"
                                    />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          <div className="mt-3 flex items-center gap-2">
                            <a
                              href={buildNewsWhatsAppUrl(item)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#128C7E] text-white text-[11px] font-bold transition-colors inline-flex items-center gap-1 whitespace-nowrap"
                            >
                              <MessageCircle className="w-3 h-3 shrink-0" />
                              {item.whatsappLabel}
                            </a>
                            <Link
                              to={item.actionTarget}
                              onClick={() => {
                                setIsNotifOpen(false);
                                setIsMobileMenuOpen(false);
                              }}
                              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#1d1d1f] text-[11px] font-semibold transition-colors inline-flex items-center gap-1 whitespace-nowrap"
                            >
                              <span>{item.actionLabel}</span>
                              <ArrowRight className="w-3 h-3" />
                            </Link>
                          </div>
                        </div>
                      );
                    })
                  : LATEST_LANGUAGE_PROGRAMS.map((program) => (
                      <div
                        key={program.code}
                        className="p-4 hover:bg-[#f8fafc] transition-colors flex items-start justify-between gap-3"
                      >
                        <Link
                          to={`/?program=${encodeURIComponent(program.code)}#latest-programs`}
                          onClick={() => {
                            setIsNotifOpen(false);
                            setIsMobileMenuOpen(false);
                          }}
                          className="text-left flex-1 min-w-0 group block"
                        >
                          <div className="flex items-center gap-2 text-[11px] text-[#5a5a5c] mb-1 flex-wrap">
                            <span className="font-mono font-bold text-red-700 tabular-nums">
                              {program.code}
                            </span>
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                            <span className="inline-flex items-center gap-0.5 font-semibold text-[#1d1d1f]">
                              <MapPin className="w-3 h-3 text-red-600" />
                              {program.city}
                            </span>
                            {program.hasScholarship && (
                              <>
                                <span aria-hidden="true" className="text-slate-300">
                                  ·
                                </span>
                                <span className="inline-flex items-center gap-0.5 font-bold text-amber-700">
                                  <Award className="w-3 h-3 text-amber-600" />
                                  Scholarship
                                </span>
                              </>
                            )}
                          </div>
                          <p className="text-sm font-bold text-[#1d1d1f] group-hover:text-red-700 transition-colors leading-snug">
                            {program.title}
                          </p>
                          <p className="text-xs text-[#5a5a5c] mt-1 tabular-nums">
                            {program.intake} ·{' '}
                            <strong className="text-[#1d1d1f]">{program.tuition}</strong>
                          </p>
                        </Link>

                        <div className="flex flex-col gap-1.5 shrink-0 pt-0.5">
                          <a
                            href={buildProgramWhatsAppUrl(program)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#128C7E] text-white text-[11px] font-bold transition-colors flex items-center justify-center gap-1 whitespace-nowrap"
                          >
                            <MessageCircle className="w-3 h-3 shrink-0" />
                            Apply
                          </a>
                          <Link
                            to={`/?program=${encodeURIComponent(program.code)}#latest-programs`}
                            onClick={() => {
                              setIsNotifOpen(false);
                              setIsMobileMenuOpen(false);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#1d1d1f] text-[11px] font-semibold transition-colors whitespace-nowrap text-center"
                          >
                            Details
                          </Link>
                        </div>
                      </div>
                    ))}
              </div>

              {/* Panel Footer Actions */}
              <div className="p-3.5 bg-[#f8fafc] border-t border-slate-200/80 flex items-center justify-between gap-2">
                <Link
                  to="/#latest-programs"
                  onClick={() => {
                    setIsNotifOpen(false);
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-700 hover:to-amber-600 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <span>View All 7 Programs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/#deadlines"
                  onClick={() => {
                    setIsNotifOpen(false);
                    setIsMobileMenuOpen(false);
                  }}
                  className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-[#1d1d1f] text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Calendar className="w-3.5 h-3.5 text-amber-600" />
                  Deadlines
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-full left-0 right-0 mt-4 mx-4 sm:mx-6 pointer-events-auto bg-white/90 backdrop-blur-3xl saturate-200 border border-white/50 shadow-[0_16px_40px_rgba(0,0,0,0.1)] rounded-3xl overflow-hidden"
          >
            <div className="px-6 py-8 space-y-2 flex flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-[#1d1d1f] font-bold text-lg py-3 px-4 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="pt-4 mt-4 border-t border-gray-100 grid grid-cols-2 gap-4">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    className={`py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                      i18n.language.startsWith(lang.code) 
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
                        : 'bg-gray-100 text-[#1d1d1f] hover:bg-gray-200'
                    }`}
                  >
                    <Globe className="w-4 h-4" />
                    {lang.name}
                  </button>
                ))}
              </div>

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsVideoModalOpen(true);
                }}
                className="bg-slate-900 text-white px-5 py-3.5 rounded-xl font-bold text-center mt-4 flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
              >
                <Video className="w-5 h-5 text-amber-400" />
                Book 1-on-1 Video Call
              </button>

              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-red-600 text-white px-5 py-3.5 rounded-xl font-bold text-center mt-2 flex items-center justify-center gap-2 shadow-lg shadow-red-500/30 active:scale-95 transition-all"
              >
                {t('Contact Us')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Book Video Call Modal */}
      <BookVideoCallModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
      />
    </header>
  );
}

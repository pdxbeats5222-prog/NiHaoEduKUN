import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play, BookOpen, Globe2, Briefcase, CheckCircle2, Star, Download, Instagram, Youtube, Info, HelpCircle, Volume2, VolumeX, Video, Calendar, DollarSign, Award, ShieldCheck, Sparkles, GraduationCap, Building2, FileText, MapPin, Handshake, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { WHATSAPP_LINK, INSTAGRAM_LINK, YOUTUBE_LINK } from '../constants';
import { LATEST_LANGUAGE_PROGRAMS } from '../constants/languagePrograms';
import { COUNTRY_AND_TOPIC_NAV_LINKS } from '../constants/seoPages';
import Deadlines from '../components/Deadlines';
import PartnerUniversitiesMarquee from '../components/PartnerUniversitiesMarquee';
import UniversityMap from '../components/UniversityMap';
import { BookVideoCallModal } from '../components/BookVideoCallModal';
import { ChineseAestheticHeroBanner } from '../components/Chinese3DLantern';
import { ChineseEducationCrest } from '../components/ChineseEducationCrest';
import RequiredDocuments from '../components/RequiredDocuments';
import LatestLanguagePrograms from '../components/LatestLanguagePrograms';
import SEOHead from '../components/SEOHead';

export default function Home() {
  const { t } = useTranslation();
  const [isMuted, setIsMuted] = useState(true);
  const [isIframeLoading, setIsIframeLoading] = useState(true);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [videoModalTopic, setVideoModalTopic] = useState<string>('career');
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const videoSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '600px', // start loading when 600px from viewport
        threshold: 0.01,
      }
    );

    if (videoSectionRef.current) {
      observer.observe(videoSectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (iframeRef.current && iframeRef.current.contentWindow) {
      const func = nextMuted ? 'mute' : 'unMute';
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func }),
        '*'
      );
    }
  };


  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "Nihao.edu",
    "alternateName": "Nihao Education",
    "url": "https://nihaoedu.org/",
    "logo": "https://nihaoedu.org/logo2.png",
    "description": "Nihao.edu is a global Study in China admissions consultancy headquartered in Hangzhou, helping international students from Thailand, Russia, India, Pakistan, Bangladesh, Nepal, Kazakhstan, Singapore, USA, Canada, Africa, and Europe secure Chinese university admissions, CSC scholarships, and X1/X2 student visas.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Block A, Xipei Education Building, 280 Xuelin St, Xiasha Higher Education Zone",
      "addressLocality": "Hangzhou",
      "addressRegion": "Zhejiang",
      "addressCountry": "CN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+86-159-6814-1445",
      "email": "nihaoedu@gmail.com",
      "contactType": "admissions",
      "areaServed": [
        "Thailand",
        "Russia",
        "India",
        "Pakistan",
        "Bangladesh",
        "Nepal",
        "Kazakhstan",
        "Singapore",
        "United States",
        "Canada",
        "Africa",
        "Europe"
      ],
      "availableLanguage": ["en", "th", "ru", "hi", "zh", "fr", "es", "ar", "pt"]
    },
    "sameAs": [
      INSTAGRAM_LINK,
      YOUTUBE_LINK
    ]
  };

  const languageProgramsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Latest Non-Degree Chinese Language Programs in China",
    "itemListElement": LATEST_LANGUAGE_PROGRAMS.map((program, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "item": {
        "@type": "Course",
        "courseCode": program.code,
        "name": `${program.title} – ${program.city}, China`,
        "description": `${program.intake} · ${program.duration} · Tuition: ${program.tuition} · ${program.scholarship}`,
        "provider": {
          "@type": "EducationalOrganization",
          "name": "Nihao.edu",
          "url": "https://nihaoedu.org/"
        }
      }
    }))
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Can I study in China in English?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, many top-tier Chinese universities offer a wide range of English-taught programs for Bachelor's, Master's, and PhD degrees. Popular fields include Business, Engineering, Medicine (MBBS), and Computer Science."
        }
      },
      {
        "@type": "Question",
        "name": "How do I apply for the Chinese Government Scholarship (CSC)?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The CSC application process starts between January and April each year. You must apply through the official portal, select your target universities, and provide all required academic and medical documents. Alternatively, you can apply directly through us to guarantee yours! Since we collaborate directly with top universities in China, we can assist you in getting a confirmed admission. Our fee is exceptionally affordable: only a 500 RMB registration fee and a 2,500 RMB service fee."
        }
      },
      {
        "@type": "Question",
        "name": "What is the difference between X1 and X2 student visas?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The X1 visa is for long-term study (more than 180 days) and must be converted into a Residence Permit within 30 days of arrival. The X2 visa is for shorter studies (up to 180 days). Both require a valid JW202/JW201 form and an admission letter."
        }
      },
      {
        "@type": "Question",
        "name": "Are degrees from Chinese universities recognized globally?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, degrees from accredited Chinese universities are globally recognized. China has mutual recognition agreements with many countries, and top universities like Tsinghua, Fudan, and Zhejiang U rank highly in QS world rankings."
        }
      },
      {
        "@type": "Question",
        "name": "What is the average cost of living for international students in China?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "International students can expect to spend between $300 to $700 USD per month depending on the city. Cities like Shanghai and Beijing are more expensive, while Hangzhou, Nanjing, and inland cities offer a very high quality of life at a lower cost."
        }
      },
      {
        "@type": "Question",
        "name": "Can I study in China without HSK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, you can study in China without HSK by choosing accredited English-taught Bachelor's, Master's, PhD, or MBBS programs, or by enrolling in a beginner non-degree Chinese language course in Hangzhou or Guangzhou starting from zero Mandarin."
        }
      }
    ]
  };

  return (
    <div className="w-full">
      <SEOHead
        title="Study in China 2027 | CSC Scholarships & Admissions – Nihao.edu"
        description="Free help with Chinese university admission, CSC scholarships, language programs and X1 visa. Students from 100+ countries. Apply with Nihao.edu."
        jsonLd={[organizationSchema, languageProgramsSchema, faqSchema]}
      />
      {/* Section 1: The Hero Area */}
      <section className="relative pt-32 pb-20 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#f8fafc] via-[#fbfcfd] to-white border-b border-slate-200/60">
        {/* Subtle Architectural Hairline Grid */}
        <div className="absolute inset-0 architectural-grid-bg pointer-events-none" />

        {/* Subtle Executive Ambient Lighting */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[380px] bg-gradient-to-b from-slate-200/40 via-red-500/[0.03] to-transparent blur-3xl rounded-full pointer-events-none" />
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-red-50/90 border border-red-200/80 text-red-700 text-xs sm:text-sm font-semibold mb-6 shadow-xs backdrop-blur-md"
              >
                <span className="chinese-stamp px-1.5 py-0.2 text-[10px] font-bold border-red-600 text-red-600 bg-red-100/50">留学</span>
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                <span>Official Study in China Higher Education Advisory</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 text-[#1d1d1f] leading-[1.1]">
                  <span className="bg-gradient-to-r from-red-600 via-red-500 to-amber-500 bg-clip-text text-transparent drop-shadow-sm">{t('Study in China.')}</span> <br />
                  <span className="text-[#1d1d1f]">{t('Brilliantly simple.')}</span>
                </h1>
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-lg sm:text-xl lg:text-2xl text-[#5a5a5c] mb-8 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed"
              >
                {t('Hero Subtitle')}
              </motion.h2>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-8"
              >
                {/* Start Your Free Application Button */}
                <Link 
                  to="/contact" 
                  className="w-full sm:w-auto bg-gradient-to-r from-red-600 via-red-500 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white px-7 py-4 rounded-full font-bold text-base shadow-xl shadow-red-500/25 hover:shadow-2xl hover:shadow-red-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2.5 group text-center cursor-pointer"
                >
                  <Sparkles className="w-5 h-5 text-amber-200 group-hover:rotate-12 transition-transform" />
                  <span className="tracking-tight">Start Your Free Application</span>
                </Link>

                {/* Above-the-fold WhatsApp Free Consultation CTA */}
                <a
                  href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hello Nihao Education! I would like a Free Consultation about studying in China for 2027.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-[#25D366] hover:bg-[#128C7E] text-white px-7 py-4 rounded-full font-bold text-base shadow-lg shadow-emerald-500/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2.5 text-center cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  <span className="tracking-tight">Free Consultation</span>
                </a>

                {/* Become a Partner Button */}
                <Link 
                  to="/become-a-partner" 
                  className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-200 hover:border-amber-400/80 px-7 py-4 rounded-full font-bold text-base shadow-md shadow-slate-200/50 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2.5 group text-center cursor-pointer"
                >
                  <Handshake className="w-5 h-5 text-amber-600 group-hover:scale-110 transition-transform" />
                  <span className="tracking-tight">Become a Partner</span>
                </Link>

                {/* Watch About Us Button */}
                <Link 
                  to="/about" 
                  state={{ unmute: true }}
                  className="w-full sm:w-auto text-slate-700 hover:text-red-600 px-4 py-3 rounded-full font-semibold text-sm hover:bg-white/80 transition-all duration-200 flex items-center justify-center gap-2 group text-center cursor-pointer"
                >
                  <div className="w-7 h-7 rounded-full bg-red-50 text-red-600 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors shadow-xs">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5 group-hover:scale-110 transition-transform" />
                  </div>
                  <span className="tracking-tight">{t('Watch About Us')}</span>
                </Link>
              </motion.div>

              {/* Trust Indicators Bar */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="pt-4 border-t border-slate-200/60 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-600 font-medium"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span><strong>10,000+</strong> Students Placed</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-500 font-bold">★ 4.9/5</span>
                  <span>Student Satisfaction</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-red-600 font-bold">100%</span>
                  <span>CSC & Visa Guidance</span>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Hero Student Showcase Card */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative w-full max-w-md sm:max-w-lg lg:max-w-none"
              >
                {/* Background Decorative Arch/Shape with Orange Accent */}
                <div className="absolute -inset-2 bg-gradient-to-tr from-amber-500/20 via-red-500/20 to-orange-400/30 rounded-[2.5rem] blur-xl opacity-80 pointer-events-none"></div>
                
                {/* Main Card Container */}
                <div className="relative rounded-[2.2rem] bg-white/80 backdrop-blur-xl border border-white/80 p-3 sm:p-4 shadow-[0_20px_50px_rgba(220,38,38,0.12)] overflow-hidden">
                  
                  {/* Backdrop Curved Accent (IDP-style orange curve element) */}
                  <div className="absolute -top-12 -right-12 w-48 h-48 bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 rounded-full opacity-20 blur-lg pointer-events-none"></div>
                  <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-red-500/15 rounded-full blur-xl pointer-events-none"></div>

                  {/* Student Portrait Image */}
                  <div className="relative rounded-[1.8rem] overflow-hidden bg-gradient-to-b from-amber-50 to-red-50 aspect-[4/5] shadow-inner">
                    <img 
                      src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=900" 
                      alt="International Student studying in China" 
                      fetchPriority="high"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                    />

                    {/* Gradient Overlay for subtle text contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 pointer-events-none"></div>

                    {/* Floating Badge Top Left: Dreams Took Flight */}
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.6 }}
                      className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-lg border border-white/60 flex items-center gap-2.5 z-10"
                    >
                      <div className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold text-sm shrink-0">
                        🎓
                      </div>
                      <div>
                        <p className="text-[11px] font-extrabold text-[#1d1d1f] leading-tight">10,000+ Dreams</p>
                        <p className="text-[9px] text-slate-500 font-medium">Took flight with Nihao</p>
                      </div>
                    </motion.div>

                    {/* Floating Badge Bottom Right: 100% Scholarship Success */}
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.8 }}
                      className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl border border-amber-200/60 flex items-center gap-3 z-10"
                    >
                      <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-500 to-red-500 text-white flex items-center justify-center font-bold text-base shadow-xs shrink-0">
                        ✨
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#1d1d1f]">100% CSC Scholarship</p>
                        <p className="text-[10px] text-red-600 font-semibold">Fully Funded Admissions</p>
                      </div>
                    </motion.div>

                    {/* Floating Badge Bottom Left: Hangzhou HQ */}
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 1.0 }}
                      className="absolute bottom-4 left-4 bg-[#1d1d1f]/90 text-white backdrop-blur-md px-3 py-1.5 rounded-xl shadow-md border border-white/20 flex items-center gap-1.5 z-10"
                    >
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                      <span className="text-[10px] font-bold tracking-wide">Hangzhou & Shanghai HQ</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>

        <motion.div 
          ref={videoSectionRef}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-16 max-w-6xl mx-auto w-full px-4 relative z-10"
        >
          <div className="relative w-full aspect-video rounded-[2rem] overflow-hidden bg-black shadow-[0_20px_60px_rgba(0,0,0,0.1)]">
            {isNearViewport && (
              <iframe
                ref={iframeRef}
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/BH65NxtM2yg?autoplay=1&mute=1&loop=1&playlist=BH65NxtM2yg&controls=0&playsinline=1&rel=0&enablejsapi=1&vq=hd1080"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                onLoad={() => {
                  setIsIframeLoading(false);
                  if (iframeRef.current && iframeRef.current.contentWindow) {
                    iframeRef.current.contentWindow.postMessage(
                      JSON.stringify({ event: "command", func: "setPlaybackQuality", args: ["hd1080"] }),
                      "*"
                    );
                  }
                }}
                className="absolute top-1/2 left-1/2 w-[101%] h-[101%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{border: 'none', display: 'block'}}
              />
            )}

            {/* Blur loading overlay placeholder */}
            <div 
              className={`absolute inset-0 z-20 flex items-center justify-center overflow-hidden transition-all duration-1000 ease-out pointer-events-none ${
                isIframeLoading ? "opacity-100 visible scale-100" : "opacity-0 invisible scale-105"
              }`}
            >
              <img 
                src="/about_hero.jpg" 
                alt="Nihao Education Hangzhou campus video preview" 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover blur-xl scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/10" />
              <div className="absolute flex flex-col items-center gap-3">
                <div className="w-12 h-12 border-4 border-orange-500/35 border-t-orange-500 rounded-full animate-spin shadow-lg" />
              </div>
            </div>

            {/* Custom Sound Toggle Overlay HUD */}
            <div className="absolute bottom-6 right-6 z-30">
              <button 
                onClick={handleToggleMute}
                className="bg-black/60 hover:bg-black/80 backdrop-blur-xl p-4 rounded-full border border-white/20 transition-all active:scale-95 group shadow-lg flex items-center justify-center cursor-pointer shadow-black/40"
                aria-label={isMuted ? "Unmute video" : "Mute video"}
              >
                <motion.div
                  key={isMuted ? 'muted' : 'unmuted'}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-2"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-5 h-5 text-white" />
                      <span className="text-white text-xs font-bold pr-1 select-none">{t('Click to Unmute')}</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-5 h-5 text-white" />
                      <span className="text-white text-xs font-bold pr-1 select-none">{t('Mute')}</span>
                    </>
                  )}
                </motion.div>
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Partner Universities Marquee (right after hero video) */}
      <PartnerUniversitiesMarquee />

      {/* Chinese Heritage Architectural Banner */}
      <section className="py-8 bg-[#f8fafc] border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <ChineseAestheticHeroBanner />
        </div>
      </section>

      {/* Section 2: The "Why China? Why Now?" Value Prop */}
      <section className="py-32 bg-white relative overflow-hidden border-t border-slate-200/60">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1d1d1f] tracking-tight mb-4">
              {t('Why China? Why Now?')}
            </h2>
            <p className="text-xl text-[#5a5a5c] max-w-2xl mx-auto">
              {t('Why China Subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <BookOpen className="w-10 h-10 text-red-600" />,
                title: t("World-Class Education."),
                desc: t("World-Class Education Desc")
              },
              {
                icon: <Globe2 className="w-10 h-10 text-emerald-600" />,
                title: t("Cultural Immersion."),
                desc: t("Cultural Immersion Desc")
              },
              {
                icon: <Briefcase className="w-10 h-10 text-amber-500" />,
                title: t("Unmatched Career Edge."),
                desc: t("Unmatched Career Edge Desc")
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-10 rounded-[2rem] group hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1"
              >
                <div className="mb-8 p-4 bg-white/80 rounded-2xl inline-block shadow-sm">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-semibold text-[#1d1d1f] mb-3">{item.title}</h3>
                <p className="text-[#5a5a5c] text-lg leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Authority & Trust Building (The Founder's Edge) */}
      <section className="py-32 bg-[#f8fafc] relative overflow-hidden border-t border-slate-200/60">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-red-600 to-amber-500 rounded-[2rem] transform translate-x-4 translate-y-4 opacity-20 blur-lg"></div>
              {/* Founder Image */}
              <img 
                src="https://lh3.googleusercontent.com/u/0/d/1C9LsBi5uVae6ZYm46Vl_1fuFPUPI5kjz" 
                alt="Shiqi - Founder of Nihao.edu Study in China Consultancy" 
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] w-full object-cover h-[600px] relative z-10 border border-white/50"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (target.src !== '/founder.jpg') {
                    target.src = '/founder.jpg';
                  }
                }}
              />
              {/* Chinese Seal Badge overlay */}
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                className="absolute top-6 left-6 z-20 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-red-200 flex items-center gap-2.5"
              >
                <span className="chinese-stamp text-xs px-2 py-0.5 border-red-700 text-red-700 bg-red-50 font-serif">创始人</span>
                <span className="text-xs font-bold text-slate-800">Hangzhou Local HQ</span>
              </motion.div>
            </div>
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-amber-700 text-xs font-semibold mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span>Personal Insider Experience</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#1d1d1f] tracking-tight mb-6">
                {t('Meet Shiqi.')} <br />
                <span className="bg-gradient-to-r from-red-600 to-amber-500 bg-clip-text text-transparent">{t('Founder & Insider Guide.')}</span>
              </h2>
              <div className="space-y-6 text-xl text-[#5a5a5c] font-light leading-relaxed">
                <p>
                  {t('Meet Shiqi Para 1')}
                </p>
                <p>
                  {t('Meet Shiqi Para 2')}
                </p>
                <p>
                  {t('Meet Shiqi Para 3')}
                </p>
              </div>
              <div className="mt-10">
                <Link to="/about" className="text-red-600 font-medium text-lg flex items-center gap-2 hover:text-red-700 transition-colors group">
                  {t('Read my full story')} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: The Nihao Advantage */}
      <section className="py-32 bg-white text-[#1d1d1f] relative overflow-hidden border-t border-slate-200/60">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              {t('Why Choose')} <span className="bg-gradient-to-r from-red-600 to-amber-500 bg-clip-text text-transparent">Nihao.edu?</span>
            </h2>
            <p className="text-xl text-[#5a5a5c] max-w-2xl mx-auto">
              {t('Why Choose Subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: t("Local HQ in Hangzhou"),
                desc: t("Local HQ Desc")
              },
              {
                title: t("Direct University Ties"),
                desc: t("Direct University Ties Desc")
              },
              {
                title: t("Alumni-Led Support"),
                desc: t("Alumni-Led Support Desc")
              },
              {
                title: t("End-to-End Care"),
                desc: t("End-to-End Care Desc")
              }
            ].map((advantage, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-[#f8fafc] border border-slate-200/80 shadow-[0_8px_30px_rgba(15,23,42,0.04)] p-8 rounded-[2rem] hover:shadow-[0_20px_40px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-amber-500 rounded-full flex items-center justify-center mb-6 text-xl font-bold text-white shadow-md">
                  {idx + 1}
                </div>
                <h3 className="text-2xl font-semibold mb-3">{advantage.title}</h3>
                <p className="text-[#5a5a5c] leading-relaxed">{advantage.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW SECTION: Study Programs */}
      <section id="programs" className="py-32 bg-[#f8fafc] relative overflow-hidden border-t border-slate-200/60">
        <div className="absolute inset-0 architectural-grid-bg pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1d1d1f] tracking-tight mb-4">{t('Study Programs.')}</h2>
            <p className="text-xl text-[#5a5a5c] max-w-2xl mx-auto">
              {t('Study Programs Subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: t("Chinese Language"),
                subtitle: t("Full Immersion"),
                desc: t("Chinese Language Desc Short"),
                color: "from-blue-500 to-cyan-400"
              },
              {
                title: t("Bachelor's"),
                subtitle: t("Undergraduate"),
                desc: t("Bachelor's Desc Short"),
                color: "from-red-600 to-orange-500"
              },
              {
                title: t("Master's"),
                subtitle: t("Postgraduate"),
                desc: t("Master's Desc Short"),
                color: "from-amber-500 to-red-600"
              },
              {
                title: t("PhD"),
                subtitle: t("Doctoral Research"),
                desc: t("PhD Desc Short"),
                color: "from-emerald-600 to-teal-500"
              }
            ].map((program, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-12 h-1.5 rounded-full bg-gradient-to-r ${program.color} mb-6`} />
                <span className="text-xs font-black uppercase tracking-widest text-[#86868b] mb-2 block">{program.subtitle}</span>
                <h3 className="text-2xl font-bold text-[#1d1d1f] mb-4">{program.title}</h3>
                <p className="text-[#5a5a5c] leading-relaxed mb-6">{program.desc}</p>
                {idx === 0 ? (
                  <a
                    href="#latest-programs"
                    className="inline-flex items-center gap-2 text-red-600 font-bold hover:text-red-700 transition-colors"
                  >
                    Explore 7 Open Intakes <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                ) : (
                  <Link to="/contact" className="inline-flex items-center gap-2 text-[#1d1d1f] font-bold group-hover:text-red-600 transition-colors">
                    {t('Apply Now')} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                )}
              </motion.div>
            ))}
          </div>

          {/* 7 Latest Non-Degree Chinese Language Programs */}
          <LatestLanguagePrograms />
        </div>
      </section>

      {/* Section 4: Our Services (How We Help) */}
      <section id="services" className="py-32 bg-white relative overflow-hidden border-t border-slate-200/60">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1d1d1f] tracking-tight mb-4">{t('Our Professional Study in China Services')}</h2>
            <p className="text-xl text-[#5a5a5c] max-w-2xl mx-auto">
              {t('Professional Services Subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: t("English-Taught University Admissions"),
                desc: t("English-Taught Admissions Desc"),
                features: [t("University shortlisting"), t("Personal statement reviews"), t("Direct application management")]
              },
              {
                title: t("Scholarship Application Guidance (CSC)"),
                desc: t("Scholarship Guidance Desc Home"),
                features: [t("CSC portal registration"), t("Research proposal editing"), t("Document checklist verification")]
              },
              {
                title: t("X1/X2 Student Visa Assistance"),
                desc: t("Visa Assistance Desc Home"),
                features: [t("Visa interview training"), t("Authentication of documents"), t("Health certificate guidance")]
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-10 rounded-[2rem] flex flex-col hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500"
              >
                <h3 className="text-2xl font-semibold text-[#1d1d1f] mb-4">{service.title}</h3>
                <p className="text-[#5a5a5c] text-lg mb-8 flex-grow">{service.desc}</p>
                <ul className="space-y-4 mb-10">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-[#1d1d1f]">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                      <span className="text-lg">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/services" className="text-red-600 font-medium text-lg flex items-center gap-2 hover:text-red-700 transition-colors mt-auto">
                  Learn more <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO PILLAR SECTION: THE ULTIMATE GUIDE */}
      <section id="guide" className="py-24 sm:py-32 bg-[#f8fafc] relative overflow-hidden border-t border-slate-200/60">
        <div className="absolute inset-0 architectural-grid-bg pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-red-50 border border-red-200/80 text-red-700 text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
              <ChineseEducationCrest className="w-5 h-5 text-red-600" />
              <span>Official 2026 Student Handbook</span>
              <span className="chinese-stamp px-2 py-1 border-red-600 text-red-700 bg-red-100/60 ml-1 inline-flex items-center justify-center">
                <ChineseEducationCrest className="w-4 h-4 text-red-600" />
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1d1d1f] tracking-tight">
              The Ultimate Guide to Study in China <span className="text-red-600 font-serif">(2026 Edition)</span>
            </h2>
            <p className="text-[#5a5a5c] text-base md:text-lg mt-5 leading-relaxed">
              Deciding to <strong>study in China</strong> is more than an academic choice — it's a high-value strategic investment in your future. As the world's 2nd largest economy, China offers international students cutting-edge tech innovation, rich historical depth, and global career opportunities.
            </p>
          </div>

          {/* 4 Grid Topic Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Card 1: Why China */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-red-300/80 transition-all duration-300 relative group overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-bl-full pointer-events-none group-hover:bg-red-500/10 transition-colors" />
              <div>
                <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Globe2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-[#1d1d1f] mb-3 group-hover:text-red-600 transition-colors">
                  Why International Students Choose China
                </h3>
                <p className="text-[#5a5a5c] text-sm sm:text-base leading-relaxed mb-6">
                  Over the past decade, China has invested heavily in top-tier global higher education. Universities like Tsinghua, Peking, and Zhejiang University consistently rank in the top 50 worldwide. International students get front-row seats to advancements in AI, renewable energy, and digital commerce while studying in English.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">Top 50 Universities</span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-red-50 text-red-700">AI & Tech Hubs</span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-800">Global Career Network</span>
              </div>
            </div>

            {/* Card 2: English Taught Programs */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-red-300/80 transition-all duration-300 relative group overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-bl-full pointer-events-none group-hover:bg-amber-500/10 transition-colors" />
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-[#1d1d1f] mb-3 group-hover:text-amber-700 transition-colors">
                  Top-Ranked English-Taught Programs
                </h3>
                <p className="text-[#5a5a5c] text-sm sm:text-base leading-relaxed mb-6">
                  No Mandarin proficiency? No problem. Designated "Double First-Class" universities offer hundreds of accredited <strong>English-taught programs</strong>. From <strong>MBBS in China</strong> (Medicine) to MBAs and Engineering degrees, you can learn in English while taking optional conversational Chinese (HSK) electives.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-800">MBBS & Medicine</span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">MBA & Business</span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-red-50 text-red-700">100% English Taught</span>
              </div>
            </div>

            {/* Card 3: Shanghai & Hangzhou */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-red-300/80 transition-all duration-300 relative group overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-bl-full pointer-events-none group-hover:bg-red-500/10 transition-colors" />
              <div>
                <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-[#1d1d1f] mb-3 group-hover:text-red-600 transition-colors">
                  Academic Hubs: Shanghai & Hangzhou
                </h3>
                <p className="text-[#5a5a5c] text-sm sm:text-base leading-relaxed mb-6">
                  Where you study defines your student experience. <strong>Shanghai</strong> is a futuristic global finance metropolis. <strong>Hangzhou</strong> (home to Nihao Education HQ) balances high-tech innovation with the UNESCO West Lake scenery. Both hubs offer ultra-safe living and seamless high-speed rail connections.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-red-50 text-red-700">Shanghai Metropolis</span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-800">Hangzhou HQ</span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">Hyper-Connected</span>
              </div>
            </div>

            {/* Card 4: CSC Scholarship */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-red-300/80 transition-all duration-300 relative group overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-bl-full pointer-events-none group-hover:bg-amber-500/10 transition-colors" />
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-[#1d1d1f] mb-3 group-hover:text-amber-700 transition-colors">
                  Securing the Chinese Government Scholarship (CSC)
                </h3>
                <p className="text-[#5a5a5c] text-sm sm:text-base leading-relaxed mb-6">
                  The <strong>CSC Scholarship</strong> is among the most comprehensive funding awards globally — covering full tuition, on-campus accommodation, and a monthly living stipend. Managing your application with Nihao Education guarantees precision alignment with university quotas.
                </p>
              </div>
              <div>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100 mb-6">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700">Full Tuition Covered</span>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-800">Free Accommodation</span>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-red-50 text-red-700">Monthly Stipend</span>
                </div>
                <Link 
                  to="/contact" 
                  state={{ program: 'Chinese Government Scholarship (CSC)' }}
                  className="w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-red-600 via-red-500 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-bold text-sm shadow-md hover:shadow-lg flex items-center justify-center gap-2 hover:scale-[1.02] transition-all"
                >
                  <span>Apply for CSC Scholarship</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* REQUIRED APPLICATION DOCUMENTS CHECKLIST */}
          <div className="my-12">
            <RequiredDocuments />
          </div>

          {/* SHOWSTOPPER: THE APPLICATION TIMELINE CARD */}
          <div className="bg-gradient-to-br from-white via-[#fefcf8] to-red-50/40 p-8 sm:p-12 rounded-3xl border-2 border-red-200/80 shadow-xl my-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 translate-x-10 -translate-y-10 w-64 h-64 bg-red-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10 pb-6 border-b border-red-100">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-bold uppercase tracking-wider mb-2">
                  <Calendar className="w-3.5 h-3.5" /> Step-by-Step Roadmap
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1d1d1f] tracking-tight">
                  The Application Timeline: How to Prepare
                </h3>
              </div>
              <span className="text-xs font-bold px-4 py-2 rounded-xl bg-white border border-red-200 text-red-700 shadow-xs">
                2026 Intake Schedule
              </span>
            </div>

            {/* Timeline Step Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative">
              {[
                {
                  phase: "Phase 1",
                  time: "Sept - Dec",
                  title: "Research & Prep",
                  desc: "Prepare passport photo page, highest diploma/expected graduation letter, full transcripts, language certificate, study plan, passport photos, and CSCA (Bachelor's only). Start early as HSK & scholarship papers take time.",
                  badgeBg: "bg-red-50 text-red-700 border-red-200",
                },
                {
                  phase: "Phase 2",
                  time: "Jan - March",
                  title: "Submit Applications",
                  desc: "Submit official university portal applications and Chinese Government Scholarship (CSC) requests.",
                  badgeBg: "bg-amber-50 text-amber-800 border-amber-200",
                },
                {
                  phase: "Phase 3",
                  time: "April - June",
                  title: "Admission & JW202",
                  desc: "Receive official Admission Letters and official JW202/JW201 government visa documentation.",
                  badgeBg: "bg-emerald-50 text-emerald-800 border-emerald-200",
                },
                {
                  phase: "Phase 4",
                  time: "July - August",
                  title: "Student Visa (X1)",
                  desc: "Apply for your China Student Visa (X1) at your local Chinese Embassy or Consulate.",
                  badgeBg: "bg-blue-50 text-blue-800 border-blue-200",
                },
                {
                  phase: "Phase 5",
                  time: "September",
                  title: "Arrival & Registration",
                  desc: "Fly to China! Register on campus and convert your X1 visa to a Residence Permit within 30 days.",
                  badgeBg: "bg-purple-50 text-purple-800 border-purple-200",
                },
              ].map((step, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-red-400 transition-all duration-200 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className={`text-[11px] font-black uppercase px-2.5 py-0.5 rounded-full border ${step.badgeBg}`}>
                        {step.phase}
                      </span>
                      <span className="text-xs font-bold text-slate-400">{step.time}</span>
                    </div>
                    <h4 className="font-bold text-[#1d1d1f] text-base mb-2 group-hover:text-red-600 transition-colors">
                      {step.title}
                    </h4>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                    <span>Step 0{idx + 1}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-red-500 opacity-80" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visa X1 Alert Callout */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#1d1d1f] mb-1">
                  Navigating the China Student Visa X1 Process
                </h3>
                <p className="text-[#5a5a5c] text-sm leading-relaxed max-w-2xl">
                  The <strong>China Student Visa X1</strong> is issued for stays over 180 days. Remember: you have exactly 30 days after arrival in China to convert your X1 visa to a Residence Permit at the local Exit & Entry Bureau. Nihao Education provides 1-on-1 on-ground support to ensure total compliance.
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className="bg-[#1d1d1f] hover:bg-red-600 text-white px-6 py-3.5 rounded-full text-xs font-bold shadow-md hover:scale-105 transition-all flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <span>Get Free Visa Checklist</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          {/* Global Admissions Regional Hub (Multi-Country SEO Coverage) */}
          <div className="mt-16 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/85 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-slate-200/80">
              <div>
                <p className="text-xs font-semibold text-red-700 mb-2">
                  Global Admissions Desk · Direct Hangzhou HQ Support
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight">
                  Study in China from Anywhere in the World
                </h3>
              </div>
              <p className="text-sm text-[#5a5a5c] max-w-md leading-relaxed">
                Dedicated country advisors supporting university admissions, CSC &amp; provincial scholarships, non-degree Chinese language courses, and embassy X1/X2 visa filing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[
                {
                  region: 'South & Southeast Asia',
                  countries: 'Thailand, India, Pakistan, Bangladesh, Nepal & Singapore',
                  focus:
                    'English-taught MBBS, Computer Science, AI & Engineering degrees, CSC & Zhejiang scholarships, and March 2027 Chinese language intakes.',
                  guidePath: '/study-in-china-from-india',
                  guideLabel: 'Explore Asia Admissions Guides',
                },
                {
                  region: 'Russia & Central Asia',
                  countries: 'Russia & Kazakhstan',
                  focus:
                    'Dedicated Russian-speaking admissions advisors for HSK language programs, Bachelor/Master degrees, and full tuition-waiver scholarship tracks.',
                  guidePath: '/study-in-china-scholarships-csc',
                  guideLabel: 'View CSC Scholarship Tracks',
                },
                {
                  region: 'Africa (All African Countries)',
                  countries: 'Nigeria, Kenya, Ghana, South Africa, Egypt, Ethiopia & across Africa',
                  focus:
                    'Verified university placement, affordable dormitories, JW201/JW202 visa support, and airport pickup across Hangzhou, Shanghai & Guangzhou.',
                  guidePath: '/study-in-china-from-africa',
                  guideLabel: 'Explore Africa Admissions Guide',
                },
                {
                  region: 'North America & Europe',
                  countries: 'United States (USA), Canada & all European countries',
                  focus:
                    'Top C9 & Double First-Class university placements, 1-semester or 1-year Mandarin immersion, cultural summer camps, and full arrival onboarding.',
                  guidePath: '/study-in-china-from-usa',
                  guideLabel: 'Explore USA & Europe Guide',
                },
              ].map((hub) => (
                <div
                  key={hub.region}
                  className="p-6 rounded-2xl bg-[#f8fafc] border border-slate-200/80 flex flex-col justify-between"
                >
                  <div>
                    <h4 className="text-base font-bold text-[#1d1d1f] mb-1.5">
                      {hub.region}
                    </h4>
                    <p className="text-xs font-semibold text-red-700 mb-3 leading-snug">
                      {hub.countries}
                    </p>
                    <p className="text-xs sm:text-sm text-[#5a5a5c] leading-relaxed mb-5">
                      {hub.focus}
                    </p>
                  </div>
                  <Link
                    to={hub.guidePath}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1d1d1f] hover:text-red-600 transition-colors"
                  >
                    {hub.guideLabel}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>

            {/* Direct Internal Links Directory to All Country & Topic Guides */}
            <div className="pt-6 border-t border-slate-200/80">
              <p className="text-xs font-bold uppercase tracking-wider text-[#5a5a5c] mb-3">
                Explore Dedicated Country, Scholarship &amp; Visa Guides
              </p>
              <div className="flex flex-wrap gap-2.5">
                {COUNTRY_AND_TOPIC_NAV_LINKS.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#f8fafc] border border-slate-200 text-[#1d1d1f] hover:border-red-500 hover:text-red-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-32 bg-white relative overflow-hidden border-t border-slate-200/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block p-3 bg-red-50 border border-red-100 rounded-2xl mb-4">
              <HelpCircle className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-4xl font-bold text-[#1d1d1f] tracking-tight mb-4">{t('Frequently Asked Questions')}</h2>
            <p className="text-base sm:text-lg text-[#5a5a5c] max-w-2xl mx-auto leading-relaxed">
              International students from 100+ countries can study in China in English or Mandarin with full CSC scholarships or affordable self-funded tuition. Below are direct answers to the six most essential admission, scholarship, and X1 visa questions.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                q: t("FAQ Q1"),
                a: t("FAQ A1")
              },
              {
                q: t("FAQ Q2"),
                a: t("FAQ A2")
              },
              {
                q: t("FAQ Q3"),
                a: t("FAQ A3")
              },
              {
                q: t("FAQ Q4"),
                a: t("FAQ A4")
              },
              {
                q: t("FAQ Q5"),
                a: t("FAQ A5")
              },
              {
                q: "Can I study in China without HSK?",
                a: "Yes, you can study in China without HSK by applying to accredited English-taught Bachelor's, Master's, PhD, or MBBS degrees, or by joining a beginner 1-year Chinese language program in Hangzhou or Guangzhou starting from zero Mandarin."
              }
            ].map((faq, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-[#f8fafc] p-8 rounded-[2rem] border border-slate-200/70 shadow-xs"
              >
                <h3 className="text-xl font-bold text-[#1d1d1f] mb-3">{faq.q}</h3>
                <p className="text-[#5a5a5c] leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-700 transition-colors"
            >
              <span>Read Full Study in China 2027 FAQ Directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 5: Real Student Life in China */}
      <section id="vlogs" className="py-32 bg-[#f8fafc] relative overflow-hidden border-t border-slate-200/60">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-block px-4 py-1.5 bg-red-50 text-red-600 rounded-full text-sm font-semibold tracking-wide uppercase mb-4"
              >
                {t('The Experience')}
              </motion.span>
              <h2 className="text-5xl md:text-7xl font-bold text-[#1d1d1f] tracking-tight leading-[0.9] mb-6">
                {t('Life in')} <span className="text-red-600 italic font-serif">{t('China.')}</span>
              </h2>
              <p className="text-xl text-[#5a5a5c] leading-relaxed mb-8">
                {t('Student Life Subtitle Home')}
              </p>
              <div className="flex flex-wrap gap-4">
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={YOUTUBE_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-full font-bold shadow-lg shadow-red-200 hover:bg-red-700 transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                  {t('Watch Us on YouTube')}
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={INSTAGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-[#1d1d1f] text-[#1d1d1f] rounded-full font-bold hover:bg-[#1d1d1f] hover:text-white transition-all"
                >
                  <Instagram className="w-5 h-5" />
                  {t('Follow Us on Instagram')}
                </motion.a>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-right">
                <div className="text-3xl font-bold text-[#1d1d1f]">500+</div>
                <div className="text-sm text-[#86868b] uppercase tracking-wider font-semibold">{t('Vlogs Shared')}</div>
              </div>
              <div className="w-px h-12 bg-gray-200"></div>
              <div className="text-right">
                <div className="text-3xl font-bold text-[#1d1d1f]">10M+</div>
                <div className="text-sm text-[#86868b] uppercase tracking-wider font-semibold">{t('Total Views')}</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-auto md:h-[650px]">
            {/* Main Feature: YouTube Short */}
            <motion.a 
              href={YOUTUBE_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-2 md:row-span-2 relative rounded-[2.5rem] overflow-hidden group block shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2940&auto=format&fit=crop" 
                alt="Chinese University Life" 
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="w-24 h-24 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/40 scale-75 group-hover:scale-100 transition-transform duration-500">
                  <Play className="w-10 h-10 text-white fill-current ml-1" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full uppercase tracking-widest">Featured</div>
                  <span className="text-white/80 text-sm font-medium">CJLU Campus Tour</span>
                </div>
                <h3 className="text-3xl font-bold !text-white leading-tight">A Day in the Life at <br />China Jiliang University</h3>
              </div>
            </motion.a>

            {/* Secondary Video */}
            <motion.a 
              href={INSTAGRAM_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="md:col-span-1 md:row-span-1 relative rounded-[2.5rem] overflow-hidden group block shadow-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2940&auto=format&fit=crop" 
                alt="Student Life in China" 
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-3">
                  <Play className="w-4 h-4 text-white fill-current ml-0.5" />
                </div>
                <h3 className="text-lg font-bold !text-white">Study Sessions</h3>
              </div>
            </motion.a>

            {/* Image: City Life */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="md:col-span-1 md:row-span-1 relative rounded-[2.5rem] overflow-hidden group shadow-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1543097692-fa13c6cd8595?q=80&w=2940&auto=format&fit=crop" 
                alt="Hangzhou City Life" 
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-lg font-bold !text-white">Hangzhou Life</h3>
              </div>
            </motion.div>

            {/* Image: Modern China */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="md:col-span-2 md:row-span-1 relative rounded-[2.5rem] overflow-hidden group shadow-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2940&auto=format&fit=crop" 
                alt="Modern China Night Skyline" 
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-2xl font-bold !text-white">The Future is Here.</h3>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Section 5.1: Interactive University Map */}
      <UniversityMap />

      {/* Section 5.5: Testimonials */}
      <section className="py-32 bg-white relative overflow-hidden">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1d1d1f] tracking-tight mb-4">{t('Hear From Our Students')}</h2>
            <p className="text-xl text-[#5a5a5c] max-w-2xl mx-auto">
              {t('Testimonials Subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                quote: t("Testimonial Quote 1"),
                author: "Sarah M.",
                country: t("USA"),
                program: "Fudan University"
              },
              {
                quote: t("Testimonial Quote 2"),
                author: "David K.",
                country: t("UK"),
                program: "Tsinghua University"
              },
              {
                quote: t("Testimonial Quote 3"),
                author: "Elena R.",
                country: t("Spain"),
                program: "Zhejiang University"
              },
              {
                quote: t("Testimonial Quote 4"),
                author: "Ahmed S.",
                country: t("Egypt"),
                program: "Peking University"
              },
              {
                quote: t("Testimonial Quote 5"),
                author: "Jessica L.",
                country: t("Canada"),
                program: "Shanghai Jiao Tong"
              },
              {
                quote: t("Testimonial Quote 6"),
                author: "Michael T.",
                country: t("Australia"),
                program: "Nanjing University"
              }
            ].map((testimonial, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-8 rounded-[2rem] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500 flex flex-col"
              >
                <div className="flex gap-1 text-amber-500 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-[#1d1d1f] text-lg font-medium mb-8 leading-relaxed flex-grow">"{testimonial.quote}"</p>
                <div className="pt-6 border-t border-gray-200/50">
                  <p className="font-bold text-[#1d1d1f] text-lg">{testimonial.author}</p>
                  <p className="text-[#5a5a5c] text-sm mt-1">
                    {testimonial.country} • <span className="text-blue-600 font-bold">{testimonial.program}</span>
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Deadlines */}
      <Deadlines />

      {/* Section 6.5: Video Consultation & Guidance Showcase (Elevated Modern Bento Design) */}
      <section className="py-28 bg-[#f8fafc] text-[#1d1d1f] relative overflow-hidden border-t border-slate-200/70">
        {/* Subtle Architectural Grid Backdrop */}
        <div className="absolute inset-0 architectural-grid-bg pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-200/80 text-red-700 text-xs font-extrabold uppercase tracking-widest mb-4 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              1-on-1 Direct Study in China Advisory
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1d1d1f] tracking-tight">
              Get Complete Guidance From Hangzhou HQ
            </h2>
            <p className="text-[#5a5a5c] text-base md:text-lg mt-4 leading-relaxed">
              Have questions about studying in Shanghai, Beijing, or Hangzhou? Our senior localized team guides you step-by-step through university applications and full arrival integration:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {
                icon: GraduationCap,
                title: 'Career & Major Selection',
                desc: 'Choosing high-demand degrees (Engineering, MBBS, AI, CS, Business) tailored to your global goals.',
                tag: 'Step 01'
              },
              {
                icon: Building2,
                title: 'University Selection',
                desc: 'Targeting C9, 985 & 211 double-first-class universities matching your GPA and budget.',
                tag: 'Step 02'
              },
              {
                icon: Award,
                title: 'Scholarships Guidance',
                desc: 'CSC Government, Provincial (Zhejiang/Jiangsu) & University Presidential scholarship strategies.',
                tag: 'Step 03'
              },
              {
                icon: FileText,
                title: 'Recommendations & Documents',
                desc: "Passport photo page, highest diploma/expected graduation letter, full transcripts, language certificate, study plan, passport photos & CSCA (Bachelor's only).",
                tag: 'Step 04'
              },
              {
                icon: Sparkles,
                title: 'Recent Offers & New Rules',
                desc: 'Latest Chinese Ministry of Education updates, JW202/JW201 digital processing & 2026 rules.',
                tag: 'Step 05'
              },
              {
                icon: ShieldCheck,
                title: 'Visa Process (X1 & X2)',
                desc: 'Embassy interview prep, physical exam forms, JW issuance, and Residence Permit conversion.',
                tag: 'Step 06'
              },
              {
                icon: Calendar,
                title: 'Step-by-Step Timeline',
                desc: 'Clear roadmap from initial application to offer letter, physical arrival, and university registration.',
                tag: 'Step 07'
              },
              {
                icon: Globe2,
                title: 'Company Overview & On-Ground',
                desc: 'How our Hangzhou HQ team handles 24/7 airport pickup, dorm setup, SIM, Alipay & bank accounts.',
                tag: 'Step 08'
              }
            ].map((item, idx) => {
              const ItemIcon = item.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-white/90 backdrop-blur-md border border-slate-200/90 hover:border-red-500/50 rounded-3xl p-6 shadow-xs hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                >
                  {/* Card Subtle Gradient Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-red-50/0 via-amber-50/0 to-red-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-50 to-amber-50 border border-red-100 text-red-600 flex items-center justify-center group-hover:from-red-600 group-hover:to-amber-500 group-hover:text-white group-hover:border-transparent group-hover:shadow-md transition-all duration-300">
                        <ItemIcon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-mono font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-500 group-hover:bg-red-100 group-hover:text-red-700 transition-colors">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-[#1d1d1f] text-base mb-2 group-hover:text-red-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[#5a5a5c] text-xs leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-gradient-to-r from-red-600 via-red-500 to-amber-500 text-white rounded-[2.5rem] p-8 sm:p-10 md:p-12 shadow-2xl shadow-red-500/20 relative overflow-hidden max-w-5xl mx-auto">
            {/* Background Glow Ring */}
            <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-amber-400/30 rounded-full blur-2xl pointer-events-none" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-left">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Direct Advisory via Hangzhou HQ</span>
                </div>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
                  Ready to secure your place in China?
                </h3>
                <p className="text-red-100 text-sm md:text-base max-w-xl">
                  Connect with our senior Hangzhou advisory team today for 100% free personalized guidance and application matching.
                </p>
              </div>

              <Link
                to="/contact"
                className="bg-white hover:bg-slate-50 text-red-600 hover:text-red-700 px-8 py-4 rounded-2xl font-extrabold text-base shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Get Your Place</span>
                <ArrowRight className="w-5 h-5 text-red-600" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Get Your Place For Free (Lead Magnet & Advisory Form) */}
      <section id="get-your-place" className="py-24 bg-white relative overflow-hidden border-t border-slate-200/60">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#f8fafc] border border-slate-200/80 rounded-[2.5rem] p-6 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(15,23,42,0.05)] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              
              {/* Left Column: Form & Title */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold mb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>100% Free Advisory • Zero Hidden Charges</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1d1d1f] tracking-tight mb-3">
                  Get Your Place for Free
                </h2>
                <p className="text-base sm:text-lg text-[#5a5a5c] mb-8 leading-relaxed">
                  Over 10,000+ international students took flight with Nihao.edu to top Chinese universities. Get your free personalized admissions & visa guide today!
                </p>

                {/* Form */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    const name = formData.get('name') || '';
                    const email = formData.get('email') || '';
                    const whatsapp = formData.get('whatsapp') || '';
                    const program = formData.get('program') || 'Bachelor Degree';
                    
                    const msg = encodeURIComponent(`Hello Nihao.edu! I would like to get my place for free.\n\nName: ${name}\nEmail: ${email}\nWhatsApp: ${whatsapp}\nProgram: ${program}`);
                    window.open(`https://wa.me/8615968141445?text=${msg}`, '_blank');
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#1d1d1f] uppercase tracking-wider mb-1.5">
                        Full Name *
                      </label>
                      <input 
                        type="text" 
                        name="name" 
                        required 
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-500/20 text-[#1d1d1f] text-sm outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#1d1d1f] uppercase tracking-wider mb-1.5">
                        Email Address *
                      </label>
                      <input 
                        type="email" 
                        name="email" 
                        required 
                        placeholder="sarah@example.com"
                        className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-500/20 text-[#1d1d1f] text-sm outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#1d1d1f] uppercase tracking-wider mb-1.5">
                        WhatsApp / Mobile *
                      </label>
                      <input 
                        type="tel" 
                        name="whatsapp" 
                        required 
                        placeholder="+1 234 567 8900"
                        className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-500/20 text-[#1d1d1f] text-sm outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#1d1d1f] uppercase tracking-wider mb-1.5">
                        Preferred Level / Degree
                      </label>
                      <select 
                        name="program"
                        className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-500/20 text-[#1d1d1f] text-sm outline-none transition-all"
                      >
                        <option value="Bachelor Degree">Bachelor's Degree</option>
                        <option value="Master Degree">Master's Degree</option>
                        <option value="PhD Program">PhD / Doctorate</option>
                        <option value="Chinese Language Program">1-Year Language Program</option>
                        <option value="MBBS Medical">MBBS / Medicine</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3">
                    <button 
                      type="submit" 
                      className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-red-600 via-red-500 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white rounded-2xl font-bold text-base shadow-lg shadow-red-500/25 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Sparkles className="w-5 h-5 text-amber-200" />
                      <span>Avail FREE Counselling & Guide</span>
                    </button>
                    <a
                      href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hello Nihao Education! I would like a Free Consultation about studying in China for 2027.')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-7 py-4 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-2xl font-bold text-base shadow-lg shadow-emerald-500/20 hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-5 h-5 shrink-0" />
                      <span>Free Consultation on WhatsApp</span>
                    </a>
                  </div>

                  <p className="text-xs text-slate-500 pt-2 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>100% Free advisory. No hidden charges. Unsubscribe anytime.</span>
                  </p>
                </form>
              </div>

              {/* Right Column: IDP-style Student Showcase Card */}
              <div className="lg:col-span-5 relative flex justify-center">
                <div className="relative w-full max-w-sm sm:max-w-md">
                  
                  {/* Organic Background Shape (Green & Orange IDP Style backdrop curve) */}
                  <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/25 via-teal-400/20 to-amber-400/30 rounded-[3rem] blur-xl opacity-90 pointer-events-none" />
                  
                  {/* Green Curved Accent behind image */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-emerald-500 rounded-[3.5rem] transform -rotate-3 opacity-95 pointer-events-none" />

                  {/* Student Image Frame */}
                  <div className="relative z-10 rounded-[2.5rem] overflow-hidden bg-white p-2.5 shadow-2xl border border-emerald-100">
                    <div className="relative rounded-[2rem] overflow-hidden bg-emerald-100 aspect-[4/5]">
                      <img 
                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
                        alt="International Student checking study options on smartphone" 
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                      />

                      {/* Top Right Orange Accent Blur */}
                      <div className="absolute -top-6 -right-6 w-24 h-24 bg-amber-500 rounded-full blur-xs opacity-80 pointer-events-none" />

                      {/* Floating Badge: Free Counseling */}
                      <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-lg border border-emerald-200 flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-sm shrink-0">
                          ✓
                        </div>
                        <div>
                          <p className="text-[11px] font-extrabold text-[#1d1d1f]">Free Counselling</p>
                          <p className="text-[9px] text-emerald-600 font-bold">100% Free Advisory</p>
                        </div>
                      </div>

                      {/* Floating Badge Bottom Right: CSC Scholarship */}
                      <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl border border-amber-200 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-xs shrink-0">
                          🎓
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#1d1d1f]">CSC Scholarships</p>
                          <p className="text-[10px] text-amber-600 font-bold">100% Tuition Covered</p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Book Video Call Modal */}
      <BookVideoCallModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        initialTopic={videoModalTopic}
      />
    </div>
  );
}

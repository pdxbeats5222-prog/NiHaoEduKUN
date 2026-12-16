import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin, Phone, Instagram, Youtube, Linkedin, ExternalLink, MessageCircle } from 'lucide-react';
import { SiTiktok, SiXiaohongshu } from 'react-icons/si';
import { INSTAGRAM_LINK, YOUTUBE_LINK, WHATSAPP_LINK } from '../constants';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Xipei+Education+Building,+280+Xuelin+St,+Xiasha,+Hangzhou,+Zhejiang,+China';

export default function Footer() {
  return (
    <footer className="bg-[#181313] text-stone-400 pt-16 pb-12 border-t border-stone-800/80 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Brand */}
          <div className="space-y-4 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity cursor-pointer group">
              <img
                src="/logo2.png"
                alt="Nihao.edu Official Logo"
                loading="lazy"
                decoding="async"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-stone-400 max-w-xs">
              Your local gateway to China. Localized consultancy headquartered in Hangzhou helping students from 100+ countries win admissions, scholarships, and X1 visas.
            </p>
            <div className="flex gap-2.5 pt-2 flex-wrap">
              <a
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nihao.edu on Instagram"
                className="w-9 h-9 rounded-xl bg-stone-900/90 border border-stone-800 flex items-center justify-center text-stone-300 hover:text-white hover:bg-red-600 hover:border-red-500 transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={YOUTUBE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nihao.edu on YouTube"
                className="w-9 h-9 rounded-xl bg-stone-900/90 border border-stone-800 flex items-center justify-center text-stone-300 hover:text-white hover:bg-red-600 hover:border-red-500 transition-all"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://www.tiktok.com/@kunofficial37?_r=1&_t=ZP-95drv1GlYpK"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nihao.edu on TikTok"
                className="w-9 h-9 rounded-xl bg-stone-900/90 border border-stone-800 flex items-center justify-center text-stone-300 hover:text-white hover:bg-red-600 hover:border-red-500 transition-all"
              >
                <SiTiktok size={16} />
              </a>
              <a
                href="https://www.xiaohongshu.com/user/profile/6487e41b00000000070188bb"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nihao.edu on Xiaohongshu"
                className="w-9 h-9 rounded-xl bg-stone-900/90 border border-stone-800 flex items-center justify-center text-stone-300 hover:text-white hover:bg-red-600 hover:border-red-500 transition-all"
              >
                <SiXiaohongshu size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/nihaoedu-org-43a175413?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nihao.edu on LinkedIn"
                className="w-9 h-9 rounded-xl bg-stone-900/90 border border-stone-800 flex items-center justify-center text-stone-300 hover:text-white hover:bg-red-600 hover:border-red-500 transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Core Pages */}
          <div>
            <h3 className="!text-white font-bold text-sm tracking-wide uppercase mb-4">Admissions &amp; Guides</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-amber-400 transition-colors">Home</Link></li>
              <li><Link to="/study-in-china-scholarships-csc" className="hover:text-amber-400 transition-colors">CSC Scholarships 2027</Link></li>
              <li><Link to="/chinese-language-program-hangzhou" className="hover:text-amber-400 transition-colors">Hangzhou Language Program</Link></li>
              <li><Link to="/english-taught-universities-china" className="hover:text-amber-400 transition-colors">English-Taught Universities</Link></li>
              <li><Link to="/x1-student-visa-china" className="hover:text-amber-400 transition-colors">X1 Student Visa China</Link></li>
              <li><Link to="/faq" className="hover:text-amber-400 transition-colors">Study in China FAQ</Link></li>
            </ul>
          </div>

          {/* Country Guides */}
          <div>
            <h3 className="!text-white font-bold text-sm tracking-wide uppercase mb-4">By Country &amp; Region</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/study-in-china-from-india" className="hover:text-amber-400 transition-colors">Study in China from India</Link></li>
              <li><Link to="/study-in-china-from-pakistan" className="hover:text-amber-400 transition-colors">Study in China from Pakistan</Link></li>
              <li><Link to="/study-in-china-from-bangladesh" className="hover:text-amber-400 transition-colors">Study in China from Bangladesh</Link></li>
              <li><Link to="/study-in-china-from-nepal" className="hover:text-amber-400 transition-colors">Study in China from Nepal</Link></li>
              <li><Link to="/study-in-china-from-africa" className="hover:text-amber-400 transition-colors">Study in China from Africa</Link></li>
              <li><Link to="/study-in-china-from-usa" className="hover:text-amber-400 transition-colors">Study in China from USA</Link></li>
            </ul>
          </div>

          {/* Company & Partners */}
          <div>
            <h3 className="!text-white font-bold text-sm tracking-wide uppercase mb-4">Consultancy</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/services" className="hover:text-amber-400 transition-colors">Our Services</Link></li>
              <li><Link to="/resources" className="hover:text-amber-400 transition-colors">Student Resources</Link></li>
              <li><Link to="/about" className="hover:text-amber-400 transition-colors">Meet the Team</Link></li>
              <li><Link to="/become-a-partner" className="text-amber-400 hover:text-amber-300 font-semibold transition-colors">Become a Partner</Link></li>
              <li><Link to="/contact" className="hover:text-amber-400 transition-colors">Contact &amp; Apply</Link></li>
            </ul>
          </div>

          {/* Contact & Google Maps */}
          <div>
            <h3 className="!text-white font-bold text-sm tracking-wide uppercase mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 shrink-0 mt-1 text-amber-400" />
                <div className="space-y-1.5">
                  <span className="leading-relaxed block">
                    Block A, Xipei Education Building, 280 Xuelin St, Xiasha Higher Education Zone, Hangzhou, Zhejiang
                  </span>
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 shrink-0 text-amber-400" />
                <a href="mailto:nihaoedu@gmail.com" className="hover:text-amber-400 transition-colors">
                  nihaoedu@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0 text-amber-400" />
                <a href="tel:+8615968141445" className="hover:text-amber-400 transition-colors">
                  +86 15968141445
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 shrink-0 text-emerald-400" />
                <a
                  href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hello Nihao Education! I would like a Free Consultation about studying in China.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
                >
                  WhatsApp Free Consultation
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="w-4 h-4 shrink-0 text-amber-400" />
                <a href="https://nihaoedu.org" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
                  www.nihaoedu.org
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800/80 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Nihao Education (Nihao.edu). All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/faq" className="hover:text-stone-300 transition-colors">Admissions FAQ</Link>
            <Link to="/contact" className="hover:text-stone-300 transition-colors">Free Consultation</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  type?: 'website' | 'article';
  jsonLd?: Record<string, unknown>[];
}

const DEFAULT_KEYWORDS =
  'Study in China, Chinese Government Scholarship CSC, Study in China from Thailand, Study in China from Russia, Study in China from India, Study in China from Pakistan, Study in China from Bangladesh, Study in China from Nepal, Study in China from Kazakhstan, Study in China from Africa, Study in China from USA, Study in China from Canada, Study in China from Singapore, Study in China from Europe, English Taught Universities in China, Chinese Language Programs China, X1 X2 Student Visa China, Nihao.edu';

const HREFLANG_LOCALES = [
  'x-default',
  'en',
  'en-US',
  'en-CA',
  'en-SG',
  'en-IN',
  'en-PK',
  'en-BD',
  'en-NP',
  'en-GB',
  'en-NG',
  'en-KE',
  'en-ZA',
  'th-TH',
  'ru-RU',
  'ru-KZ',
  'hi-IN',
  'fr-FR',
  'es-ES',
  'ar',
  'pt',
  'zh-CN',
];

export default function SEOHead({
  title,
  description,
  keywords,
  image,
  type = 'website',
  jsonLd = [],
}: SEOHeadProps) {
  const location = useLocation();
  const { i18n } = useTranslation();

  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://nihaoedu.org';
  const cleanPath = location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');
  const canonicalUrl = `${origin}${cleanPath}`;
  const ogImage = image
    ? image.startsWith('http')
      ? image
      : `${origin}${image}`
    : `${origin}/about_hero.jpg`;
  const activeLang = (i18n.language || 'en').split('-')[0];

  return (
    <Helmet htmlAttributes={{ lang: activeLang }}>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords || DEFAULT_KEYWORDS} />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <link rel="canonical" href={canonicalUrl} />

      {/* International hreflang targeting across Asia, Russia/CIS, Africa, North America & Europe */}
      {HREFLANG_LOCALES.map((locale) => (
        <link
          key={locale}
          rel="alternate"
          hrefLang={locale}
          href={canonicalUrl}
        />
      ))}

      {/* OpenGraph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Nihao.edu" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:locale:alternate" content="th_TH" />
      <meta property="og:locale:alternate" content="ru_RU" />
      <meta property="og:locale:alternate" content="hi_IN" />
      <meta property="og:locale:alternate" content="zh_CN" />
      <meta property="og:locale:alternate" content="fr_FR" />
      <meta property="og:locale:alternate" content="es_ES" />
      <meta property="og:locale:alternate" content="ar_AE" />

      {/* Twitter / X Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Structured Data (JSON-LD) */}
      {jsonLd.map((schema, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}

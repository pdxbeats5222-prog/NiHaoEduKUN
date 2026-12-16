import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SEOHeadProps {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  breadcrumbs?: BreadcrumbItem[];
  jsonLd?: Record<string, unknown>[];
}

const SITE_ORIGIN = 'https://nihaoedu.org';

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
  image,
  type = 'website',
  breadcrumbs,
  jsonLd = [],
}: SEOHeadProps) {
  const location = useLocation();
  const { i18n } = useTranslation();

  const cleanPath = location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');
  const canonicalUrl = `${SITE_ORIGIN}${cleanPath}`;
  const ogImage = image
    ? image.startsWith('http')
      ? image
      : `${SITE_ORIGIN}${image}`
    : `${SITE_ORIGIN}/about_hero.jpg`;
  const activeLang = (i18n.language || 'en').split('-')[0] || 'en';

  const schemas: Record<string, unknown>[] = [...jsonLd];

  if (breadcrumbs && breadcrumbs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: `${SITE_ORIGIN}${crumb.path === '/' ? '/' : crumb.path}`,
      })),
    });
  }

  return (
    <Helmet htmlAttributes={{ lang: activeLang }}>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <link rel="canonical" href={canonicalUrl} />

      {/* International hreflang targeting */}
      {HREFLANG_LOCALES.map((locale) => (
        <link key={locale} rel="alternate" hrefLang={locale} href={canonicalUrl} />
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
      {schemas.map((schema, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}

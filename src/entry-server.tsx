import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import './lib/i18n';
import { AppRoutes } from './App.tsx';
import { SEO_GUIDE_PAGES, COUNTRY_AND_TOPIC_NAV_LINKS, buildGuideWhatsAppUrl } from './constants/seoPages';
import { WHATSAPP_LINK } from './constants';

export interface RenderResult {
  html: string;
  helmet: HelmetServerState | null;
}

export function render(url: string): RenderResult {
  const helmetContext: { helmet?: HelmetServerState | null } = {};

  const html = renderToString(
    <StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>
  );

  return {
    html,
    helmet: helmetContext.helmet ?? null,
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildNoscriptFallback(pathname: string): string {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const guide = SEO_GUIDE_PAGES[cleanPath];

  const heading = guide
    ? guide.h1
    : cleanPath === '/contact'
      ? 'Get Your Place in China — Free Admissions Consultation'
      : 'Study in China 2027 | CSC Scholarships & Admissions – Nihao.edu';

  const summary = guide
    ? guide.heroSummary
    : 'Nihao.edu helps international students from over 100 countries gain direct admission to top Chinese universities, CSC scholarships, Hangzhou Mandarin language programs, and X1/X2 student visas.';

  const whatsappUrl = guide
    ? buildGuideWhatsAppUrl(guide.whatsappTopic)
    : `${WHATSAPP_LINK}?text=${encodeURIComponent('Hello Nihao Education! I would like a Free Consultation about studying in China for 2027.')}`;

  const extraSection = guide
    ? guide.sections
        .map(
          (sec) =>
            `<section><h2>${escapeHtml(sec.heading)}</h2><p>${escapeHtml(sec.directAnswer)}</p></section>`
        )
        .join('') +
      `<section><h2>${escapeHtml(guide.faqHeading)}</h2>${guide.faqs
        .map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`)
        .join('')}</section>`
    : '';

  const navLinksHtml = COUNTRY_AND_TOPIC_NAV_LINKS.map(
    (link) => `<a href="${escapeHtml(link.path)}" style="margin-right:12px;">${escapeHtml(link.label)}</a>`
  ).join('');

  return `<noscript><div style="max-width:960px;margin:24px auto;padding:20px;font-family:system-ui,sans-serif;line-height:1.6;"><h1>${escapeHtml(heading)}</h1><p>${escapeHtml(summary)}</p><p><a href="${escapeHtml(whatsappUrl)}"><strong>Free Consultation on WhatsApp (+86 15968141445)</strong></a></p>${extraSection}<nav aria-label="Study in China Pages"><p><a href="/" style="margin-right:12px;">Home</a>${navLinksHtml}</p></nav><footer><p>Nihao Education (Nihao.edu) · Block A, Xipei Education Building, 280 Xuelin St, Xiasha, Hangzhou, China · Email: nihaoedu@gmail.com · Phone/WhatsApp: +86 15968141445</p></footer></div></noscript>`;
}

export function injectRenderedHtml(templateHtml: string, url: string): string {
  const pathname = url.split('?')[0] || '/';
  const { html, helmet } = render(url);

  let output = templateHtml;
  let bodyHtml = html;
  let headPayload = '';

  // React 19 hoists <link>, <title>, and <meta> tags to the prefix of renderToString output
  const leadingHeadMatch = bodyHtml.match(
    /^((?:<title>[\s\S]*?<\/title>|<meta\b[^>]*\/?>|<link\b[^>]*\/?>)+)/i
  );

  if (leadingHeadMatch) {
    headPayload = leadingHeadMatch[1]
      .replace(/\bhrefLang=/g, 'hreflang=')
      .replace(/\bfetchPriority=/g, 'fetchpriority=')
      .replace(/\breferrerPolicy=/g, 'referrerpolicy=');
    bodyHtml = bodyHtml.slice(leadingHeadMatch[1].length);
  } else if (helmet) {
    const helmetTitle = helmet.title?.toString() || '';
    const helmetMeta = helmet.meta?.toString() || '';
    const helmetLink = helmet.link?.toString() || '';
    const helmetScript = helmet.script?.toString() || '';

    headPayload = [helmetTitle, helmetMeta, helmetLink, helmetScript]
      .filter(Boolean)
      .join('\n    ');
  }

  if (headPayload) {
    // Replace default index.html meta/title/canonical/og/twitter tags with route-specific tags
    output = output
      .replace(/<title>[\s\S]*?<\/title>/i, '')
      .replace(/<meta\s+name="description"[^>]*>/gi, '')
      .replace(/<meta\s+name="robots"[^>]*>/gi, '')
      .replace(/<link\s+rel="canonical"[^>]*>/gi, '')
      .replace(/<link\s+rel="alternate"\s+hreflang="[^"]*"[^>]*>/gi, '')
      .replace(/<meta\s+property="og:[^"]*"[^>]*>/gi, '')
      .replace(/<meta\s+name="twitter:[^"]*"[^>]*>/gi, '')
      .replace('</head>', `    ${headPayload}\n  </head>`);
  }

  const noscriptFallback = buildNoscriptFallback(pathname);
  output = output.replace(
    '<div id="root"></div>',
    `<div id="root">${bodyHtml}</div>\n    ${noscriptFallback}`
  );

  return output;
}

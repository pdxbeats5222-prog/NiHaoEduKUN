import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverEntryPath = path.join(distDir, 'server', 'entry-server.js');

const ROUTES_TO_PRERENDER = [
  '/',
  '/study-in-china-scholarships-csc',
  '/chinese-language-program-hangzhou',
  '/study-in-china-from-india',
  '/study-in-china-from-pakistan',
  '/study-in-china-from-bangladesh',
  '/study-in-china-from-nepal',
  '/study-in-china-from-africa',
  '/study-in-china-from-usa',
  '/english-taught-universities-china',
  '/x1-student-visa-china',
  '/faq',
  '/contact',
  '/services',
  '/about',
  '/resources',
  '/become-a-partner',
  '/university/zhejiang-university',
  '/university/communication-university-of-zhejiang',
  '/university/china-jiliang-university',
  '/university/zhejiang-institute-of-economics-and-trade',
  '/university/zhejiang-university-of-technology',
  '/university/hangzhou-normal-university',
  '/university/fudan-university',
  '/university/east-china-normal-university',
  '/university/shanghai-jiao-tong-university',
  '/university/harbin-institute-of-technology',
  '/university/peking-university',
  '/university/tsinghua-university',
];

async function runPrerender() {
  const templateHtml = await fs.readFile(path.join(distDir, 'index.html'), 'utf-8');
  const { injectRenderedHtml } = await import(pathToFileURL(serverEntryPath).href);

  for (const route of ROUTES_TO_PRERENDER) {
    const renderedHtml = injectRenderedHtml(templateHtml, route);
    const outPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.replace(/^\/+/, ''), 'index.html');

    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, renderedHtml, 'utf-8');
  }

  console.log(`Pre-rendered ${ROUTES_TO_PRERENDER.length} SEO routes into dist/.`);
}

runPrerender().catch((err) => {
  console.error('Pre-render failed:', err);
  process.exit(1);
});

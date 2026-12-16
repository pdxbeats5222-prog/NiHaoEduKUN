import express from 'express';
import fs from 'node:fs/promises';
import http from 'http';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const STATIC_EXT_RE = /\.[a-z0-9]{1,8}$/i;

function isHtmlPageRequest(req: express.Request): boolean {
  if (req.method !== 'GET') return false;
  const reqPath = req.path || '/';
  if (
    reqPath.startsWith('/@') ||
    reqPath.startsWith('/src/') ||
    reqPath.startsWith('/node_modules/') ||
    reqPath.startsWith('/assets/') ||
    reqPath.startsWith('/api/')
  ) {
    return false;
  }
  if (STATIC_EXT_RE.test(reqPath)) return false;
  const accept = req.headers.accept || '';
  // Serve SSR HTML for browsers, Googlebot, GPTBot, PerplexityBot, and curl (*/* or empty accept)
  return !accept || accept.includes('text/html') || accept.includes('*/*');
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  const PORT = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: { server: httpServer },
      },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      if (!isHtmlPageRequest(req)) {
        return next();
      }
      try {
        const url = req.originalUrl;
        const rawTemplate = await fs.readFile(path.join(__dirname, 'index.html'), 'utf-8');
        const template = await vite.transformIndexHtml(url, rawTemplate);
        const { injectRenderedHtml } = await vite.ssrLoadModule('/src/entry-server.tsx');
        const html = injectRenderedHtml(template, url);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distPath = path.join(__dirname, 'dist');
    const serverEntryPath = path.join(distPath, 'server', 'entry-server.js');
    let cachedTemplate: string | null = null;
    let cachedInjectFn: ((tpl: string, url: string) => string) | null = null;

    app.use(
      express.static(distPath, {
        extensions: ['html'],
        maxAge: '7d',
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'public, max-age=300');
          }
        },
      })
    );

    app.get('*', async (req, res) => {
      try {
        const cleanRoute = req.path === '/' ? '' : req.path.replace(/^\/+|\/+$/g, '');
        const preRenderedFile = cleanRoute
          ? path.join(distPath, cleanRoute, 'index.html')
          : path.join(distPath, 'index.html');

        try {
          await fs.access(preRenderedFile);
          return res.sendFile(preRenderedFile);
        } catch {
          // Fallback to runtime SSR for any dynamic route (e.g. university slug)
          if (!cachedTemplate) {
            cachedTemplate = await fs.readFile(path.join(distPath, 'index.html'), 'utf-8');
          }
          if (!cachedInjectFn) {
            const mod = await import(pathToFileURL(serverEntryPath).href);
            cachedInjectFn = mod.injectRenderedHtml;
          }
          const html = cachedInjectFn!(cachedTemplate, req.originalUrl);
          return res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
        }
      } catch (err) {
        console.error('SSR fallback error:', err);
        return res.sendFile(path.join(distPath, 'index.html'));
      }
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Error starting server:', err);
});

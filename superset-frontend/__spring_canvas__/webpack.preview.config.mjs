import fs from 'node:fs';
import { bootstrap } from './bootstrap.mjs';
import base from '../webpack.config.js';
const A = String.fromCharCode(38);
const esc = s => s.split(A).join(A + 'amp;').split('"').join(A + 'quot;').split('<').join(A + 'lt;');
const head = `<!DOCTYPE html><html><head><title>Superset</title><meta charset="utf-8"><style>body{background:#fff;color:#000}</style></head><body><div id="app" data-bootstrap="${esc(JSON.stringify(bootstrap))}"></div>\n`;
const scripts = () => {
  const m = JSON.parse(fs.readFileSync(new URL('../../superset/static/assets/manifest.json', import.meta.url), 'utf8'));
  return m.entrypoints.spa.js.map(s => `<script src="${s}"></script>`).join('\n');
};
// Preview-only shell for the Flask-rendered SPA page: answers HTML document GETs only.
const previewHtml = {
  name: 'preview-spa-shell',
  middleware: (req, res, next) => {
    const accept = req.headers.accept || '';
    const p = (req.url || '').split('?')[0];
    if (req.method === 'GET' && p === '/' && accept.includes('text/html')) { res.statusCode = 302; res.setHeader('location', '/welcome/'); res.end(); return; }
    if (req.method === 'GET' && accept.includes('text/html') && !p.startsWith('/static/') && !p.startsWith('/api/')) {
      res.statusCode = 200;
      res.setHeader('content-type', 'text/html; charset=utf-8');
      res.end(head + scripts() + '\n</body></html>');
      return;
    }
    next();
  },
};
const cfg = typeof base === 'function' ? await base() : await base;
cfg.devServer = {
  ...cfg.devServer,
  setupMiddlewares: (middlewares) => {
    middlewares.unshift(previewHtml);
    return middlewares;
  },
};
export default cfg;

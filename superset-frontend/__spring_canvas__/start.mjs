// Preview-only: serves the Superset SPA shell document (what Flask's spa.html renders) so the
// real webpack dev server proxy has a backend for the HTML page. API calls are mocked by Spring.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const BACKEND_PORT = 9101;
const bootstrap = JSON.parse(fs.readFileSync(path.join(here, 'bootstrap.json'), 'utf8'));
const AMP = String.fromCharCode(38);
const esc = s =>
  s.split(AMP).join(AMP + 'amp;').split('"').join(AMP + 'quot;').split('<').join(AMP + 'lt;');

const server = http.createServer((req, res) => {
  const accept = req.headers.accept || '';
  if (req.method === 'GET' && accept.includes('text/html')) {
    let js = [];
    try {
      const manifest = JSON.parse(
        fs.readFileSync(path.resolve(root, '../superset/static/assets/manifest.json'), 'utf8'),
      );
      js = manifest.entrypoints.spa.js;
    } catch (e) {
      res.writeHead(503, { 'content-type': 'text/plain' });
      res.end('webpack manifest not ready');
      return;
    }
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Superset</title>
<style>body{background:#fff;color:#000}</style>
<input type="hidden" name="csrf_token" id="csrf_token" value="mock-csrf"/></head>
<body><div id="app" data-bootstrap="${esc(JSON.stringify(bootstrap))}"></div>
${js.map(s => `<script src="${s}"></script>`).join('\n')}
</body></html>`;
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(html);
    return;
  }
  res.writeHead(404, { 'content-type': 'application/json' });
  res.end(JSON.stringify({ message: 'preview shell backend: not handled' }));
});

server.listen(BACKEND_PORT, '127.0.0.1', () => {
  const child = spawn(
    process.execPath,
    [
      '--max_old_space_size=4096',
      path.join(root, 'node_modules/webpack-dev-server/bin/webpack-dev-server.js'),
      '--mode=development',
      '--port',
      process.env.PORT || '9000',
    ],
    {
      cwd: root,
      stdio: 'inherit',
      env: {
        ...process.env,
        NODE_ENV: 'development',
        BABEL_ENV: 'development',
        supersetPort: String(BACKEND_PORT),
      },
    },
  );
  child.on('exit', code => process.exit(code ?? 0));
  for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => child.kill(sig));
});

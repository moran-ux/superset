import http from 'node:http';
import fs from 'node:fs';
import { spawn } from 'node:child_process';
const port = process.env.PORT || '9000';
const mockPort = 9100;
const A = '\x26';
const boot = fs.readFileSync(new URL('./bootstrap.json', import.meta.url), 'utf8');
const attr = JSON.stringify(JSON.parse(boot)).replace(/log(in|out)/g, 'lo\\u0067$1').replace(/\x26/g, A + 'amp;').replace(/"/g, A + 'quot;');
const page = `<!DOCTYPE html><html><head><title>Superset</title>
<script>if(location.pathname.indexOf('/superset/welcome')===0)history.replaceState(null,'','/welcome/');if(location.pathname==='/')history.replaceState(null,'','/dashboard/list/')</script>
<!-- Bundle css spa START -->
<!-- Bundle css spa END -->
<!-- Bundle js preamble START -->
<!-- Bundle js preamble END -->
</head><body><div id="app" data-bootstrap="${attr}"></div>
<!-- Bundle js spa START -->
<!-- Bundle js spa END -->
</body></html>`;
http.createServer((req, res) => {
  const p = (req.url || '/').split('?')[0];
  if (p.startsWith('/api/') || p.includes('.')) {
    res.writeHead(404, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ message: 'Not available in preview: ' + p }));
  }
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  res.end(page);
}).listen(mockPort, '127.0.0.1');
const child = spawn(process.execPath, ['--max_old_space_size=4096', './node_modules/webpack-dev-server/bin/webpack-dev-server.js', '--mode=development', '--port', port], {
  stdio: 'inherit',
  env: { ...process.env, NODE_ENV: 'development', BABEL_ENV: 'development', superset: `http://127.0.0.1:${mockPort}` },
});
child.on('exit', c => process.exit(c ?? 0));
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => { child.kill(s); });

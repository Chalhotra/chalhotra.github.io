// Dependency-free preview of the same static output uploaded to GitHub Pages.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root = resolve('out');
const port = Number(process.env.PORT || 3000);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.pdf': 'application/pdf', '.ttf': 'font/ttf', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8' };
try { await stat(resolve(root, 'index.html')); } catch { console.error('Run npm run build first.'); process.exit(1); }
createServer(async (request, response) => {
  if (!['GET', 'HEAD'].includes(request.method)) { response.writeHead(405, { Allow: 'GET, HEAD' }); response.end(); return; }
  let path;
  try { path = resolve(root, `.${decodeURIComponent(new URL(request.url, 'http://localhost').pathname)}`); }
  catch { response.writeHead(400); response.end(); return; }
  if (path !== root && !path.startsWith(root + sep)) { response.writeHead(403); response.end(); return; }
  let status = 200;
  try {
    if ((await stat(path)).isDirectory()) path = resolve(path, 'index.html');
    await stat(path);
  } catch { path = resolve(root, '404.html'); status = 404; }
  try {
    const body = await readFile(path);
    response.writeHead(status, { 'Content-Type': types[extname(path)] || 'application/octet-stream', 'Content-Length': body.length, 'X-Content-Type-Options': 'nosniff' });
    response.end(request.method === 'HEAD' ? undefined : body);
  } catch { response.writeHead(500); response.end('Unable to read the static build.'); }
}).listen(port, '127.0.0.1', () => console.log(`Portfolio preview: http://127.0.0.1:${port}`));

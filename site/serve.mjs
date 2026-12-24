// 在自己的電腦預覽：node serve.mjs，然後打開 http://localhost:4321
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const root = path.join(import.meta.dirname, 'dist'), port = +process.argv[2] || 4321, type = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.xml': 'application/xml', '.txt': 'text/plain' };
http.createServer((q, r) => {
  let p; try { p = decodeURIComponent(new URL(q.url, 'http://x').pathname); } catch { r.writeHead(400); return r.end(); }
  let f = path.join(root, p); if (f !== root && !f.startsWith(root + path.sep)) { r.writeHead(403); return r.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) { if (!p.endsWith('/')) { r.writeHead(301, { Location: encodeURI(p) + '/' }); return r.end(); } f = path.join(f, 'index.html'); }
  const ok = fs.existsSync(f); if (!ok) f = path.join(root, '404.html');
  r.writeHead(ok ? 200 : 404, { 'Content-Type': type[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache' }); fs.createReadStream(f).pipe(r);
}).listen(port, '127.0.0.1', () => console.log(`預覽：http://localhost:${port}（關閉這個視窗就會停止）`));

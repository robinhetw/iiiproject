// 圖片壓縮：用電腦裡的 Chrome 或 Edge 轉成 WebP，不需要安裝套件。結果存在 site/img/，原圖沒變就不重做
import fs from 'node:fs'; import http from 'node:http'; import os from 'node:os'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { spawn } from 'node:child_process';
const here = import.meta.dirname, OUT = path.join(here, 'img'), LIST = path.join(OUT, 'list.json'), WIDTHS = [800, 1600], Q = .84;
const browser = () => [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find(p => p && fs.existsSync(p));

// jobs：[{ key: 'works/bergman/talk-1', file: 原圖路徑 }]，回傳 { key: { h, files: [[寬, 高, 檔名]] } }
export async function compress(jobs) {
  fs.mkdirSync(OUT, { recursive: true });
  const old = fs.existsSync(LIST) ? JSON.parse(fs.readFileSync(LIST, 'utf8')) : {}, list = {}, todo = [];
  for (const j of jobs) {
    const h = createHash('sha1').update(fs.readFileSync(j.file)).digest('hex').slice(0, 10), o = old[j.key];
    if (o?.h === h && o.files.every(f => fs.existsSync(path.join(OUT, f[2])))) list[j.key] = o; else { list[j.key] = { h, files: [] }; todo.push(j); }
  }
  if (todo.length) {
    const exe = browser(); if (!exe) throw Error('壓縮圖片需要 Chrome 或 Edge，請先安裝，或用 CHROME_PATH 指定位置');
    console.log(`壓縮 ${todo.length} 張圖片…`);
    const page = `<script>(async()=>{try{for(let n=0;n<${todo.length};n++){const i=new Image;i.src='/src/'+n;await i.decode();const N=i.naturalWidth,ws=N<1000?[N]:${JSON.stringify(WIDTHS)}.map(w=>Math.min(w,N));
for(const w of ws){const c=document.createElement('canvas');c.width=w;c.height=Math.round(i.naturalHeight*w/i.naturalWidth);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,w,c.height);
await fetch('/out/'+n+'/'+w+'/'+c.height,{method:'POST',body:await new Promise(r=>c.toBlob(r,'image/webp',${Q}))})}}await fetch('/done',{method:'POST'})}catch(e){await fetch('/fail',{method:'POST',body:String(e)})}})()</script>`;
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'soup-')); let child;
    try {
      await new Promise((ok, no) => {
        const srv = http.createServer((q, r) => {
          const [, a, n, w, h] = q.url.split('/'), end = (f, v) => { r.end(); srv.close(); srv.closeAllConnections(); f(v); };
          if (q.method === 'GET') { if (a === 'src') return r.end(fs.readFileSync(todo[n].file)); r.setHeader('Content-Type', 'text/html'); return r.end(a ? '' : page); }
          const b = []; q.on('data', d => b.push(d)).on('end', () => {
            if (a === 'done') return end(ok); if (a === 'fail') return end(no, Error(Buffer.concat(b).toString()));
            const name = `${todo[n].key.replaceAll('/', '-')}-${w}.webp`; fs.writeFileSync(path.join(OUT, name), Buffer.concat(b)); list[todo[n].key].files.push([+w, +h, name]); r.end();
          });
        }).listen(0, '127.0.0.1', () => { child = spawn(exe, ['--headless=new', '--no-first-run', '--user-data-dir=' + tmp, 'http://127.0.0.1:' + srv.address().port], { stdio: 'ignore' }); child.on('error', no); });
        setTimeout(() => no(Error('壓縮圖片逾時')), 90000).unref();
      });
    } finally { child?.kill(); await new Promise(r => setTimeout(r, 400)); try { fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5 }); } catch {} }
  }
  // 清掉已經用不到的壓縮檔
  const keep = new Set(Object.values(list).flatMap(o => o.files.map(f => f[2]))); for (const f of fs.readdirSync(OUT)) if (f.endsWith('.webp') && !keep.has(f)) fs.rmSync(path.join(OUT, f));
  fs.writeFileSync(LIST, JSON.stringify(list, null, 1) + '\n'); return list;
}

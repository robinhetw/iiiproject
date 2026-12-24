// 標語倒影：往下捲時，文字一個個從水裡浮出來，倒影透出作品；滑鼠或手指劃過會起漣漪
(() => {
  const sec = document.querySelector('.say'), h2 = sec.querySelector('h2'), cv = sec.querySelector('canvas'), text = sec.querySelector('p'), LIFT = 24; // 畫布比水面高一點，留給波浪
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, gl = !calm && cv.getContext('webgl', { alpha: true, premultipliedAlpha: true });
  let W, H, D, pics, u, tex, seen = false, rings = [], lx = null, ly;

  let glyphs = [], sheet, now = 0, goal = 0;
  // 每個字做成一張上下顛倒的小圖，填入一件作品
  const paint = () => {
    W = cv.clientWidth; H = cv.clientHeight; D = Math.min(devicePixelRatio || 1, 1.5);
    glyphs = []; sheet = document.createElement('canvas'); const c = sheet, x = c.getContext('2d'), top = cv.getBoundingClientRect().top + LIFT, cs = getComputedStyle(h2), size = parseFloat(cs.fontSize);
    c.width = Math.round(W * D); c.height = Math.round(H * D); x.scale(D, D); x.font = `900 ${size}px ${cs.fontFamily}`; x.textBaseline = 'alphabetic';
    let n = 0;
    [...h2.children].forEach((line, row) => {
      const r = line.getBoundingClientRect(), m = x.measureText('湯'), base = r.top + (r.height - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent;
      let px = r.left;
      for (const ch of line.textContent) {
        const w = x.measureText(ch).width, t = document.createElement('canvas'), y = t.getContext('2d'), s = Math.ceil(size * 1.3), im = pics[n++ % pics.length];
        t.width = t.height = Math.ceil(s * D); y.scale(D, D); y.font = x.font; y.fillText(ch, 0, size);
        y.globalCompositeOperation = 'source-in'; y.filter = 'brightness(1.25) saturate(1.15)';
        const k = Math.max(s / im.width, s / im.height) * 1.25; y.drawImage(im, (s - im.width * k) / 2, (s - im.height * k) / 2, im.width * k, im.height * k);
        glyphs.push({ t, s, size, x: px, y: LIFT + top - base, w, el: line.children[glyphs.length - (row ? h2.children[0].children.length : 0)], sink: top - r.top + 30 }); px += w;
      }
    });
    compose(); return c;
  };

  // 依捲動進度排好每個字：還沒輪到的沉在水面下，倒影同步往水面靠攏
  const compose = () => {
    const x = sheet.getContext('2d'), n = glyphs.length; x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H); x.save(); x.beginPath(); x.rect(0, LIFT - 6, W, H); x.clip();
    glyphs.forEach((g, i) => {
      const k = Math.min(1, Math.max(0, (now - i / n * .62) / .38)), e = 1 + 2.1 * (k - 1) ** 3 + 1.1 * (k - 1) ** 2, d = (1 - e) * g.sink; // 浮出來時稍微超過再落回
      if (gl) g.el.style.transform = k === 1 ? '' : `translateY(${d}px) rotate(${(1 - e) * (i % 2 ? 9 : -9)}deg)`;
      if (k > .3 && !g.up) { g.up = true; if (seen) ring(g.x + g.w / 2, LIFT + 14, .9); } else if (k < .05) g.up = false;
      if (d < g.sink * .98) { x.save(); x.translate(g.x, g.y - d); x.scale(1, -1); x.drawImage(g.t, 0, -g.size, g.s, g.s); x.restore(); }
    });
    x.restore(); text.style.opacity = gl ? Math.min(1, Math.max(0, (now - .8) / .2)) : 1;
  };
  // 水面進到畫面就開始，區塊快貼齊畫面頂端時全部到齊
  const target = () => { const c = cv.getBoundingClientRect().top + LIFT, end = Math.min(.8, Math.max(.42, (c - sec.getBoundingClientRect().top) / innerHeight + .05)); return Math.min(1, Math.max(0, (1 - c / innerHeight) / (1 - end))); };

  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}';
  const FS = `precision highp float;uniform vec2 R;uniform float D,T;uniform sampler2D t;uniform vec4 r[8];
void main(){vec2 q=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;
float surf=${LIFT}.+sin(q.x*.0085+T*.9)*4.5+sin(q.x*.019-T*1.3)*2.5;
float dep=max(q.y-surf,0.),s=.35+dep/R.y*1.5;
vec2 g=vec2(sin(q.y*.085+T*1.7+sin(q.x*.012+T*.6)*1.4)*5.+sin(q.y*.034-T*1.1)*4.,sin(q.x*.02+T*1.2)*2.)*s;float hi=0.;
for(int i=0;i<8;i++){vec2 d=(q-r[i].xy)*vec2(1,2.4);float l=length(d)+.01,age=r[i].z,f=l-age*230.,w=sin(f*.13)*exp(-f*f*.0011)*exp(-age*1.5)*r[i].w;g+=d/l*w*15.;hi+=w;}
vec3 c=mix(vec3(.66,.88,.945),vec3(.35,.71,.83),clamp(dep/R.y,0.,1.));
c+=.05*smoothstep(.55,1.,sin(q.y*.16+sin(q.x*.011+T*.5)*2.6+T))*(1.-dep/R.y);
vec4 m=texture2D(t,(q+g)/R);c=mix(c,m.rgb/max(m.a,.001),m.a*mix(.96,.62,clamp(dep/R.y*1.2,0.,1.)));
c+=max(hi,0.)*.5-max(-hi,0.)*.12;
c=mix(vec3(1),c,smoothstep(1.2,3.2,q.y-surf));
float a=smoothstep(-.8,.8,q.y-surf);gl_FragColor=vec4(c*a,a);}`;

  const setup = () => {
    const P = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); gl.attachShader(P, o); }
    gl.bindAttribLocation(P, 0, 'a'); gl.linkProgram(P); gl.useProgram(P); u = n => gl.getUniformLocation(P, n); u = { R: u('R'), D: u('D'), T: u('T'), r: u('r[0]') };
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  };
  const fit = () => {
    const c = paint(); cv.width = c.width; cv.height = c.height;
    if (gl) { gl.viewport(0, 0, cv.width, cv.height); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); return; }
    const x = cv.getContext('2d'), k = x.createLinearGradient(0, 0, 0, cv.height); k.addColorStop(0, '#a8e0f1'); k.addColorStop(1, '#59b5d4'); x.fillStyle = k; x.fillRect(0, LIFT * D, cv.width, cv.height); x.globalAlpha = .85; x.drawImage(c, 0, 0);
  };
  const ring = (x, y, a) => { rings.unshift({ x, y, a, t: performance.now() }); rings.length = Math.min(rings.length, 8); };
  const pos = () => now, move = v => { now = v; compose(); };
  let auto = 0, last = 0;
  const frame = now => {
    if (!seen) return; requestAnimationFrame(frame);
    goal = target(); if (Math.abs(goal - pos()) > .0008) { const dt = Math.min(50, now - last), v = (goal - pos()) * (1 - Math.exp(-dt / 320)), cap = dt / 2600; move(pos() + Math.max(-cap * 2, Math.min(cap, v))); /* 整句最快 2.6 秒浮完 */ gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet); }
    last = now; if (now - auto > 3800) { auto = now; ring(W * (.62 + Math.random() * .3), H * (.35 + Math.random() * .3), 1); }
    const b = new Float32Array(32); rings.forEach((o, i) => b.set([o.x, o.y, (now - o.t) / 1000, o.a], i * 4));
    gl.uniform2f(u.R, W, H); gl.uniform1f(u.D, D); gl.uniform1f(u.T, now / 1000); gl.uniform4fv(u.r, b); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  (async () => {
    pics = await Promise.all(SOUP.works.map(s => new Promise((ok, no) => { const i = new Image; i.onload = () => ok(i); i.onerror = no; i.src = s; })));
    await Promise.race([document.fonts.load('900 100px "Noto Serif TC"', h2.textContent), new Promise(r => setTimeout(r, 3000))]).catch(() => {});
    h2.setAttribute('aria-label', h2.textContent); [...h2.children].forEach(l => { l.setAttribute('aria-hidden', 'true'); l.innerHTML = [...l.textContent].map(c => `<b>${c}</b>`).join(''); });
    now = gl ? target() : 1; if (gl) setup(); fit();
    let to, w0 = innerWidth; addEventListener('resize', () => { clearTimeout(to); to = setTimeout(() => { if (innerWidth !== w0) { w0 = innerWidth; fit(); } }, 150); });
    if (!gl) return;
    sec.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (y < LIFT) { lx = null; return; } if (lx === null || Math.hypot(x - lx, y - ly) > 70) { ring(x, y, .75); lx = x; ly = y; } });
    sec.addEventListener('pointerdown', e => { const r = cv.getBoundingClientRect(), y = e.clientY - r.top; if (y > LIFT) ring(e.clientX - r.left, y, 1.3); });
    new IntersectionObserver(([e]) => { const v = e.isIntersecting; if (v && !seen) { seen = true; requestAnimationFrame(frame); } else seen = v; }).observe(sec);
  })().catch(e => console.error(e));
})();

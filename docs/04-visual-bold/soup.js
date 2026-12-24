// 一碗湯：可攪動的液面，透過 logo 形狀看見作品
(() => {
  const works = [ // 名稱、說明、湯色、字色、連結
    ['金馬 54 邀請卡', '2017｜主視覺', '#c39a4e', '#17120e', 'work-goldenhorse54.html'],
    ['金馬柏格曼影展', '2018｜主視覺、展場', '#5a1026', '#f3d9cd', 'work-bergman.html'],
    ['飛魚愛南澳', '2018｜主視覺、插畫', '#0f4a2e', '#d6ec86', 'work-nanao.html'],
    ['王道彩虹聯名卡', '2017｜品牌、公共議題', '#e5482d', '#1b1210', 'work-obank.html'],
    ['帶我回家吧', '主視覺、插畫、公共議題', '#23817f', '#fff3df', 'work-homeys.html'],
    ['再見瓦城', '2018｜插畫', '#ecd9c3', '#0d2c4f', 'work-mandalay.html'],
  ];
  const $ = s => document.querySelector(s), root = document.body, stage = $('.stage'), soup = $('.soup'), cv = $('canvas'), dropEl = $('.drop');
  const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255);
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = x => x * x * (3 - 2 * x);
  let cur = 0, next = 0, W, H, D, p = 0;

  const label = i => {
    const [t, m, bg, on, href] = works[i];
    root.style.setProperty('--soup', bg); root.style.setProperty('--on', on);
    root.classList.toggle('light', rgb(on)[0] > .5);
    $('.now').textContent = t; $('.dive strong').textContent = t; $('.dive small').textContent = m; $('.dive').href = href;
  };
  label(0);
  addEventListener('scroll', () => root.classList.toggle('past', scrollY > soup.offsetHeight - 80), { passive: true });

  const still = () => {
    root.classList.add('nomotion');
    const s = $('.still'); s.style.backgroundImage = `url(${SOUP.works[0]})`; s.style.maskImage = s.style.webkitMaskImage = `url(${SOUP.mask})`;
  };
  const gl = !matchMedia('(prefers-reduced-motion: reduce)').matches && cv.getContext('webgl2', { alpha: false });
  if (!gl || !gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return still();

  const VS = `#version 300 es
in vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}`;
  const SIM = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D s;uniform vec2 px,at;uniform float amp,rad,asp;
void main(){vec2 c=texture(s,v).xy;float n=texture(s,v+vec2(px.x,0)).x+texture(s,v-vec2(px.x,0)).x+texture(s,v+vec2(0,px.y)).x+texture(s,v-vec2(0,px.y)).x;
float h=(n*.5-c.y)*.982;h=mix(h,n*.25,.04);vec2 d=(v-at)*vec2(asp,1);h+=amp*exp(-dot(d,d)/(rad*rad));o=vec4(clamp(h,-2.,2.),c.x,0,1);}`;
  const DRAW = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D s,A,B,M,T;uniform vec2 res,px,lp,ls,ip,is,ia,hit;uniform vec3 ca,cb,ta,tb;uniform float r,full,txt,time;
vec3 pic(sampler2D t,vec2 q,float a){vec2 u=(q-ip)/is;float k=1.5/a;u=(u-.5)*(k>1.?vec2(1,1./k):vec2(k,1))+.5;return texture(t,clamp(u,.002,.998)).rgb;}
void main(){vec2 q=vec2(v.x,1.-v.y)*res;
float hx=texture(s,v+vec2(px.x,0)).x-texture(s,v-vec2(px.x,0)).x,hy=texture(s,v+vec2(0,px.y)).x-texture(s,v-vec2(0,px.y)).x;
vec2 g=vec2(hx,-hy);vec2 z=q/res.y;
g+=.012*vec2(sin(z.y*7.+time*.7)+sin(z.x*4.-z.y*5.+time*.5),cos(z.x*6.-time*.6)+sin(z.y*9.+z.x*3.+time*.4));
vec2 f=q+g*res.y*.2;
float d=distance(q,hit)+texture(s,v).x*res.y*.08;float w=1.-smoothstep(r-3.,r+3.,d);
vec3 c=mix(ca,cb,w),t=mix(ta,tb,w);
vec2 m=(f-lp)/ls;vec2 mk=(m.x<0.||m.y<0.||m.x>1.||m.y>1.)?vec2(0):texture(M,m).rg;
float e=max(fwidth(mk.r),.02);float hole=smoothstep(.5-e,.5+e,mk.r);hole=max(hole,full);
float rim=(smoothstep(.02,.5,mk.r)-hole)*(1.-full);
vec3 im=mix(pic(A,f,ia.x),pic(B,f,ia.y),w);
c=mix(c,t,texture(T,vec2(f.x/res.x,f.y/res.y)).a*txt);
c*=1.-max(rim,0.)*.22;
c=mix(c,im,hole);
float l=dot(g,normalize(vec2(-.6,-.8)));c+=max(l,0.)*.9*vec3(1,.98,.94)-max(-l,0.)*.45;
o=vec4(c,1);}`;
  const prog = fs => {
    const P = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) { const S = gl.createShader(t); gl.shaderSource(S, s); gl.compileShader(S); if (!gl.getShaderParameter(S, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(S)); gl.attachShader(P, S); }
    gl.bindAttribLocation(P, 0, 'a'); gl.linkProgram(P);
    const u = {}; for (let i = 0; i < gl.getProgramParameter(P, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(P, i).name; u[n] = gl.getUniformLocation(P, n); }
    return { P, u };
  };
  const sim = prog(SIM), draw = prog(DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const tex = src => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    if (src) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); return t;
  };
  const load = src => new Promise((ok, no) => { const i = new Image; i.onload = () => ok(i); i.onerror = no; i.src = src; });
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

  let pics, maskT, textT, anchor, bufs, sw, sh, queue = [], pour = null;
  const makeMask = img => {
    const w = 956, h = 1356, c = canvas(w, h), x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.filter = 'blur(5px)'; for (let i = 0; i < 5; i++) x.drawImage(img, 0, 0, w, h); // 疊加以填滿原圖的顆粒
    maskT = tex(c);
    // 找出圖形裡最厚的位置，捲動時從那裡放大
    const a = 48, b = 68, s = canvas(a, b), y = s.getContext('2d'); y.drawImage(c, 0, 0, a, b); const d = y.getImageData(0, 0, a, b).data, solid = (i, j) => i >= 0 && j >= 0 && i < a && j < b && d[(j * a + i) * 4] > 170;
    const out = []; for (let j = -1; j <= b; j++) for (let i = -1; i <= a; i++) if (!solid(i, j)) out.push([i, j]);
    let best = [0, 0, 0]; for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) if (solid(i, j)) { let m = 1e9; for (const [k, l] of out) m = Math.min(m, (k - i) ** 2 + (l - j) ** 2); if (m > best[2]) best = [i, j, m]; }
    anchor = [(best[0] + .5) / a, (best[1] + .5) / b, (Math.sqrt(best[2]) - 1) / b];
  };
  const drawText = () => {
    const c = canvas(cv.width, cv.height), x = c.getContext('2d'); x.scale(D, D); x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.textAlign = 'center';
    const small = W < 768, top = small ? 62 : 76, s = small ? Math.min((H - 182) / 4, W * .46) : Math.min((H - 172) / 2, W * .3), pad = W * .015;
    x.font = `900 ${s}px "Noto Serif TC","Songti TC","PMingLiU",serif`;
    [...'湯湯水水'].forEach((ch, i) => small ? x.fillText(ch, W - s / 2 - 6, top + s * (i + .5)) : x.fillText(ch, i < 2 ? W - pad - s / 2 : pad + s / 2, top + s * (i % 2 + .5)));
    if (textT) gl.deleteTexture(textT); textT = tex(c);
  };
  const resize = () => {
    W = stage.clientWidth; H = stage.clientHeight; D = Math.min(devicePixelRatio || 1, 1.5); cv.width = Math.round(W * D); cv.height = Math.round(H * D);
    sw = Math.max(90, Math.round(W / 5)); sh = Math.max(90, Math.round(H / 5));
    bufs?.forEach(b => { gl.deleteTexture(b.t); gl.deleteFramebuffer(b.f); });
    bufs = [0, 1].map(() => { const t = tex(), f = gl.createFramebuffer(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, sw, sh, 0, gl.RGBA, gl.HALF_FLOAT, null); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); return { t, f }; });
    drawText();
  };
  const splash = (x, y, amp, rad) => { if (queue.length < 24) queue.push([x / W, 1 - y / H, amp, rad]); };
  const base = () => { const small = W < 768, h = small ? Math.min(H * .62, W * .78 * 678 / 478) : Math.min(H * .84, W * .4 * 678 / 478), w = h * 478 / 678; return { w, h, x: small ? W * .43 - w / 2 : (W - w) / 2, y: small ? H * .47 - h / 2 : (H - h) / 2 }; };

  let falling = false, last = 0;
  const pourAt = (x, y) => {
    if (falling || pour || p > .04) return; falling = true; last = performance.now();
    dropEl.animate([{ transform: `translate(${x - 13}px,-40px) scaleY(1.25)`, opacity: 1 }, { transform: `translate(${x - 13}px,${y - 24}px) scaleY(1.1)`, opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.5,0,1,.7)' }).onfinish = () => {
      falling = false; next = (cur + 1) % works.length; pour = { x, y, t: performance.now() }; splash(x, y, -1.5, .035); label(next); last = performance.now();
    };
  };
  let lx = null, ly;
  stage.addEventListener('pointermove', e => { if (lx !== null) { const d = Math.hypot(e.clientX - lx, e.clientY - ly); if (d > 3) splash(e.clientX, e.clientY, -Math.min(.32, d * .012), .03); } lx = e.clientX; ly = e.clientY; });
  stage.addEventListener('pointerleave', () => lx = null);
  stage.addEventListener('click', e => { if (!e.target.closest(".dive,.down")) pourAt(e.clientX, e.clientY - stage.getBoundingClientRect().top); });

  const bind = (P, n, t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(P.u[n], i); };
  let acc = 0, prev = 0;
  const frame = now => {
    requestAnimationFrame(frame);
    const rect = soup.getBoundingClientRect(); if (rect.bottom < 0 || document.hidden) { prev = now; return; }
    acc = Math.min(acc + (now - prev) / 1000, .05); prev = now;
    p = clamp(-rect.top / (rect.height - H));
    if (now - last > 6500 && !pour) { const b = base(); pourAt(b.x + b.w * .87, b.y + b.h * .27); }
    gl.useProgram(sim.P); gl.viewport(0, 0, sw, sh); gl.uniform2f(sim.u.px, 1 / sw, 1 / sh); gl.uniform1f(sim.u.asp, W / H);
    for (; acc > 1 / 120; acc -= 1 / 120) { const q = queue.shift() || [0, 0, 0, 1]; bind(sim, 's', bufs[0].t, 0); gl.uniform2f(sim.u.at, q[0], q[1]); gl.uniform1f(sim.u.amp, q[2]); gl.uniform1f(sim.u.rad, q[3]); gl.bindFramebuffer(gl.FRAMEBUFFER, bufs[1].f); gl.drawArrays(gl.TRIANGLES, 0, 3); bufs.reverse(); }
    // 捲動放大：錨點移到畫面中央，直到圖形蓋滿畫面
    const b = base(), k = ease(clamp(p / .72)), S = Math.exp(Math.log(Math.hypot(W, H) / 2 * 1.08 / (anchor[2] * b.h)) * k), a0 = [b.x + anchor[0] * b.w, b.y + anchor[1] * b.h];
    const kc = ease(clamp(p / .4)), ax = a0[0] + (W / 2 - a0[0]) * kc, ay = a0[1] + (H / 2 - a0[1]) * kc, lw = b.w * S, lh = b.h * S;
    const ki = ease(clamp(p / .22)), cover = Math.max(W, H * 1.5) * 1.03, i0 = b.h * 1.08 * 1.5, iw = i0 + (cover - i0) * ki, icx = b.x + b.w / 2 + (W / 2 - b.x - b.w / 2) * ki, icy = b.y + b.h / 2 + (H / 2 - b.y - b.h / 2) * ki;
    let r = -99; if (pour) { const t = (now - pour.t) / 1500; r = ease(clamp(t)) * Math.hypot(W, H) * 1.15; if (t >= 1) { cur = next; pour = null; r = -99; } }
    const u = draw.u, A = works[cur], B = works[next], hit = pour || { x: 0, y: 0 };
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(draw.P);
    bind(draw, 's', bufs[0].t, 0); bind(draw, 'A', pics[cur].t, 1); bind(draw, 'B', pics[next].t, 2); bind(draw, 'M', maskT, 3); bind(draw, 'T', textT, 4);
    gl.uniform2f(u.res, W, H); gl.uniform2f(u.px, 1 / sw, 1 / sh); gl.uniform2f(u.lp, ax - anchor[0] * lw, ay - anchor[1] * lh); gl.uniform2f(u.ls, lw, lh); gl.uniform2f(u.ip, icx - iw / 2, icy - iw / 3); gl.uniform2f(u.is, iw, iw / 1.5); gl.uniform2f(u.ia, pics[cur].a, pics[next].a); gl.uniform2f(u.hit, hit.x, hit.y);
    gl.uniform3fv(u.ca, rgb(A[2])); gl.uniform3fv(u.cb, rgb(B[2])); gl.uniform3fv(u.ta, rgb(A[3])); gl.uniform3fv(u.tb, rgb(B[3]));
    gl.uniform1f(u.r, r); gl.uniform1f(u.full, clamp((p - .66) / .06)); gl.uniform1f(u.txt, 1); gl.uniform1f(u.time, now / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    $('.bar').style.opacity = 1 - clamp(p * 8); const dv = clamp((p - .72) / .1); $('.dive').style.opacity = dv; $('.dive').style.visibility = dv ? 'visible' : 'hidden';
    if (p > .45) root.classList.add('deep'); else root.classList.remove('deep');
  };
  (async () => {
    const [m, ...im] = await Promise.all([SOUP.mask, ...SOUP.works].map(load));
    await Promise.race([document.fonts.load('900 100px "Noto Serif TC"', '湯水'), new Promise(r => setTimeout(r, 3000))]).catch(() => {});
    makeMask(m); pics = im.map(i => ({ t: tex(i), a: i.width / i.height })); resize();
    let to; addEventListener('resize', () => { clearTimeout(to); to = setTimeout(() => { if (stage.clientWidth !== W || Math.abs(stage.clientHeight - H) > 90) resize(); }, 150); });
    last = prev = performance.now(); requestAnimationFrame(frame);
  })().catch(e => { console.error(e); still(); });
})();

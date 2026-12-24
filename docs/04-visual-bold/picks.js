// 精選作品與作品內頁：捲到時圖片從水裡浮上來，滑鼠經過會泛起漣漪。沒有動態或 WebGL 時就是一般圖片
(() => {
  const gl = !matchMedia('(prefers-reduced-motion: reduce)').matches && document.createElement('canvas').getContext('webgl', { premultipliedAlpha: false }); if (!gl) return;
  const src = SOUP.lead ? [SOUP.lead] : [SOUP.gold, SOUP.works[1], SOUP.works[3], SOUP.works[2], SOUP.works[4], SOUP.works[5]], glc = gl.canvas, D = Math.min(devicePixelRatio || 1, 1.5);
  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}';
  const FS = `precision highp float;uniform vec2 R;uniform vec4 B,F;uniform float D,T,E,M;uniform sampler2D t;uniform vec4 r[8];
void main(){vec2 q=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;float k=1.-E,k2=k*k;
vec2 g=vec2(sin(q.y*.045+T*3.2+sin(q.x*.012+T)*1.3)*30.+sin(q.y*.11-T*2.)*9.,sin(q.x*.03+T*2.4)*14.-46.*k)*k2;float hi=0.;
for(int i=0;i<8;i++){vec2 d=q-r[i].xy;float l=length(d)+.01,age=r[i].z,f=l-age*250.,w=sin(f*.1)*exp(-f*f*.0007)*exp(-age*1.7)*r[i].w;g+=d/l*w*13.;hi+=w;}
vec2 p=q+g;vec2 u=(p-B.xy)/B.zw;
vec3 c=texture2D(t,clamp(u,.002,.998)).rgb;if(M>.5)c*=vec3(.961,.937,.922);vec2 o=abs(u-.5);c=mix(c,F.rgb,F.a*smoothstep(.499,.501,max(o.x,o.y)));
c+=(max(hi,0.)*.28-max(-hi,0.)*.12);
vec3 w=vec3(.451,.784,.89)+.1*smoothstep(.6,1.,sin(q.y*.06+sin(q.x*.012+T)*2.6+T*2.));
gl_FragColor=vec4(mix(w,c,smoothstep(0.,.75,E)),1);}`;
  const G = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(o)); return; } gl.attachShader(G, o); }
  gl.bindAttribLocation(G, 0, 'a'); gl.linkProgram(G); gl.useProgram(G); const u = Object.fromEntries(['R', 'B', 'F', 'D', 'T', 'E', 'M', 'r[0]'].map(n => [n, gl.getUniformLocation(G, n)]));
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const fill = c => c.bg ||= c.pic.classList.contains('fit') ? [...getComputedStyle(c.pic).backgroundColor.match(/\d+/g).slice(0, 3).map(v => v / 255), 1] : [0, 0, 0, 0];
  const live = new Set(); let on = false;
  const cards = [...document.querySelectorAll('.feat .pic, .lead .pic')].map((pic, i) => {
    const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); pic.append(cv); const bg = fill({ pic }); pic.classList.add('wait');
    return { pic, bg, im: pic.querySelector('img'), cv, x: cv.getContext('2d'), src: src[i], rings: [], t0: 0, lx: null };
  });
  const ready = c => c.tex ? Promise.resolve() : c.load ||= new Promise((ok, no) => { const im = new Image; im.onload = () => {
    c.tex = gl.createTexture(); c.a = im.width / im.height; gl.bindTexture(gl.TEXTURE_2D, c.tex); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); ok(); }; im.onerror = no; im.src = c.src; });
  const wake = c => { live.add(c); if (!on) { on = true; requestAnimationFrame(frame); } };
  // 圖片實際顯示的位置：滿版裁切，或完整放在底色上
  const box = (c, W, H) => {
    const fit = c.pic.classList.contains('fit'), x = fit ? c.im.offsetLeft : 0, y = fit ? c.im.offsetTop : 0, w = fit ? c.im.offsetWidth : W, h = fit ? c.im.offsetHeight : H, k = Math[fit ? 'min' : 'max'](w / c.a, h), iw = k * c.a, tl = c.pic.classList.contains('tl') ? 0 : .5;
    return [x + (w - iw) * tl, y + (h - k) * tl, iw, k];
  };
  const draw = (c, now) => {
    const W = c.pic.clientWidth, H = c.pic.clientHeight, w = Math.round(W * D), h = Math.round(H * D); if (c.cv.width !== w || c.cv.height !== h) { c.cv.width = w; c.cv.height = h; }
    if (glc.width < w) glc.width = w; if (glc.height < h) glc.height = h;
    const e = Math.min(1, (now - c.t0) / 1700), b = new Float32Array(32); c.rings = c.rings.filter(o => now - o.t < 2600); c.rings.forEach((o, i) => b.set([o.x, o.y, (now - o.t) / 1000, o.a], i * 4));
    gl.viewport(0, 0, w, h); gl.bindTexture(gl.TEXTURE_2D, c.tex); gl.uniform2f(u.R, W, H); gl.uniform4f(u.B, ...box(c, W, H)); gl.uniform4f(u.F, ...fill(c)); gl.uniform1f(u.D, D); gl.uniform1f(u.T, now / 1000); gl.uniform1f(u.E, 1 - (1 - e) ** 2); gl.uniform1f(u.M, c.pic.classList.contains('mul') ? 1 : 0); gl.uniform4fv(u['r[0]'], b); gl.drawArrays(gl.TRIANGLES, 0, 3);
    c.x.drawImage(glc, 0, glc.height - h, w, h, 0, 0, w, h); c.pic.classList.add('wet');
    if (e === 1) { c.pic.classList.remove('wait'); if (!c.rings.length) { live.delete(c); c.pic.classList.remove('wet'); } }
  };
  const frame = now => { live.forEach(c => draw(c, now)); if (live.size) requestAnimationFrame(frame); else on = false; };
  const ring = (c, e, a) => { const r = c.pic.getBoundingClientRect(); c.rings.unshift({ x: e.clientX - r.left, y: e.clientY - r.top, a, t: performance.now() }); c.rings.length = Math.min(c.rings.length, 8); wake(c); };
  const show = c => ready(c).then(() => { c.t0 = performance.now(); wake(c); }, () => c.pic.classList.remove('wait'));
  const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); show(cards.find(c => c.pic === e.target)); } }), { threshold: .18 });
  new IntersectionObserver((l, o) => { if (l[0].isIntersecting) { o.disconnect(); cards.forEach(ready); } }, { rootMargin: '900px' }).observe(document.querySelector('.picks, .lead'));
  cards.forEach(c => {
    io.observe(c.pic); const a = c.pic.closest('a') || c.pic;
    a.addEventListener('pointermove', e => { if (e.pointerType === 'touch' || !c.t0) return; if (c.lx === null) ring(c, e, 1); else if (Math.hypot(e.clientX - c.lx, e.clientY - c.ly) < 60) return; else ring(c, e, .7); c.lx = e.clientX; c.ly = e.clientY; });
    a.addEventListener('pointerleave', () => c.lx = null);
  });
})();

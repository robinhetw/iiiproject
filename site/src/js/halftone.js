// 掌廚的人：網點隨捲動由大變小，臉慢慢清楚；滑鼠經過時附近的網點會抖散、變小（只動網點，不變形照片）
(() => {
  const box = document.querySelector('.face'), cv = document.createElement('canvas'), gl = !matchMedia('(prefers-reduced-motion: reduce)').matches && cv.getContext('webgl'); if (!gl) return;
  const D = Math.min(devicePixelRatio || 1, 2), m = { x: 0, y: 0, k: 0, to: 0 }; let u, seen = false, p = -1;
  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}';
  const FS = `precision highp float;uniform vec2 R;uniform vec3 M;uniform float D,G;uniform sampler2D t;
float rnd(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);}
float ink(vec2 c){vec2 s=R.x/R.y>.8?vec2(R.x,R.x/.8):vec2(R.y*.8,R.y);float l=texture2D(t,clamp((c-(R-s)*.5)/s,.003,.997)).r;return 1.-pow(clamp((l-.035)/.62,0.,1.),.56);}
void main(){vec2 q=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;
vec2 o=R*vec2(.52,.42),v=q-o;mat2 r=mat2(.7071,.7071,-.7071,.7071);vec2 c=floor(r*v/G+.5);float k=0.;
for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 n=c+vec2(i,j),z=n*G*r+o,d=z-M.xy;float f=exp(-dot(d,d)/13000.)*M.z,w=.76*sqrt(ink(z))*(1.-f*.5);z+=(vec2(rnd(n),rnd(n+7.3))-.5)*G*1.5*f;k=max(k,smoothstep(.6/G,-.6/G,distance(q,z)/G-w)*step(.06,w));}
gl_FragColor=vec4(mix(vec3(.451,.784,.89),vec3(.18,.141,.125),k),1);}`;
  const draw = () => {
    const W = box.clientWidth, H = box.clientHeight, w = Math.round(W * D), h = Math.round(H * D); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const end = Math.max(4, Math.max(W, H * .8) * .0074), start = Math.max(26, W * .055);
    gl.viewport(0, 0, w, h); gl.uniform2f(u.R, W, H); gl.uniform3f(u.M, m.x, m.y, m.k); gl.uniform1f(u.D, D); gl.uniform1f(u.G, start * (end / start) ** p); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const loop = () => {
    if (!seen) return; requestAnimationFrame(loop);
    const top = box.getBoundingClientRect().top / innerHeight, n = Math.min(1, Math.max(0, (.88 - top) / .6)), k = m.k + (m.to - m.k) * .1, size = cv.width !== Math.round(box.clientWidth * D) || cv.height !== Math.round(box.clientHeight * D);
    if (Math.abs(n - p) < .0005 && Math.abs(k - m.k) < .001 && !m.moved && !size) return; p = n; m.k = k; m.moved = false; draw();
  };
  // 特效會蓋住照片，所以不用再下載大張的備援圖
  const still = box.querySelector('img'), keep = [still.src, still.srcset]; still.srcset = ''; still.src = SOUP.face; const back = () => { [still.src, still.srcset] = keep; };
  const im = new Image; im.onerror = back; im.onload = () => {
    const P = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(o)); back(); return; } gl.attachShader(P, o); }
    gl.bindAttribLocation(P, 0, 'a'); gl.linkProgram(P); gl.useProgram(P); u = Object.fromEntries(['R', 'M', 'D', 'G'].map(n => [n, gl.getUniformLocation(P, n)]));
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
    cv.setAttribute('aria-hidden', 'true'); box.append(cv);
    box.addEventListener('pointermove', e => { const r = box.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; m.to = 1; m.moved = true; }); for (const n of ['pointerleave', 'pointercancel']) box.addEventListener(n, () => m.to = 0);
    new IntersectionObserver(([e]) => { const v = e.isIntersecting; if (v && !seen) { seen = true; requestAnimationFrame(loop); } else seen = v; }, { rootMargin: '80px' }).observe(box);
  }; im.src = SOUP.face;
})();

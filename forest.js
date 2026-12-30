{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const still = matchMedia('(prefers-reduced-motion:reduce)');

const eggs = new Set(), WORD = ['none so far', 'one so far', 'two so far', 'all three']; let toast = 0;
window.found = name => {
  if (eggs.has(name) || eggs.size > 2) return; eggs.add(name); $('#eggs b').textContent = WORD[eggs.size];
  const t = $('#tally'); t.textContent = eggs.size < 3 ? `Found ${eggs.size} of 3` : 'That was all three. Nothing else is hidden.'; t.hidden = false;
  clearTimeout(toast); toast = setTimeout(() => t.hidden = true, 3600);
};

const flutes = $$('.flute');
const openFlute = f => flutes.forEach(o => {
  o.classList.toggle('on', o === f);
  o.querySelector('button').setAttribute('aria-expanded', o === f);
});
let chosen = flutes[0];
function choose(f) { chosen = f; $('.flutes').classList.toggle('walled', !f); openFlute(f); }
flutes.forEach(f => f.querySelector('button').addEventListener('click', () => choose(f)));

const crash = $('#crash'), said = crash.querySelector('span'), pause = ms => new Promise(r => setTimeout(r, ms));
let broken = false, dropGlass = null;
async function kaboom() {
  if (broken) return; broken = true;
  const box = $('#projects').getBoundingClientRect(), panes = box.top < innerHeight * .5 && box.bottom > innerHeight * .5, calm = still.matches;
  const clear = !panes && box.top > 0;
  crash.classList.toggle('clear', clear); crash.style.zIndex = calm || (!panes && !clear) ? 8 : ''; said.textContent = ''; crash.hidden = false;
  const falls = panes && !calm ? [...flutes, ...$$('.walled .wall>*')].map((f, i) => f.animate([{ transform: 'none' }, { transform: `translateY(${innerHeight * 1.25}px) rotate(${(i * 5 % 7 - 3) * 3}deg)` }], { duration: 820 + i * 5 % 4 * 90, delay: (i * 5 % 8) * 75, easing: 'cubic-bezier(.6,0,.95,.5)', fill: 'both' })) : [];
  if (clear) dropGlass?.();
  await pause(calm ? 300 : 1300); said.textContent = 'The repository fell over.';
  await pause(1500); said.textContent = 'We waited.';
  await pause(1700); said.textContent = 'And kept going.';
  await pause(calm ? 900 : 500);
  falls.forEach((a, i) => { a.effect.updateTiming({ duration: 900, delay: (7 - i) * 70, easing: 'cubic-bezier(.4,0,.8,.3)' }); a.reverse(); });
  await Promise.all(falls.map(a => a.finished)); falls.forEach(a => a.cancel());
  if (clear) await pause(900);
  crash.hidden = true; broken = false; window.found('502');
}
$$('.boom').forEach(b => b.addEventListener('click', kaboom));
let typed = '';
addEventListener('keydown', e => { if (e.key.length === 1 && !e.target.closest?.('input')) { typed = (typed + e.key).slice(-3); if (typed === '502') kaboom(); } });

let gliding = 0, dive = -1, waited = 0;
function glide(to, ms) {
  dive = -1;
  const id = ++gliding, from = scrollY, t0 = performance.now();
  if (still.matches) return scrollTo(0, to);
  const tick = now => {
    if (id !== gliding) return;
    const k = clamp((now - t0) / ms, 0, 1), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(2 - 2 * k, 3) / 2;
    scrollTo(0, lerp(from, to, e));
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
for (const e of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(e, () => { gliding++; dive = -1; waited = 0; }, { passive: true });
$('#dive').addEventListener('click', () => { glide(0, 3200); $('#next').focus({ preventScroll: true }); });

const top = $('#top'), links = [...top.querySelectorAll('a')], zones = links.map(a => $(a.hash));
let zone = 0;
function whereabouts() {
  const y = innerHeight * .45; let k = 0;
  zones.forEach((z, i) => { if (z.getBoundingClientRect().top <= y + (i === 1 ? -y + 2 : 0)) k = i; });
  if (scrollY + innerHeight > document.documentElement.scrollHeight - 4) k = zones.length - 1;
  if (k !== zone) { links[zone].removeAttribute('aria-current'); links[zone = k].setAttribute('aria-current', 'true'); }
}
function visit(hash) {
  const z = $(hash), row = z.classList.contains('row'), to = z.getBoundingClientRect().top + scrollY - (row ? 110 : 0), far = Math.abs(to - scrollY) / innerHeight, ms = clamp(500 + far * 260, 700, 2400);
  glide(to, ms); if (row) { z.classList.remove('lit'); void z.offsetWidth; z.style.animationDelay = (still.matches ? 0 : ms * .6) + 'ms'; z.classList.add('lit'); }
  z.tabIndex = -1; z.focus({ preventScroll: true });
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault(); visit(a.hash);
});
addEventListener('scroll', whereabouts, { passive: true });
whereabouts();

const cv = $('#c'), stage = $('#stage'), climb = $('#climb');
const gl = cv.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });

if (gl) {
document.documentElement.classList.add('gl');

const PAL = ['#08130F', '#15332F', '#51664D', '#A5A36E', '#E3D7A4'].flatMap(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255));
const H = 6;
const STOPS = {
  d: [30, 29, 17, 8, 0, 0],
  cam: [.62, .42, 2.9, 4.5, H + .055, H + .34],
  dz: [0, .5, .1, 0, 0, 0],
  cx: [0, .1, 0, 0, 0, 0],
  sx: [.80, .78, .34, .12, .2, .2],
  sy: [1.02, 1.1, 1.02, 1.22, .27, .27],
  p0: [.75, .73, .90, .75, .50, 0],
  p1: [.94, .91, .99, .94, .71, 1],
};
const at = (k, c) => { const i = Math.min(4, Math.floor(c)); return lerp(STOPS[k][i], STOPS[k][i + 1], c - i); };
const tune = { rib: 28, bend: .40, cur: .35 };

const LIB = `#version 300 es
precision highp float;
uniform float uT,uD,uH,uN; uniform vec2 uSun; uniform vec4 uCam; uniform highp sampler2D uG;
float ew(float x){return uH*2.+.016*sin(x*5.+uT*1.1)+.010*sin(x*11.-uT*1.7);}
float amb(vec2 p){
  float t=mix(.56,.40,uD)+mix(.38,.42,uD)*p.y; vec2 s=p-uSun;
  float e=exp(-dot(s,s)*1.1); return mix(clamp(t+.36*e,.03,1.),.035+.055*clamp(p.y*.5+.5,0.,1.)+.15*e,uN);
}
float glow(vec2 p){return texture(uG,p/vec2(uCam.w,1.)*.5+.5).r;}
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float caust(vec2 p){
  vec2 i=p; float c=1.; float tt=uT*.55;
  float t=tt*-2.5; i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x)); c+=1./length(vec2(p.x/(sin(i.x+t)*200.),p.y/(cos(i.y+t)*200.)));
  t=tt*-.75; i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x)); c+=1./length(vec2(p.x/(sin(i.x+t)*200.),p.y/(cos(i.y+t)*200.)));
  t=tt*-.1666667; i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x)); c+=1./length(vec2(p.x/(sin(i.x+t)*200.),p.y/(cos(i.y+t)*200.)));
  c=1.17-pow(c*.3333333,1.4); float c2=c*c; c2*=c2; return clamp(c2*c2,0.,1.);
}
`;
const FULL = `#version 300 es
out vec2 uv; void main(){uv=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);gl_Position=vec4(uv*2.-1.,0,1);}`;
const FULL_FAR = `#version 300 es
out vec2 uv; void main(){uv=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);gl_Position=vec4(uv*2.-1.,.999,1);}`;

function program(vs, fs) {
  const p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const sh = gl.createShader(t);
    gl.shaderSource(sh, s); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh));
    gl.attachShader(p, sh);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(p));
  const u = {};
  for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
    const n = gl.getActiveUniform(p, i).name.replace('[0]', '');
    u[n] = gl.getUniformLocation(p, n);
  }
  return { p, u };
}

const water = program(FULL_FAR, LIB + `
uniform vec3 uL; in vec2 uv; out vec4 o;
float star(vec2 p){vec2 q=p*8.5,i=floor(q),f=q-i-.2-.6*vec2(hash(i+3.),hash(i+7.)); float h=hash(i);
  return h<.70?0.:smoothstep(.0012,.0002,dot(f,f)*(3.4-2.9*h))*(.2+.8*smoothstep(.7,1.,h))*(.75+.25*sin(uT*(1.+h*2.)+h*50.));}
void main(){
  vec2 p=(uv*2.-1.)*vec2(uCam.w,1.); float w=ew(p.x), t;
  if(p.y>w){
    if(p.y>0.){
      t=mix(.88,.70,clamp(p.y,0.,1.)); float r=length(p-uSun);
      if(uN>0.) t=mix(t,.075+.15*exp(-p.y*2.4)+star(p)*smoothstep(.08,.4,p.y)*smoothstep(.6,1.,uN),clamp(uN*1.7-.7*(1.-clamp(p.y,0.,1.)),0.,1.));
      t+=.16*exp(-r*2.6); t=mix(t,1.-uL.y*.20*smoothstep(.34,.74,noise((p-uSun)*15.+vec2(5.3,2.1))*.72+noise((p-uSun)*31.)*.28),smoothstep(uL.x+.003,uL.x-.003,r));
    }else{
      float z=max(-uH,.004)/max(-p.y,.0005); float g=noise(vec2(p.x*z*14.,z*26.+uT*1.4));
      t=.60+.10*g; t+=smoothstep(.55,.9,g)*.4*exp(-pow((p.x-uSun.x)*3.2,2.));
      if(uN>0.) t=mix(t,.07+.08*g+uL.y*smoothstep(.42,.72,g)*.85*exp(-pow((p.x-uSun.x)*(5.+p.y*20.),2.))+.34*uL.z*smoothstep(.5,.8,noise(vec2(p.x*34.,2.)))*smoothstep(.3,.8,g),uN);
    }
    t+=.25*exp(-pow((p.y-w)*90.,2.));
  }else{
    t=amb(p);
    vec2 d=p-uSun-vec2(0.,.75); float an=atan(d.x,-d.y);
    float r=noise(vec2(an*7.+uT*.06,uT*.05))*noise(vec2(an*19.-uT*.09,4.));
    t+=(r-.22)*.55*smoothstep(-1.2,.8,p.y)*(1.-.82*uN);
    if(p.y>.01&&uH>0.){float z=uH/p.y, ez=exp(-z*.34); if(ez>.008) t+=caust(vec2(p.x*z,z)*2.2)*ez*.6*(1.-.75*uN); t-=.05*exp(-z*.5)*(1.-uN);}
    if(p.y<0.){
      float z=uCam.y/-p.y, bf=1.-exp(-z*.24)+uCam.y*.09;
      if(bf<1.){
        vec2 q=vec2(p.x*z+uCam.x,z+uCam.z);
        float n=noise(q*2.4)*.6+noise(q*7.)*.3+noise(q*19.)*.1;
        float ezc=exp(-z*.26), g=.02+.13*n+(ezc>.015?caust(q*2.6)*.30*ezc*(1.-.8*uN):0.);
        t=mix(g,t,bf);
      }
    }
    t*=1.-.35*exp(-pow((p.y-w)*26.,2.))*step(uH,.6);
    if(uN>0.){float g=glow(p); t+=uN*(.16*g+.46*smoothstep(.20,1.05,g)+.26*smoothstep(.95,1.4,g));}
  }
  o=vec4(clamp(t+(hash(gl_FragCoord.xy)-.5)/220.,0.,1.),0,0,1);
}`);

const TINT = `
float fogged(float own,float a,float z){return mix(own,a*.92+.01,1.-exp(-max(z-.55,0.)*.38));}
`;
const BLADE_VS = LIB + `
layout(location=0) in vec2 q; layout(location=1) in vec4 a; layout(location=2) in vec4 b; layout(location=3) in vec2 e;
out vec2 vq; out vec3 vp; out vec4 vi;
void main(){
  float t=q.x,k=e.x,g=a.w; vec2 p=vec2(0.);
  if(k>.5&&k<1.5){
    if(abs(b.z)<1e-4){p=vec2(cos(a.w),sin(a.w))*t;}
    else{g=a.w+b.z*t; p=vec2(sin(g)-sin(a.w),cos(a.w)-cos(g))/b.z;}
  }else{
    float ph=b.w*6.2831853-uT*(k<.5?1.6:9.), amp=k<.5?.36:.7, fr=k<.5?6.:3.4, st=t*.2;
    for(int j=0;j<5;j++){
      float u=st*(float(j)+.5); g=a.w+b.z*u+amp*sin(u*fr+ph)*u;
      p+=vec2(cos(g),sin(g));
    }
    p*=st;
  }
  float w,tw=1.;
  if(k<.5){w=1.9*pow(t,.6)*pow(1.-t,.75)*(1.+.10*sin(t*46.+b.w*30.+q.y*1.3)); tw=cos(.95*sin(t*2.4+b.w*9.+uT*.45));}
  else if(k<1.5) w=1.-t*.8;
  else w=t<.74?sqrt(max(0.,sin(pow(t/.74,.72)*2.95))):mix(.40,1.05,(t-.74)/.26);
  p=p*b.x+vec2(-sin(g),cos(g))*q.y*w*b.y*tw;
  float z=a.z-uCam.z; vec2 s=(a.xy+p-uCam.xy)/z;
  vq=q; vp=vec3(s,z); vi=vec4(k,b.w,e.y,tw);
  gl_Position=z<.32?vec4(2.,2.,2.,1.):vec4(s.x/uCam.w,s.y,z*.2-1.,1.);
}`;
const BLADE_FS = clip => LIB + TINT + `
in vec2 vq; in vec3 vp; in vec4 vi; out vec4 o;
void main(){
  ${clip ? 'if(vp.y>ew(vp.x)) discard;' : ''}
  float A=amb(vp.xy), s=abs(vq.y), own;
  if(vi.x<.5){
    float cor=.5+.5*sin(vq.x*62.+sin(vq.y*2.6+vi.y*20.)*2.+s*5.);
    float lum=.20+.20*cor*(1.-s*.5)+.34*vi.w*vi.w+.16*smoothstep(.78,1.,s)+.10*smoothstep(.10,.0,s);
    own=.035+A*lum*vi.z;
  }else if(vi.x<1.5) own=.03+A*.26*vi.z*(1.-s*.4);
  else own=mix(.16+A*.2,.70+A*.30,smoothstep(.72,.05,vq.y))*mix(1.,.62,smoothstep(.70,.80,vq.x))*(1.-.8*smoothstep(.030,.018,length((vq-vec2(.10,.12))*vec2(1.,.16))));
  if(uN>0.){
    if(vi.x>1.5) own=mix(own,mix(.26,.70,smoothstep(.75,-.2,vq.y))+.45*exp(-pow((vq.y-.30)*4.,2.))*(.45+.55*smoothstep(.3,.8,.5+.5*sin(vq.x*58.)))*smoothstep(.74,.60,vq.x)+.5*smoothstep(.10,.04,length((vq-vec2(.10,.12))*vec2(1.,.16))),uN)+max(0.,vi.z-1.05)*.62*smoothstep(1.,.2,s);
    else own+=uN*glow(vp.xy)*(.05+.22*smoothstep(.9,2.8,vp.z)+.85*smoothstep(.60,1.,s))*(vi.x<.5?1.:.5);
  }
  o=vec4(fogged(own,A,vp.z),0,0,1);
}`;
const blade = program(BLADE_VS, BLADE_FS(false)), bladeClip = program(BLADE_VS, BLADE_FS(true));
const STEM_VS = LIB + `
layout(location=0) in vec4 a; out vec3 vp; out float vs;
void main(){float z=a.z-uCam.z; vec2 s=(a.xy-uCam.xy)/z; vp=vec3(s,z); vs=a.w;
  gl_Position=z<.32?vec4(2.,2.,2.,1.):vec4(s.x/uCam.w,s.y,z*.2-1.,1.);}`;
const STEM_FS = clip => LIB + TINT + `
in vec3 vp; in float vs; out vec4 o;
void main(){ ${clip ? 'if(vp.y>ew(vp.x)) discard;' : ''} float A=amb(vp.xy), own=.03+A*(.24+.26*smoothstep(-.2,.9,vs));
  if(uN>0.) own+=uN*glow(vp.xy)*.6*smoothstep(.45,1.,abs(vs));
  o=vec4(fogged(own,A,vp.z),0,0,1);}`;
const stem = program(STEM_VS, STEM_FS(false)), stemClip = program(STEM_VS, STEM_FS(true));
const DISC_VS = LIB + `
layout(location=0) in vec3 q; layout(location=1) in vec4 a; layout(location=2) in vec4 b;
out vec2 vq; out vec3 vp; out vec2 vi;
void main(){
  vec2 r=q.xy; if(b.z<.5) r.y*=1.-.35*max(0.,-q.x);
  if(b.z>.5) r*=1.+.10*sin(q.z*3.+b.w*9.)+.05*sin(q.z*7.+b.w*4.);
  r*=vec2(a.w,b.x); float c=cos(b.y),s=sin(b.y); r=vec2(r.x*c-r.y*s,r.x*s+r.y*c);
  float z=a.z-uCam.z; vec2 p=(a.xy+r-uCam.xy)/z; vq=q.xy; vp=vec3(p,z); vi=b.zw;
  gl_Position=z<.32?vec4(2.,2.,2.,1.):vec4(p.x/uCam.w,p.y,z*.2-1.,1.);
}`;
const DISC_FS = clip => LIB + TINT + `
in vec2 vq; in vec3 vp; in vec2 vi; out vec4 o;
void main(){
  ${clip ? 'if(vp.y>ew(vp.x)) discard;' : ''}
  float A=amb(vp.xy),z=sqrt(max(0.,1.-dot(vq,vq))),own;
  if(vi.x<.5) own=.06+A*(.36+.30*z)+.40*smoothstep(.5,.15,length(vq-vec2(.1,.35)));
  else{ float n=noise(vq*4.+vi.y*40.); own=.02+.13*smoothstep(-.4,.9,vq.y+n*.6-.3)+.07*n+caust(vp.xy*vp.z*2.6)*.10*smoothstep(0.,.8,vq.y); }
  if(uN>0.) own=mix(own,own*(vi.x<.5?.75:.6),uN)+uN*glow(vp.xy)*(1.-z)*(vi.x<.5?.8:.35);
  o=vec4(fogged(own,A,vp.z),0,0,1);
}`;
const disc = program(DISC_VS, DISC_FS(false)), discClip = program(DISC_VS, DISC_FS(true));
const card = program(LIB + `
uniform vec4 uBox; uniform float uZ,uRot; out vec2 uv; out vec2 vp;
void main(){uv=vec2(gl_VertexID&1,gl_VertexID>>1); vp=mix(uBox.xy,uBox.zw,uv);
  if(uRot!=0.){vec2 m=(uBox.xy+uBox.zw)*.5,d=vp-m; float k=cos(uRot),n=sin(uRot); vp=m+vec2(d.x*k-d.y*n,d.x*n+d.y*k);}
  gl_Position=vec4(vp.x/uCam.w,vp.y,uZ*.2-1.,1.);}`, LIB + `
uniform sampler2D uS; uniform vec4 uMode; uniform vec3 uL; in vec2 uv; in vec2 vp; out vec4 o;
void main(){
  vec2 q=vec2(uv.x,1.-uv.y); vec4 s=texture(uS,q);
  if(uMode.x<.5){
    float h=textureLod(uS,q,5.).a*uMode.z, a=s.a;
    if(vp.y>ew(vp.x)&&uMode.y>.5&&uMode.x<.2) discard;
    o=vec4(mix(mix(1.,0.,step(.5,uMode.y)),uMode.y,a/max(a+(1.-a)*h,.001)),0,0,(a+(1.-a)*h)*uMode.w);
  }else if(uMode.x<1.5){ if(vp.y>ew(vp.x)) discard; float A=amb(vp); o=vec4(A*mix(.30,.60,uMode.y),0,0,s.a*uMode.w); }
  else if(uMode.x<2.5){ if(vp.y<ew(vp.x)) discard; float v=s.r; if(uN>0.) v=mix(mix(v,v*.13+.012,uN),.90,smoothstep(.12,.38,s.r-s.b)*smoothstep(-.03,.03,uL.z*1.35-(s.g-s.b)/max(s.r-s.b,.05))); o=vec4(v,0,0,s.a*uMode.w); }
  else{ float under=smoothstep(.006,-.006,vp.y-ew(vp.x)); float v=mix(s.r,s.r*.45+.16,under); if(uN>0.) v=mix(v,v*.86+.10+.55*(1.-texture(uS,q+vec2(.007,-.020)).a),uN); o=vec4(v,0,0,s.a*uMode.w); }
}`);
const MOTE_VS = LIB + `
layout(location=0) in vec2 q; layout(location=1) in vec4 a; layout(location=2) in vec2 b; out vec2 vq; out float vl; out vec2 vp;
void main(){ vec2 d=a.zw; float l=length(d); vec2 n=l>1e-5?d/l:vec2(1.,0.);
  vec2 p=a.xy+n*q.x*(b.x+l)+vec2(-n.y,n.x)*q.y*b.x; vq=q; vl=b.y*mix(1.,.22+.5*glow(p),uN); vp=p; gl_Position=vec4(p.x/uCam.w,p.y,0.,1.);}`;
const MOTE_FS = clip => LIB + `
in vec2 vq; in float vl; in vec2 vp; out vec4 o;
void main(){ ${clip ? 'if(vp.y>ew(vp.x)) discard;' : ''} float a=max(0.,1.-dot(vq,vq)); o=vec4(a*a*vl,0,0,0);}`;
const mote = program(MOTE_VS, MOTE_FS(false)), moteClip = program(MOTE_VS, MOTE_FS(true));

const glass = program(FULL, `#version 300 es
precision highp float;
uniform sampler2D uS,uV,uR,uB; uniform vec2 uRes,uPane,uScrim; uniform vec4 uPtr,uSub; uniform float uRib,uBend,uPx,uM,uN; uniform vec2 uRay; uniform vec3 uWet; uniform vec3 pal[5];
in vec2 uv; out vec4 o;
vec3 P(float t){
  float x=clamp(t,0.,1.)*4.;
  vec3 c=mix(pal[0],pal[1],clamp(x,0.,1.));
  c=mix(c,pal[2],clamp(x-1.,0.,1.));
  c=mix(c,pal[3],clamp(x-2.,0.,1.));
  return mix(c,pal[4],clamp(x-3.,0.,1.));
}
float P1(float t,float a,float b,float c,float d,float e){
  float x=clamp(t,0.,1.)*4.;
  return mix(mix(mix(mix(a,b,clamp(x,0.,1.)),c,clamp(x-1.,0.,1.)),d,clamp(x-2.,0.,1.)),e,clamp(x-3.,0.,1.));
}
float bm=0.;
float Sv(vec2 u,vec2 off){
  float v=texture(uS,clamp((u-off)*uSub.xy,uSub.zw,uSub.xy-uSub.zw)).r; v=mix(v,v*v,uRay.y); return v+bm*(1.-.55*v);
}
float flute(float f){return f<.12?mix(-.30,-.05,f/.12):f<.55?mix(-.05,.10,(f-.12)/.43):f<.78?mix(.10,.22,(f-.55)/.23):f<.92?mix(.22,-.05,(f-.78)/.14):mix(-.05,-.32,(f-.92)/.08);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(12.98,78.23)),dot(i+vec2(1,0),vec2(12.98,78.23)),dot(i+vec2(0,1),vec2(12.98,78.23)),dot(i+vec2(1,1),vec2(12.98,78.23))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
float dith(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y)-.5;}
void main(){
  vec2 x=gl_FragCoord.xy, invR=1./uRes, asp=vec2(uRes.y*invR.x,1.)*.020; vec3 c; float l=x.x-uPane.x, r=uPane.y-x.x;
  float fell=texelFetch(uR,ivec2(clamp(int(floor(l/uRib))+8,0,511),0),0).w, lip=(1.-fell-uv.y)*uRes.y/uPx+step(.0001,fell)*9.*sin(x.x*.21/uPx+floor(l/uRib)*2.);
  if(l>0.&&r>0.&&(fell<=0.||lip>0.)){
    float d=(x.x-uPtr.x)/uPtr.y, g=uPtr.z>.001?exp(-d*d):0., w=x.x-uPtr.z*uPtr.y*d*g;
    float n=(w-uPane.x)/uRib, i=floor(n), f=n-i, wide=uRib/max(.2,1.-uPtr.z*(1.-2.*d*d)*g);
    vec4 k=texelFetch(uR,ivec2(clamp(int(i)+8,0,511),0),0);
    float s=clamp(f*2.-1.+k.x,-1.4,1.4), len=s*(.30+.70*s*s)*wide*uBend*1.5;
    float edge=(1.-uM)*(1.-smoothstep(0.,14.*uPx,min(l,r))); len+=edge*edge*26.*uPx*(l<r?1.:-1.);
    vec2 wet=vec2(0.); float sheen=0.;
    if(uWet.x>0.){
      float T=uWet.y,y=uv.y,air=smoothstep(uWet.z-.004,uWet.z+.03,y),ha=nz(vec2(i*3.7,1.5)),hb=nz(vec2(i*5.1,8.5)),px=uPx;
      float e=1.25-T*(.12+.36*ha)-T*T*.06*hb, film=air*smoothstep(e+.004,e-.03,y)*smoothstep(e-1.6,e-.1,y+.6);
      wet=film*vec2(nz(vec2(f*2.6+i*7.,y*7.+T*3.4))-.5,(nz(vec2(f*3.+i*3.,y*4.+T*5.))-.5)*1.4)*uRib*1.5;
      sheen=film*(.55*smoothstep(.55,.95,nz(vec2(f*3.4+i*9.,y*5.+T*4.2)))+.9*exp(-pow((y-e)*uRes.y/(7.*px),2.)));
      for(int n=0;n<3;n++){
        float h=nz(vec2(i*2.3+float(n)*17.,31.)),h2=nz(vec2(i*4.9+float(n)*7.,57.)),t=T-.7-3.6*h; if(t<0.||h2<.22) continue;
        float yd=1.04-t*(.05+.16*h2)-.045*sin(t*(1.5+3.*h)+h2*9.)-.02*t*t, rr=uRib*(.20+.20*h2)*(.6+.4*uWet.x);
        vec2 d=vec2((f-.5)*uRib-uRib*.10*sin(yd*14.+h*9.),(y-yd)*uRes.y)/rr; d.y*=d.y>0.?.62:1.; float dd=dot(d,d);
        if(dd<1.){ wet=-d*rr*(1.35-.4*dd)*air; sheen=air*(.95*smoothstep(.30,.10,length(d-vec2(-.34,.36)))+.34*smoothstep(.45,1.,dd)*step(d.y,0.)); }
        else if(d.y>0.&&abs(d.x)<.55) sheen+=air*.12*smoothstep(.55,.2,abs(d.x))*exp(-d.y*.16);
      }
      wet*=min(1.,uWet.x*1.6); sheen*=min(1.,uWet.x*1.6);
    }
    vec2 q=(x+vec2(len,k.y*uRes.y*.5)+wet)*invR; float ds=s*wide*.07*uBend*invR.x;
    vec2 off=clamp(texture(uV,q).xy,-1.5,1.5)*asp; bm=uRay.x*texture(uB,q-off).r;
    c=vec3(
      P1(Sv(q,off),pal[0].r,pal[1].r,pal[2].r,pal[3].r,pal[4].r),
      P1(Sv(q+vec2(ds,0.),off),pal[0].g,pal[1].g,pal[2].g,pal[3].g,pal[4].g),
      P1(Sv(q+vec2(ds*2.,0.),off),pal[0].b,pal[1].b,pal[2].b,pal[3].b,pal[4].b)
    );
    float a=flute(f)*mix(.40,1.,min(1.,uBend*2.5));
    if(uM>0.){
      int j=int(mod(i,8.)); j=j>4?8-j:j; float own=smoothstep(.40+.05*mod(i,8.),.62+.05*mod(i,8.),uM);
      c=mix(c,pal[j],own); a=mix(a,flute(fract(x.x/(14.*uPx))),own);
    } a+=min(.5,k.z)*smoothstep(.2,.7,f)*smoothstep(1.,.8,f);
    if(a>0.) a*=1.-.74*uN*(1.-uM);
    a+=sheen*(1.-uM)*(1.-.4*uN);
    c=a<0.?c*(1.+a):mix(c,vec3(1.,.97,.84),a);
    c=mix(c,vec3(1.,.97,.84),(1.-uM)*(.55-.30*uN)*smoothstep(3.*uPx,0.,abs(min(l,r)-3.*uPx)));
    if(fell>0.) c=mix(c,vec3(1.,.97,.84),.8*smoothstep(4.,0.,lip));
  }else{
    vec2 u=x*invR; vec2 off=clamp(texture(uV,u).xy,-1.5,1.5)*asp; bm=uRay.x*texture(uB,u-off).r;
    c=P(Sv(u,off)); float e=max(-l,-r)/uPx; if(e>=0.) c*=1.-.38*exp(-e/16.);
  }
  vec2 m=vec2(uv.x,uv.y)/uScrim; c*=mix(mix(.34,1.,smoothstep(.55,1.15,length(m))),1.,uM);
  if(uN>0.) c*=1.-.55*uN*(1.-uM)*(1.-smoothstep(.50,1.05,length(m)));
  o=vec4(c+dith(x)/170.,1);
}`);
gl.useProgram(glass.p);
gl.uniform1i(glass.u.uS, 0); gl.uniform1i(glass.u.uV, 1); gl.uniform1i(glass.u.uR, 2); gl.uniform1i(glass.u.uB, 4); gl.uniform3fv(glass.u.pal, PAL);

let W = 0, Hh = 0, A = 1, rail = 104, scale = 1, quality = 1, maxW = 2, maxH = 2;
const buf = (data, usage = gl.DYNAMIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, usage); return b; };
function vao(setup) { const v = gl.createVertexArray(); gl.bindVertexArray(v); setup(); gl.bindVertexArray(null); return v; }
const attr = (loc, size, stride, off, div) => { gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride * 4, off * 4); gl.vertexAttribDivisor(loc, div); };

const SEG = 10, RING = 18, ND = 54, MAXF = 46, MAXB = MAXF * (ND + 34) + 100 + 700, MAXD = MAXF * (ND + 4) + 60;
const strip = new Float32Array((SEG + 1) * 4);
for (let i = 0; i <= SEG; i++) strip.set([i / SEG, -1, i / SEG, 1], i * 4);
const bData = new Float32Array(MAXB * 10), dData = new Float32Array(MAXD * 8), sData = new Float32Array(MAXF * ND * 8);
const NM = 620, mData = new Float32Array(NM * 6);
const stripBuf = buf(strip, gl.STATIC_DRAW), bBuf = buf(bData.byteLength), dBuf = buf(dData.byteLength), sBuf = buf(sData.byteLength), mBuf = buf(mData.byteLength);
const bStaticBuf = gl.createBuffer(), dStaticBuf = gl.createBuffer();
let nStaticRocks = 0, nStaticExtras = 0, nStaticBlades = 0, nbCount = 0, ndCount = 0;
const bVao = vao(() => {
  gl.bindBuffer(gl.ARRAY_BUFFER, stripBuf); attr(0, 2, 2, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, bBuf); attr(1, 4, 10, 0, 1); attr(2, 4, 10, 4, 1); attr(3, 2, 10, 8, 1);
});
const bStaticVao = vao(() => {
  gl.bindBuffer(gl.ARRAY_BUFFER, stripBuf); attr(0, 2, 2, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, bStaticBuf); attr(1, 4, 10, 0, 1); attr(2, 4, 10, 4, 1); attr(3, 2, 10, 8, 1);
});
const ring = new Float32Array(RING * 3); for (let i = 0; i < RING; i++) { const an = i / RING * 6.2832; ring.set([Math.cos(an), Math.sin(an), an], i * 3); }
const ringBuf = buf(ring, gl.STATIC_DRAW);
const dVao = vao(() => {
  gl.bindBuffer(gl.ARRAY_BUFFER, ringBuf); attr(0, 3, 3, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, dBuf); attr(1, 4, 8, 0, 1); attr(2, 4, 8, 4, 1);
});
const dStaticVao = vao(() => {
  gl.bindBuffer(gl.ARRAY_BUFFER, ringBuf); attr(0, 3, 3, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, dStaticBuf); attr(1, 4, 8, 0, 1); attr(2, 4, 8, 4, 1);
});
const quadBuf = buf(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
const mVao = vao(() => {
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf); attr(0, 2, 2, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, mBuf); attr(1, 4, 6, 0, 1); attr(2, 2, 6, 4, 1);
});
const sIdx = [];
for (let f = 0; f < MAXF; f++) for (let i = 0; i < ND - 1; i++) { const o = (f * ND + i) * 2; sIdx.push(o, o + 1, o + 2, o + 2, o + 1, o + 3); }
const sVao = vao(() => {
  gl.bindBuffer(gl.ARRAY_BUFFER, sBuf); attr(0, 4, 4, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(sIdx), gl.STATIC_DRAW);
});
const none = gl.createVertexArray();

function texture(filter) {
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}
const sceneTex = texture(gl.LINEAR), velTex = texture(gl.LINEAR), ribTex = texture(gl.NEAREST);
gl.bindTexture(gl.TEXTURE_2D, ribTex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16F, 512, 1);
const msFbo = gl.createFramebuffer(), outFbo = gl.createFramebuffer(), msCol = gl.createRenderbuffer(), msDep = gl.createRenderbuffer();
const samples = Math.min(4, gl.getParameter(gl.MAX_SAMPLES));
const invAtt = [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT];

function targets() {
  scale = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(2.7e6 / (W * Hh)));
  const w = maxW = cv.width = Math.max(2, Math.round(W * scale)), h = maxH = cv.height = Math.max(2, Math.round(Hh * scale));
  gl.bindRenderbuffer(gl.RENDERBUFFER, msCol); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.R8, w, h);
  gl.bindRenderbuffer(gl.RENDERBUFFER, msDep); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.DEPTH_COMPONENT16, w, h);
  gl.bindFramebuffer(gl.FRAMEBUFFER, msFbo);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, msCol);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, msDep);
  gl.bindTexture(gl.TEXTURE_2D, sceneTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, w, h, 0, gl.RED, gl.UNSIGNED_BYTE, null);
  gl.bindFramebuffer(gl.FRAMEBUFFER, outFbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, sceneTex, 0);
  beamTick = 0; beamW = Math.max(2, Math.ceil(w / 4)); beamH = Math.max(2, Math.ceil(h / 4)); gl.bindTexture(gl.TEXTURE_2D, beamTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, beamW, beamH, 0, gl.RED, gl.UNSIGNED_BYTE, null);
  gl.bindFramebuffer(gl.FRAMEBUFFER, beamFbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, beamTex, 0);
}

function picture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = texture(gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D);
  return t;
}

const bridge = picture(2048, 720, (x, w, h) => {
  x.strokeStyle = x.fillStyle = '#fff'; x.lineCap = 'butt';
  const deck = 500, l = 430, r = w - 430, arc = (u, top, foot) => foot - (foot - top) * (1 - Math.pow(2 * u - 1, 2));
  x.fillRect(0, deck, w, 20); x.lineWidth = 5; x.strokeRect(0, deck - 22, w, 1);
  const pts = (top, foot, inset) => Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [lerp(l + inset, r - inset, u), arc(u, top, foot)]; });
  const a = pts(40, 640, 0), b = pts(104, 690, 34);
  for (const [s, lw] of [[a, 15], [b, 13]]) { x.lineWidth = lw; x.beginPath(); s.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.stroke(); }
  x.lineWidth = 5;
  for (let i = 0; i < 40; i++) { x.beginPath(); x.moveTo(...a[i]); x.lineTo(...b[i]); x.lineTo(...a[i + 1]); x.stroke(); }
  x.lineWidth = 4;
  for (let i = 7; i < 34; i++) if (b[i][1] < deck) { x.beginPath(); x.moveTo(...b[i]); x.lineTo(b[i][0], deck); x.stroke(); }
  for (const px of [l - 92, r - 48]) { x.fillRect(px, 330, 140, 390); x.fillRect(px - 10, 318, 160, 20); x.fillRect(px + 14, 292, 112, 30); }
  for (const px of [90, 230, w - 250, w - 110]) x.fillRect(px, deck, 22, 220);
});

const skyline = picture(2048, 560, (x, w, h) => {
  let q = 11; const win = v => `rgb(${v},${(q = q * 16807 % 2147483647) / 2147483647 * 255 | 0},0)`;
  const g = v => `rgb(${v},${v},${v})`, poly = (v, p) => { x.fillStyle = g(v); x.beginPath(); p.forEach((q, i) => i ? x.lineTo(...q) : x.moveTo(...q)); x.fill(); };
  const ridge = (v, y, amp, seed) => { const p = [[0, h]]; for (let i = 0; i <= 128; i++) { const u = i / 128; p.push([u * w, y - amp * (Math.sin(u * 5 + seed) * .5 + Math.sin(u * 13 + seed * 2) * .28 + Math.sin(u * 31 + seed * 3) * .12 + .3)]); } p.push([w, h]); poly(v, p); };
  ridge(176, 330, 90, 1.2); ridge(142, 420, 70, 3.4);
  let s = 5; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0, px = -20; px < w; i++) { const bw = 46 + rnd() * 56, bh = 44 + rnd() * 62, top = h - bh, v = 62 + rnd() * 34 | 0; poly(v, [[px, h], [px, top], [px + bw / 2, top - 22 - rnd() * 16], [px + bw, top], [px + bw, h]]); for (let a = px + 10; a < px + bw - 12; a += 15) for (let b = top + 14; b < h - 12; b += 22) { x.fillStyle = win(v + 58); x.fillRect(a, b, 6, 10); } px += bw - 4; }
  const dark = 34;
  for (const px of [1210, 1312]) {
    x.fillStyle = g(dark); x.fillRect(px, 190, 74, 370);
    for (const y of [214, 268, 330]) for (const dx of [16, 44]) { x.fillStyle = win(dark + 70); x.beginPath(); x.roundRect(px + dx, y, 14, 34, 7); x.fill(); }
    x.fillStyle = g(dark); x.fillRect(px - 5, 180, 84, 12); x.fillRect(px + 7, 140, 60, 42);
    x.beginPath(); x.moveTo(px + 7, 142); x.bezierCurveTo(px + 4, 96, px + 26, 92, px + 34, 62); x.lineTo(px + 40, 62); x.bezierCurveTo(px + 48, 92, px + 70, 96, px + 67, 142); x.fill(); x.fillRect(px + 35, 34, 4, 32);
  }
  poly(dark, [[1196, 560], [1196, 392], [1420, 392], [1500, 420], [1500, 560]]); poly(dark + 14, [[1386, 392], [1520, 392], [1546, 440], [1546, 560], [1386, 560]]);
  poly(dark, [[850, 560], [850, 310], [855, 310], [880, 132], [905, 310], [910, 310], [910, 560]]); poly(dark + 10, [[904, 560], [904, 434], [930, 408], [1040, 408], [1060, 434], [1060, 560]]);
  poly(dark, [[640, 560], [640, 366], [631, 366], [678, 300], [686, 226], [694, 300], [741, 366], [732, 366], [732, 560]]); poly(dark + 10, [[726, 560], [726, 470], [750, 446], [818, 446], [834, 470], [834, 560]]);
  x.fillStyle = 'rgb(214,8,0)'; x.beginPath(); x.arc(686, 412, 34, 0, 7); x.fill(); x.strokeStyle = g(dark); x.lineWidth = 5; x.beginPath(); x.moveTo(686, 388); x.lineTo(686, 412); x.lineTo(704, 421); x.stroke();
});

const WORDS = [
  { wide: ['Igor', 'Reszczynski'], tall: ['Igor', 'Reszczynski'], w: .70, y: .34, ty: .40 },
  { wide: ['Newcastle'], tall: ['Newcastle'], w: .66, y: .50, ty: .44 },
  { wide: ['Night shift'], tall: ['Night shift'], w: .50, y: .50, ty: .44 },
  { wide: ['Elsewhere'], tall: ['Elsewhere'], w: .66, y: .50, ty: .44 },
  { wide: ['Zurich'], tall: ['Zurich'], w: .36, y: .62, ty: .58 },
];
let words = [];
function letter() {
  words.forEach(o => gl.deleteTexture(o.t));
  const tall = A < .9;
  words = WORDS.map(o => {
    const lines = tall ? o.tall : o.wide, f = 200, pad = 60, m = document.createElement('canvas').getContext('2d');
    m.font = `${f}px "Dela Gothic One","Arial Black",sans-serif`;
    const tw = Math.max(...lines.map(l => m.measureText(l).width)), w = Math.ceil(tw + pad * 2), h = Math.ceil(f * (lines.length * .98 + .1) + pad * 2);
    const t = picture(w, h, x => { x.font = m.font; x.fillStyle = '#fff'; x.textBaseline = 'alphabetic'; lines.forEach((l, i) => x.fillText(l, pad, pad + f * (.86 + i * .98))); });
    return { ...o, t, k: h / w, pad: pad / w, tall };
  });
}

let fronds = [], extras = [], rocks = [];
const push = new Float32Array(ND);
function plant() {
  let s = 77; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
  const n = Math.round(clamp(9 + 8 * A, 13, 26)); fronds = [];
  const add = (X, z, big) => {
    const len = H + .9 + R() * 1.8, top = H - .05 - R() * .10, lean = R() < .5 ? -1 : 1, ph = R() * 6.28, f = {
      X, z, ph, big, top, delay: R() * .6, wob: .05 + R() * .07, len, x: new Float32Array(ND), y: new Float32Array(ND), o: new Float32Array(ND), v: new Float32Array(ND),
      a: new Float32Array(ND), w: new Float32Array(ND), r: Float32Array.from({ length: ND }, R), hold: [],
    };
    for (let i = 0; i < ND; i++) {
      const q = i / (ND - 1) * len, over = q - (top - .3);
      f.y[i] = over <= 0 ? q : top - .3 + .3 * (1 - Math.exp(-over / .3)) - Math.min(1, over * 1.4) * (.07 + .07 * Math.sin(over * 5.2 + ph) + .05 * over);
      f.x[i] = f.wob * Math.sin(q * 1.3 + ph) * Math.min(1, q) + (over > 0 ? lean * (over - .3 * (1 - Math.exp(-over / .3))) : 0);
      f.a[i] = i % 2 ? .5 : 2.6;
    }
    const roots = big ? 30 : 9;
    for (let i = 0; i < roots; i++) { const u = (i + R() * .8) / roots; f.hold.push([lerp(-2.95, -.2, u), (big ? .30 : .16) * (.7 + R() * .6), (big ? .022 : .014) * (.6 + R() * .7), (u - .5) * (1.6 + R()), R()]); }
    fronds.push(f);
  };
  for (let i = 0; i < 5; i++) { const side = i % 2 ? 1 : -1; add(side * (.70 + R() * .34) * A * 1.0 + (side > 0 ? -.12 * A : 0), .84 + R() * .3); }
  for (let i = 0; i < n - 6; i++) { const z = 1.45 + 3.4 * Math.pow((i + .5) / (n - 6), .9), u = ((i * .618034) % 1) * 2 - 1; add(u * 1.04 * A * z + (R() - .5) * .2, z); }
  add(.24 * A + .1, 1.34, true);
  rocks = fronds.map(f => [f.X, -.03, f.z + .02, f.big ? .42 : .20 + R() * .16, f.big ? .15 : .07 + R() * .07, 0, 1, R()]);
  for (let i = 0; i < 16; i++) rocks.push([(R() * 2 - 1) * A * 3, -.05, 1.6 + R() * 3, .2 + R() * .5, .08 + R() * .16, 0, 1, R()]);
  extras = [];
  const big = fronds[fronds.length - 1];
  [[.52, .02, .15], [-.60, .0, .11], [.80, -.05, .10], [1.5, .0, .12], [-1.6, .0, .13]].forEach(([dx, y, r], j) => {
    rocks.push([big.X + dx, y, big.z - .03 - j * .01, r * .5, r * .45, 0, 1, R()]);
    for (let i = 0; i < 40; i++) { const u = R(); extras.push([big.X + dx, y, big.z - .035 - j * .01, lerp(-.5, 3.64, u), r * (.8 + R() * .5), .0055, 0, R(), 1, 1.3]); }
  });
  fronds.sort((a, b) => a.z - b.z);
  rocks.sort((a, b) => a[2] - b[2]);
  nStaticRocks = rocks.length;
  const rArr = new Float32Array(nStaticRocks * 8);
  for (let i = 0; i < nStaticRocks; i++) rArr.set(rocks[i], i * 8);
  gl.bindBuffer(gl.ARRAY_BUFFER, dStaticBuf); gl.bufferData(gl.ARRAY_BUFFER, rArr, gl.STATIC_DRAW);
  let holdCnt = 0; for (let i = 0; i < fronds.length; i++) holdCnt += fronds[i].hold.length;
  nStaticExtras = extras.length; nStaticBlades = nStaticExtras + holdCnt;
  const bArr = new Float32Array(nStaticBlades * 10);
  let bi = 0;
  for (let i = 0; i < nStaticExtras; i++) { bArr.set(extras[i], bi); bi += 10; }
  for (let n = 0; n < fronds.length; n++) {
    const f = fronds[n], hs = f.hold;
    for (let i = 0; i < hs.length; i++) {
      const h = hs[i];
      bArr[bi] = f.X; bArr[bi + 1] = .10; bArr[bi + 2] = f.z - .004; bArr[bi + 3] = h[0]; bArr[bi + 4] = h[1];
      bArr[bi + 5] = h[2]; bArr[bi + 6] = h[3]; bArr[bi + 7] = h[4]; bArr[bi + 8] = 1; bArr[bi + 9] = 1; bi += 10;
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, bStaticBuf); gl.bufferData(gl.ARRAY_BUFFER, bArr, gl.STATIC_DRAW);
}

const NY = 32; let NX = 50, U, V, U0, V0, PR, DV, UV;
function pool() {
  NX = clamp(Math.round(NY * A), 14, 96); const n = NX * NY;
  [U, V, U0, V0, PR, DV] = Array.from({ length: 6 }, () => new Float32Array(n)); UV = new Float32Array(n * 2);
  gl.bindTexture(gl.TEXTURE_2D, velTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, NX, NY, 0, gl.RG, gl.FLOAT, UV);
}
function sample(F, x, y) {
  x = clamp(x, 0, NX - 1.001); y = clamp(y, 0, NY - 1.001);
  const i = x | 0, j = y | 0, a = x - i, b = y - j, k = j * NX + i;
  return (F[k] * (1 - a) + F[k + 1] * a) * (1 - b) + (F[k + NX] * (1 - a) + F[k + NX + 1] * a) * b;
}
const gx = x => (x / A * .5 + .5) * NX - .5, gy = y => (y * .5 + .5) * NY - .5;
function splat(x, y, fx, fy, r) {
  const cx = gx(x), cy = gy(y), rr = r * NY / 2, invR2 = 1 / (rr * rr);
  const j0 = Math.max(1, Math.floor(cy - rr * 2.4)), j1 = Math.min(NY - 1, Math.ceil(cy + rr * 2.4));
  const i0 = Math.max(1, Math.floor(cx - rr * 2.4)), i1 = Math.min(NX - 1, Math.ceil(cx + rr * 2.4));
  for (let j = j0; j < j1; j++) {
    const dy2 = (j - cy) * (j - cy), row = j * NX;
    for (let i = i0; i < i1; i++) {
      const dx = i - cx, g = Math.exp(-(dx * dx + dy2) * invR2) * .5, k = row + i;
      U[k] += (fx - U[k]) * g; V[k] += (fy - V[k]) * g;
    }
  }
}
function flow(dt) {
  const s = dt * NY * .5, fade = Math.exp(-dt * .55), nx = NX, ny = NY, mx = nx - 1.001, my = ny - 1.001;
  U0.set(U); V0.set(V);
  for (let j = 1; j < ny - 1; j++) {
    const row = j * nx;
    for (let i = 1; i < nx - 1; i++) {
      const k = row + i;
      let x = i - U0[k] * s, y = j - V0[k] * s;
      if (x < 0) x = 0; else if (x > mx) x = mx;
      if (y < 0) y = 0; else if (y > my) y = my;
      const ix = x | 0, iy = y | 0, a = x - ix, b = y - iy, ia = 1 - a, ib = 1 - b, q = iy * nx + ix, q2 = q + nx;
      U[k] = ((U0[q] * ia + U0[q + 1] * a) * ib + (U0[q2] * ia + U0[q2 + 1] * a) * b) * fade;
      V[k] = ((V0[q] * ia + V0[q + 1] * a) * ib + (V0[q2] * ia + V0[q2 + 1] * a) * b) * fade;
    }
  }
  for (let j = 1; j < ny - 1; j++) {
    const row = j * nx;
    for (let i = 1; i < nx - 1; i++) { const k = row + i; DV[k] = .5 * (U[k + 1] - U[k - 1] + V[k + nx] - V[k - nx]); }
  }
  for (let n = 0; n < 8; n++) for (let j = 1; j < ny - 1; j++) {
    const row = j * nx;
    for (let i = 1; i < nx - 1; i++) { const k = row + i; PR[k] = (PR[k - 1] + PR[k + 1] + PR[k - nx] + PR[k + nx] - DV[k]) * .25; }
  }
  for (let j = 1; j < ny - 1; j++) {
    const row = j * nx;
    for (let i = 1; i < nx - 1; i++) { const k = row + i; U[k] -= .5 * (PR[k + 1] - PR[k - 1]); V[k] -= .5 * (PR[k + nx] - PR[k - nx]); }
  }
  for (let k = 0, len = nx * ny; k < len; k++) { UV[k * 2] = U[k]; UV[k * 2 + 1] = V[k]; }
}

const NR = 512, ribs = new Float32Array(NR * 4), ra = new Float32Array(NR), rv = new Float32Array(NR), rl = new Float32Array(NR), rm = new Float32Array(NR);
const rk = new Float32Array(NR), rp = new Float32Array(NR);
for (let i = 0; i < NR; i++) { rk[i] = 74 + 26 * Math.sin(i * .37) + 14 * Math.sin(i * 1.7); rp[i] = .55 + .45 * Math.sin(i * .23 + 1); }
let ribActive = true, ribDirty = true;
function shake(dt, push) {
  if (!ribActive && Math.abs(push) < 1e-5) return;
  ribActive = true;
  const n = 3, h = dt / n;
  for (let q = 0; q < n; q++) {
    for (let i = 1; i < NR - 1; i++) rv[i] += (-1500 * ra[i] + 260 * (ra[i - 1] + ra[i + 1] - 2 * ra[i]) - 3.4 * rv[i]) * h;
    for (let i = 1; i < NR - 1; i++) ra[i] += rv[i] * h;
  }
  for (let q = 0; q < n; q++) for (let i = 1; i < NR - 1; i++) {
    rm[i] += (-rk[i] * rl[i] - 8.5 * rm[i]) * h; rl[i] += rm[i] * h;
  }
  let energy = 0;
  for (let i = 0; i < NR; i++) {
    const a = ra[i], v = rv[i], l = clamp(rl[i] + push * rp[i], -.55, .55);
    rl[i] = l;
    ribs[i * 4] = a; ribs[i * 4 + 1] = l; ribs[i * 4 + 2] = Math.abs(a) * .5 + Math.abs(v) * .010;
    energy += Math.abs(a) + Math.abs(v) * .01 + Math.abs(l) + Math.abs(rm[i]) * .05;
  }
  ribDirty = true;
  if (energy < 1e-4 && Math.abs(push) < 1e-5) {
    ra.fill(0); rv.fill(0); rl.fill(0); rm.fill(0); ribs.fill(0); ribActive = false;
  }
}

let boom = -1;
dropGlass = () => { if (still.matches) return; boom = 0; for (let i = 1; i < NR - 1; i++) rv[i] += 30 * Math.sin(i * 2.7); ribActive = true; };
function shatter(dt) {
  if (boom < 0) return; boom += dt; ribDirty = true;
  const n = (pane[1] - pane[0]) / ribPx(), up = boom - 4.6;
  for (let i = 0; i < NR; i++) {
    const u = clamp((i - 8) / n, 0, 1), late = .32 * (Math.sin(i * 12.9) * .5 + .5), t = Math.max(0, boom - late), k = clamp((up - u * .5) / .55, 0, 1);
    ribs[i * 4 + 3] = Math.min(1.1, 1.9 * t * t) * (1 - k * k * (3 - 2 * k));
  }
  if (up > 1.1) { boom = -1; for (let i = 0; i < NR; i++) ribs[i * 4 + 3] = 0; }
}

const motes = Array.from({ length: NM }, () => {
  const z = .7 + Math.random() * 2.6, s = Math.random(), iz = 1 / z, isz = 1 / Math.sqrt(z);
  return { x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z, s, iz, rad: (.0016 + .0032 * s) * 1.5 * isz, base: (.10 + .30 * s) * isz, u: 0, v: 0 };
});
const newFish = (i, x = -4) => ({ x, y: 0, u: 0, v: 0, z: 1.0 + (i * .618 % 1) * .9, r: Math.sqrt((i + .5) / 65), a: i * 2.39996, k: 3.2 + (i * .377 % 1) * 3, h: 0, ph: i * .37 % 1, l: .8 + (i * .73 % 1) * .5 });
const fish = Array.from({ length: 65 }, (_, i) => newFish(i));

const ptr = { x: 0, y: 0, u: 0, v: 0, idle: 9, on: 0, down: false, px: 0, rib: null };
let lull = 0, paneOff = 0, pane = [0, 1], c = 0, target = 0, cVel = 0, cPrev = 0, camPrev = null, time = 0, grow = still.matches ? 1 : 0, enter = still.matches ? 1 : 0, live = true, last = 0, slow = 0, fast = 0, settleFor = 60, best = 1;

let climbTop = 0, climbSpan = 1, capLeft = 20, capW = 380, railH = 1, last_ = 4, leg = 1;
const roomy = matchMedia('(min-width:1081px)');
const ease = x => { x = clamp(x, 0, last_); return x - .12414 * Math.sin(x * 6.2831853); };
const place = i => climbTop + leg * i;
const progress = () => clamp((scrollY - climbTop) / leg, 0, last_);

const caps = $$('.stop'), tabs = $$('#rail li button'), depth = $('#depth'), stemPath = $('#stem'), lis = $$('#rail li');
const stemWrap = document.createElement('div');
stemWrap.className = 'stem-w';
stemPath.parentNode.insertBefore(stemWrap, stemPath);
stemWrap.appendChild(stemPath);
lis.forEach((li, i) => li.style.bottom = i * 25 + '%');
tabs.forEach((b, i) => { b.setAttribute('aria-label', caps[i].querySelector('h1,h2').textContent); b.addEventListener('click', () => glide(place(i), 900 + 700 * Math.abs(i - c))); });
caps.forEach((s, i) => s.addEventListener('focusin', () => { if (Math.abs(i - progress()) > .4) scrollTo(0, place(i)); }));
const next = $('#next'), skip = $('#skip'), NEXT = ['', 'Climb through my CV', 'Climb to Night shift', 'Climb to Elsewhere', 'Surface in Zurich', 'See the projects'];
const upcoming = () => Math.min(5, Math.floor(progress() + .3) + 1);
next.addEventListener('click', () => { const n = upcoming(); n === 5 ? visit('#projects') : glide(place(n), 1500); });
const projects = $('#projects'); let here = false, hereTimer = 0;
function arrive(on) {
  if (on === here) return; here = on; projects.classList.toggle('here', on); clearTimeout(hereTimer);
  hereTimer = setTimeout(() => openFlute(on ? chosen : null), on ? 320 : 240);
}
const railEl = $('#rail'), ui = [$('#tools'), $('#go')];
let lastM = -1, lastNext = -1, shown = -1, lastStem = -1, lastDepthY = -1, lastDepthInt = -1;
const decks = $$('#stage .deck').map(e => [e, caps.findIndex(s => `deck-${s.id}` === e.id)]), lastDeck = decks.map(() => ''); let lastDrift = -1;
const open = caps.map(() => 0), lastO = caps.map(() => -1), lastFull = caps.map(() => false);
function labels(dt) {
  const near = Math.min(4, Math.round(c)), calm = still.matches, h4 = Math.min(4, c);
  for (let i = 0; i < caps.length; i++) {
    const want = dive < 0 && boom < 0 && Math.abs(c - i) < .12;
    let free = true;
    if (want) for (let j = 0; j < open.length; j++) if (j !== i && open[j]) { free = false; break; }
    open[i] = calm ? +want : clamp(open[i] + (want ? (free ? dt / (enter < 1 ? 1.5 : .55) : 0) : -dt / .28), 0, 1);
    const oi = open[i], o = oi * oi * (3 - 2 * oi), full = o > .995, q = full ? 1000 : o <= .001 ? 0 : Math.round(o * 1000);
    const s = caps[i];
    if (q !== lastO[i]) {
      lastO[i] = q;
      if (q === 0 || q === 1000) { s.style.opacity = ''; s.style.transform = ''; }
      else { const v = q * .001; s.style.opacity = v.toFixed(3); s.style.transform = `translate3d(0,${((1 - v) * 6).toFixed(1)}px,0)`; }
    }
    if (full !== lastFull[i]) { lastFull[i] = full; s.classList.toggle('full', full); }
  }
  decks.forEach(([e, i], n) => {
    const off = dive < 0 && boom < 0 ? c - i : 9, on = Math.abs(off) < .3, now = (on ? 'on' : '') + (c > i ? ' past' : '');
    if (now !== lastDeck[n]) { lastDeck[n] = now; e.classList.toggle('on', on); e.classList.toggle('past', c > i); }
    if (on) { const y = Math.round(off * Hh * 1.2) / 2; if (y !== lastDrift) { lastDrift = y; e.style.transform = y ? `translate3d(0,${y}px,0)` : ''; } }
  });
  if (near !== shown) { shown = near; tabs.forEach((b, i) => i === near ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); }
  const stemH = railH * .82, sh = Math.round(((1 - h4 * .25) * stemH + (h4 < 3.95 ? 9 : 9 * (4 - h4) / .05)) * 2) * .5;
  if (sh !== lastStem) { lastStem = sh; stemWrap.style.transform = `translate3d(0,${sh}px,0)`; stemPath.style.transform = `translate3d(0,${-sh}px,0)`; }
  const dy = Math.round(h4 * .205 * railH * 2) * .5;
  if (dy !== lastDepthY) { lastDepthY = dy; depth.style.transform = `translate3d(0,${-dy}px,0) translateY(50%)`; }
  const d = Math.round(at('d', c));
  if (d !== lastDepthInt) { lastDepthInt = d; depth.textContent = d + ' m'; }
  const m5 = Math.round(smooth(.05, .5, c - 4) * 200) / 200;
  if (m5 !== lastM) { lastM = m5; railEl.style.transform = m5 ? `translate3d(${m5 * 100}%,0,0)` : ''; railEl.style.opacity = m5 ? 1 - m5 : ''; railEl.style.visibility = m5 > .98 ? 'hidden' : ''; ui.forEach(e => { e.style.opacity = m5 ? 1 - m5 : ''; e.style.visibility = m5 > .98 ? 'hidden' : ''; }); }
  if (last_ === 5) arrive(c > 4.985);
  const n = upcoming(); if (n !== lastNext) { lastNext = n; next.textContent = NEXT[n]; skip.hidden = n > 1; }
}

let morph = 0;
const ribPx = () => morph > 0 ? tune.rib * Math.pow(W / flutes.length / tune.rib, smooth(0, .92, morph)) : tune.rib;
function ribAt(px) {
  const R = Math.max(150, W * .11), a = .5 * ptr.on, q = (px - ptr.px) / R;
  return Math.floor((px - a * R * q * Math.exp(-q * q) - pane[0]) / ribPx());
}

let ac = null, bus = null, hum = null, sound = false;
const scaleNotes = [0, 3, 5, 7, 10];
function audio() {
  ac = new (window.AudioContext || window.webkitAudioContext)();
  const out = ac.createDynamicsCompressor(), wet = ac.createConvolver(), ir = ac.createBuffer(2, ac.sampleRate * 2.6, ac.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3.2); }
  wet.buffer = ir; bus = ac.createGain(); bus.gain.value = .5; const wg = ac.createGain(); wg.gain.value = .55;
  bus.connect(out); bus.connect(wet); wet.connect(wg); wg.connect(out); out.connect(ac.destination);
  const nb = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate), nd = nb.getChannelData(0); let b = 0;
  for (let i = 0; i < nd.length; i++) { b = b * .985 + (Math.random() * 2 - 1) * .06; nd[i] = b * smooth(0, 9000, Math.min(i, nd.length - i)); }
  const src = ac.createBufferSource(), lp = ac.createBiquadFilter(), g = ac.createGain();
  src.buffer = nb; src.loop = true; lp.type = 'lowpass'; lp.frequency.value = 200; g.gain.value = 0; src.connect(lp); lp.connect(g); g.connect(out); src.start(); hum = { lp, g };
}
let lastNote = 0;
function note(u, force) {
  if (!sound || !ac || ac.currentTime - lastNote < .028) return;
  lastNote = ac.currentTime;
  const st = Math.floor(clamp(u, 0, .999) * 16), f = 164.8 * Math.pow(2, (Math.floor(st / 5) * 12 + scaleNotes[st % 5]) / 12), t = ac.currentTime, v = clamp(force, .12, 1) * .22;
  const pan = ac.createStereoPanner(); pan.pan.value = u * 1.4 - .7; pan.connect(bus);
  for (const [m, g, d] of [[1, 1, 1.9], [2.76, .28, .8], [5.4, .10, .35]]) {
    const o = ac.createOscillator(), e = ac.createGain(); o.frequency.value = f * m; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v * g, t + .006); e.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(e); e.connect(pan); o.start(t); o.stop(t + d + .05);
  }
}
$('#snd').addEventListener('click', e => {
  sound = !sound; if (sound && !ac) audio(); if (sound) ac.resume();
  if (hum) hum.g.gain.setTargetAtTime(sound ? .5 : 0, ac.currentTime, .5);
  e.currentTarget.setAttribute('aria-pressed', sound); e.currentTarget.textContent = sound ? 'Sound on' : 'Sound off';
  if (sound) [.1, .3, .5, .75].forEach((u, i) => setTimeout(() => note(u, .6), 90 * i));
});

const panel = $('#panel'), inp = { pos: $('#pos'), rib: $('#rib'), bend: $('#bend'), cur: $('#cur') };
panel.addEventListener('submit', e => e.preventDefault());
const showPanel = on => { panel.hidden = !on; $('#tune').setAttribute('aria-expanded', on); };
$('#tune').addEventListener('click', () => showPanel(panel.hidden));
$('#tools').addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { showPanel(false); $('#tune').focus(); } });
const defaults = () => { tune.rib = clamp(Math.round(innerWidth * .021), 15, 34); tune.bend = .40; tune.cur = .35; paneOff = 0; inp.rib.value = tune.rib; inp.bend.value = 40; inp.cur.value = 35; };
$('#reset').addEventListener('click', () => { defaults(); poke(); });
const room = () => W - rail;
inp.pos.addEventListener('input', () => { const w = (at('p1', c) - at('p0', c)); paneOff = inp.pos.value / 100 - (at('p0', c) + w / 2); poke(); });
inp.rib.addEventListener('input', () => { tune.rib = +inp.rib.value; poke(); });
inp.bend.addEventListener('input', () => { tune.bend = inp.bend.value / 100; poke(); });
inp.cur.addEventListener('input', () => { tune.cur = inp.cur.value / 100; });

function move(e) {
  const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, dt = Math.max(8, e.timeStamp - (ptr.ts || 0)) / 1000;
  const nx = (x / W * 2 - 1) * A, ny = 1 - y / Hh * 2, jump = dt > .2;
  if (!jump) { ptr.u = lerp(ptr.u, clamp((nx - ptr.x) / dt, -3, 3), .6); ptr.v = lerp(ptr.v, clamp((ny - ptr.y) / dt, -3, 3), .6); }
  if (ptr.down && x !== ptr.px) { paneOff += (x - ptr.px) / room(); $('#tune').classList.add('known'); }
  const inside = x > pane[0] && x < pane[1], was = ptr.rib;
  ptr.px = x; ptr.x = nx; ptr.y = ny; ptr.ts = e.timeStamp; ptr.idle = 0; ptr.dry = e.target !== cv && e.target !== stage;
  const k = inside ? ribAt(x) : null;
  if (!ptr.down && was !== null && k !== null && k !== was && !still.matches) {
    const f = clamp(Math.abs(ptr.u) * .45, .15, 1), dir = Math.sign(k - was);
    for (let i = was + dir, n = 0; n < 40; i += dir, n++) { rv[clamp(i + 8, 1, NR - 2)] += dir * f * 17; if (i === k) break; }
    ribActive = true;
    note((x - pane[0]) / (pane[1] - pane[0]), f);
  }
  ptr.rib = k; cv.style.cursor = ptr.down ? 'grabbing' : inside ? 'grab' : 'default';
  poke();
}
stage.addEventListener('pointermove', move);
stage.addEventListener('pointerdown', e => {
  if (e.target !== cv && e.target !== stage) return;
  ptr.ts = 0; ptr.rib = null; move(e); if (e.button) return;
  ptr.down = ptr.px > pane[0] - 12 && ptr.px < pane[1] + 12; if (ptr.down) try { stage.setPointerCapture(e.pointerId); } catch {}
});
for (const n of ['pointerup', 'pointercancel', 'pointerleave']) stage.addEventListener(n, () => { ptr.down = false; ptr.rib = null; cv.style.cursor = ''; });

const otter = [0, 1, 2, 3].map(pose => picture(640, 340, x => {
  const g = v => { const k = Math.round(v * 255); return `rgb(${k},${k},${k})`; };
  const blob = (v, p) => { x.fillStyle = g(v); x.beginPath(); x.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 6) x.bezierCurveTo(...p.slice(i, i + 6)); x.fill(); };
  const dot = (v, a, b, r, s = r, t = 0) => { x.fillStyle = g(v); x.beginPath(); x.ellipse(a, b, r, s, t, 0, 7); x.fill(); };
  const line = (v, w, p) => { x.strokeStyle = g(v); x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 4) x.quadraticCurveTo(...p.slice(i, i + 4)); x.stroke(); };
  blob(.13, [470, 210, 530, 190, 590, 214, 628, 196, 634, 222, 570, 258, 460, 250, 452, 240, 456, 220, 470, 210]);
  dot(.10, 520, 158, 17, 44, .42); dot(.16, 552, 172, 16, 42, .72);
  blob(.17, [150, 190, 200, 128, 330, 126, 420, 148, 500, 166, 530, 206, 506, 236, 460, 290, 230, 292, 160, 256, 130, 240, 134, 208, 150, 190]);
  blob(.34, [210, 172, 270, 138, 370, 142, 430, 164, 476, 184, 470, 206, 430, 212, 350, 222, 250, 216, 210, 202, 194, 194, 196, 182, 210, 172]);
  line(.62, 15, [404, 138, 436, 184, 414, 262]); line(.62, 12, [440, 146, 470, 190, 452, 250]);
  for (const [a, b, t] of [[424, 160, .5], [402, 202, 2.6], [462, 188, .4], [440, 226, 2.5]]) dot(.70, a, b, 27, 8, t);
  x.save(); x.translate(306, 150); x.rotate(-.06);
  if (pose === 3) { x.fillStyle = g(.62); x.beginPath(); x.roundRect(-54, -11, 114, 12, 5); x.fill(); }
  else {
  x.fillStyle = g(.05); x.beginPath(); x.roundRect(-50, -66, 104, 68, 8); x.fill(); x.fillStyle = g(.96); x.beginPath(); x.roundRect(-45, -61, 94, 58, 5); x.fill();
  x.fillStyle = g(.50); for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(-31 + i * 14, -14); x.bezierCurveTo(-35 + i * 14, -28, -25 + i * 14, -36, -31 + i * 14, -50); x.lineTo(-24 + i * 14, -50); x.bezierCurveTo(-18 + i * 14, -36, -28 + i * 14, -28, -24 + i * 14, -14); x.fill(); }
  }
  x.fillStyle = g(.05); x.beginPath(); x.roundRect(-56, 0, 118, 11, 5); x.fill(); x.restore();
  if (pose === 2) { line(.17, 30, [214, 176, 206, 120, 226, 66]); line(.17, 30, [372, 166, 404, 120, 392, 62]); dot(.09, 227, 60, 19, 17); dot(.09, 391, 56, 19, 17); }
  else { line(.17, 30, [208, 188, 222, 160, 254, 154]); line(.17, 30, [398, 182, 388, 158, 362, 152]); dot(.09, 258, 153, 18, 15); dot(.09, 358, 151, 18, 15); }
  dot(.13, 78, 98, 18); dot(.13, 180, 92, 18); dot(.40, 79, 100, 9); dot(.40, 179, 94, 9);
  dot(.17, 130, 146, 78, 70); dot(.80, 130, 152, 66, 57);
  dot(.95, 112, 172, 27, 22); dot(.95, 150, 171, 27, 22);
  if (pose === 2) { blob(.06, [112, 182, 118, 214, 146, 214, 152, 182, 140, 190, 124, 190, 112, 182]); dot(.55, 132, 202, 9, 6); }
  else line(.06, 5, [112, 186, 122, 196, 131, 184, 140, 196, 150, 185]);
  blob(.03, [112, 152, 114, 142, 148, 142, 150, 152, 148, 164, 136, 170, 131, 170, 126, 170, 114, 164, 112, 152]);
  if (pose === 1) { line(.05, 6, [86, 136, 97, 146, 108, 136]); line(.05, 6, [152, 135, 163, 145, 174, 135]); }
  else { dot(.02, 97, 134, 10, 12); dot(.02, 163, 133, 10, 12); dot(1, 100, 129, 3.6); dot(1, 166, 128, 3.6); }
  for (const s of [-1, 1]) for (const k of [0, 1]) line(.30, 2.6, [131 + s * 34, 170 + k * 9, 131 + s * 62, 166 + k * 12, 131 + s * 84, 172 + k * 20]);
}));

const pet = { r: 0, w: 0, y: 0, v: 0, shout: 0, blink: 3, n: 0, x: 0, top: 0, half: .2, mode: 0, fade: 1, t: 0, row: 0, at: -1e9, gone: false, told: false };
const otterEl = $('#otter'), sayEl = $('#say'), LINES = ['let’s gooooo', 'what the helly', 'any new PRs?', '502 is a thing again', 'sorry Claude, I didn’t mean to shout', 'keep on going'];
function petMove(dt) {
  if (pet.mode === 1 && (pet.t += dt) > 1.05) plunge();
  if (pet.mode > 1 || swim.fade > 0) swimMove(dt);
  if (swim.fizz) fizzMove(dt);
  pet.fade = clamp(pet.fade + (pet.mode > 1 ? -dt / .14 : dt / .22), 0, 1);
  pet.shout = Math.max(0, pet.shout - dt); pet.blink -= dt; if (pet.blink < -.14) pet.blink = 2 + Math.random() * 3.5;
  if (c < 3.4) return;
  pet.w += (-26 * pet.r - 2.6 * pet.w) * dt; pet.r += pet.w * dt;
  pet.v += (-60 * pet.y - 5 * pet.v) * dt; pet.y += pet.v * dt;
}
function petDraw() {
  if (still.matches) { pet.mode = 0; pet.fade = 1; swim.fade = swim.fizz = 0; }
  const seen = c > 3.4 && pet.fade > 0; let on = false;
  if (seen) {
    const x = A < .9 ? -A * .50 : decked.matches ? Math.min(-A * .43, ((capLeft + capW) / W * 2 - 1) * A - Math.min(.27, A * .36)) : -A * .43, y = (H - at('cam', c)) * 2 + .016 * Math.sin(x * 5 + time * 1.1) + .010 * Math.sin(x * 11 - time * 1.7) + pet.y, w = pet.half = Math.min(.27, A * .36), h = w * 340 / 640, mid = y + h * .176;
    drawCard(otter[pet.mode && pet.t > .5 ? 3 : pet.shout > 0 ? 2 : pet.blink < 0 ? 1 : 0], [x - w, mid - h, x + w, mid + h], 1.8, [3, 0, 0, pet.fade], pet.r + .05 * Math.sin(time * .9));
    on = pet.mode < 2 && c > 3.88 && c < 4.2; pet.x = (x / A + 1) / 2 * W; pet.top = (1 - mid - h) / 2 * Hh;
    if (on) { const wide = w * Hh, tall = h * Hh; otterEl.style.width = wide + 'px'; otterEl.style.height = tall + 'px'; otterEl.style.transform = `translate(${pet.x - wide / 2}px,${pet.top}px)`; sayEl.style.transform = `translate(${Math.max(12, pet.x - wide / 2)}px,${pet.top - 40}px)`; }
  }
  if (pet.mode > 1) on = swimSpot(); if (swim.fade > 0) wordCut(1.24, gl.ALWAYS);
  if (otterEl.hidden === on) { otterEl.hidden = !on; if (!on) sayEl.hidden = true; }
}
let hush = 0;
otterEl.addEventListener('click', () => {
  if (pet.mode === 1) return;
  if (pet.mode) { if (swim.roll >= 1) { swim.roll = 0; swim.rollFor = .8; } swim.gaze = 1.4; pet.shout = 1.3; say(LINES[pet.n++ % LINES.length]); note(.2 + (pet.n % 5) * .15, .7); return; }
  pet.row = time - pet.at < 9 ? pet.row + 1 : 1; pet.at = time; const off = !still.matches && (pet.gone || pet.row > 2);
  if (still.matches && pet.row > 2 && !pet.told) { pet.told = true; window.found('otter'); }
  const side = pet.n % 2 ? -1 : 1; pet.w += side * 2.6; pet.v += .55; pet.shout = 1.5; splat(pet.x / W * 2 * A - A, -.2, side * 1.2, .8, .3);
  if (off) { pet.mode = 1; pet.t = 0; pet.shout = .5; pet.row = 0; }
  say(off ? pet.gone ? 'go on then, once more' : 'fine, I’m coming with you' : LINES[pet.n++ % LINES.length]); note(.2 + (pet.n % 5) * .15, .7); poke();
});
const say = text => {
  sayEl.textContent = text; sayEl.hidden = false; swim.lw = sayEl.offsetWidth;
  const i = Math.min(4, Math.round(c)), a = caps[i].getBoundingClientRect(), b = $('#go').getBoundingClientRect(), s = stage.getBoundingClientRect();
  swim.capR = Math.max(a.right, b.right) - s.left; swim.capT = Math.min(a.top, b.top) - s.top; swim.lx = -1;
  clearTimeout(hush); hush = setTimeout(() => { sayEl.hidden = true; pet.shout = 0; poke(); }, 2600);
};
const SN = 40, SC = 16, SH = .0125, SP = 124, NB = 150, PARTS = 15, LONG = 1.06, touchy = matchMedia('(hover:none)');
const sNode = new Float32Array(SN * 8), sPart = new Float32Array(PARTS * 12), sPath = new Float32Array(SP * 3), sRoll = new Float32Array(SN), sBub = new Float32Array(NB * 8), sInst = new Float32Array(NB * 6), sFr = new Float32Array(12);
const sRad = Float32Array.from({ length: SN }, (_, i) => {
  const t = i / (SN - 1), P = [0, .074, .07, .075, .15, .069, .26, .077, .42, .084, .55, .079, .65, .057, .75, .042, .88, .029, .96, .017, 1, .004]; let j = 0;
  while (j < P.length - 4 && P[j + 2] < t) j += 2;
  return lerp(P[j + 1], P[j + 3], smooth(P[j], P[j + 2], t) * .5 + clamp((t - P[j]) / (P[j + 2] - P[j]), 0, 1) * .5);
});
const swim = { x: 0, y: 0, q: -1.2, h: 3.14, w: 0, dip: 0, v: .3, ph: 0, k: 1, orb: 1, run: 0, roll: 1, rollFor: 1, back: 0, look: 0, gaze: 0, fun: 4, lunge: 0, prey: 0, leap: 0, air: 0, wet: 0, away: false, fade: 0, t: 0, cam: 0, cx: 0, puff: 0, bi: 0, hov: false, hold: 0, veil: 1.24, n: 0, lw: 0, lx: -1, ly: 0, capR: 0, capT: 1e4, bx: 1e9, by: 1e9, bs: 0, size: 1, x0: 0, y0: 0, x1: 0, y1: 0, fizz: 0, fc: 0, fx: 0, fy: 0 };
const fur = program(LIB + `
layout(location=0) in vec4 q; uniform vec4 uBone[${SN * 2}],uP[${PARTS * 3}]; out vec3 vn,vq,vp; out float vk;
void main(){
  vec3 p,n; vk=q.w; vq=q.xyz;
  if(q.w<.5){
    int i=int(q.x+.5),a=max(i-1,0),b=min(i+1,${SN - 1}); vec4 c=uBone[i*2],e=uBone[i*2+1]; vec3 t=uBone[b*2].xyz-uBone[a*2].xyz; float l=max(length(t),1e-5); t/=l;
    vec3 s=cross(t,e.xyz); float wd=1.+e.w,hi=1.-e.w*.75;
    p=c.xyz+(s*q.y*wd+e.xyz*q.z*hi)*c.w; n=normalize(s*q.y/wd+e.xyz*q.z/hi)-t*(uBone[b*2].w-uBone[a*2].w)/l; vq.x=q.x/${SN - 1}.;
  }else if(q.w<16.5){
    int i=(int(q.w+.5)-1)*3; vec4 a=uP[i],b=uP[i+1],c=uP[i+2]; vec3 r=q.xyz;
    if(q.w<1.5){r.yz*=1.-.16*smoothstep(.1,1.,r.x); r.y+=.10*smoothstep(-.2,-1.,r.x)*r.x;}
    if(q.w>13.5) r.z*=mix(1.25,.55,smoothstep(-.9,.9,r.x));
    p=vec3(a.w,b.w,c.w)+a.xyz*r.x+b.xyz*r.y+c.xyz*r.z;
    n=a.xyz*r.x/max(dot(a.xyz,a.xyz),1e-8)+b.xyz*r.y/max(dot(b.xyz,b.xyz),1e-8)+c.xyz*r.z/max(dot(c.xyz,c.xyz),1e-8);
  }else{
    vec3 f=uP[0].xyz,u=uP[1].xyz,s=uP[2].xyz*q.y,o=vec3(uP[0].w,uP[1].w,uP[2].w)+f*.86+u*(-.20-.13*q.x)+s*.46;
    vec3 d=s*.92-f*(.12+.18*q.x)+u*(.06-.26*q.x); vec2 g=normalize(vec2(-d.y,d.x)+1e-5);
    p=o+(q.z>1.5?d:vec3(g*(q.z>.5?1.:-1.)*.0024,0.)); n=vec3(0,0,1);
  }
  float z=-p.z; vec2 v=p.xy/z; vp=vec3(v,z); vn=n; gl_Position=z<.32?vec4(2.,2.,2.,1.):vec4(v.x/uCam.w,v.y,z*.2-1.,1.);
}`, LIB + TINT + `
in vec3 vn,vq,vp; in float vk; uniform vec4 uF; out vec4 o;
void main(){
  float w=ew(vp.x); if(uF.w<.5&&vp.y>w) discard;
  float A=amb(vp.xy),L=.74*A+.13,b=.2,g=0.; vec3 n=normalize(vn); vec2 s=uSun-vp.xy; vec3 l=normalize(vec3(s/max(length(s),.01),.55));
  float d=dot(n,l),li=.5+.5*d,rim=pow(1.-min(abs(n.z),1.),2.4)*(.22+.78*smoothstep(-.2,.7,d));
  if(vk<.5){
    float f=noise(vec2(vq.x*30.+vq.z*2.,vq.y*8.+vq.z*5.)),f2=noise(vec2(vq.x*70.,vq.y*15.+vq.z*11.));
    b=mix(.42,.22,smoothstep(-.85,.05,vq.z+(f-.5)*.5)); b=mix(b,.92,smoothstep(.21,.04,vq.x+(f-.5)*.09)*smoothstep(.38,-.35,vq.z+(f-.5)*.3)); b*=.74+.34*f+.22*f2; g=.5;
  }else if(vk<1.5){
    float side=abs(vq.z),f=noise(vec2(vq.x*9.+vq.y*7.,vq.z*12.)),up=vq.y+.10,face=smoothstep(-.10,.26,vq.x+(up<0.?up*up*.9-up*.62:-up*up*.75)-.20+(f-.5)*.16);
    b=mix(.23+.12*f,.92,face); vec3 e=normalize(vec3(.74,.34,.60)); vec3 h=normalize(vec3(vq.xy,side)); vec3 z=h-e; float r=length(z*vec3(1.,uF.x>.5?4.5:.9,1.)); g=.3*(1.-face);
    if(uF.x>.5) b=mix(b,.03,smoothstep(.24,.18,r)); else{b=mix(b,.02,smoothstep(.20,.155,r)); if(length(h-normalize(vec3(.74,.43,.57)))<.062) b=1.7;}
  }else if(vk<3.5) b=1.08-.25*smoothstep(.2,-.9,vq.y);
  else if(vk<4.5){b=.03; g=.6;}
  else if(vk<6.5) b=mix(.20,.5,smoothstep(.2,.8,vq.x));
  else if(vk<7.5) b=.10;
  else if(vk<9.5) b=.27;
  else if(vk<11.5) b=.13;
  else if(vk<13.5) b=.24;
  else if(vk<16.5) b=.15+.13*smoothstep(.2,.9,sin(vq.z*11.))*smoothstep(.5,-.4,vq.x);
  else{ o=vec4(A>.55?.16:.42+A*.7,0,0,.75*uF.z); return; }
  float own=.02+L*b*(.42+.92*li*li)+b*b*.13+rim*mix(.34,.20,A)*(b>.6?.4:1.)+g*A*pow(max(d,0.),9.)*.30;
  own+=.13*(1.-A)*li*(b>.05?1.:0.);
  if(n.y>0.&&vk<13.5) own+=caust(vp.xy*vp.z*2.4)*n.y*A*(b>.6?.10:.26);
  if(uN>0.){float g2=glow(vp.xy); own+=uN*(g2*(.10+.62*pow(1.-min(abs(n.z),1.),1.6)+.30*b)+.05*b*li);}
  if(vp.y>w) own=b*(.5+.5*li);
  o=vec4(fogged(own,A,vp.z),0,0,uF.z);
}`);
const cut = program(LIB + `
uniform vec4 uBox,uB; uniform float uZ; out vec2 uv; void main(){vec2 p=clamp(mix(uBox.xy,uBox.zw,vec2(gl_VertexID&1,gl_VertexID>>1)),uB.xy,uB.zw); uv=(p-uBox.xy)/(uBox.zw-uBox.xy); gl_Position=vec4(p.x/uCam.w,p.y,uZ*.2-1.,1.);}`, LIB + `
uniform sampler2D uS; in vec2 uv; out vec4 o; void main(){if(texture(uS,vec2(uv.x,1.-uv.y)).a<.5) discard; o=vec4(0);}`);
const fizz = program(LIB + `
layout(location=0) in vec2 q; layout(location=1) in vec4 a; layout(location=2) in vec2 b; out vec2 vq,vp; out float vk;
void main(){float l=length(b); vec2 n=l>1e-4?b/l:vec2(1.,0.),p=a.xy+n*q.x*(a.z+min(l*.014,a.z*3.))+vec2(-n.y,n.x)*q.y*a.z; vq=q; vk=a.w; vp=p; gl_Position=vec4(p.x/uCam.w,p.y,0.,1.);}`, LIB + `
in vec2 vq,vp; in float vk; out vec4 o;
void main(){float d=length(vq),A=amb(vp); if(d>1.) discard;
  if(vk<0.){o=vec4(mix(1.,.45,smoothstep(.45,1.,d)),0,0,-vk*smoothstep(1.,.8,d)); return;}
  if(vp.y>ew(vp.x)) discard; float r=smoothstep(.52,.86,d)*smoothstep(1.,.90,d),h=smoothstep(.34,.12,length(vq-vec2(-.32,.38)));
  o=vec4(.38+A*.62,0,0,vk*clamp(r*.8+h+.10,0.,1.));}`);
let sCount = 0;
const swVao = vao(() => {
  const v = [], x = [];
  for (let i = 0; i < SN; i++) for (let j = 0; j <= SC; j++) { const a = j / SC * 6.2831853; v.push(i, Math.cos(a), Math.sin(a), 0); }
  const net = (base, rows, cols) => { for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const o = base + i * (cols + 1) + j, p = o + cols + 1; x.push(o, p, o + 1, o + 1, p, p + 1); } };
  net(0, SN - 1, SC);
  for (let n = 1; n <= PARTS; n++) {
    const base = v.length / 4, R = n === 1 ? 16 : 8, C = n === 1 ? 24 : 14;
    for (let i = 0; i <= R; i++) for (let j = 0; j <= C; j++) { const p = i / R * Math.PI, a = j / C * 6.2831853; v.push(Math.cos(p), Math.sin(p) * Math.cos(a), Math.sin(p) * Math.sin(a), n); }
    net(base, R, C);
  }
  for (const s of [-1, 1]) for (let j = 0; j < 3; j++) { const o = v.length / 4; for (let k = 0; k < 3; k++) v.push(j, s, k, 17); x.push(o, o + 1, o + 2); }
  buf(new Float32Array(v), gl.STATIC_DRAW); attr(0, 4, 4, 0, 0); sCount = x.length;
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(x), gl.STATIC_DRAW);
});
const fzBuf = buf(sInst.byteLength), fzVao = vao(() => {
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf); attr(0, 2, 2, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, fzBuf); attr(1, 4, 6, 0, 1); attr(2, 2, 6, 4, 1);
});
function bubble(x, y, vx, vy, r, life) { if (!swim.fizz) { swim.fizz = 1; swim.fc = at('cam', c); } const o = (swim.bi = (swim.bi + 1) % NB) * 8; sBub[o] = x; sBub[o + 1] = y; sBub[o + 2] = vx; sBub[o + 3] = vy; sBub[o + 4] = r; sBub[o + 5] = Math.abs(life); sBub[o + 6] = life < 0 ? 1 : 0; sBub[o + 7] = Math.random() * 6.28; }
function splash(x, y, n, up) {
  for (let i = 0; i < n; i++) { const a = (Math.random() - .5) * 2.4, f = up * (.35 + .85 * Math.random()), g = Math.random(); bubble(x + a * .075, y + .005, Math.sin(a) * f * .8, Math.cos(a) * f, .003 + g * g * .012, -1.8); }
  for (let i = 0; i < n * .6; i++) bubble(x + (Math.random() - .5) * .26, y - .03 - Math.random() * .10, (Math.random() - .5) * .5, -.3 - Math.random() * .5, .004 + Math.random() * .010, .9 + Math.random());
  splat(x, y - .1, 0, -up * .9, .22);
}
const roomX = () => A * (1 - 2 * rail / W);
function plunge() {
  const s = swim, home = c > 3.7, wd = pet.half; pet.mode = 2; pet.gone = true; s.t = 0; s.away = false; s.fade = home ? .01 : 1;
  s.k = home ? .52 : 1; s.q = -1.3; s.cam = at('cam', c); s.cx = at('cx', c); s.w = s.dip = 0; s.v = 1; s.roll = 1; s.back = home ? 1 : 0; s.look = s.gaze = 0; s.fun = 5; s.bx = 1e9; s.bs = 0; s.air = home ? 1 : 0; s.leap = home ? 1 : 0; s.wet = 0;
  s.x = (home ? (pet.x / W * 2 - 1) * A - wd * .50 : clamp(ptr.x, -A * .5, A * .5)) * 1.3; s.y = (home ? (H - s.cam) * 2 + .02 : 1.3) * 1.3; s.h = home ? 2.5 : -1.57;
  s.size = Math.min(1, .12 + A * .72); for (let i = 0, x = s.x, y = s.y; i < SP; i++) { const a = s.h + (home ? Math.min(.64, i * SH * 2.6 / s.size) : 0); sPath[i * 3] = x; sPath[i * 3 + 1] = y; sPath[i * 3 + 2] = s.q; x -= Math.cos(a) * SH; y -= Math.sin(a) * SH; }
  sRoll.fill(home ? Math.PI : 1.57);
  if (home) { splash(s.x / 1.3 + .12, (H - s.cam) * 2, 14, .55); note(.8, .8); }
  if (!pet.told) { pet.told = true; window.found('otter'); }
}
function swimMove(dt) {
  const s = swim; s.size = Math.min(1, .12 + A * .72); const cam = at('cam', c), cx = at('cx', c), k = s.k * s.size, surf = (H - cam) * 2, rest = ptr.idle, right = roomX() - .22, calm = pet.mode === 3;
  let dy = cam - s.cam, dx = cx - s.cx; s.cam = cam; s.cx = cx; s.t += dt;
  const low = -1.55 * -s.q - (s.y - dy); if (low > 0) dy -= Math.min(low, Math.max(0, dy)); const top_ = s.y - dy - 1.55 * -s.q; if (top_ > 0) dy += Math.min(top_, Math.max(0, -dy));
  if (dx || dy) { s.x -= dx; s.y -= dy; for (let i = 0; i < SP; i++) { sPath[i * 3] -= dx; sPath[i * 3 + 1] -= dy; } }
  if (c < 3.5) s.away = true;
  if (pet.mode === 2 && s.t > 1.4 && (s.away ? c > 3.9 : c > 4.12)) { pet.mode = 3; s.t = 0; }
  else if (calm && c < 3.75) pet.mode = 2;
  if (pet.mode && c > 4.7) { pet.mode = 0; pet.fade = 1; s.fade = 0; return; }

  const roam = rest > (touchy.matches ? 4 : 16), lazy = rest > .9, school = Math.abs(c - 2) < .5, wide = A > 1.1; let tx = ptr.x, ty = ptr.y, zt = wide ? lazy ? 1.06 : 1.13 : .88, R = lazy ? .30 : .10, pace = 1;
  if (roam) { tx = lerp(wide ? -A * .12 : -A * .6, right, .5 + .5 * Math.sin(time * .31 + 1)); ty = wide ? -.08 + .5 * Math.sin(time * .47) : .60 + .10 * Math.sin(time * .47); zt = (wide ? 1.10 : .80) + (wide ? .12 : .07) * Math.sin(time * .6); R = .16; pace = .5 + .8 * smooth(.35, .9, Math.abs(-s.y / s.q - ty)); }
  if (school && wide && rest > 2.2) { tx = wide ? Math.max(s.fx, -A * .12) : s.fx; ty = s.fy; R = .34; pace = .7; if ((s.lunge -= dt) < 0) { s.lunge = 3.4 + Math.random() * 3; s.prey = Math.random() * fish.length | 0; } if (s.lunge > 2.6 && s.prey < fish.length) { tx = fish[s.prey].x; ty = fish[s.prey].y; R = .06; pace = 1.5; zt = 1.16; } }
  if (wide && ty < -.02 && tx < -A * .20) tx = -A * .20;
  tx = clamp(tx, -A * .92, right); ty = clamp(ty, Math.max(-.82, -cam / .84 + .10), 1 - 250 / Hh); if (ty > surf - .2) ty = surf - .2;
  if (ty < 0 && wide) zt = Math.max(.96, Math.min(zt, cam / (.06 - ty)));
  if (pet.mode === 3) { tx = (pet.x / W * 2 - 1) * A - pet.half * .35; ty = surf - .10; zt = 1.3; R = .05; pace = 1; }
  s.veil += clamp((lazy && !calm ? .62 : 1.24) - s.veil, -dt * 1.1, dt * 1.7);
  const Z0 = -s.q; tx *= Z0; ty *= Z0;
  s.hold = s.hov ? s.hold + dt : Math.max(0, s.hold - dt * 2); const held = s.hov && s.hold < 2.2 && rest > .08;
  if (s.fun > 0) s.fun -= dt * (lazy ? 1 : .25);
  else if (lazy && !calm && s.roll >= 1) { s.fun = 4 + Math.random() * 4; if (s.n++ % 3 === 2) { s.roll = 0; s.rollFor = 2.3; } else s.gaze = 2; }
  if (held) s.gaze = Math.max(s.gaze, .3);
  s.gaze -= dt;
  const eye = s.gaze > 0 && !s.leap && Math.abs(Math.cos(s.h)) > .35 ? 1 : 0; s.look += (eye - s.look) * (1 - Math.exp(-dt * 5));

  for (let n = Math.ceil(dt / .008), e = dt / n; n > 0; n--) {
    const ax = tx - s.x, ay = ty - s.y, d = Math.sqrt(ax * ax + ay * ay), Rk = R * (.6 + .4 * s.size), want = Math.atan2(ay, ax);
    let turn = 0, vmax = 0;
    if (s.leap > 0) { turn = 3.5; vmax = 1.25; if (s.h > 4.45) { s.leap = 0; } }
    else {
      const cr = Math.cos(s.h) * ay - Math.sin(s.h) * ax; if (d > Rk * 2.4) s.orb = cr >= 0 ? 1 : -1;
      const off = d > Rk ? Math.asin(Rk / d) : 1.5708 + (1 - d / Rk) * .8;
      let err = want - s.orb * off - s.h; err -= Math.round(err * .15915494) * 6.2831853;
      if (Math.abs(err) > 2.5 && Math.abs(s.w) > .4) err = Math.abs(err) * Math.sign(s.w);
      const ae = Math.abs(err);
      vmax = (.44 + 2.45 * smooth(Rk + .08, Rk + 1.25, d)) * pace * (1 - .42 * smooth(.7, 2.2, ae)) * (1 - .62 * s.look) * (.6 + .4 * s.size); if (held) vmax = Math.min(vmax, .16);
      turn = clamp(err * 5.5, -7, 7);
    }
    s.v += (vmax - s.v) * (1 - Math.exp(-e * (vmax > s.v ? 3.6 : 2.6)));
    const cap = s.v / (.185 * k); turn = clamp(turn, -cap, cap); s.w += (turn - s.w) * (1 - Math.exp(-e * 13)); s.w = clamp(s.w, -cap, cap); s.h += s.w * e;
    s.dip += (clamp((-zt - .10 * Math.sin(s.h) * (lazy ? 1 : 0) - s.q) * 1.1 / k, -.42, .42) - s.dip) * (1 - Math.exp(-e * s.v * 3.2 / k)); const vq = s.dip * s.v, vp = Math.sqrt(s.v * s.v - vq * vq);
    s.x += Math.cos(s.h) * vp * e; s.y += Math.sin(s.h) * vp * e; s.q += vq * e;
    for (let g = 0; g < 6; g++) {
      const px = s.x - sPath[0], py = s.y - sPath[1], pq = s.q - sPath[2], l = Math.sqrt(px * px + py * py + pq * pq); if (l < SH) break;
      sPath.copyWithin(3, 0, SP * 3 - 3); sPath[0] += px / l * SH; sPath[1] += py / l * SH; sPath[2] += pq / l * SH;
    }
  }
  const soft = Math.min(.24, dt * 9 * Math.min(1, s.v * 1.4) * k * k);
  for (let i = 3; i < SP * 3 - 3; i++) sPath[i] += (sPath[i - 3] + sPath[i + 3] - 2 * sPath[i]) * soft;
  s.run += (smooth(.45, 1.9, s.v) - s.run) * (1 - Math.exp(-dt * 5)); s.ph += dt * (3.2 + 9.5 * s.run + (s.leap ? 5 : 0));
  if (s.k < 1 && pet.mode === 2) s.k = Math.min(1, s.k + dt * .62); if (pet.mode === 3) { const ax = tx - s.x, ay = ty - s.y; s.k += (clamp(.52 + Math.sqrt(ax * ax + ay * ay) * .7, .52, 1) - s.k) * (1 - Math.exp(-dt * 4)); }
  if (pet.mode === 3) {
    const ax = tx - s.x, ay = ty - s.y, d = Math.sqrt(ax * ax + ay * ay);
    if (d < .85 && Math.cos(s.h) < -.3) s.back = Math.min(1, s.back + dt / .55);
    if (d < .13 + s.v * .06 || s.t > 3.2) { pet.mode = 0; pet.row = 0; pet.y = -.13; pet.v = 1.1; pet.w = .8; s.away = false; splash((pet.x / W * 2 - 1) * A - pet.half * .3, surf, 34, .8); note(.7, .7); }
  } else if (s.back > 0) s.back = Math.max(0, s.back - dt / .75);
  if (s.roll < 1) s.roll = Math.min(1, s.roll + dt / s.rollFor); if (s.air && s.t > 1.35) s.air = 0;
  if (pet.mode === 2 || pet.mode === 3) s.fade = Math.min(1, s.fade + dt / .10); else s.fade = Math.max(0, s.fade - dt / .22);
  spine(k, dt);

  const vx = Math.cos(s.h) * s.v, vy = Math.sin(s.h) * s.v, iz = 1 / Z0, hx = s.x * iz, hy = s.y * iz;
  if (hy < surf) splat(hx, hy, vx * .55, vy * .55, .10 * s.size + .03);
  const to = 33 * 8, zz = -1 / sNode[to + 2], fl = Math.cos(s.ph - 5.2) * (.12 + .5 * s.run); splat(sNode[to] * zz, sNode[to + 1] * zz, vx * .3 + sNode[to + 4] * fl, vy * .3 + sNode[to + 5] * fl, .09 * s.size + .02);
  if (s.air) { if (s.wet === 0 && s.h > 3.5) { s.wet = 1; splash(hx - .02, surf, 64, 1.25); note(.35, 1); } else if (s.wet === 1 && s.t > .95) { s.wet = 2; splash(sNode[32 * 8] / Z0, surf, 20, .8); } }
  s.puff -= dt * (.7 + s.run * 9 + Math.abs(s.w) * .7 + s.look * 3 + (s.roll < 1 ? 14 : 0));
  if (s.puff < 0 && hy < surf - .05) { s.puff = .5 + Math.random() * .9; const j = (Math.random() < .6 ? 0 : 6 + Math.random() * 14 | 0) * 8, zi = -1 / sNode[j + 2]; bubble(sNode[j] * zi + (j ? 0 : Math.cos(s.h) * .1 * k), sNode[j + 1] * zi + .02, vx * .25, vy * .2 + .1, (.0035 + Math.random() * Math.random() * .010) * (.7 + .3 * s.size), 1.2 + Math.random() * 1.6); }
  if (Math.abs(c - 2) < 1.25) part(dt, s.lunge > 2.6 && rest > 2.2 ? 1.5 : 1);
}
function part(dt, fear) {
  let mx = 0, my = 0; const nf = fish.length;
  for (let i = 0; i < nf; i++) {
    const f = fish[i]; mx += f.x; my += f.y;
    for (let j = 0; j < 4; j++) {
      const o = j * 9 * 8, z = -1 / sNode[o + 2], dx = f.x - sNode[o] * z, dy = f.y - sNode[o + 1] * z, r = (j ? .26 : .40) * swim.size, d2 = dx * dx + dy * dy;
      if (d2 < r * r && d2 > 1e-6) { const d = Math.sqrt(d2), g = (1 - d / r) * 34 * fear * dt / d; f.u += dx * g; f.v += dy * g; }
    }
  }
  swim.fx = mx / nf; swim.fy = my / nf;
}
function spine(k, dt) {
  const s = swim, step_ = LONG * k / (SN - 1), r0x = s.x - sPath[0], r0y = s.y - sPath[1], r0q = s.q - sPath[2], r0 = Math.sqrt(r0x * r0x + r0y * r0y + r0q * r0q), ease_ = 1 - Math.exp(-dt * 9), N = sNode;
  for (let i = 0; i < SN; i++) {
    const a = i * step_, o = i * 8; let j = 0, f = 0;
    if (a < r0) { f = 1 - a / Math.max(r0, 1e-5); N[o] = sPath[0] + r0x * f; N[o + 1] = sPath[1] + r0y * f; N[o + 2] = sPath[2] + r0q * f; }
    else { f = (a - r0) / SH; j = Math.min(SP - 2, f | 0); f -= j; j *= 3; N[o] = lerp(sPath[j], sPath[j + 3], f); N[o + 1] = lerp(sPath[j + 1], sPath[j + 4], f); N[o + 2] = lerp(sPath[j + 2], sPath[j + 5], f); }
  }
  for (let i = 0; i < SN; i++) {
    const a = Math.max(0, i - 2) * 8, b = Math.min(SN - 1, i + 2) * 8, o = i * 8, t = i / (SN - 1);
    let x = N[a] - N[b], y = N[a + 1] - N[b + 1], q = N[a + 2] - N[b + 2]; const l = 1 / (Math.sqrt(x * x + y * y + q * q) || 1); x *= l; y *= l; q *= l;
    const m = 1 / (Math.sqrt(x * x + y * y) || 1); let e = clamp(1.35 * x * m, -1, 1); e = e * (1.5 - .5 * e * e);
    sRoll[i] += (1.5708 * (1 - e) - sRoll[i]) * ease_;
    const turn = sRoll[i] + 6.2831853 * smooth(0, 1, s.roll * 1.45 - t * .45) + Math.PI * smooth(0, 1, s.back * 1.5 - .5 + t * .5), ca = Math.cos(turn), sa = Math.sin(turn);
    const nx = -y * m, ny = x * m, bx = -q * ny, by = q * nx, bq = x * ny - y * nx;
    N[o + 4] = nx * ca + bx * sa; N[o + 5] = ny * ca + by * sa; N[o + 6] = bq * sa;
  }
  for (let i = 0; i < SN; i++) {
    const o = i * 8, t = i / (SN - 1), g = k * (.004 + (.016 + .062 * s.run) * Math.pow(t, 1.5)) * Math.sin(s.ph - t * 6.6), sway = k * .030 * (1 - s.run) * t * t * Math.sin(s.ph * .55 - t * 3);
    N[o] += N[o + 4] * g; N[o + 1] += N[o + 5] * g + sway * .6; N[o + 2] += N[o + 6] * g + sway * .5; N[o + 3] = sRad[i] * k; N[o + 7] = t < .6 ? .06 : .06 + .34 * smooth(.6, .9, t);
  }
  for (let i = 0; i < SN; i++) {
    const a = Math.max(0, i - 1) * 8, b = Math.min(SN - 1, i + 1) * 8, o = i * 8; let x = N[a] - N[b], y = N[a + 1] - N[b + 1], q = N[a + 2] - N[b + 2]; const l = 1 / (Math.sqrt(x * x + y * y + q * q) || 1); x *= l; y *= l; q *= l;
    const d = N[o + 4] * x + N[o + 5] * y + N[o + 6] * q, ux = N[o + 4] - x * d, uy = N[o + 5] - y * d, uq = N[o + 6] - q * d, m = 1 / (Math.sqrt(ux * ux + uy * uy + uq * uq) || 1); N[o + 4] = ux * m; N[o + 5] = uy * m; N[o + 6] = uq * m;
  }
  s.x0 = s.y0 = 9; s.x1 = s.y1 = -9;
  for (let i = 0; i < SN; i += 3) { const o = i * 8, z = -1 / N[o + 2], x = N[o] * z, y = N[o + 1] * z; s.x0 = Math.min(s.x0, x); s.x1 = Math.max(s.x1, x); s.y0 = Math.min(s.y0, y); s.y1 = Math.max(s.y1, y); }
  const rim = .34 * k; s.x0 -= rim; s.y0 -= rim; s.x1 += rim; s.y1 += rim;
  limbs(k);
}
function frameAt(i, look) {
  const N = sNode, a = Math.max(0, i - 1) * 8, b = Math.min(SN - 1, i + 2) * 8, o = i * 8, F = sFr; let x = N[a] - N[b], y = N[a + 1] - N[b + 1], q = N[a + 2] - N[b + 2], u = N[o + 4], v = N[o + 5], w = N[o + 6];
  let l = 1 / (Math.sqrt(x * x + y * y + q * q) || 1); x *= l; y *= l; q *= l;
  if (look >= 0) { const c1 = Math.cos(swim.w * .055), s1 = Math.sin(swim.w * .055), x1 = x * c1 - y * s1; y = x * s1 + y * c1; x = x1; if (look > 0) { x = lerp(x, x * .30, look); y = lerp(y, y * .2 - .06, look); q = lerp(q, 1, look); u *= 1 - look; v = lerp(v, 1, look); w *= 1 - look; } l = 1 / Math.sqrt(x * x + y * y + q * q); x *= l; y *= l; q *= l; }
  const d = u * x + v * y + w * q; u -= x * d; v -= y * d; w -= q * d; l = 1 / (Math.sqrt(u * u + v * v + w * w) || 1); u *= l; v *= l; w *= l;
  F[0] = x; F[1] = y; F[2] = q; F[3] = u; F[4] = v; F[5] = w; F[6] = y * w - q * v; F[7] = q * u - x * w; F[8] = x * v - y * u; F[9] = N[o]; F[10] = N[o + 1]; F[11] = N[o + 2];
}
function limb(i, k, f, u, s, rf, ru, rs, tilt, splay, reach) {
  const F = sFr, P = sPart, o = i * 12, ct = Math.cos(tilt), st = Math.sin(tilt), cs = Math.cos(splay), ss = Math.sin(splay);
  for (let n = 0; n < 3; n++) {
    const a = F[n] * ct + F[n + 3] * st, b = F[n + 3] * ct - F[n] * st, e = a * cs + F[n + 6] * ss, g = F[n + 6] * cs - a * ss;
    P[o + n] = e * rf * k; P[o + 4 + n] = b * ru * k; P[o + 8 + n] = g * rs * k; P[o + 3 + n * 4] = F[9 + n] + (F[n] * f + F[n + 3] * u + F[n + 6] * s + e * reach) * k;
  }
}
function limbs(k) {
  const s = swim, big = k * lerp(1.42, 1, smooth(.52, 1, s.k)), open = pet.shout > 0 ? .5 + .5 * Math.sin(time * 16) : 0, run = s.run;
  frameAt(0, s.look);
  limb(0, big, .026, .004, 0, .122, .089, .097, 0, 0, 0);
  for (let j = 0; j < 2; j++) {
    const e = j ? -1 : 1;
    limb(1 + j, big, .112, -.022, e * .028, .046, .034, .037, 0, 0, 0);
    limb(4 + j, big, -.018 - .012 * run, .066 - .010 * run, e * .072, .015, .030, .027, 0, 0, 0);
  }
  limb(3, big, .154, .004, 0, .016, .014, .022, 0, 0, 0);
  limb(6, big, .098, -.047 - .012 * open, 0, .036, .010 + .016 * open, .025, 0, 0, 0);
  frameAt(8, -1);
  for (let j = 0; j < 2; j++) { const e = j ? -1 : 1, a = .16 * Math.sin(s.ph * .5 + j * 2.4) * (1 - run); limb(7 + j, k, .012, -.050, e * .058, .070, .028, .024, .42 + a - .34 * run, e * -.20, -.030); limb(9 + j, k, .000, -.062, e * .048, .028, .019, .020, .62 + a - .5 * run, 0, -.072); }
  frameAt(21, -1);
  for (let j = 0; j < 2; j++) {
    const e = j ? -1 : 1, kick = Math.sin(s.ph * 1.25 + j * Math.PI), both = Math.sin(s.ph - 4.2), a = lerp(.62 + .62 * kick, .10 + .42 * both, run), b = e * lerp(-.42, -.16, run);
    limb(11 + j, k, .010, -.028, e * .058, .082, .052, .036, a * .35, b * .3, -.030); limb(13 + j, k, -.075, -.045, e * .066, .092, .013, .040, a, b, -.080);
  }
}
function fizzMove(dt) {
  const surf = (H - at('cam', c)) * 2, up = at('cam', c) - swim.fc; swim.fc = at('cam', c); let live = 0;
  for (let i = 0; i < NB; i++) {
    const o = i * 8, n = i * 6; if (sBub[o + 5] <= 0) { sInst[n + 2] = sInst[n + 3] = 0; continue; } live++;
    const drop = sBub[o + 6]; sBub[o + 5] -= dt; const x = sBub[o], y = sBub[o + 1];
    if (drop) { sBub[o + 3] -= 3.1 * dt; if (y < surf && sBub[o + 3] < 0) sBub[o + 5] = 0; }
    else { const e = Math.exp(-dt * 3), r = sBub[o + 4]; sBub[o + 2] = sBub[o + 2] * e + (sample(U, gx(x), gy(y)) * .5 + .05 * Math.sin(time * 7 + sBub[o + 7])) * (1 - e); sBub[o + 3] = sBub[o + 3] * e + (.20 + r * 22) * (1 - e); if (y > surf - .01) sBub[o + 5] = 0; }
    sBub[o] = x + sBub[o + 2] * dt; sBub[o + 1] = y + sBub[o + 3] * dt - up / 1.2;
    const l = sBub[o + 5]; sInst[n] = sBub[o]; sInst[n + 1] = sBub[o + 1]; sInst[n + 2] = sBub[o + 4]; sInst[n + 3] = Math.min(1, l * 3) * (drop ? -1 : 1); sInst[n + 4] = drop ? sBub[o + 2] : 0; sInst[n + 5] = drop ? sBub[o + 3] : 0;
  }
  swim.fizz = live;
}
function wordCut(z, func) {
  gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(func); gl.colorMask(false, false, false, false);
  if (boom < 0) for (let i = 0; i < 4; i++) if (words[i] && 1 - smooth(.30, .72, Math.abs(c - i)) > .5) { const u = use(cut), b = wordBox(words[i], i); gl.uniform4f(u.uBox, b[0], b[1], b[2], b[3]); gl.uniform4f(u.uB, swim.x0, swim.y0, swim.x1, swim.y1); gl.uniform1f(u.uZ, z); gl.uniform1i(u.uS, 0); gl.bindTexture(gl.TEXTURE_2D, words[i].t); gl.bindVertexArray(none); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  gl.colorMask(true, true, true, true); gl.depthFunc(gl.LESS); gl.disable(gl.DEPTH_TEST);
}
function swimDraw() {
  if (swim.fade > 0) {
    if (swim.veil < 1.2) wordCut(swim.veil, gl.LESS);
    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); const u = use(fur); gl.uniform4fv(u.uBone, sNode); gl.uniform4fv(u.uP, sPart); gl.uniform4f(u.uF, pet.blink < 0 ? 1 : 0, 0, swim.fade, swim.air);
    gl.bindVertexArray(swVao); gl.drawElements(gl.TRIANGLES, sCount, gl.UNSIGNED_SHORT, 0); gl.depthMask(false); gl.disable(gl.DEPTH_TEST);
  }
  if (swim.fizz) { use(fizz); gl.bindBuffer(gl.ARRAY_BUFFER, fzBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, sInst); gl.bindVertexArray(fzVao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, NB); }
}
function swimSpot() {
  const s = swim, o = 7 * 8, z = -1 / sNode[o + 2], x = sNode[o] * z, y = sNode[o + 1] * z, b = Math.max(56, Math.round(.125 * Hh * s.size)), px = Math.round((x / A + 1) * .5 * W - b / 2), py = Math.round((1 - y) * .5 * Hh - b / 2);
  if (b !== s.bs) { s.bs = b; otterEl.style.width = otterEl.style.height = b + 'px'; }
  if (px !== s.bx || py !== s.by) { s.bx = px; s.by = py; otterEl.style.transform = `translate3d(${px}px,${py}px,0)`; }
  if (!sayEl.hidden) {
    const lx = clamp(px + b / 2 - s.lw / 2, 12, W - rail - s.lw - 12), hy = (1 + sNode[1] / sNode[2]) * .5 * Hh, ly = clamp(Math.min(hy - .062 * Hh * s.size, py) - 44, 84, Hh - 52), first = s.lx < 0, nx = first ? lx : lerp(s.lx, lx, .16); let ny = first ? ly : lerp(s.ly, ly, .16);
    ny = Math.max(84, Math.min(ny, s.capT - 46 + Math.max(0, nx - s.capR - 12) * 3));
    if (Math.abs(nx - s.lx) > .4 || Math.abs(ny - s.ly) > .4) sayEl.style.transform = `translate3d(${Math.round(nx)}px,${Math.round(ny)}px,0)`; s.lx = nx; s.ly = ny;
  }
  return c < 4.5 && y > -1.1 && y < 1.1;
}
otterEl.addEventListener('pointerenter', e => { swim.hov = e.pointerType === 'mouse'; if (swim.hov && pet.mode === 0 && sayEl.hidden) { pet.shout = 1.6; say(LINES[pet.n++ % LINES.length]); poke(); } });
otterEl.addEventListener('pointerleave', () => { swim.hov = false; });
const more = $('#more'), crew = $('#crew'), CREW = 65, FULL_CREW = 100;
const rally = () => { if (Math.abs(c - 2) < .45 && !still.matches) $('.crew').hidden = false; };
stage.addEventListener('pointerdown', e => { if (e.target === cv) rally(); });
more.addEventListener('click', () => {
  if (fish.length >= FULL_CREW) { fish.length = CREW; more.textContent = 'Spin up 5 more'; crew.textContent = 'Back to 65.'; return; }
  for (let i = 0; i < 5; i++) fish.push(newFish(fish.length, i % 2 ? A * 1.5 : -A * 1.5));
  const full = fish.length >= FULL_CREW; more.textContent = full ? 'Send them home' : 'Spin up 5 more'; crew.textContent = full ? 'Too many helpers tbf.' : fish.length + ' fish. Let’s gooooo.';
});

const GLYPH = { a: '00 26 40|12 32', b: '00 06 36 45 44 33 03|33 42 41 30 00', c: '45 36 16 05 01 10 30 41', d: '00 06 26 44 42 20 00', e: '40 00 06 46|03 33', f: '00 06 46|03 33', g: '45 36 16 05 01 10 30 41 43 23', h: '00 06|40 46|03 43', i: '20 26|10 30|16 36', j: '46 41 30 10 01', k: '00 06|46 03 40', l: '06 00 40', m: '00 06 23 46 40', n: '00 06 40 46', o: '01 05 16 36 45 41 30 10 01', p: '00 06 36 45 44 33 03', q: '01 05 16 36 45 41 30 10 01|22 40', r: '00 06 36 45 44 33 03|23 40', s: '45 36 16 05 04 13 33 42 41 30 10 01', t: '06 46|26 20', u: '06 01 10 30 41 46', v: '06 20 46', w: '06 10 23 30 46', x: '00 46|06 40', y: '06 23 46|23 20', z: '06 46 00 40', 0: '01 05 16 36 45 41 30 10 01', 1: '15 26 20|10 30', 2: '05 16 36 45 44 00 40', 3: '05 16 36 45 44 33 13|33 42 41 30 10 01', 4: '30 36 02 42', 5: '46 06 03 33 42 41 30 10 01', 6: '45 36 16 05 01 10 30 41 42 33 03', 7: '06 46 10', 8: '13 04 05 16 36 45 44 33 13 02 01 10 30 41 42 33', 9: '01 10 30 41 45 36 16 05 04 13 43' };
const decked = matchMedia('(min-width:1081px) and (min-height:561px)');
const spell = { text: '', left: 0, on: 0, met: false };
function lineUp(text, secs) {
  spell.text = text; spell.left = secs; const segs = []; let total = 0; const chars = [...text], side = decked.matches, room_ = side ? [A * .16, A * (1 - 2 * rail / W) - .42] : A > .9 ? [-A + (capLeft + 470) / W * 2 * A, A * (1 - 2 * rail / W) - .10] : [-A * .86, A * .74], cell = 5.3, wide_ = chars.length * cell - 1.3;
  const s = Math.min((room_[1] - room_[0]) / wide_, (side ? .34 : A > .9 ? .74 : .30) / 6), x0 = (room_[0] + room_[1]) / 2 - wide_ * s / 2, y0 = (side ? .50 : A > .9 ? -.42 : .74) - 3 * s;
  chars.forEach((ch, i) => (GLYPH[ch] || '').split('|').forEach(str => { const p = str.split(' ').map(k => [x0 + (i * cell + +k[0]) * s, y0 + k[1] * s]); for (let j = 1; j < p.length; j++) { const dx = p[j][0] - p[j - 1][0], dy = p[j][1] - p[j - 1][1], l = Math.hypot(dx, dy); if (l > 0) { segs.push([p[j - 1], dx / l, dy / l, l, total]); total += l; } } }));
  if (!segs.length) return; const free = [...fish], n = fish.length; fish.forEach(f => f.sx = null);
  for (let i = 0, k = 0; i < n; i++) {
    const q = (i + .5) / n * total; while (k < segs.length - 1 && segs[k + 1][4] <= q) k++; const g = segs[k], x = g[0][0] + g[1] * (q - g[4]), y = g[0][1] + g[2] * (q - g[4]);
    let b = 0, bd = 1e9; for (let j = 0; j < free.length; j++) { const d = (free[j].x - x) ** 2 + (free[j].y - y) ** 2; if (d < bd) { bd = d; b = j; } }
    const f = free[b]; free[b] = free[free.length - 1]; free.pop(); f.sx = x; f.sy = y; f.sh = Math.atan2(g[2], g[1]); f.gap = total / n;
  }
}
function spellMove(dt) {
  const near = Math.abs(c - 2); if (near > .6) { spell.met = false; spell.left = 0; }
  if (A > .9 && near < .16 && !spell.met && dive < 0) { spell.met = true; lineUp('ncl1', 4); }
  if (spell.left > 0) spell.left -= dt; else spell.text = '';
  spell.on += ((spell.left > 0 ? 1 : 0) - spell.on) * (1 - Math.exp(-dt * (spell.left > 0 ? 5 : 3)));
}
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || Math.abs(c - 2) > .45 || boom >= 0 || still.matches || !/^[a-z0-9]$/i.test(e.key) || e.target.closest?.('input,textarea,select')) return;
  spell.met = true; lineUp(((spell.left > .4 && spell.typed ? spell.text : '') + e.key.toLowerCase()).slice(-5), 4); spell.typed = true; rally();
});

function step(dt) {
  time += dt * (1 - .65 * lull); ptr.idle += dt;
  ptr.on = lerp(ptr.on, ptr.idle < 1.6 ? 1 : 0, 1 - Math.exp(-dt * 4));
  const gust = tune.cur / .35 * (1 - .7 * lull), cam = at('cam', c), dz = at('dz', c), cx = at('cx', c);
  if (ptr.idle < .12 && !ptr.dry) splat(ptr.x, ptr.y, ptr.u * .95, ptr.v * .95, .17);
  flow(dt);

  const t1 = time * .75, t2 = time * 1.33, nx = NX, ny = NY, mx = nx - 1.001, my = ny - 1.001, gxS = .5 * nx / A, gxO = .5 * nx - .5, gyS = .5 * ny, gyO = .5 * ny - .5;
  const dcam = camPrev === null ? 0 : cam - camPrev; camPrev = cam;
  const lift = clamp(dcam / Math.max(dt, .004), -6, 6);
  const sub = Math.max(1, Math.ceil(dt / .009)), hs = dt / sub, lastN = ND - 1, A11 = A * 1.1;
  const aside = smooth(1.45, 1.92, c) * (1 - smooth(3.30, 3.85, c)), wider = smooth(2.35, 2.9, c);
  for (let fn = 0; fn < fronds.length; fn++) {
    const f = fronds[fn]; if (f.home === undefined) f.home = f.X;
    if (f.z < 3.2) { const side = f.home >= .05 * A ? 1 : -1, go = f.z < 1.2 ? 1 : f.z < 1.95 || side > 0 && f.home / f.z > .45 * A ? aside : aside * wider, off = side * Math.max(side * f.home, 1.06 * A * f.z + .16 * (f.r[1] - .3) + (A < .9 ? .36 * f.z * wider : 0)); f.X = lerp(f.home, off, go); }
    const z = Math.max(.35, f.z - dz), iz = 1 / z, { x, y, o, v, a, w, r } = f;
    const ph1 = t1 + f.X * .25, ph2 = t2 + f.X * .5;
    for (let i = 1; i < ND; i++) {
      const yi = y[i], sx = (f.X + x[i] + o[i] - cx) * iz, sy = (yi - cam) * iz;
      let u = (.085 * Math.sin(ph1 + yi * .55) + .045 * Math.sin(ph2 - yi * .9) + .035) * gust, uy = 0;
      if (sy > -1.15 && sy < 1.15 && sx > -A11 && sx < A11) {
        let px = sx * gxS + gxO, py = sy * gyS + gyO;
        if (px < 0) px = 0; else if (px > mx) px = mx;
        if (py < 0) py = 0; else if (py > my) py = my;
        const ix = px | 0, iy = py | 0, fa = px - ix, fb = py - iy, ia = 1 - fa, ib = 1 - fb, q = iy * nx + ix, q2 = q + nx;
        u += ((U[q] * ia + U[q + 1] * fa) * ib + (U[q2] * ia + U[q2 + 1] * fa) * fb) * 1.5;
        uy = ((V[q] * ia + V[q + 1] * fa) * ib + (V[q2] * ia + V[q2 + 1] * fa) * fb) * 1.5;
      }
      if (u > 1.6) u = 1.6; else if (u < -1.6) u = -1.6;
      push[i] = u;
      if (sy < -1.9 || sy > 1.9) continue;
      const s = (i & 1) ? 1 : -1, tx = x[i] + o[i] - x[i - 1] - o[i - 1], ty = yi - y[i - 1];
      let flat = 1 - ty / (Math.sqrt(tx * tx + ty * ty) + 1e-4); if (flat < 0) flat = 0; else if (flat > 1) flat = 1;
      const gX = s * (.95 - flat * .4) + (u - v[i] * .3) * 2.6 + tx * 2, gY = .42 + (r[i] - .5) * .7 - flat * 1.5 + uy * 1.8 - lift * .10;
      let d = Math.atan2(gY, gX) - a[i]; d -= Math.round(d * .15915494) * 6.2831853;
      w[i] += (d * 24 - w[i] * 5) * dt; a[i] += w[i] * dt;
    }
    for (let q = 0; q < sub; q++) {
      for (let i = 1; i < ND; i++) v[i] += (260 * (o[i - 1] + (i < lastN ? o[i + 1] : o[i]) - 2 * o[i]) + 3.0 * (push[i] * 1.5 - v[i]) - 1.1 * o[i]) * hs;
      for (let i = 1; i < ND; i++) {
        o[i] += v[i] * hs; const far = o[i] - o[i - 1];
        if (far > .11) { o[i] = o[i - 1] + .11; v[i] *= .6; } else if (far < -.11) { o[i] = o[i - 1] - .11; v[i] *= .6; }
      }
    }
  }
  const dtA = dt / A;
  for (let i = 0; i < NM; i++) {
    const m = motes[i], X = m.x * A;
    let px = X * gxS + gxO, py = m.y * gyS + gyO;
    if (px < 0) px = 0; else if (px > mx) px = mx;
    if (py < 0) py = 0; else if (py > my) py = my;
    const ix = px | 0, iy = py | 0, fa = px - ix, fb = py - iy, ia = 1 - fa, ib = 1 - fb, q = iy * nx + ix, q2 = q + nx;
    const u = (U[q] * ia + U[q + 1] * fa) * ib + (U[q2] * ia + U[q2 + 1] * fa) * fb;
    const v = (V[q] * ia + V[q + 1] * fa) * ib + (V[q2] * ia + V[q2 + 1] * fa) * fb;
    const mxz = X * m.z, myz = m.y * m.z + cam;
    const sw = (.085 * Math.sin(t1 + myz * .55 + mxz * .25) + .045 * Math.sin(t2 - myz * .9 + mxz * .5) + .035) * gust;
    m.u = u + sw * .9 * m.iz; m.v = v + .012 - lift * m.iz;
    m.x += m.u * dtA; m.y += m.v * dt;
    if (m.x > 1.06) m.x -= 2.12; else if (m.x < -1.06) m.x += 2.12;
    if (m.y > 1.06) m.y -= 2.12; else if (m.y < -1.06) m.y += 2.12;
  }
  const nf = fish.length, here = 1 - smooth(.42, .85, Math.abs(c - 2)), auto = ptr.idle > 2.5;
  const fx = here > .01 ? (auto ? decked.matches ? A * (.46 + .08 * Math.sin(time * .42)) : A * .42 * Math.sin(time * .42) : clamp(ptr.x, -A * .85, A * .8)) : (c < 2 ? -A * 2.6 : A * 2.6), fy = auto ? (decked.matches ? .48 + .06 * Math.sin(time * .67) : .12 + .26 * Math.sin(time * .67)) : clamp(ptr.y, -.8, .85), wide = Math.min(.78, A * .62);
  const fTurn = 1 - Math.exp(-dt * 6);
  for (let i = 0; i < nf; i++) {
    const f = fish[i], g = f.a + time * .35, tx = fx + Math.cos(g) * f.r * wide, ty = fy + Math.sin(g) * f.r * wide * .55 + .05 * Math.sin(time * 1.3 + f.a);
    let px = f.x * gxS + gxO, py = f.y * gyS + gyO;
    if (px < 0) px = 0; else if (px > mx) px = mx;
    if (py < 0) py = 0; else if (py > my) py = my;
    const ix = px | 0, iy = py | 0, fa = px - ix, fb = py - iy, ia = 1 - fa, ib = 1 - fb, q = iy * nx + ix, q2 = q + nx;
    const su = (U[q] * ia + U[q + 1] * fa) * ib + (U[q2] * ia + U[q2 + 1] * fa) * fb;
    const sv = (V[q] * ia + V[q + 1] * fa) * ib + (V[q2] * ia + V[q2 + 1] * fa) * fb;
    if (spell.on > .02 && f.sx != null) { const w = spell.on, k = f.k * (1 - w) + 15 * w, e = 2.3 + 5.4 * w, sw = .006 * Math.sin(time * 2.1 + f.a); f.u += ((lerp(tx, f.sx, w) - f.x) * k - f.u * e + su * (1.4 - 1.1 * w)) * dt; f.v += ((lerp(ty, f.sy + sw, w) - f.y) * k - f.v * e + sv * (1.4 - 1.1 * w)) * dt; }
    else { f.u += ((tx - f.x) * f.k - f.u * 2.3 + su * 1.4) * dt; f.v += ((ty - f.y) * f.k - f.v * 2.3 + sv * 1.4) * dt; }
  }
  if (Math.abs(c - 2) < 1.25) {
    const sepK = 110 * dt * (1 - spell.on);
    for (let i = 0; i < nf; i++) {
      const p = fish[i];
      for (let j = i + 1; j < nf; j++) {
        const q = fish[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
        if (d < .014 && d > 1e-7) {
          const k = (.014 - d) * sepK / Math.sqrt(d);
          p.u += dx * k; p.v += dy * k; q.u -= dx * k; q.v -= dy * k;
        }
      }
    }
  }
  for (let i = 0; i < nf; i++) {
    const f = fish[i]; f.x += f.u * dt; f.y += f.v * dt;
    const still_ = spell.on > .5 && f.sx != null && Math.hypot(f.sx - f.x, f.sy - f.y) < .14;
    if (still_ || f.u * f.u + f.v * f.v > .0004) {
      let d = (still_ ? f.sh : Math.atan2(f.v * .75, f.u)) - f.h; d -= Math.round(d * .15915494) * 6.2831853; f.h += d * fTurn;
    }
  }
  if (grow < 1) grow = Math.min(1, grow + dt / 2.6);
}

function fill() {
  const cam = at('cam', c), dz = at('dz', c), cx = at('cx', c), grown = grow >= 1, lastN = ND - 1, A135 = A * 1.35;
  let nb = 0, nd = 0, bo = 0, do_ = 0;
  if (Math.abs(c - 2) < 1) {
    const S = Math.min(1, .55 + A * .3), nf = fish.length;
    for (let i = 0; i < nf && nb < MAXB; i++) {
      const f = fish[i], z = f.z, ch = Math.cos(f.h), slz = S * f.l * z;
      bData[bo++] = f.x * z + cx + ch * .06 * z; bData[bo++] = f.y * z + cam; bData[bo++] = z + dz; bData[bo++] = f.h + Math.PI;
      const fit = f.sx != null ? lerp(1, clamp(f.gap * 1.12 / (.150 * S * f.l), .4, 1.3), spell.on) : 1; bData[bo++] = .150 * slz * fit; bData[bo++] = .023 * slz * (ch < 0 ? -1 : 1) * lerp(1, 1.25, spell.on); bData[bo++] = 0; bData[bo++] = f.ph; bData[bo++] = 2; bData[bo++] = Math.min(1.1, .30 + .85 * Math.sqrt(f.u * f.u + f.v * f.v)) + spell.on * .9;
      nb++;
    }
  }
  for (let n = 0; n < fronds.length; n++) {
    const f = fronds[n], g = grown ? f.len : smooth(0, 1, clamp(grow * 1.6 - f.delay, 0, 1)) * f.len;
    const z = f.z - dz, zOk = z >= .32, iz = 1 / (z > .3 ? z : .3), xLim = A135 + .85 * iz;
    const fx = f.x, fy = f.y, fo = f.o, fa = f.a, frA = f.r, fw = f.w, stepQ = f.len / lastN, invLen = 1 / f.len, baseW = f.big ? .024 : .015;
    let lx = f.X, ly = 0;
    if (!grown && cam < 3.2) {
      const hs = f.hold, hy = .10 * Math.min(1, g);
      for (let i = 0; i < hs.length && nb < MAXB; i++) {
        const h = hs[i];
        bData[bo++] = f.X; bData[bo++] = hy; bData[bo++] = f.z - .004; bData[bo++] = h[0]; bData[bo++] = h[1];
        bData[bo++] = h[2]; bData[bo++] = h[3]; bData[bo++] = h[4]; bData[bo++] = 1; bData[bo++] = 1; nb++;
      }
    }
    const baseO = n * ND * 8;
    for (let i = 0; i < ND; i++) {
      const q = i * stepQ, on = grown ? 1 : clamp((g - q) * 2, 0, 1), X = on > 0 ? f.X + fx[i] + fo[i] : lx, Y = on > 0 ? fy[i] : ly;
      const j = i < lastN ? i + 1 : lastN, p = i > 0 ? i - 1 : 0;
      const tx = fx[j] + fo[j] - fx[p] - fo[p], ty = fy[j] - fy[p], invL = 1 / (Math.sqrt(tx * tx + ty * ty) || 1);
      const wd = baseW * (on > 0 ? 1 : 0) * (1 - .45 * q * invLen), nx_ = ty * invL * wd, ny_ = tx * invL * wd, o = baseO + i * 8;
      sData[o] = X - nx_; sData[o + 1] = Y + ny_; sData[o + 2] = f.z; sData[o + 3] = -1;
      sData[o + 4] = X + nx_; sData[o + 5] = Y - ny_; sData[o + 6] = f.z; sData[o + 7] = 1;
      lx = X; ly = Y;
      if (i < 3 || on <= 0 || !zOk) continue;
      const sy = (Y - cam) * iz;
      if (sy < -1.9 || sy > 1.9) continue;
      const sx = (X - cx) * iz;
      if (sx < -xLim || sx > xLim) continue;
      const a = fa[i], r = frA[i], ca = Math.cos(a), sa = Math.sin(a), s = ca >= 0 ? 1 : -1;
      const L = (.40 + r * .26) * on * (.55 + .45 * (q < 1 ? q : 1)), fr = .020 + r * .008;
      const ox = ca * .035, oy = sa * .035, zz = f.z - .002 + (i & 1) * .004;
      if (nd < MAXD) {
        dData[do_++] = X + ox; dData[do_++] = Y + oy; dData[do_++] = zz - .003; dData[do_++] = fr * 1.55 * on;
        dData[do_++] = fr * on; dData[do_++] = a; dData[do_++] = 0; dData[do_++] = r; nd++;
      }
      if (nb < MAXB) {
        let bw = fw[i] * .12; if (bw > .7) bw = .7; else if (bw < -.7) bw = -.7;
        bData[bo++] = X + ox * 1.7; bData[bo++] = Y + oy * 1.7; bData[bo++] = zz; bData[bo++] = a;
        bData[bo++] = L; bData[bo++] = .050 + r * .018; bData[bo++] = -s * (.55 + r * .5) + bw; bData[bo++] = r; bData[bo++] = 0; bData[bo++] = .8 + r * .45; nb++;
      }
    }
  }
  for (let i = 0, mo = 0; i < NM; i++) {
    const m = motes[i], sp = Math.sqrt(m.u * m.u + m.v * m.v), boost = sp * .32;
    mData[mo++] = m.x * A; mData[mo++] = m.y; mData[mo++] = m.u * .035; mData[mo++] = m.v * .035;
    mData[mo++] = m.rad; mData[mo++] = m.base * (i & 1 ? 1 - lull : 1) + (boost < .5 ? boost : .5);
  }
  if (nb > 0) { gl.bindBuffer(gl.ARRAY_BUFFER, bBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, bData, 0, bo); }
  if (nd > 0) { gl.bindBuffer(gl.ARRAY_BUFFER, dBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, dData, 0, do_); }
  gl.bindBuffer(gl.ARRAY_BUFFER, sBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, sData, 0, fronds.length * ND * 8);
  gl.bindBuffer(gl.ARRAY_BUFFER, mBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, mData, 0, NM * 6);
  nbCount = nb; ndCount = nd;
}

function use(p) {
  gl.useProgram(p.p); const u = p.u;
  if (u.uCam) gl.uniform4f(u.uCam, at('cx', c), at('cam', c), at('dz', c), A);
  if (u.uT) gl.uniform1f(u.uT, time); if (u.uD) gl.uniform1f(u.uD, at('d', c) / 30); if (u.uH) gl.uniform1f(u.uH, H - at('cam', c));
  if (u.uSun) gl.uniform2f(u.uSun, sunX, sunY); if (u.uN) gl.uniform1f(u.uN, night); if (u.uL) gl.uniform3f(u.uL, sunR, moon, lit + (moon ? .05 * Math.sin(time * .23) : 0));
  return u;
}
function drawCard(tex, box, z, mode, turn = 0) {
  const u = use(card); gl.uniform1f(u.uRot, turn); gl.uniform4f(u.uBox, box[0], box[1], box[2], box[3]); gl.uniform1f(u.uZ, z); gl.uniform4f(u.uMode, mode[0], mode[1], mode[2], mode[3]); gl.uniform1i(u.uS, 0);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.bindVertexArray(none); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}
const wBox = [0, 0, 0, 0], wMode = [0, 0, 0, 0], brBox = [0, 0, 0, 0], brMode = [1, 0, 0, .85], skBox = [0, 0, 0, 0], skMode = [2, 0, 0, 1];
function wordBox(o, i) {
  const m = capLeft, usable = W - rail - m * 2; let w = usable * (o.tall ? (i === 4 ? .5 + .12 / A : 1) : o.w);
  const low = Hh < 560; w = Math.min(w, Hh * (low ? (i === 4 ? .21 : .30) : .52) / o.k); const full = w / (1 - o.pad * 2), left = m - full * o.pad, h = full * o.k, y = (low ? (i === 4 ? .46 : .30) : o.tall ? o.ty : o.y) - (c - i) * 2.3;
  const x0 = (left / W * 2 - 1) * A, hh = h / Hh; wBox[0] = x0; wBox[1] = y - hh; wBox[2] = x0 + full / W * 2 * A; wBox[3] = y + hh; return wBox;
}

const WL = 9, WN = 60, WR = 32;
const WP = {
  a: [0, .03, .08, .15, .24, .34, .46, .58, .70, .80, .89, .955],
  t: [.009, .021, .032, .043, .064, .083, .084, .070, .049, .031, .020, .013],
  b: [.014, .044, .074, .100, .116, .116, .097, .070, .044, .027, .018, .012],
  s: [.014, .040, .060, .076, .092, .099, .090, .067, .040, .021, .011, .007],
};
const wprof = (k, a) => { let j = 0; while (j < WP.a.length - 2 && WP.a[j + 1] < a) j++; const f = clamp((a - WP.a[j]) / (WP.a[j + 1] - WP.a[j]), 0, 1), p = WP[k], m = i => (p[Math.min(p.length - 1, i + 1)] - p[Math.max(0, i - 1)]) / (WP.a[Math.min(p.length - 1, i + 1)] - WP.a[Math.max(0, i - 1)]), h = WP.a[j + 1] - WP.a[j], f2 = f * f, f3 = f2 * f; return (2 * f3 - 3 * f2 + 1) * p[j] + (f3 - 2 * f2 + f) * h * m(j) + (3 * f2 - 2 * f3) * p[j + 1] + (f3 - f2) * h * m(j + 1); };
const hump = program(LIB + `
layout(location=0) in vec4 q; layout(location=1) in vec4 m; uniform vec4 uW,uX; out vec3 vq,vn,vp; out vec2 vk;
vec3 way(float u){return vec3(uW.y*u,uX.x+.26*sin(u*.40+uW.w),uX.y+.42*sin(u*.27+uW.w*1.7));}
vec3 mid(float a){vec3 p=way(uW.x-a*uX.z); float k=max(0.,a-.12); p.y+=uX.z*.125*k*k*1.6*sin(uX.w-a*3.3)-uX.z*.004*sin(uX.w+.6); return p;}
void main(){
  float a=q.w<.5?q.x:q.w<2.5?.315:q.w<4.5?.958:.665; vec3 C=mid(a),T=normalize(mid(a-.012)-mid(a+.012));
  float r=uW.z*(1.-1.9*smoothstep(.42,.95,a)); vec3 U=vec3(0.,cos(r),sin(r)); U=normalize(U-T*dot(U,T)); vec3 Z=cross(T,U),p,n; float L=uX.z;
  if(q.w<.5){ p=C+(U*q.y+Z*q.z)*L; n=normalize(T*-m.x+U*m.y+Z*m.z); }
  else if(q.w<2.5){
    float g=q.w<1.5?1.:-1.,t=q.x,f=1.28+.20*sin(uX.w*.5+g*.5),w=.034*pow(1.-t,.45)*(.75+.5*smoothstep(0.,.25,t))*(1.+.10*sin(t*34.)*step(0.,q.y));
    vec3 D=normalize(Z*g*cos(f)-U*sin(f)-T*(.80+.16*sin(uX.w*.5-.8))),E=normalize(T-D*dot(T,D)),N=cross(D,E);
    p=C+(U*-.050+Z*g*.078)*L+(D*t*.29-T*t*t*.070+U*t*t*.03+E*q.y*w+N*q.z*.010*(1.-t))*L; n=normalize(N*q.z+E*q.y*.4);
  }else if(q.w<4.5){
    float g=q.w<3.5?1.:-1.,t=q.x,w=.050*pow(1.-t,.70)*(1.-.35*smoothstep(.25,0.,t)); vec3 F=normalize(T+U*.30*cos(uX.w-3.3));
    vec3 up=normalize(U-F*dot(U,F)); p=C+(Z*g*(t*.150+.002)-F*(t*t*.060+t*.012+.004)+F*q.y*w+up*q.z*.006*(1.-t)-up*t*t*.016)*L; n=normalize(up*q.z+F*q.y*.3);
  }else{ p=C+(U*(.058+q.x*.030)-T*(q.x*.040)+T*q.y*.052*(1.-q.x*.8)+Z*q.z*.004)*L; n=normalize(U+Z*q.z*.3); }
  float z=p.z-uCam.z; z=max(z,z*.28+.66); vec2 s=(p.xy-uCam.xy)/z; vp=vec3(s,z); vn=vec3(n.xy,-n.z); vq=vec3(q.xyz); vk=vec2(q.w,m.w);
  gl_Position=vec4(s.x/uCam.w,s.y,z*.2-1.,1.);
}`, LIB + TINT + `
in vec3 vq,vn,vp; in vec2 vk; uniform vec4 uE; out vec4 o;
void main(){
  if(vp.y>ew(vp.x)) discard;
  float A=amb(vp.xy),L=.78*A+.12,b=.15; vec3 n=normalize(vn); vec2 s=uSun-vp.xy; vec3 l=normalize(vec3(s/max(length(s),.01),.40)); float eye=0.,gr=0.,io=0.,iv=0.,bio=0.;
  if(vk.x<.5){
    float a=vq.x,g=abs(vk.y),n1=noise(vec2(a*26.,vk.y*5.)),n2=noise(vec2(a*90.,vk.y*16.));
    float lip=.55-.17*smoothstep(.02,.20,a)-.10*smoothstep(.17,.235,a), jaw=smoothstep(.245,.225,a);
    float pale=smoothstep(.10,-.10,g-mix(.36-.22*smoothstep(.42,.74,a),lip,jaw)+(n1-.5)*.20*(1.-jaw*.7));
    float mask=smoothstep(.015,.05,a)*smoothstep(.60,.46,a)*smoothstep(.05,-.05,g-mix(.40-.14*smoothstep(.3,.58,a),lip-.03,jaw));
    gr=sin(g*3.14159*43.); float cut=smoothstep(.15,.95,gr)*mask;
    b=mix(.13+.07*n1+.05*n2,1.02-.14*n1,pale); b*=1.-.74*cut; bio=cut*(.35+.65*pow(.5+.5*sin(a*34.+uT*1.5+g*3.),3.))+.55*smoothstep(.80,.93,n2)*(1.-pale);
    n=normalize(n+vec3(0.,cos(g*3.14159*43.)*.55*mask*sign(n.y+.2),0.));
    b*=1.-.85*jaw*smoothstep(.030,.0,abs(g-lip))*smoothstep(.0,.03,a);
    if(a<.21&&g>lip+.05){vec2 k=vec2(a*62.,vk.y*11.),i=floor(k),f=k-i-.5; float h=hash(i+3.); if(h>.45) b+=.16*smoothstep(.30,.05,length(f))-.05*smoothstep(.45,.30,length(f));}
    vec2 e=vec2(a-.226,vq.y+.026)/vec2(.0200,.0128); float d=length(e); float lid=smoothstep(1.25,1.05,d);
    b=mix(b,.62,smoothstep(2.5,1.4,d)*.75); if(d<1.3){float op=step(abs(e.y),(1.-e.x*e.x*.72)*uE.z); vec2 k=e-uE.xy*vec2(.34,.26); float pu=length(k*vec2(1.,1.18)); float iris=mix(.0,.58-.30*noise(vec2(atan(k.y,k.x)*6.,pu*5.)),smoothstep(.36,.41,pu)); iris=mix(iris,.06,smoothstep(.66,.78,pu)); b=mix(b*.4,iris,op*lid); io=op*lid; iv=iris; eye=op*smoothstep(.13,.08,length(k-vec2(uE.w*-.15,.20)));}
  }else if(vk.x<2.5) b=mix(.62,.16,smoothstep(-.1,.5,n.y))*(.85+.3*noise(vec2(vq.x*20.,vq.y*4.)));
  else if(vk.x<4.5) b=.14+.34*smoothstep(.1,-.5,n.y)*noise(vec2(vq.x*9.,vq.y*3.));
  float d=dot(n,l),li=.5+.5*d,rim=pow(1.-min(abs(n.z),1.),2.2);
  float own=.018+L*b*(.40+.95*li*li+.34*smoothstep(.45,.9,b)*(1.-li))+max(0.,b-.32)*(.10+.34*A)+rim*A*(.05+.30*smoothstep(-.1,.8,d));
  if(n.y>0.) own+=caust(vp.xy*vp.z*1.15+vec2(uCam.x,uCam.y))*n.y*A*.34;
  if(uN>0.) own+=uN*(glow(vp.xy)*(.10+.75*rim+.35*b)+.03*b+.10*rim+.62*bio);
  own=mix(own,A*.92+.01,1.-exp(-max(vp.z-.55,0.)*.25)); own=mix(own,iv*1.05+.015,io*.85); own=mix(own,.98,eye);
  o=vec4(own,0,0,1);
}`);
let wCount = 0;
const wVao = vao(() => {
  const v = [], x = [], pt = (a, th) => { const up = -Math.cos(th), y = up > 0 ? wprof('t', a) * up : wprof('b', a) * up, w = wprof('s', a) * Math.sin(th); return [a, y, Math.sign(w) * Math.pow(Math.abs(w) / (wprof('s', a) || 1), .9) * wprof('s', a)]; };
  const net = (base, rows, cols) => { for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const o = base + i * (cols + 1) + j, p = o + cols + 1; x.push(o, p, o + 1, o + 1, p, p + 1); } };
  for (let i = 0; i <= WN; i++) for (let j = 0; j <= WR; j++) {
    const a = Math.pow(i / WN, 1.25) * .955, th = (j / WR * 2 - 1) * Math.PI, e = .004, p = pt(a, th), A1 = pt(Math.min(.955, a + e), th), A0 = pt(Math.max(0, a - e), th), B1 = pt(a, th + .05), B0 = pt(a, th - .05);
    const u = A1.map((k, i) => k - A0[i]), w = B1.map((k, i) => k - B0[i]); let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; const l = Math.hypot(...n) || 1, s = n[1] * p[1] + n[2] * p[2] < 0 ? -1 : 1; n = n.map(k => k / l * s);
    v.push(p[0], p[1], p[2], 0, n[0], n[1], n[2], th / Math.PI);
  }
  net(0, WN, WR);
  for (const kind of [1, 2, 3, 4, 5]) for (const f of [1, -1]) { const base = v.length / 8, R = 16, C = 4; for (let i = 0; i <= R; i++) for (let j = 0; j <= C; j++) { const y = j / C * 2 - 1; v.push(i / R, y, f * Math.sqrt(Math.max(0, 1 - y * y)), kind, 0, 0, 0, 0); } net(base, R, C); }
  buf(new Float32Array(v), gl.STATIC_DRAW); attr(0, 4, 8, 0, 0); attr(1, 4, 8, 4, 0); wCount = x.length;
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(x), gl.STATIC_DRAW);
});
const whale = { u: 1e3, dir: -1, y: 4.02, z: 2.2, v: .8, ph: 0, seed: .4, rest: 0, n: 0, lx: 0, ly: 0, blink: 3, sing: 0, sung: false, cue: false };
const wWay = u => [whale.dir * u, whale.y + .26 * Math.sin(u * .40 + whale.seed), whale.z + .42 * Math.sin(u * .27 + whale.seed * 1.7)];
const wSpot = a => { const p = wWay(whale.u - a * WL), k = Math.max(0, a - .12), z = p[2] - at('dz', c); return [(p[0] - at('cx', c)) / z, (p[1] + WL * .125 * k * k * 1.6 * Math.sin(whale.ph - a * 3.3) - at('cam', c)) / z, z]; };
const wEdge = () => (A + .12) * (whale.z + .5);
function call(far) {
  const w = whale; w.n++; w.dir = w.n % 2 ? -1 : 1; w.z = far ? 3.4 : w.n % 3 === 2 ? 1.9 : 2.2; w.y = far ? 4.3 : 4.02; if (A < .9) { w.z = 3.1; w.y = 4.36; } w.seed = w.n * 1.9 + .2; w.u = -wEdge(); w.rest = 0; w.sung = false;
}
function whaleMove(dt) {
  const w = whale, seen = c > 1.45 && c < 4.8;
  if (c > 2.32 && !w.cue && seen) { w.cue = true; if (dive >= 0) { w.n = 1; call(false); w.u = 1.2; } }
  if (c < 1.45) { w.cue = false; w.u = 1e3; if (w.n < 3) w.n = 0; return; }
  if (w.u > wEdge() + WL) { if (Math.abs(c - 3) < .12 && (w.rest += dt) > 13) { call(w.n % 3 === 2); w.rest = -30; } return; }
  const e = wSpot(.226), mid = Math.abs(e[0]) < A * .55 && ptr.idle < 2.5, d = Math.hypot(ptr.x - e[0], ptr.y - e[1]) || 1, idle = ptr.idle > 6;
  w.v += ((mid && d < .8 ? .22 : w.u < 0 ? 1 : .60) - w.v) * (1 - Math.exp(-dt * 1.1)); w.u += w.v * dt; w.ph += dt * (.75 + w.v * .75);
  const k = 1 - Math.exp(-dt * 7); w.lx += (((idle ? 0 : (ptr.x - e[0]) / Math.max(d, .35)) * -w.dir) - w.lx) * k; w.ly += ((idle ? 0 : (ptr.y - e[1]) / Math.max(d, .35)) - w.ly) * k;
  w.blink -= dt; if (w.blink < -.22) w.blink = 3 + Math.random() * 4;
  if (!w.sung && Math.abs(e[0] - (pane[0] + pane[1]) / W * A + A) < .25 && Math.abs(c - 3) < .3) sing();
  if (w.sing > 0) { w.sing -= dt; const g = Math.sin(Math.min(1, w.sing / 2.6) * Math.PI) * 26 * dt; for (let i = 1; i < NR - 1; i++) rv[i] += g * 38 * Math.sin(time * 38.7 + i * .42) * .5; ribActive = true; }
  for (const a of [.02, .16, .34, .55, .95]) { const p = wSpot(a); if (Math.abs(p[0]) < A * 1.1 && Math.abs(p[1]) < 1.1) splat(p[0], p[1], w.dir * w.v / p[2] * 1.5, a > .9 ? .35 * Math.cos(w.ph - 3.2) : .10 * (a < .1 ? 1 : 0), (a > .9 ? .16 : .26) * 2.35 / p[2]); }
}
function sing() {
  whale.sung = true; whale.sing = 2.6; if (!sound || !ac) return; const t = ac.currentTime;
  for (const [f, g, o] of [[1, .16, 0], [1.5, .06, .12], [2.02, .035, .2]]) {
    const s = ac.createOscillator(), e = ac.createGain(); s.type = 'sine'; s.frequency.setValueAtTime(92 * f, t + o); s.frequency.exponentialRampToValueAtTime(148 * f, t + o + .9); s.frequency.exponentialRampToValueAtTime(118 * f, t + o + 1.7); s.frequency.exponentialRampToValueAtTime(62 * f, t + o + 3.1);
    e.gain.setValueAtTime(0, t + o); e.gain.linearRampToValueAtTime(g, t + o + .5); e.gain.setValueAtTime(g, t + o + 1.8); e.gain.linearRampToValueAtTime(0, t + o + 3.2); s.connect(e); e.connect(bus); s.start(t + o); s.stop(t + o + 3.3);
  }
}
function whaleDraw() {
  const w = whale; if (still.matches) Object.assign(w, { u: 2.35, dir: -1, y: A < .9 ? 4.36 : 4.02, z: A < .9 ? 3.1 : 2.2, seed: 2.1, ph: 1, blink: 1 });
  if (c < 1.45 || c > 3.95 || w.u > wEdge() + WL) return;
  const u = use(hump); gl.uniform4f(u.uW, w.u, w.dir, .34, w.seed); gl.uniform4f(u.uX, w.y, w.z, WL, w.ph); gl.uniform4f(u.uE, w.lx, w.ly, w.blink < 0 ? .06 : .95, w.dir);
  gl.bindVertexArray(wVao); gl.drawElements(gl.TRIANGLES, wCount, gl.UNSIGNED_SHORT, 0);
}
stage.addEventListener('pointerdown', e => { if (e.target !== cv || c < 1.5) return; for (let a = 0; a < .9; a += .06) { const p = wSpot(a); if (Math.hypot(ptr.x - p[0], ptr.y - p[1]) < .11 * WL / p[2]) { sing(); whale.blink = 0; return; } } });

const half = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
const drift = program(FULL, LIB + `
uniform sampler2D uV; uniform vec4 uP,uK,uO; uniform vec3 uW; in vec2 uv; out vec4 o;
float crisp(vec2 u){
  vec2 z=vec2(textureSize(uG,0)),s=u*z,t=floor(s-.5)+.5,f=s-t,a=f*(-.5+f*(1.-.5*f)),b=1.+f*f*(-2.5+1.5*f),c=f*(.5+f*(2.-1.5*f)),d=f*f*(-.5+.5*f),m=b+c,k=(t+c/m)/z,l=(t-1.)/z,r=(t+2.)/z;
  return (texture(uG,k).r*m.x*m.y+texture(uG,vec2(l.x,k.y)).r*a.x*m.y+texture(uG,vec2(r.x,k.y)).r*d.x*m.y+texture(uG,vec2(k.x,l.y)).r*m.x*a.y+texture(uG,vec2(k.x,r.y)).r*m.x*d.y)/(m.x*m.y+(a.x+d.x)*m.y+m.x*(a.y+d.y));
}
void main(){
  vec2 p=(uv*2.-1.)*vec2(uCam.w,1.), h=uK.yz, v=texture(uV,uv).xy;
  float y=p.y*1.6+uCam.y, x=p.x*1.6;
  float sw=.085*sin(uT*.75+y*.55+x*.25)+.045*sin(uT*1.33-y*.9+x*.5)+.035;
  vec2 q=uv-(v+vec2(sw*.6,.012))*uK.x*vec2(.5/uCam.w,.5); q.y+=uK.w;
  float g=crisp(q);
  g=max(0.,g*exp(-uK.x*(.55+.35*g))-uK.x*.02);
  vec2 a=texture(uV,uv+vec2(h.x,0.)).xy-texture(uV,uv-vec2(h.x,0.)).xy, b=texture(uV,uv+vec2(0.,h.y)).xy-texture(uV,uv-vec2(0.,h.y)).xy;
  float s=length(vec2(a.x-b.y,a.y+b.x)), w=ew(p.x);
  float n=noise(vec2(x,y)*3.4+uT*.15), f=hash(gl_FragCoord.xy+floor(uT*24.)), k=(.04+pow(1.-abs(2.*noise(vec2(x,y)*8.-uT*.2+n*3.)-1.),7.))*smoothstep(.2,.7,n)*(.3+1.6*f*f);
  g+=uK.x*k*(3.*smoothstep(.03,.5,s)+uW.y+2.2*smoothstep(.52,.85,noise(vec2(x*.9-uT*.09,y*.9+uT*.05)+20.)));
  g+=uK.x*(.4+f)*1.6*exp(-pow((p.y-w+.02)*34.,2.))*smoothstep(.45,.8,noise(vec2(p.x*5.-uT*.35,uT*.3)));
  vec2 l=uP.zw-uP.xy, m=p-uP.xy; float d=length(m-l*clamp(dot(m,l)/max(dot(l,l),1e-6),0.,1.));
  g=max(g,uW.x*(exp(-d*d*1700.)*(.85+.65*f)+.22*exp(-d*d*130.)*(.4+n)));
  g=max(g,uW.z*exp(-dot(m-l,m-l)*70.)*(.45+.9*f));
  vec2 b0=(p-uO.xy)/vec2(uO.z,.13); g+=uK.x*uO.w*(.5+f)*smoothstep(.55,1.,length(b0))*exp(-pow((length(b0)-1.)*3.,2.));
  o=vec4(p.y>w?0.:min(g,1.6),0,0,1);
}`);
const trail = program(BLADE_VS, `#version 300 es
precision highp float; in vec2 vq; in vec4 vi; out vec4 o;
void main(){o=vec4((vi.z>1.15?.16:vi.z)*(.55+.45*smoothstep(.1,.8,vq.x)),0,0,1);}`);
const spark = program(LIB + `
layout(location=0) in vec2 q; layout(location=1) in vec4 a; out vec2 vq; out float vl;
void main(){
  float g=glow(a.xy), h=a.w, w=.5+.5*sin(uT*(1.5+h*9.)+h*97.);
  vl=uN*(smoothstep(h*.45,h*.45+.30,g)*(.35+.65*w*w)+.12*w*w*step(.75,h));
  float r=(.0032+.0066*h*h*h)*(.7+.6*min(g,1.))*1.3/sqrt(a.z); vq=q;
  gl_Position=vl<.02||a.y>ew(a.x)?vec4(2.,2.,2.,1.):vec4((a.x+q.x*r)/uCam.w,a.y+q.y*r,a.z*.2-1.,1.);
}`, `#version 300 es
precision highp float; in vec2 vq; in float vl; out vec4 o;
void main(){float a=max(0.,1.-dot(vq,vq)); o=vec4(a*(.35+.65*a)*vl,0,0,0);}`);
for (const p of [water, blade, bladeClip, stem, stemClip, disc, discClip, mote, moteClip, drift, spark, fur, hump]) { gl.useProgram(p.p); gl.uniform1i(p.u.uG, 3); }
gl.useProgram(drift.p); gl.uniform1i(drift.u.uV, 1);

const NP = 1600, plankton = new Float32Array(NP * 4), pkBuf = buf(plankton.byteLength), glows = [texture(gl.LINEAR), texture(gl.LINEAR)], glowFbo = [gl.createFramebuffer(), gl.createFramebuffer()];
const pkVao = vao(() => {
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf); attr(0, 2, 2, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, pkBuf); attr(1, 4, 4, 0, 1);
});
const sunEl = $('#sun');
let night = 0, dark = 0, lit = 0, dusk = false, dusked = false, sunX = 0, sunY = 0, sunR = .265, moon = 0, glowW = 2, glowH = 270, glowI = 0, glowAt = 0, glowCam = 0, glowOld = true, px0 = 0, py0 = 0, plop = 0, drifting = false, sunAt = [0, 0, 0];
function brew() {
  glowW = Math.max(64, Math.round(glowH * A)); glowOld = true;
  for (let i = 0; i < 2; i++) {
    gl.bindTexture(gl.TEXTURE_2D, glows[i]);
    if (half) gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, glowW, glowH, 0, gl.RED, gl.HALF_FLOAT, null); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, glowW, glowH, 0, gl.RED, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, glowFbo[i]); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, glows[i], 0);
  }
  for (let i = 0; i < NP; i++) { plankton[i * 4] = (Math.random() * 2.12 - 1.06) * A; plankton[i * 4 + 1] = Math.random() * 2.12 - 1.06; plankton[i * 4 + 2] = .75 + Math.pow(Math.random(), 1.8) * 2.2; plankton[i * 4 + 3] = Math.random(); }
}
function waft(dt, rise) {
  const nx = NX, mx = NX - 1.001, my = NY - 1.001, gxS = .5 * nx / A, gxO = .5 * nx - .5, gyS = .5 * NY, gyO = .5 * NY - .5, t1 = time * .75, cam = at('cam', c), side = A * 1.06, gust = tune.cur / .39 * (1 - .7 * lull);
  for (let i = 0, k = 0; i < NP; i++, k += 4) {
    const x = plankton[k], y = plankton[k + 1], z = plankton[k + 2], iz = 1 / z;
    let px = x * gxS + gxO, py = y * gyS + gyO;
    if (px < 0) px = 0; else if (px > mx) px = mx;
    if (py < 0) py = 0; else if (py > my) py = my;
    const ix = px | 0, iy = py | 0, fa = px - ix, fb = py - iy, ia = 1 - fa, ib = 1 - fb, q = iy * nx + ix, q2 = q + nx;
    let X = x + ((U[q] * ia + U[q + 1] * fa) * ib + (U[q2] * ia + U[q2 + 1] * fa) * fb + (.10 * Math.sin(t1 + (y * z + cam) * .55 + x * z * .25) + .035) * gust * iz) * dt;
    let Y = y + ((V[q] * ia + V[q + 1] * fa) * ib + (V[q2] * ia + V[q2 + 1] * fa) * fb + .012) * dt - rise * iz;
    if (X > side) X -= side * 2; else if (X < -side) X += side * 2;
    if (Y > 1.06) Y -= 2.12; else if (Y < -1.06) Y += 2.12;
    plankton[k] = X; plankton[k + 1] = Y;
  }
}
function stir(dt, rise, x, y, force) {
  gl.disable(gl.BLEND); gl.viewport(0, 0, glowW, glowH);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, velTex);
  gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, glows[glowI]); glowI = 1 - glowI;
  gl.bindFramebuffer(gl.FRAMEBUFFER, glowFbo[glowI]);
  const u = use(drift), climbing = Math.abs(rise) / Math.max(dt, .004);
  gl.uniform4f(u.uP, px0, py0, x, y); gl.uniform4f(u.uK, dt, 1 / NX, 1 / NY, rise * .33); gl.uniform3f(u.uW, force, Math.min(1.5, climbing * .5), plop);
  gl.uniform4f(u.uO, pet.x / W * 2 * A - A, (H - at('cam', c)) * 2 - .03, pet.half * .86, c > 3.6 && pet.mode < 2 ? 1.1 : 0);
  gl.bindVertexArray(none); gl.drawArrays(gl.TRIANGLES, 0, 3); px0 = x; py0 = y; plop = 0;
  if (Math.abs(c - 2) < 1) {
    use(trail); gl.enable(gl.BLEND); gl.blendEquation(gl.MAX); gl.bindVertexArray(bVao);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2, fish.length); gl.blendEquation(gl.FUNC_ADD); gl.disable(gl.BLEND);
  }
  gl.bindTexture(gl.TEXTURE_2D, glows[glowI]); gl.activeTexture(gl.TEXTURE0);
}
function wipe() {
  glowOld = false; gl.clearColor(0, 0, 0, 1);
  for (const f of glowFbo) { gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.clear(gl.COLOR_BUFFER_BIT); }
}
function dusky() {
  const dt = Math.min(.05, time - glowAt), calm = still.matches, cam = at('cam', c), rise = clamp(cam - glowCam, -.2, .2); glowAt = time; glowCam = cam;
  dark = calm ? +dusk : clamp(dark + (dusk ? dt : -dt) / 2.7, 0, 1); lit = calm ? +dusk : clamp(lit + (dark > .42 ? dt / 2.8 : -dt / .9), 0, 1);
  night = Math.max(smooth(.10, .66, dark), smooth(1.30, 1.80, c) * (1 - smooth(2.24, 2.80, c)));
  const near = smooth(3.3, 3.9, c), tall = A < .9, down = smooth(0, 1, dark * 2), up = 1 - Math.pow(1 - clamp(dark * 2 - 1, 0, 1), 3), mx = tall ? -.42 : .33, my = tall ? .13 : .27;
  sunR = dark < .5 ? .265 : tall ? .10 : .125; moon = dark < .5 ? 0 : 1;
  sunX = (at('sx', c) + mx * near * smooth(.38, .62, dark)) * A; sunY = at('sy', c) + (dark < .5 ? -.64 * down : lerp(-.64, my, up)) * near;
  const on = c > 3.88 && c < 4.2;
  if (on) {
    const r = Math.max(48, Math.round((dusk ? tall ? .10 : .125 : .265) * Hh)), x = Math.round((at('sx', c) + (dusk ? mx : 0) + 1) * .5 * W - r / 2), y = Math.round((1 - at('sy', c) - (dusk ? my : 0)) * .5 * Hh - r / 2);
    if (x !== sunAt[0] || y !== sunAt[1] || r !== sunAt[2]) { sunAt[0] = x; sunAt[1] = y; sunAt[2] = r; sunEl.style.width = sunEl.style.height = r + 'px'; sunEl.style.transform = `translate(${x}px,${y}px)`; }
  }
  if (sunEl.hidden === on) sunEl.hidden = !on;
  if (night < .004) { glowOld = true; return; }
  if (glowOld) {
    wipe(); px0 = ptr.x; py0 = ptr.y;
    if (calm) seed();
    gl.bindBuffer(gl.ARRAY_BUFFER, pkBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, plankton);
  }
  if (calm || dt <= 0) return;
  const alone = ptr.idle > 3, q = time * .5, x = alone ? A * .7 * Math.sin(q * 1.1) : ptr.x, y = alone ? .5 * Math.sin(q * 1.7 + 1) : ptr.y;
  if (alone !== drifting || !alone && ptr.idle > .12 || Math.abs(x - px0) > .8) { drifting = alone; px0 = x; py0 = y; }
  stir(dt, rise, x, y, alone ? .62 + .18 * Math.sin(time * 1.7) : ptr.idle > .12 ? 0 : Math.min(1.1, Math.hypot(x - px0, y - py0) / dt * .9));
  waft(dt, rise); gl.bindBuffer(gl.ARRAY_BUFFER, pkBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, plankton);
}
function seed() {
  const t = time, x = q => A * (.18 + .62 * Math.sin(q * .9)), y = q => .52 * Math.sin(q * 1.7 + 1);
  px0 = x(0); py0 = y(0);
  for (let i = 1; i <= 90; i++) {
    const q = i * .045; time = t + i * .035;
    splat(x(q), y(q), A * .8 * Math.cos(q * .9), 1.1 * Math.cos(q * 1.7 + 1), .17); flow(.035);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, velTex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, NX, NY, gl.RG, gl.FLOAT, UV);
    stir(.035, 0, x(q), y(q), .8);
  }
  time = t; U.fill(0); V.fill(0); PR.fill(0); UV.fill(0);
}
function flip() {
  dusk = !dusk; sunEl.setAttribute('aria-pressed', dusk); sunEl.setAttribute('aria-label', dusk ? 'Bring the sun up' : 'Put the sun down');
  note(dusk ? .12 : .7, .8); if (dusk && !dusked) { dusked = true; window.found('sun'); } poke();
}
sunEl.addEventListener('click', flip);
stage.addEventListener('pointerdown', e => { if (e.target === cv) { plop = 1; px0 = ptr.x; py0 = ptr.y; } });
let typed = '';
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || !e.key || e.key.length !== 1 || e.target.closest?.('input,textarea,select,[contenteditable]')) return;
  typed = (typed + e.key.toLowerCase()).slice(-4); if (typed === 'neon') { typed = ''; flip(); }
});

const beam = program(FULL, `#version 300 es
precision highp float; uniform sampler2D uS; uniform vec4 uSub,uB; uniform float uT; in vec2 uv; out vec4 o;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n1(float x){float i=floor(x),f=x-i; f=f*f*(3.-2.*f); return mix(h(vec2(i,3.)),h(vec2(i+1.,3.)),f);}
void main(){
  vec2 p=uv,d=uB.xy-p,e=d*vec2(uB.z,1.); float l=length(e),s=0.,w=1.,ws=0.; d*=min(1.,.95/max(l,.01))/20.; p+=d*h(gl_FragCoord.xy);
  for(int i=0;i<20;i++){ float v=texture(uS,clamp(p*uSub.xy,uSub.zw,uSub.xy-uSub.zw)).r; s+=max(0.,v-uB.w)*w; ws+=w; w*=.94; p+=d; }
  float an=atan(e.x,e.y),k=.35+1.05*n1(an*9.+uT*.10)*n1(an*23.-uT*.16+7.)*2.;
  o=vec4(s/ws*k/(1.-uB.w)*1.15,0,0,1);
}`);
gl.useProgram(beam.p); gl.uniform1i(beam.u.uS, 0);
const beamTex = texture(gl.LINEAR), beamFbo = gl.createFramebuffer(); let beamW = 2, beamH = 2;
let beamTick = 0;
function beams(sx, sy) {
  if ((beamTick ^= 1) === 0 && !still.matches) return;
  gl.bindFramebuffer(gl.FRAMEBUFFER, beamFbo); gl.viewport(0, 0, beamW, beamH); gl.disable(gl.BLEND);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, sceneTex);
  const u = beam.u; gl.useProgram(beam.p); gl.uniform4f(u.uSub, sx, sy, Math.max(.002 * sx, 1.5 / maxW), Math.max(.002 * sy, 1.5 / maxH)); gl.uniform1f(u.uT, time);
  gl.uniform4f(u.uB, sunX / A * .5 + .5, sunY * .5 + .5, A, lerp(lerp(.50, .66, smooth(2.4, 3, c)), .80, smooth(3.5, 4, c))); gl.bindVertexArray(none); gl.drawArrays(gl.TRIANGLES, 0, 3);
}

const wet = { t: 99, amt: 0, under: true, seen: false };
function wetMove(dt) {
  const line = H - at('cam', c), under = line > .40; wet.t += dt;
  if (under !== wet.under) {
    wet.under = under; if (!wet.seen) { wet.seen = true; return; }
    if (!under) { wet.t = 0; for (let i = 0; i < 9; i++) splash(A * (i / 4.5 - 1) + (Math.random() - .5) * .2, line * 2, 7, .5 + Math.random() * .7); note(.75, 1); }
    else { wet.t = 99; for (let i = 0; i < 90; i++) bubble((Math.random() * 2 - 1) * A, line * 2 - .1 - Math.random() * .7, (Math.random() - .5) * .3, -.7 - Math.random() * 1.1, .004 + Math.random() ** 2 * .020, .8 + Math.random() * 1.6); note(.1, 1); }
  }
  wet.amt = still.matches ? 0 : 1 - smooth(7, 11, wet.t);
}
const flukes = program(LIB + `
layout(location=0) in vec2 q; uniform vec4 uF; out vec2 vq,vp;
void main(){ vq=vec2(q.x*1.7,q.y*1.35+.75); vp=uF.xy+vq*uF.z; gl_Position=vec4(vp.x/uCam.w,vp.y,0.,1.); }`, LIB + `
in vec2 vq,vp; uniform vec4 uF,uK; out vec4 o;
void main(){
  float sw=.018*sin(vp.x*26.+uT*2.3),top=vq.y-sw; vec2 p=vq; p.y-=uK.x; p.x-=uK.z*(p.y+.4)*.35; float op=mix(.45,1.,uK.y); float ax=abs(p.x);
  p.y+=(.42*(1.-uK.y)+.22*uK.w)*ax*ax; float y=p.y/op,m1=1.-min(ax,1.);
  float jag=.016*(noise(vec2(p.x*22.+3.,1.))-.5)*smoothstep(.05,.3,ax);
  float lo=.36-.42*m1*m1-.30*exp(-ax*ax/.012),hi=.28+1.55*ax-1.47*ax*ax-.07*exp(-ax*ax/.004)+jag;
  float lobe=max(max(lo-y,y-hi)*.7,ax-1.), wst=.080+.13*smoothstep(.05,-1.2,y), stock=max(ax-wst,y-.12), d=min(lobe,stock), e=fwidth(d)+.004;
  float body=smoothstep(e,-e,d)*smoothstep(-.012,.012,top);
  float n1=noise(p*vec2(5.,7.)+uF.w),n2=noise(p*vec2(19.,24.));
  float pale=smoothstep(.50,.62,n1*.65+n2*.22+.26*smoothstep(.75,.25,abs(ax-.42)))*smoothstep(.02,.10,-lobe)*smoothstep(.10,.20,ax);
  float shine=smoothstep(.62,.9,noise(vec2(p.x*34.,p.y*3.+uT*1.7)));
  float t=mix(.055+.05*n2,.25-.10*n2,pale)+.10*shine+.50*smoothstep(-.035,-.0,lobe)*smoothstep(.06,.0,hi-y)*step(.08,ax);
  t=mix(t*mix(1.,.6,uN),.62,uN*smoothstep(-.07,-.01,d)*.8); float a=body;
  float col=floor(p.x*30.),h=hash(vec2(col,7.)),fx=abs(fract(p.x*30.)-.5),sp=1.1+h*.9,f=fract(-vq.y*.9-uT*sp+h*9.);
  float drip=step(.38,h)*smoothstep(.34,.12,fx)*smoothstep(.55,1.,f)*step(ax,.98)*step(y,lo+.02)*smoothstep(0.,.03,top)*uF.w*smoothstep(1.4,.2,lo*op+uK.x-vq.y);
  t=mix(t,.97,drip*(1.-body)); a=max(a,drip*.85);
  vec2 r2=vec2(vq.x,vq.y*5.2); float r=length(r2),foam=smoothstep(.45,.75,noise(vec2(vq.x*13.+uT*.6,vq.y*60.-uT)))*smoothstep(.55,.12,r)*uF.w;
  float ring=(smoothstep(.70,.98,sin(r*15.-uT*4.6))*exp(-r*1.5)*.9+foam)*min(1.,uK.y*3.)*step(top,.012)*step(ew(vp.x),vp.y)*step(vp.y,-.022);
  float under=.55*smoothstep(.42,.05,r)*step(top,.0)*step(ew(vp.x),vp.y)*uK.y;
  t=mix(t,.05,under*(1.-body)); a=max(a,under); t=mix(t,.98,ring*(1.-body)); a=max(a,ring);
  o=vec4(t,0,0,a);
}`);
const tVao = vao(() => { gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf); attr(0, 2, 2, 0, 0); });
const tail = { t: 99, next: 7, x: 0, s: .16, n: 0, up: false, hit: false };
const tailSpot = () => { tail.x = A * (A > .9 ? .635 : -.30); tail.s = A > .9 ? .25 : .19; return (H - at('cam', c)) * 2 + .055; };
function tailUp() { tail.t = 0; tail.n++; tail.next = 16 + Math.random() * 12; tail.up = tail.hit = false; tail.lean = (Math.random() - .5) * .8; note(.02, 1); }
function tailMove(dt) {
  if (Math.abs(c - 4) > .12 || dive >= 0 || boom >= 0) { tail.next = Math.max(tail.next, 7); if (c < 3.5) { tail.t = 99; tail.next = 7; } if (tail.t > 6) return; }
  if (tail.t > 6) { if ((tail.next -= dt) < 0) tailUp(); return; }
  tail.t += dt; const y = tailSpot(), kick = (n, f) => { for (let i = 0; i < n; i++) splash(tail.x + (Math.random() - .5) * tail.s * 1.6, y, 5, f * (.6 + Math.random() * .6)); };
  if (tail.t > .35 && !tail.up) { tail.up = true; kick(4, .55); }
  if (tail.t > 4.1 && !tail.hit) { tail.hit = true; kick(7, .9); splat(tail.x, y - .15, 0, -1.4, .3); pet.w += 1.1; pet.v += .35; note(.12, .9); for (let i = 1; i < NR - 1; i++) { const p = i * tune.rib / W * 2 * A - A; rv[i] += Math.sin(i * 1.7) * 9 * Math.exp(-((p - tail.x) ** 2) * 6); } ribActive = true; }
}
function tailDraw() {
  const t = still.matches ? 2.4 : tail.t; if (t > 6 || c < 3.4) return;
  const y = tailSpot(), up = smooth(.1, 1.7, t), down = smooth(3.1, 4.9, t), u = use(flukes);
  gl.uniform4f(u.uF, tail.x, y, tail.s, still.matches ? 0 : smooth(.3, 1, t) * (1 - smooth(3.6, 6, t) * .8)); gl.uniform4f(u.uK, lerp(-1.05, .86, up) - 2.05 * down * down, smooth(.7, 2.1, t) * (1 - .25 * down), (tail.lean || 0) * .5 + .08 * Math.sin(t * 1.4), smooth(2.4, 3.8, t));
  gl.bindVertexArray(tVao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}
stage.addEventListener('pointerdown', e => { if (e.target === cv && Math.abs(c - 4) < .1 && tail.t > 6 && Math.hypot(ptr.x - A * (A > .9 ? .635 : -.30), ptr.y) < .22 && !still.matches) tailUp(); });

function draw() {
  fill(); dusky();
  const nb = nbCount, nd = ndCount, w = maxW, h = maxH, rw = Math.max(2, Math.round(w * quality)), rh = Math.max(2, Math.round(h * quality)), cam = at('cam', c), dz = at('dz', c);
  const clip = H - cam <= .54;
  gl.bindFramebuffer(gl.FRAMEBUFFER, msFbo); gl.viewport(0, 0, rw, rh); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, rw, rh);
  gl.depthMask(true); gl.depthFunc(gl.LESS); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST);
  use(clip ? stemClip : stem); gl.bindVertexArray(sVao); gl.drawElements(gl.TRIANGLES, fronds.length * (ND - 1) * 6, gl.UNSIGNED_SHORT, 0);
  const bp = clip ? bladeClip : blade, dp = clip ? discClip : disc;
  const nStatB = cam < 3.2 ? (grow >= 1 ? nStaticBlades : nStaticExtras) : 0;
  if (nb > 0 || nStatB > 0) {
    use(bp);
    if (nb > 0) { gl.bindVertexArray(bVao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2, nb); }
    if (nStatB > 0) { gl.bindVertexArray(bStaticVao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2, nStatB); }
  }
  const nStatD = cam < 3.6 ? nStaticRocks : 0;
  if (nd > 0 || nStatD > 0) {
    use(dp);
    if (nd > 0) { gl.bindVertexArray(dVao); gl.drawArraysInstanced(gl.TRIANGLE_FAN, 0, RING, nd); }
    if (nStatD > 0) { gl.bindVertexArray(dStaticVao); gl.drawArraysInstanced(gl.TRIANGLE_FAN, 0, RING, nStatD); }
  }
  whaleDraw();
  gl.depthMask(false);
  use(water); gl.bindVertexArray(none); gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.activeTexture(gl.TEXTURE0);
  if (c < 1.95) { const z = 5.2 - dz * 2, ww = Math.max(4.6, A * 4.2) / z * 1.5, hh = ww * 720 / 2048, y = (-.35 - cam) / z, x = (.12 * A); brBox[0] = x - ww; brBox[1] = y; brBox[2] = x + ww; brBox[3] = y + hh * 2; brMode[1] = .28 + .4 * (1 - smooth(0, 1, c)); drawCard(bridge, brBox, 9.99, brMode); }
  if (c > 3) { const ww = Math.max(A, 1.25), hh = Math.min(.82, ww * 2 * 560 / 2048), sx = A < .9 ? .02 : A < 1.25 ? -.2 : 0; skBox[0] = -ww + sx; skBox[1] = -.012; skBox[2] = ww + sx; skBox[3] = hh - .012; drawCard(skyline, skBox, 9.99, skMode); }
  gl.disable(gl.DEPTH_TEST);
  for (let i = 0; i < words.length; i++) { const o = words[i], a = 1 - smooth(.30, .72, Math.abs(c - i)); if (a > 0) { wMode[0] = i > 2 ? .25 : 0; wMode[1] = i > 2 ? smooth(.45, .8, night) : 1; wMode[2] = i > 2 ? .5 * smooth(.8, 1, night) : .9; wMode[3] = a * (i ? 1 : enter) * (boom < 0 ? 1 : 1 - smooth(0, .4, boom) + smooth(5.2, 5.7, boom)); drawCard(o.t, wordBox(o, i), i === 4 ? 1.9 : 1.24, wMode); } }
  tailDraw(); petDraw();
  if (A > .9 && c < 3.4) {
    let nNear = 0; while (nNear < fronds.length && fronds[nNear].z - dz < 1.2) nNear++;
    if (nNear > 0) { gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); use(clip ? stemClip : stem); gl.bindVertexArray(sVao); gl.drawElements(gl.TRIANGLES, nNear * (ND - 1) * 6, gl.UNSIGNED_SHORT, 0); gl.depthFunc(gl.LESS); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); }
  }
  swimDraw();
  gl.blendFunc(gl.ONE, gl.ONE);
  use(clip ? moteClip : mote); gl.bindVertexArray(mVao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, NM);
  if (night > .004) { gl.enable(gl.DEPTH_TEST); use(spark); gl.bindVertexArray(pkVao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, NP); gl.disable(gl.DEPTH_TEST); }
  gl.disable(gl.BLEND); gl.depthMask(true); gl.bindVertexArray(null);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, msFbo); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, outFbo);
  gl.blitFramebuffer(0, 0, rw, rh, 0, 0, rw, rh, gl.COLOR_BUFFER_BIT, gl.NEAREST);
  gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, invAtt);
  gl.disable(gl.SCISSOR_TEST);
  if (morph < 1) beams(rw / w, rh / h);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h);

  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, velTex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, NX, NY, gl.RG, gl.FLOAT, UV);
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, ribTex);
  if (ribDirty) { gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, NR, 1, gl.RGBA, gl.FLOAT, ribs); ribDirty = false; }
  gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, beamTex);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, sceneTex);
  const u = use(glass), R = Math.max(150, W * .11), sx = rw / w, sy = rh / h;
  gl.uniform2f(u.uRes, w, h); gl.uniform2f(u.uPane, pane[0] * scale, pane[1] * scale);
  gl.uniform4f(u.uSub, sx, sy, Math.max(.002 * sx, 1.5 / w), Math.max(.002 * sy, 1.5 / h));
  gl.uniform2f(u.uScrim, A < .9 ? 1.5 : .62, A < .9 ? .62 : .60); gl.uniform4f(u.uPtr, ptr.px * scale, R * scale, .5 * ptr.on, 0);
  gl.uniform1f(u.uM, morph); gl.uniform3f(u.uWet, morph > .5 ? 0 : wet.amt, wet.t, .5 + (H - at('cam', c))); gl.uniform2f(u.uRay, (1 - morph) * lerp(.40, .22, smooth(2.6, 3.2, c)) * (1 - .5 * night), lerp(.62, 1, smooth(2.5, 3, c)) * (1 - smooth(3.55, 3.95, c)) * (1 - night)); gl.uniform1f(u.uRib, ribPx() * scale); gl.uniform1f(u.uBend, tune.bend * (A < .9 || Hh < 560 ? .55 : 1)); gl.uniform1f(u.uPx, scale);
  gl.bindVertexArray(none); gl.drawArrays(gl.TRIANGLES, 0, 3);
}

function slide() {
  const w = at('p1', c) - at('p0', c), mid = at('p0', c) + w / 2; paneOff = clamp(paneOff, -mid, 1 - mid);
  const come = 1 - Math.pow(1 - enter, 3), way = c < 4 ? Math.sin(c * 3.14159) ** 2 : 0, x = (at('p0', c) + paneOff + (1 - come) * .8 - .5 * way + (A < .9 ? .5 * (1 - way) : 0)) * room(); morph = clamp(c - 4, 0, 1); const wide = smooth(0, .75, morph); pane = [lerp(x, 0, wide), lerp(x + w * room(), W, wide)];
  if (!panel.hidden && document.activeElement !== inp.pos) inp.pos.value = (mid + paneOff) * 100;
}
let asked = false;
function poke() { if (still.matches && !asked) { asked = true; requestAnimationFrame(() => { asked = false; quiet(); }); } }
function settle() {
  const wide = Math.min(.78, A * .62);
  for (const f of fish) { f.x = A * .22 + Math.cos(f.a) * f.r * wide; f.y = .02 + Math.sin(f.a) * f.r * wide * .55; f.u = f.v = 0; f.h = Math.sin(f.a) * .22; }
}
function quiet() { c = cPrev = target = dive >= 0 ? 4 : ease(progress()); cVel = 0; if (still.matches) settle(); slide(); labels(0); draw(); }

function frame(now) {
  requestAnimationFrame(frame);
  if (!live || still.matches || (here && c > 4.999 && progress() > 4.999)) { last = now; return; }
  const raw = now - last; last = now; const dt = clamp(raw / 1000, .004, .034), wall = clamp(raw / 1000, .001, .25);
  waited += wall; if (dive >= 0 && progress() > .02) { dive = -1; c = cPrev = ease(progress()); cVel = 0; }
  const falling = dive >= 0, bare = falling || boom >= 0;
  if (bare !== wasFalling) { wasFalling = bare; stage.classList.toggle('diving', bare); }
  if (!falling && enter < 1) enter = Math.min(1, enter + Math.min(wall, .15) / 1.7);
  target = ease(progress());
  if (falling) {
    if (inked) dive += wall;
    const k = clamp((dive - .7) / 3.1, 0, 1); target = 4 * (1 - k * k * (3 - 2 * k)); if (k >= 1) { dive = -1; waited = 0; }
  }
  const om = 11, ex = Math.exp(-om * wall), df = c - target, bb = cVel + om * df;
  c = clamp(target + (df + bb * wall) * ex, 0, last_);
  cVel = (cVel - om * bb * wall) * ex;
  if (Math.abs(c - target) < 1e-4 && Math.abs(cVel) < 1e-3) { c = target; cVel = 0; }
  const dc = c - cPrev; cPrev = c;
  if (Math.abs(dc) > .002 && !ptr.down) paneOff *= Math.exp(-wall * 4);
  const busy = bare || enter < 1 || Math.abs(cVel) > .02 || Math.abs(c - Math.round(c)) > .06; lull += (+!busy - lull) * (1 - Math.exp(-wall * (busy ? 6 : 1.4)));
  slide(); whaleMove(dt); spellMove(dt); wetMove(dt); tailMove(dt); step(dt); petMove(dt); shake(dt, -dc * 1.5 + (enter < .5 ? dt * 1.2 : 0)); shatter(dt); labels(Math.min(wall, .15)); draw();
  if (hum && sound) hum.lp.frequency.setTargetAtTime(160 + 1500 * Math.pow(c / 4, 2.2), ac.currentTime, .3);
  if (raw > 25 && raw < 600) { slow += Math.min(5, raw / 25); fast = 0; }
  else if (raw < 20) { fast++; slow = Math.max(0, slow - 1); }
  else { slow = Math.max(0, slow - .5); fast = Math.max(0, fast - .5); }
  if (slow > 24 && quality > best * .55) { quality = Math.max(best * .55, quality * .86); slow = 0; settleFor = Math.min(1500, settleFor * 2); }
  else if (fast > settleFor && quality < best) { quality = Math.min(best, quality / .86); fast = 0; }
}

function size() {
  const w = stage.clientWidth, h = stage.clientHeight; if (!w || (w === W && h === Hh)) return;
  const old = A, first = !W; W = w; Hh = h; A = w / h;
  rail = railEl.offsetWidth; railH = railEl.clientHeight || h;
  last_ = roomy.matches && !still.matches ? 5 : 4; document.documentElement.classList.toggle('flow', last_ === 5);
  climbTop = climb.offsetTop; climbSpan = Math.max(1, climb.offsetHeight - h); leg = climbSpan / (last_ === 5 ? 5.5 : 4.25);
  capLeft = parseFloat(getComputedStyle(caps[0]).left) || 20; capW = caps[0].offsetWidth;
  lastStem = -1; lastDepthY = -1;
  targets(); best = quality = Math.min(1, Math.sqrt(1.45e6 / (maxW * maxH)));
  if (first || Math.abs(A / old - 1) > .08) { plant(); pool(); brew(); letter(); if (still.matches) for (let i = 0; i < 260; i++) step(.016); }
  poke();
}
defaults(); size();
new ResizeObserver(size).observe(stage);
new IntersectionObserver(e => { live = e[0].isIntersecting; if (hum && sound) hum.g.gain.setTargetAtTime(live ? .5 : 0, ac.currentTime, .6); }).observe(stage);
addEventListener('scroll', poke, { passive: true });
still.addEventListener('change', poke);
let inked = false, wasFalling = false;
setTimeout(() => inked = true, 1800);
document.fonts.load('200px "Dela Gothic One"', 'Igor').then(() => { letter(); poke(); }).catch(() => {}).finally(() => inked = true);
cv.addEventListener('webglcontextlost', () => { live = false; document.documentElement.classList.remove('gl'); });
if (!still.matches && scrollY < 10 && !location.hash) { dive = 0; grow = 1; stage.classList.add('diving'); wasFalling = true; }
quiet();
if (location.hash && $(location.hash)) requestAnimationFrame(() => $(location.hash).scrollIntoView());
requestAnimationFrame(t => { last = t; requestAnimationFrame(frame); });
}
}

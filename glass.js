{
const calm = matchMedia('(prefers-reduced-motion:reduce)'), broad = matchMedia('(min-width:1081px)');
const mix = (a, b, k) => a + (b - a) * k, hold = (x, a, b) => Math.min(b, Math.max(a, x)), soft = (a, b, x) => { const t = hold((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const C = ['#08130F', '#15332F', '#51664D', '#A5A36E', '#E3D7A4'];
const jobs = []; let weed = null;

function pane(host, text, { ink, ground, from, to, kelp, rule }) {
  const cv = document.createElement('canvas'), x = cv.getContext('2d'), sheet = document.createElement('canvas'), shade = document.createElement('canvas');
  cv.className = 'slab'; cv.setAttribute('aria-hidden', 'true'); host.prepend(cv); host.classList.add('slabbed');
  let size = [0, 1, 1, false], W = 0, H = 0, D = 1, rib = 28, at = null, seen = false, y0 = 0, y1 = 0;
  const bend = new Float32Array(90), vel = new Float32Array(90), ptr = { x: -1, on: 0, was: null };
  const lens = s => s * (.30 + .70 * s * s) * rib * .62;
  function lay() {
    const b = host.getBoundingClientRect(); W = b.width; H = b.height; D = Math.min(2, devicePixelRatio || 1); if (!W) return;
    rib = hold(Math.round(innerWidth * .021), 15, 34);
    for (const c of [cv, sheet]) { c.width = Math.round(W * D); c.height = Math.round(H * D); }
    const s = sheet.getContext('2d'); s.setTransform(D, 0, 0, D, 0, 0); s.fillStyle = ink; s.textBaseline = 'alphabetic';
    y0 = H; y1 = 0;
    const st = getComputedStyle(text); s.font = `${st.fontWeight} ${st.fontSize} ${st.fontFamily}`; s.letterSpacing = st.letterSpacing === 'normal' ? '0px' : st.letterSpacing;
    const up = s.measureText('Hg').fontBoundingBoxAscent, walk = document.createTreeWalker(text, NodeFilter.SHOW_TEXT), r = document.createRange();
    for (let n; n = walk.nextNode();) {
      let run = '', left = 0, top = null; const flush = () => { if (run.trim()) { if (rule) { s.fillStyle = rule; s.fillRect(left - b.left, top - b.top + up * 1.1, s.measureText(run.trim()).width, Math.max(3, up * .07)); s.fillStyle = ink; } s.fillText(run, left - b.left, top - b.top + up); y0 = Math.min(y0, top - b.top - 6); y1 = Math.max(y1, top - b.top + up * 1.45); } run = ''; };
      for (let i = 0; i < n.length; i++) { r.setStart(n, i); r.setEnd(n, i + 1); const q = r.getClientRects()[0]; if (!q || !q.width) continue; if (top === null || Math.abs(q.top - top) > 4) { flush(); top = q.top; left = q.left; } run += n.data[i]; }
      flush();
    }
    shade.width = Math.round(rib * D); shade.height = 1; const h = shade.getContext('2d'), g = h.createLinearGradient(0, 0, shade.width, 0);
    for (const [k, v] of [[0, 'rgba(0,0,0,.30)'], [.12, 'rgba(0,0,0,.05)'], [.55, 'rgba(255,250,225,.10)'], [.78, 'rgba(255,250,225,.22)'], [.92, 'rgba(0,0,0,.05)'], [1, 'rgba(0,0,0,.32)']]) g.addColorStop(k, v);
    h.fillStyle = g; h.fillRect(0, 0, shade.width, 1); if (at === null) at = W * (calm.matches ? mix(from, to, .6) : from); size = draw();
  }
  function draw() {
    x.setTransform(1, 0, 0, 1, 0, 0); x.imageSmoothingEnabled = true; x.clearRect(0, 0, cv.width, cv.height); x.drawImage(sheet, 0, 0);
    const wide = Math.round(Math.max(W * .22, rib * 7) / rib) * rib, l = at - wide / 2, n = Math.round(wide / rib), sy = Math.max(0, y0) * D, sh = Math.max(1, Math.min(H, y1) * D - sy);
    x.fillStyle = ground; x.fillRect(l * D, 0, wide * D, H * D); let w = null, wx = 0, wy = 0;
    if (kelp && weed && weed.width) { const q = weed.getBoundingClientRect(), b = host.getBoundingClientRect(); wx = q.left - b.left; wy = q.top - b.top; if (l + wide > wx && q.width) w = weed.width / q.width; }
    for (let i = 0; i < n; i++) {
      const a = l + i * rib, k = bend[i + 4]; if (a > W || a + rib < 0) continue;
      for (let j = 0; j < 6; j++) {
        const f0 = j / 6, f1 = (j + 1) / 6, s0 = hold(a + f0 * rib + lens(hold(f0 * 2 - 1 + k, -1.4, 1.4)), 0, W - 1), s1 = hold(a + f1 * rib + lens(hold(f1 * 2 - 1 + k, -1.4, 1.4)), s0 + .25, W);
        if (w && s0 >= wx) { const t = Math.max(0, wy), u = Math.min(H, wy + weed.height / w); if (u > t) x.drawImage(weed, (s0 - wx) * w, (t - wy) * w, Math.max(.5, (s1 - s0) * w), (u - t) * w, (a + f0 * rib) * D, t * D, rib / 6 * D + .6, (u - t) * D); }
        x.drawImage(sheet, s0 * D, sy, Math.max(.5, (s1 - s0) * D), sh, (a + f0 * rib) * D, sy, rib / 6 * D + .6, sh);
      }
      x.globalAlpha = Math.min(1, .82 + Math.abs(k) * 1.2); x.drawImage(shade, a * D, 0, rib * D, H * D); x.globalAlpha = 1;
    }
    x.fillStyle = 'rgba(255,248,214,.62)'; x.fillRect((l - 1) * D, 0, 2 * D, H * D); x.fillRect((l + wide - 1) * D, 0, 2 * D, H * D); x.fillRect(l * D, (H - 2) * D, wide * D, 2 * D);
    for (const [e, d] of [[l, -1], [l + wide, 1]]) { const g = x.createLinearGradient(e * D, 0, (e + d * 26) * D, 0); g.addColorStop(0, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect((d < 0 ? e - 26 : e) * D, 0, 26 * D, H * D); }
    return [l, wide, n, !!w];
  }
  host.addEventListener('pointermove', e => {
    const b = host.getBoundingClientRect(), px = e.clientX - b.left; ptr.on = 1; const i = Math.floor((px - size[0]) / rib);
    if (ptr.was !== null && i !== ptr.was && i > -3 && i < size[2] + 3) { const d = Math.sign(i - ptr.was); for (let k = ptr.was + d, q = 0; q < 30; k += d, q++) { vel[hold(k + 4, 1, 88)] += d * 9; if (k === i) break; } }
    ptr.was = i; ptr.x = px;
  }, { passive: true });
  host.addEventListener('pointerleave', () => { ptr.on = 0; ptr.was = null; });
  new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(host);
  new ResizeObserver(lay).observe(host);
  jobs.push((dt, push) => {
    if (!seen || !W) return; const b = host.getBoundingClientRect(), go = hold(1 - (b.top + b.height * .5) / innerHeight, 0, 1), want = ptr.on ? hold(ptr.x, W * .06, W * .94) : W * mix(from, to, go), old = at;
    at += (want - at) * (1 - Math.exp(-dt * (ptr.on ? 3.2 : 4))); let busy = Math.abs(at - old);
    for (let q = 0; q < 3; q++) { const h = dt / 3; for (let i = 1; i < 89; i++) vel[i] += (-900 * bend[i] + 200 * (bend[i - 1] + bend[i + 1] - 2 * bend[i]) - 4.2 * vel[i] + push * 3 * Math.sin(i * 1.3)) * h; for (let i = 1; i < 89; i++) { bend[i] += vel[i] * h; busy += Math.abs(vel[i]) * .001; } }
    if (busy > .004 || size[3]) size = draw();
  });
  document.fonts.ready.then(lay); lay();
}

function strand(host) {
  const box = document.createElement('div'), cv = document.createElement('canvas'), x = cv.getContext('2d'); box.className = 'strand'; box.setAttribute('aria-hidden', 'true'); box.append(cv); host.prepend(box); weed = cv;
  const GAP = 58, leaves = new Map(), ptr = { x: -1e4, y: 0, u: 0, v: 0 }; let W = 0, H = 0, D = 1, tall = 0, seen = false, time = 0, blow = 0;
  const lay = () => { D = Math.min(2, devicePixelRatio || 1); W = box.clientWidth; H = innerHeight; tall = host.offsetHeight; cv.width = Math.round(W * D); cv.height = Math.round(H * D); if (W && calm.matches) draw(0); };
  const spine = y => W * .64 + W * .10 * Math.sin(y * .0031 + .6) + W * .05 * Math.sin(y * .0083) + (4 + 9 * Math.min(1, y / 700)) * Math.sin(time * .7 + y * .0042);
  function blade(px, py, a, len, wid, curl, tone, open) {
    const N = 9, L = [], R = []; let bx = px, by = py, g = a; const st = len / N;
    for (let i = 0; i <= N; i++) { const t = i / N, w = wid * 1.9 * Math.pow(Math.max(t, .001), .6) * Math.pow(1 - t, .75) * (1 + .10 * Math.sin(t * 40 + len)) * open, nx = -Math.sin(g), ny = Math.cos(g); L.push(bx + nx * w, by + ny * w); R.push(bx - nx * w, by - ny * w); g += (curl + .5 * Math.sin(time * 1.3 + t * 3.4 + len)) / N; bx += Math.cos(g) * st; by += Math.sin(g) * st; }
    const path = p => { for (let i = 2; i < p.length - 2; i += 2) x.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2); };
    x.fillStyle = tone; x.beginPath(); x.moveTo(px, py); path(L); x.lineTo(bx, by); const B = []; for (let i = R.length - 2; i >= 0; i -= 2) B.push(R[i], R[i + 1]); path(B); x.closePath(); x.fill();
    x.strokeStyle = 'rgba(8,19,15,.30)'; x.lineWidth = 1.1; for (let i = 1; i < N; i++) { x.beginPath(); x.moveTo(L[i * 2], L[i * 2 + 1]); x.lineTo(R[i * 2 - 2], R[i * 2 - 1]); x.stroke(); }
  }
  function draw(dt) {
    const top = cv.getBoundingClientRect().top - host.getBoundingClientRect().top; x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H);
    const end = tall - 6, a = Math.floor((top - 220) / GAP), b = Math.ceil((top + H + 220) / GAP);
    x.lineCap = 'round';
    for (const back of [1, 0]) {
      for (let i = Math.max(1, a); i <= b; i++) {
        if ((i % 3 === 0 ? 1 : 0) !== back) continue; const y = i * GAP; if (y > end - 60) continue;
        let l = leaves.get(i); if (!l) { const r = Math.sin(i * 91.7) * .5 + .5, q = Math.sin(i * 37.3) * .5 + .5; leaves.set(i, l = { r, q, s: i % 2 ? 1 : -1, a: 0, w: 0, o: calm.matches ? 1 : 0 }); }
        const px = spine(y), py = y - top, on = py < H * .93; if (on && l.o < 1 && dt) l.o = Math.min(1, l.o + dt / .9); if (l.o <= 0) continue;
        const o = 1 - Math.pow(1 - l.o, 3), dx = px + l.s * 60 - ptr.x, dy = py - ptr.y, d = Math.exp(-(dx * dx + dy * dy) / 14000);
        if (dt) { l.w += (-(l.a) * 26 - l.w * 4.6 + blow * l.s * 2.2 + d * ptr.v * l.s * .02 + d * ptr.u * .004) * dt; l.a += l.w * dt; l.a = hold(l.a, -.9, .9); }
        const ang = (l.s > 0 ? 0 : Math.PI) + l.s * (-.32 + l.r * .36) + l.a, len = (96 + l.q * 84) * Math.min(1.1, W / 340) * (.35 + .65 * o);
        const bx = px + Math.cos(ang) * 13, by = py + Math.sin(ang) * 13; blade(bx, by, ang, len, 14 + l.r * 5, l.s * (.5 + l.q * .5), back ? C[3] : i % 4 === 1 ? C[1] : C[2], o);
        x.fillStyle = back ? C[3] : C[2]; x.beginPath(); x.ellipse(px + Math.cos(ang) * 11, py + Math.sin(ang) * 11, 9 * o, 6 * o, ang, 0, 7); x.fill();
      }
      if (back) { x.strokeStyle = C[1]; x.lineWidth = 7; x.beginPath(); for (let y = Math.max(0, top - 20), s = 0; y <= Math.min(end, top + H + 40); y += 18, s++) s ? x.lineTo(spine(y), y - top) : x.moveTo(spine(y), y - top); x.stroke(); }
    }
    if (end - top < H + 160) { const bx = spine(end), by = end - top; x.strokeStyle = C[1]; for (let i = 0; i < 15; i++) { const u = i / 14 * 2 - 1, r = Math.sin(i * 57.1) * .5 + .5; x.lineWidth = 3 + r * 3; x.beginPath(); x.moveTo(bx, by - 46); x.quadraticCurveTo(bx + u * 30, by - 34 + r * 8, bx + u * (74 + r * 30), by + 8); x.stroke(); } }
  }
  addEventListener('pointermove', e => { if (!seen) return; const b = cv.getBoundingClientRect(), nx = e.clientX - b.left, ny = e.clientY - b.top; ptr.u = hold((nx - ptr.x) * 60, -1600, 1600); ptr.v = hold((ny - ptr.y) * 60, -1600, 1600); ptr.x = nx; ptr.y = ny; }, { passive: true });
  new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(host); new ResizeObserver(lay).observe(host); addEventListener('resize', lay); addEventListener('scroll', () => { if (calm.matches && seen && W) draw(0); }, { passive: true });
  jobs.push((dt, push) => { if (!seen || !W || !broad.matches) return; time += dt; blow = mix(blow, hold(push, -1, 1) * 9, 1 - Math.exp(-dt * 8)); ptr.u *= Math.exp(-dt * 5); ptr.v *= Math.exp(-dt * 5); draw(dt); });
  lay();
}

const cvs = $c => document.querySelector($c), head = document.createElement('header'), title = cvs('#cv h2');
title.before(head); head.append(title);
pane(head, title, { ink: C[0], ground: C[4], from: .66, to: .84, kelp: true });
pane(cvs('footer'), cvs('.mail'), { ink: C[4], ground: C[0], from: .80, to: .34, rule: C[3] });
strand(cvs('#cv'));
let was = 0, sy = scrollY;
requestAnimationFrame(function run(now) { requestAnimationFrame(run); const dt = hold((now - was) / 1000, .001, .034); was = now; const push = (scrollY - sy) / Math.max(dt, .004) / 2400; sy = scrollY; if (calm.matches) return; for (const j of jobs) j(dt, push); });
}

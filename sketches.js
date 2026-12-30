{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
let frozen = false;
const motion = matchMedia('(prefers-reduced-motion:reduce)'), calm = { get matches() { return frozen || motion.matches; } }, piled = matchMedia('(max-width:1080px)'), root = document.documentElement;
const C = ['#08130F', '#15332F', '#51664D', '#A5A36E', '#E3D7A4'], TAU = Math.PI * 2, { min, max, abs, sin, cos, exp, floor, round, sqrt, hypot, log, random } = Math;
const clamp = (x, a = 0, b = 1) => min(b, max(a, x)), lerp = (a, b, k) => a + (b - a) * k, near = (a, b, k, dt) => b + (a - b) * exp(-k * dt);
const soft = k => { k = clamp(k); return k * k * (3 - 2 * k); }, out = k => 1 - (1 - clamp(k)) ** 3;
const sans = (n, w = 500) => `${w} ${n}px "Zen Kaku Gothic New",system-ui,sans-serif`, show = n => `400 ${n}px "Dela Gothic One","Arial Black",sans-serif`;
const hash = i => { const v = sin(i * 127.1 + 3.7) * 43758.5453; return v - floor(v); };
const money = v => '£' + round(v).toLocaleString('en-GB');

function write(g, text, x, y, font, color, align = 'left') { g.font = font; g.fillStyle = color; g.textAlign = align; g.fillText(text, x, y); }
function wide(g, text, font) { g.font = font; return g.measureText(text).width; }

function records(s) {
  const { g } = s, N = 160, S = 5, X = new Float32Array(N), Y = new Float32Array(N), up = new Float32Array(N), lit = new Float32Array(N), salt = Float32Array.from({ length: N }, (_, i) => hash(i));
  const src = new Int16Array(S).fill(-1), was = new Int16Array(S), best = new Int16Array(S), cost = new Float32Array(S), ex = new Float32Array(S), ey = new Float32Array(S), cite = new Float32Array(S), bar = new Float32Array(S);
  const tape = i => i % 4 === 3, num = ['1', '2', '3', '4', '5'];
  let R = 8, per = 20, u = 16, sw = 30, sh = 44, tw = 40, y0 = 0, x0 = 0, x1 = 0, ay = 0, qx = -1, qy = 0, tx = 0, ty = 0, later = 0, keyed = false, big = '', small = '', plain = 2;
  const slant = .2, rest = document.createElement('canvas'), r = rest.getContext('2d'); let strip = 50;
  function item(g, i, y, e, t) {
    const l = lit[i], u = up[i], x = X[i], b = y - u * sh * .42 - l * sh * .3; g.globalAlpha = e; g.beginPath();
    if (tape(i)) {
      const h = sh * .58, my = b - h / 2; g.rect(x, b - h, tw, h); g.fillStyle = C[1]; g.fill(); tint(g, e, u, l);
      g.fillStyle = l > .5 ? C[0] : C[3]; const n = floor((tw - 6) / 3.4), wave = l > .02 && !calm.matches ? t * 9 : 0; g.beginPath();
      for (let q = 0; q < n; q++) { const v = (.18 + .74 * abs(sin(q * 1.9 + i * 2.3 + wave) * cos(q * .8 + i))) * h * .4; g.rect(x + 4 + q * 3.4, my - v, 1.8, v * 2); } g.fill();
    } else {
      const f = sw * .3, ox = slant * sh; g.moveTo(x, b); g.lineTo(x + sw, b); g.lineTo(x + sw + slant * (sh - f), b - sh + f); g.lineTo(x + sw - f + ox, b - sh); g.lineTo(x + ox, b - sh); g.closePath();
      for (let q = 0; q < 3; q++) { const v = sh * (.62 - q * .17), z = x + v * slant + sw * .2; g.moveTo(z, b - v); g.lineTo(z + sw * (q === 2 ? .3 : .55), b - v); }
      g.fillStyle = C[0]; g.fill(); tint(g, e, u, l); g.strokeStyle = l > .5 ? C[1] : u > .35 ? C[3] : C[2]; g.stroke();
    }
  }
  function tint(g, e, u, l) { if (u > .02) { g.globalAlpha = e * u; g.fillStyle = C[2]; g.fill(); } if (l > .02) { g.globalAlpha = e * l; g.fillStyle = C[4]; g.fill(); } g.globalAlpha = e; }
  const input = $('input', s.box);
  const say = i => input.setAttribute('aria-valuetext', tape(i) ? `Recording ${floor(i / 4) + 1} of 40` : `Document ${i - floor(i / 4) + 1} of 120`);
  input.addEventListener('input', () => { const i = +input.value - 1; keyed = true; tx = X[i] + sw / 2; ty = Y[i] - sh / 2; say(i); s.wake(); }); say(+input.value - 1);
  return {
    size() {
      const w = s.W - s.l; let top = 0; plain = s.H > s.W ? 2 : 1; x0 = s.l; x1 = s.W - s.r; ay = s.top + 14; y0 = ay + plain * 22 + 34;
      for (const r of [4, 5, 8, 10]) { const n = N / r, a = (w - 4) / (n / 4 * 4.9 + .9), b = min(a * 1.95 * 1.4, (s.H - y0) / (r + .8) * 1.08); if (b > top) { top = b; R = r; per = n; u = a; sh = b; } }
      sw = u * 1.95; tw = u * 2.5; const gap = (s.H - y0 + sh * .1) / (R + .55);
      for (let i = 0; i < N; i++) { const a = i % per, j = floor(i / per); X[i] = x0 + (floor(a / 4) * 4.9 + a % 4) * u + (j % 2) * u * .4; Y[i] = y0 + (j + 1.45) * gap - sh * .1; }
      big = show(clamp(sh * .95, 24, 54)); small = sans(13, 700); qx = -1; tx = lerp(x0, x1, .52); ty = lerp(y0, s.H, .5);
      input.style.left = x0 + 'px'; input.style.right = s.r / 2 + 'px'; input.style.top = y0 + 'px'; input.style.height = s.H - y0 - 8 + 'px';
      up.fill(0); lit.fill(0); strip = Math.ceil(sh + 10); rest.width = s.cv.width; rest.height = round(strip * R * s.d); r.setTransform(s.d, 0, 0, s.d, 0, 0); r.lineJoin = 'round'; r.lineWidth = 1.2;
      for (let j = 0; j < R; j++) { const b = j * strip + sh + 4; r.globalAlpha = 1; r.fillStyle = C[1]; r.fillRect(x0, b + 1, s.W - x0, 3); for (let i = j * per; i < (j + 1) * per; i++) item(r, i, b, 1, 0); }
    },
    draw(dt, t) {
      const W = x1 - x0;
      if (s.over) { tx = s.x; ty = max(s.y, y0 + sh * .4); keyed = false; later = t + 2.6; }
      else if (!keyed && !calm.matches && t > later) { later = t + 2.4; const i = floor(random() * N); tx = clamp(X[i], x0 + W * .12, x1 - W * .1); ty = clamp(Y[i] - sh / 2, y0 + sh, s.H - sh * .6); }
      if (qx < 0) { qx = tx; qy = ty; }
      const mx = tx - qx, my = ty - qy; qx = near(qx, tx, s.over ? 16 : 3.4, dt); qy = near(qy, ty, s.over ? 16 : 3.4, dt);
      cost.fill(1e9); best.fill(-1);
      for (let i = 0; i < N; i++) {
        const dx = X[i] + sw / 2 - qx, dy = (Y[i] - sh / 2 - qy) * .8; const far = sqrt(dx * dx + dy * dy); let c = (far + max(0, u * 3.4 - far) * 9) * (.12 + salt[i]), k = S - 1;
        for (let q = 0; q < S; q++) if (src[q] === i) c *= .7;
        if (c >= cost[k]) continue;
        while (k > 0 && cost[k - 1] > c) { cost[k] = cost[k - 1]; best[k] = best[k - 1]; k--; }
        cost[k] = c; best[k] = i;
      }
      for (let q = 0; q < S; q++) if (!best.includes(src[q])) for (let k = 0; k < S; k++) if (!src.includes(best[k])) { src[q] = best[k]; break; }
      let busy = abs(mx) + abs(my) > .3 || t < 2.2;
      const spread = 1 / (2 * (u * 2.7) ** 2);
      for (let i = 0; i < N; i++) {
        const dx = X[i] + sw / 2 - qx, dy = Y[i] - sh / 2 - qy, hit = src.includes(i) ? 1 : 0, a = exp(-(dx * dx + dy * dy) * spread);
        const pu = up[i], pl = lit[i]; up[i] = near(pu, a, 11, dt); lit[i] = near(pl, hit, 9, dt); if (abs(up[i] - a) + abs(lit[i] - hit) > .01) busy = true;
      }
      g.lineJoin = 'round'; g.lineWidth = 1.2;
      for (let j = 0; j < R; j++) {
        const y = Y[j * per], k = out((t - .1 - j * .05) / .5); let calmRow = t > 1.3;
        for (let i = j * per; calmRow && i < (j + 1) * per; i++) if (up[i] > .015 || lit[i] > .015) calmRow = false;
        if (calmRow) { g.drawImage(rest, 0, j * strip * s.d, rest.width, strip * s.d, 0, y - sh - 4, s.W, strip); continue; }
        g.fillStyle = C[1]; g.fillRect(x0, y + 1, (s.W - x0) * k, 3);
        for (let a = 0; a < per; a++) { const e = out((t - .15 - a * .5 / per - j * .05) / .4); if (e > 0) item(g, j * per + a, Y[j * per] - (1 - e) * sh * .9, e, t); }
      }
      g.globalAlpha = 1;
      const see = clamp((t - .5) / .4), cy = ay + plain * 22 + 6, room = W / S - 26, line = clamp((t - .35) / .6), lab = 62;
      g.globalAlpha = see; write(g, 'Answer', x0, ay + 5, sans(17, 700), C[4]); g.globalAlpha = 1; g.fillStyle = C[3];
      for (let q = 0; q < plain; q++) { const a = q ? x0 : x0 + lab; g.fillRect(a, ay - 5 + q * 22, (x1 - a) * line * (q ? .93 : 1), 8); }
      let x = x0; g.lineWidth = 1.6; g.strokeStyle = C[4];
      for (let q = 0; q < S; q++) {
        const i = src[q], goal = room * (.45 + .8 * hash(i + q * 7)); if (was[q] !== i) was[q] = i;
        bar[q] = bar[q] ? near(bar[q], goal, 8, dt) : goal; g.fillStyle = C[3]; g.fillRect(x, cy - 5, bar[q] * line, 8); x += bar[q] + 5; cite[q] = x + 4;
        g.globalAlpha = see; write(g, num[q], x, cy + 5, sans(15, 700), C[4]); g.globalAlpha = 1; x += 17;
        const h = tape(i) ? sh * .58 : sh, gx = X[i] + (tape(i) ? tw / 2 : sw * .5 + slant * sh * .85), gy = Y[i] - up[i] * sh * .42 - lit[i] * sh * .3 - h;
        if (t < .55) { ex[q] = cite[q]; ey[q] = cy + 12; } else { ex[q] = near(ex[q], gx, 9, dt); ey[q] = near(ey[q], gy, 9, dt); if (abs(ex[q] - gx) + abs(ey[q] - gy) > .5) busy = true;
          const m = max(18, (ey[q] - cy) * .45); g.beginPath(); g.moveTo(cite[q], cy + 12); g.bezierCurveTo(cite[q], cy + 12 + m, ex[q], ey[q] - m, ex[q], ey[q]); g.stroke();
          g.globalAlpha = lit[i]; const nx = gx - (tape(i) ? 0 : slant * sh * .4), nyy = gy + h * .5; g.fillStyle = C[4]; g.fillRect(nx - 7, nyy - 8, 14, 16); write(g, num[q], nx, nyy + 5, small, C[0], 'center'); g.globalAlpha = 1; }
      }
      if (see) { g.globalAlpha = see; g.font = big; g.textAlign = 'center'; g.lineWidth = 7; g.strokeStyle = C[0]; g.strokeText('?', qx, qy - 2); g.fillStyle = C[4]; g.fillText('?', qx, qy - 2); g.globalAlpha = 1; }
      return busy || (calm.matches || keyed || s.over ? false : max(60, (later - t) * 1000));
    }
  };
}

function budget(s) {
  const { g } = s, inputs = $$('input', s.box), n = inputs.length, name = inputs.map(e => e.dataset.name), amt = inputs.map(e => +e.dataset.amount), GOAL = 21.3;
  const cut = new Float64Array(n), seen = new Float64Array(n), X = new Float32Array(n), tall = new Float32Array(n), lean = new Float32Array(n), label = amt.map(() => ''), last = amt.map(() => -1);
  const P = 26, fly = Array.from({ length: P }, () => ({ k: 1, x: 0, y: 0, w: 0 }));
  let left = GOAL, fill = 0, w = 60, k = 3.7, base = 0, gy = 0, gh = 14, x0 = 0, x1 = 0, hot = -1, pull = -1, from = 0, y0 = 0, held = 0, moved = false, owed = 0, turn = 0, won = -1, sum = '', sumV = -1, fs = 60, f1 = '', f2 = '', f3 = '', cy = 0, pound = '£', sumW = 0;
  const total = () => { let t = 0; for (let i = 0; i < n; i++) t += cut[i]; return t; };
  function take(i, v) {
    const old = cut[i]; v = clamp(v, 0, min(amt[i], old + GOAL - total())); if (v === old) return; cut[i] = v; owed += max(0, v - old); left = GOAL - total(); if (left < .05) { left = 0; let rest = GOAL; for (let j = 0; j < n; j++) if (j !== i) { cut[j] = round(cut[j] * 10) / 10; rest -= cut[j]; } cut[i] = round(rest * 10) / 10; }
    while (owed > .6) { owed -= .6; const f = fly[turn = (turn + 1) % P]; if (calm.matches) continue; f.k = 0; f.x = X[i]; f.w = w; f.y = base - (amt[i] - v) * k; }
    if (!left && won < 0) { won = 0; pull = -1; } else if (left) won = -1;
    inputs.forEach((e, j) => { e.value = cut[j]; e.setAttribute('aria-valuetext', `£${cut[j].toFixed(1)}m taken from £${amt[j]}m, ${left ? `£${left.toFixed(1)}m still to find` : 'all £21.3m found'}`); });
    s.wake();
  }
  inputs.forEach((e, i) => {
    e.addEventListener('input', () => take(i, +e.value));
    e.addEventListener('focus', () => { hot = i; s.wake(); }); e.addEventListener('blur', () => { hot = -1; s.wake(); });
  });
  $('button', s.box).addEventListener('click', () => { for (let i = 0; i < n; i++) take(i, 0); });
  const at = x => { for (let i = 0; i < n; i++) if (x >= X[i] - 4 && x <= X[i] + w + 4) return i; return -1; };
  return {
    size() {
      x0 = s.l; x1 = s.W - s.r; const p = s.H > s.W, gap = clamp((x1 - x0) * .018, 5, 12); w = (x1 - x0 - gap * (n - 1)) / n; base = s.H;
      fs = p ? clamp((x1 - x0) * .17, 44, 92) : 38; cy = s.top + (p ? fs * .9 : 30); sumV = -1; f1 = show(fs); f2 = sans(p ? 19 : 16, 700); f3 = sans(w < 48 ? 13 : clamp(w * .24, 13, 19), 700);
      gy = cy + (p ? 48 : 16); gh = p ? 16 : 10; pound = wide(g, '£113.6m', f3) < w + 2 ? '£' : ''; k = (s.H - gy - gh - (p ? 62 : 34)) / amt[0];
      const f = sans(p ? w < 48 ? 15 : clamp(w * .28, 14, 24) : 13, 700);
      for (let i = 0; i < n; i++) { X[i] = x0 + i * (w + gap); tall[i] = wide(g, name[i], f); last[i] = -1; const e = inputs[i].style; e.left = X[i] + 'px'; e.width = w + 'px'; e.top = gy + gh + 8 + 'px'; e.bottom = 0; }
      this.f = f;
    },
    move() { hot = pull >= 0 ? pull : at(s.x); if (pull >= 0 && s.mouse && (moved || abs(s.y - y0) > 3)) { moved = true; take(pull, from + (s.y - y0) / k); } },
    press() { pull = at(s.x); hot = pull; if (pull < 0) return; from = cut[pull]; y0 = s.y; held = 0; moved = false; },
    lift(ok) { if (ok && pull >= 0 && !moved && held < .25) take(pull, cut[pull] + 1); pull = -1; if (!s.mouse) hot = -1; },
    draw(dt, t) {
      let busy = t < 1.6;
      if (pull >= 0 && !moved) { busy = true; held += dt; if (held > .25) take(pull, cut[pull] + min(14, 3 + held * 4) * min(dt, .05)); }
      const done = GOAL - left; fill = near(fill, done, left ? 9 : 16, dt); if (abs(fill - done) > .01) busy = true; else fill = done;
      const grow = out((t - .5) / .5), v = round((left || GOAL) * 10); if (v !== sumV) { sumV = v; sum = `£${(v / 10).toFixed(1)}m`; sumW = wide(g, sum, f1) + 10; }
      if (won >= 0 && won < 2.8) { won += dt; busy = true; }
      const wipe = won >= 0 && !calm.matches ? won : 9, a = soft((wipe - .3) / .42), b = soft((wipe - .68) / .5);
      const dip = won >= 0 && !calm.matches ? clamp(won - .9, 0, 9) : 9;
      for (let i = 0; i < n; i++) {
        seen[i] = near(seen[i], cut[i], 16, dt); if (abs(seen[i] - cut[i]) > .01) busy = true;
        const goal = hot === i ? 1 : 0; lean[i] = near(lean[i], goal, 14, dt); if (abs(lean[i] - goal) > .01) busy = true;
        const e = out((t - .12 - i * .07) / .7), full = amt[i] * k * e, d = dip - i * .06, hop = d > 0 && d < 1.4 ? sin(d * 13) * exp(-d * 4) * 16 : 0, h = max(0, (amt[i] - seen[i]) * k * e + hop), x = X[i], y = base - h;
        if (seen[i] > .05) { g.strokeStyle = C[3]; g.lineWidth = 1.2; g.setLineDash(this.dash); g.strokeRect(x + .6, base - full, w - 1.2, full + 4); g.setLineDash(this.none); }
        const lit = lean[i] > .5; g.fillStyle = lit ? C[4] : C[3]; g.fillRect(x, y, w, h + 2);
        g.fillStyle = C[1]; for (let q = 5; q < amt[i]; q += 5) { const z = base - q * k * e; if (z > y + 3) g.fillRect(x, round(z), w, 1); }
        g.save(); g.translate(x + w / 2, base - 14); g.rotate(-Math.PI / 2); g.globalAlpha = clamp((t - .5 - i * .06) / .3);
        const base0 = parseFloat(this.f.slice(4)) * .35; write(g, name[i], 0, base0, this.f, C[4]); g.restore();
        g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = lit ? C[4] : C[3]; g.fillRect(x, base - 20 - tall[i], w, tall[i] + 24); g.translate(x + w / 2, base - 14); g.rotate(-Math.PI / 2); g.globalAlpha = clamp((t - .5 - i * .06) / .3); write(g, name[i], 0, base0, this.f, C[0]); g.restore();
        const q = round((amt[i] - seen[i]) * 10); if (q !== last[i]) { last[i] = q; label[i] = pound + (q / 10).toFixed(1) + (pound && 'm'); }
        g.globalAlpha = clamp((t - .7) / .3); write(g, label[i], x + w / 2, min(y, base - full, base - 22 - tall[i]) - 9, f3, C[4], 'center'); g.globalAlpha = 1;
      }
      if (wipe > .3 && wipe < 1.2) { const top = lerp(gy, s.H, b); g.fillStyle = C[4]; g.fillRect(0, top, s.W, max(0, lerp(gy, s.H, a) - top)); }
      const gw = (x1 - x0) * grow; g.fillStyle = C[0]; g.fillRect(x0, gy, gw, gh); g.fillStyle = C[4]; g.fillRect(x0, gy, gw * fill / GOAL, gh);
      for (let i = 0; i < P; i++) {
        const f = fly[i]; if (f.k >= 1) continue; busy = true; f.k = min(1, f.k + dt / .55); const e = soft(f.k), gx = x0 + (x1 - x0) * fill / GOAL, fw = lerp(f.w, 12, e);
        g.fillStyle = C[4]; g.fillRect(lerp(f.x, gx - 6, e), lerp(f.y, gy, e) - sin(f.k * 3.1416) * 40, fw, lerp(4, gh, e));
      }
      g.globalAlpha = clamp((t - .3) / .4); write(g, sum, x0 - 2, cy, f1, C[4]); g.globalAlpha *= 1;
      if (s.H > s.W) write(g, left ? 'still to find' : 'found, all of it', x0, cy + 30, f2, C[4]); else write(g, left ? 'still to find' : 'found, all of it', x0 + sumW, cy, f2, C[4]);
      g.globalAlpha = 1; return busy;
    },
    dash: [5, 5], none: []
  };
}

function trial(s) {
  const { g } = s, N = 19, x = new Float32Array(N), y = new Float32Array(N), vx = new Float32Array(N), vy = new Float32Array(N), hx = new Float32Array(N), hy = new Float32Array(N), side = new Int8Array(N), free = new Uint8Array(N), blink = new Float32Array(N).fill(9);
  let r = 24, cx = 0, py = 0, floorY = 0, L = 0, R = 0, go = 1e9, ly = 0, fa = '', fb = '', nA = '0', nB = '0', A = 0, B = 0, back = 0, px = 0, pyy = 0, sx = 0, sy = 0, wink = 0;
  const names = $$('[data-name]', s.box).map(e => e.dataset.name);
  function drop(t) { for (let i = 0; i < N; i++) { side[i] = random() < .5 ? -1 : 1; free[i] = 0; } go = t + .55; back = 1; s.wake(); }
  function step(h, t) {
    for (let i = 0; i < N; i++) {
      if (!free[i]) { if (t > go + i * .032) { free[i] = 1; back = 0; vx[i] = (cx - x[i]) * 1.2; vy[i] = 60; } else { x[i] = near(x[i], hx[i], 9, h); y[i] = near(y[i], hy[i], 9, h); vx[i] = vy[i] = 0; } continue; }
      vy[i] += 1900 * h; if (y[i] < py - r) vx[i] += (cx + side[i] * r * .3 - x[i]) * 90 * h - vx[i] * 7 * h;
      vx[i] *= 1 - .8 * h; x[i] += vx[i] * h; y[i] += vy[i] * h;
      const dx = x[i] - cx, dy = y[i] - py, d = hypot(dx, dy) || 1;
      if (dy < 0 && d < r) { const nx = dx / d || side[i], ny = dy / d, v = vx[i] * nx + vy[i] * ny; x[i] = cx + nx * r; y[i] = py + ny * r; if (v < 0) { vx[i] -= 1.5 * v * nx; vy[i] -= 1.5 * v * ny; } vx[i] += side[i] * 260 * h * 8; }
      if (y[i] > py - r * .4) { const e = side[i] * (x[i] - cx) - r - 1.5; if (e < 0) { x[i] -= side[i] * e; if (vx[i] * side[i] < 0) vx[i] *= -.4; } }
      if (x[i] < L + r) { x[i] = L + r; if (vx[i] < 0) vx[i] *= -.4; } if (x[i] > R - r) { x[i] = R - r; if (vx[i] > 0) vx[i] *= -.4; }
      if (y[i] > floorY - r) { y[i] = floorY - r; if (vy[i] > 0) vy[i] = vy[i] > 90 ? -vy[i] * .32 : 0; vx[i] *= 1 - 5 * h; }
      if (s.over && side[i] < 0 && y[i] > py) { const ax = x[i] - s.x, ay = y[i] - s.y, m = r * 2.1, e = hypot(ax, ay) || 1; if (e < m) { x[i] += ax / e * (m - e) * .5; y[i] += ay / e * (m - e) * .5; vx[i] += ax / e * 2600 * h; vy[i] += (ay / e - .3) * 2600 * h; } }
    }
    for (let q = 0; q < 3; q++) for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      if (!free[i] || !free[j]) continue; const dx = x[j] - x[i], dy = y[j] - y[i], d2 = dx * dx + dy * dy, m = 2 * r + 2; if (d2 >= m * m || !d2) continue;
      const d = sqrt(d2), nx = dx / d, ny = dy / d, p = (m - d) * .5; x[i] -= nx * p; y[i] -= ny * p; x[j] += nx * p; y[j] += ny * p;
      const v = (vx[j] - vx[i]) * nx + (vy[j] - vy[i]) * ny; if (v < 0) { const c = -v * .62; vx[i] -= nx * c; vy[i] -= ny * c; vx[j] += nx * c; vy[j] += ny * c; }
    }
    for (let i = 0; i < N; i++) if (free[i]) { if (y[i] > floorY - r) y[i] = floorY - r; x[i] = clamp(x[i], L + r, R - r); if (y[i] > py - r * .4) x[i] = side[i] < 0 ? min(x[i], cx - r - 1.5) : max(x[i], cx + r + 1.5); }
  }
  $('button', s.box).addEventListener('click', () => { drop(s.t); if (calm.matches) go = -9; });
  return {
    size() {
      L = s.l ? 0 : 0; R = s.W; cx = (s.l + s.W - (s.l ? s.r : 0)) / 2; floorY = s.H; const tallish = s.H > s.W, bw = min(cx - L, R - cx);
      const per = tallish ? 6 : 10; r = tallish ? clamp(min(bw * 2 / 13, (s.H - s.top) / 15), 12, 60) : clamp(s.H / 15, 11, 24); const rows = Math.ceil(N / per);
      for (let i = 0; i < N; i++) { const j = floor(i / per), m = min(per, N - j * per); hx[i] = cx + (i % per - (m - 1) / 2) * (r * 2.1); hy[i] = s.top + r + 4 + j * r * 2.1; }
      py = s.top + rows * r * 2.1 + r * (tallish ? 1.1 : .9); ly = s.top + (tallish ? 12 : 0); fa = show(tallish ? clamp(bw * .62, 80, 260) : clamp(s.H * .34, 60, 120)); fb = sans(tallish ? clamp(bw * .1, 17, 24) : 15, 700);
      for (let i = 0; i < N; i++) if (!free[i]) { x[i] = hx[i]; y[i] = hy[i]; } else { x[i] = side[i] < 0 ? (L + cx) / 2 + (random() - .5) * r : (cx + R) / 2 + (random() - .5) * r; y[i] = floorY - r - i * r * .6; }
    },
    open() { drop(0); for (let i = 0; i < N; i++) { x[i] = hx[i]; y[i] = hy[i]; } go = calm.matches ? -9 : .6; },
    press() { sx = s.x; sy = s.y; },
    lift(ok) { if (ok && hypot(s.x - sx, s.y - sy) < 9) { drop(s.t); if (calm.matches) go = -9; } },
    draw(dt, t) {
      if (calm.matches) for (let i = 0, m = back ? 700 : 60; i < m; i++) step(.006, 1e6); else { const n = max(2, round(dt / .005)); for (let i = 0; i < n; i++) step(dt / n, t); }
      let e = 0, a = 0, b = 0; for (let i = 0; i < N; i++) { e = max(e, abs(vx[i]) + abs(vy[i])); if (free[i] && y[i] > py) side[i] < 0 ? a++ : b++; }
      if (a !== A) nA = String(A = a); if (b !== B) nB = String(B = b);
      const k = out((t - .1) / .6), ml = (L + s.l + cx) / 2, mr = (cx + R - (s.l ? s.r : 0)) / 2, ny = ly + (s.H > s.W ? 34 : 18) + parseFloat(fa.slice(4)) * .8;
      const gone = calm.matches ? 1 : soft((t - go - .1) / .4); g.globalAlpha = gone; write(g, nA, ml, ny, fa, C[1], 'center'); write(g, nB, mr, ny, fa, C[1], 'center'); g.globalAlpha = 1; g.fillStyle = s.fg; g.fillRect(cx - 1.5, py, 3, (s.H - py) * k); g.globalAlpha = gone;
      write(g, names[0], ml, ly + 14, fb, s.fg, 'center'); write(g, names[1], mr, ly + 14, fb, s.fg, 'center'); g.globalAlpha = 1;
      const tx = s.over ? s.x : cx - (cx - L) * .5, ty = s.over ? s.y : floorY - r * 2; px = near(px, tx, 10, dt); pyy = near(pyy, ty, 10, dt);
      if (t > wink && !calm.matches) { wink = t + 1.6 + random() * 2.4; blink[floor(random() * N)] = 0; }
      for (let i = 0; i < N; i++) {
        const q = back && t < 1 ? out((t - .08 - i * .018) / .28) : 1, R1 = r * q; if (R1 <= 0) continue;
        g.fillStyle = side[i] < 0 && y[i] > py ? C[4] : s.fg; g.beginPath(); g.arc(x[i], y[i], R1, 0, TAU); g.fill();
        if (side[i] > 0 && y[i] > py - r) {
          const dx = px - x[i], dy = pyy - y[i], d = hypot(dx, dy) || 1, m = min(r * .42, d * .3); blink[i] += dt; const c = blink[i] < .16 ? abs(blink[i] / .08 - 1) : 1;
          g.fillStyle = C[0]; g.beginPath(); g.ellipse(x[i] + dx / d * m, y[i] + dy / d * m, r * .42, r * .42 * max(.08, c), 0, 0, TAU); g.fill();
        }
      }
      let wk = false; for (let i = 0; i < N; i++) if (blink[i] < .2) wk = true;
      return t < go + 1.2 || e > 14 || wk || abs(px - tx) + abs(pyy - ty) > .5 || (s.over && s.idle < .4) || (calm.matches ? false : max(30, (wink - t) * 1000));
    }
  };
}

function tax(s) {
  const { g } = s, [inc, bend] = $$('input', s.box), TOP = 160000, EDGE = [0, 12570, 50270, 100000, 125140, TOP], RATE = [0, .2, .4, .6, .45], PCT = ['', '20%', '40%', '60%', '45%'], HIGH = .5;
  const bands = y => { let t = 0; for (let i = 0; i < 5; i++) t += max(0, min(i === 4 ? 1e9 : EDGE[i + 1], y) - EDGE[i]) * RATE[i]; return t; };
  const rate = (y, k) => k < .01 ? HIGH * y / TOP : HIGH * log(1 + k * y / TOP) / log(1 + k);
  const due = (y, k) => { const a = k / TOP; return k < .01 ? HIGH * y * y / TOP / 2 : HIGH / log(1 + k) * ((1 + a * y) * log(1 + a * y) - a * y) / a; };
  const stepAt = y => { let i = 4; while (i && y < EDGE[i]) i--; return RATE[i]; };
  const toK = v => exp(v / 100 * 7.2) - 1;
  let x0 = 0, x1 = 0, yb = 0, yt = 0, y = +inc.value, seen = y, v = +bend.value, b = 0, grab = false, f1 = '', f2 = '', f3 = '', tag = '', tA = '', tB = '', c0 = -1, c1 = -1, c2 = -1, hy = 0, hx = 0, lift = 0, ticks = [[0, '£0'], [50000, '£50k'], [100000, '£100k'], [150000, '£150k']], tall = true, ny = 0;
  const px = m => x0 + (x1 - x0) * m / TOP, py = r => yb - (yb - yt) * r / .62;
  const say = () => { inc.setAttribute('aria-valuetext', `${money(y)} a year. Bands ${money(bands(y))}, curve ${money(due(y, toK(v)))}`); bend.setAttribute('aria-valuetext', v < 2 ? 'Straight line' : `${round(v)} out of 100`); };
  inc.addEventListener('input', () => { y = +inc.value; say(); s.wake(); }); bend.addEventListener('input', () => { v = +bend.value; say(); s.wake(); });
  function pull() {
    const u = clamp((s.x - x0) / (x1 - x0), .04, .96), want = clamp((yb - s.y) / (yb - yt) * .62 / HIGH, u, .995); let a = 0, z = 100;
    for (let i = 0; i < 18; i++) { const m = (a + z) / 2; rate(u * TOP, toK(m)) / HIGH < want ? a = m : z = m; } v = (a + z) / 2; bend.value = v; say();
  }
  const close = () => { const u = (s.x - x0) / (x1 - x0) * TOP; return abs(py(rate(clamp(u, 0, TOP), toK(v))) - s.y) < (s.mouse ? 20 : 30); };
  let hand = ''; const point = v => { if (v !== hand) s.cv.style.cursor = hand = v; };
  const pick = () => { y = clamp(round((s.x - x0) / (x1 - x0) * TOP / 500) * 500, 0, TOP); inc.value = y; say(); };
  say();
  return {
    size() {
      tall = s.H > s.W; x0 = s.l; x1 = s.W; const w = x1 - x0; yb = s.H - (tall ? max(52, s.foot + 22) : 26); const fs = tall ? clamp(w * .082, 24, 50) : 20;
      f1 = show(fs); f2 = sans(tall ? 17 : 14, 700); f3 = sans(14, 700); ny = s.top + (tall ? 18 : 12); yt = ny + (tall ? fs * 1.2 + 62 : 34);
      for (const [e, a, z] of [[inc, yb - 6, 40], [bend, yt, yb - yt - 60]]) { e.style.left = x0 + 'px'; e.style.right = '0'; e.style.top = a + 'px'; e.style.height = z + 'px'; } this.f4 = show(clamp(w * .045, 14, 26));
    },
    move() { if (grab) pull(); else { point(close() ? 'grab' : 'ew-resize'); if (s.mouse || s.held) pick(); } },
    press() { grab = close(); if (grab) { point('grabbing'); pull(); } else pick(); },
    lift() { grab = false; point('ew-resize'); },
    draw(dt, t) {
      const goal = t < .75 ? 0 : v; b = near(b, goal, grab ? 30 : 6, dt); seen = near(seen, y, 18, dt); lift = near(lift, grab ? 1 : 0, 14, dt);
      const busy = t < 1.4 || abs(b - goal) > .05 || abs(seen - y) > 20 || abs(lift - (grab ? 1 : 0)) > .01, k = toK(b), e = out((t - .1) / .7), w = x1 - x0;
      g.beginPath(); g.moveTo(px(EDGE[1]), yb); for (let i = 1; i < 5; i++) { const h = py(RATE[i] * out((t - .1 - i * .09) / .55)); g.lineTo(px(EDGE[i]), h); g.lineTo(i === 4 ? s.W + 2 : px(EDGE[i + 1]), h); } g.lineTo(s.W + 2, yb); g.closePath(); g.fillStyle = C[0]; g.fill();
      const line = () => { g.beginPath(); for (let i = 0; i <= 64; i++) { const m = TOP * (i / 64) ** 1.6, X = px(m), Y = py(rate(m, k)); i ? g.lineTo(X, Y) : g.moveTo(X, Y); } };
      g.lineCap = 'round'; g.lineJoin = 'round'; const show2 = soft((t - .35) / .5); g.save(); g.beginPath(); g.rect(0, 0, x0 + w * show2 + 2, s.H); g.clip(); line(); g.strokeStyle = C[0]; g.lineWidth = tall ? 5 : 4; g.stroke();
      g.save(); g.beginPath(); for (let i = 1; i < 5; i++) { const h = py(RATE[i]); g.rect(px(EDGE[i]), h, (i === 4 ? s.W : px(EDGE[i + 1])) - px(EDGE[i]) + .5, yb - h); } g.clip(); line(); g.strokeStyle = C[4]; g.stroke(); g.restore(); g.restore();
      const al = clamp((t - .7) / .3); g.globalAlpha = al; for (let i = 1; i < 5; i++) { const a = px(EDGE[i]), z = i === 4 ? s.W : px(EDGE[i + 1]), h = py(RATE[i]); write(g, PCT[i], (a + z) / 2, h + (tall ? 30 : 17), z - a < 60 ? f3 : this.f4, C[4], 'center'); }
      for (let i = 0; i < 4; i++) write(g, ticks[i][1], px(ticks[i][0]) + (i ? 0 : 0), yb + 20, f3, C[0], i ? 'center' : 'left');
      const X = px(seen), sa = py(stepAt(seen)), sb = py(rate(seen, k)), hi = min(sa, sb);
      g.lineWidth = 1.5; g.strokeStyle = C[0]; g.beginPath(); g.moveTo(X, yt - 14); g.lineTo(X, sa); g.stroke(); g.strokeStyle = C[4]; g.beginPath(); g.moveTo(X, sa); g.lineTo(X, yb); g.stroke();
      g.fillStyle = C[0]; g.beginPath(); g.moveTo(X, yb + 1); g.lineTo(X - 7, yb + 9); g.lineTo(X + 7, yb + 9); g.fill();
      for (let i = 0; i < 2; i++) { const Y = i ? sb : sa; g.beginPath(); g.arc(X, Y, 7, 0, TAU); g.fillStyle = i ? C[4] : C[0]; g.fill(); g.strokeStyle = i ? C[0] : C[4]; g.lineWidth = 2.5; g.stroke(); }
      hx = px(TOP * .16); hy = py(rate(TOP * .16, k)); const rr = (tall ? 13 : 11) + lift * 3; g.fillStyle = C[4]; g.strokeStyle = C[0]; g.lineWidth = 3; g.beginPath(); g.arc(hx, hy, rr, 0, TAU); g.fill(); g.stroke(); g.fillStyle = C[0]; g.beginPath(); g.moveTo(hx, hy - 7); g.lineTo(hx - 4, hy - 2); g.lineTo(hx + 4, hy - 2); g.moveTo(hx, hy + 7); g.lineTo(hx - 4, hy + 2); g.lineTo(hx + 4, hy + 2); g.fill();
      const n0 = round(seen / 100) * 100, n1 = round(bands(seen)), n2 = round(due(seen, k)); if (n0 !== c0) tag = `On ${money(c0 = n0)} a year`; if (n1 !== c1) tA = money(c1 = n1); if (n2 !== c2) tB = money(c2 = n2);
      if (tall) { const half = x0 + w * .47, d = parseFloat(f1.slice(4)); write(g, tag, x0, ny, f2, C[0]); write(g, tA, x0, ny + d * 1.15, f1, C[0]); write(g, tB, half, ny + d * 1.15, f1, C[0]); write(g, 'under the bands', x0, ny + d * 1.15 + 24, f2, C[0]); write(g, 'under the curve', half, ny + d * 1.15 + 24, f2, C[0]); }
      else { const a = x0 + w * .02 + 0, q = (s.W - s.r - x0) / 3; write(g, tag, x0, ny + 4, f2, C[0]); write(g, tA, x0 + q * 1.36, ny + 5, f1, C[0]); write(g, tB, x0 + q * 2.25, ny + 5, f1, C[0]); write(g, 'bands', x0 + q * 1.36, ny + 21, f3, C[0]); write(g, 'curve', x0 + q * 2.25, ny + 21, f3, C[0]); }
      g.globalAlpha = 1; return busy;
    }
  };
}

function lines(s) {
  const { g } = s, N = 172, A = 13, V = new Float32Array(N * A), on = new Float32Array(N), paths = [], [axis, spot] = $$('input', s.box), base = document.createElement('canvas'), h = base.getContext('2d');
  for (let i = 0; i < N; i++) { const q = hash(i + 400), kind = q < .38 ? 0 : q < .7 ? 1 : 2, off = hash(i + 900) + hash(i + 1300) - 1, turn = hash(i + 77) * 2; for (let a = 0; a < A; a++) { const own = hash(i * 13 + a * 71 + 5) - .5; V[i * A + a] = .5 + .47 * Math.tanh((sin(a * (.62 + kind * .13) + kind * 2.1) * .62 + off * (.62 + .3 * sin(a * .9 + kind)) + sin(a * .8 + turn) * .16 + own * .42) * 1.4); } }
  let x0 = 0, x1 = 0, ya = 0, gap = 40, a = 3, lo = .3, hi = .45, La = .3, Ha = .45, Ay = 0, pin = false, start = 0, drag = false, used = false, n = -1, txt = '', f1 = '', f2 = '', ty = 0, tall = true, yb = 0;
  const X = v => x0 + v * (x1 - x0), tell = () => { const c = count(); axis.setAttribute('aria-valuetext', `Axis ${a + 1} of 13, ${c} of 172 lines`); spot.setAttribute('aria-valuetext', `${round((lo + hi) * 50)} percent along axis ${a + 1}, ${c} of 172 lines`); };
  const count = () => { let c = 0; for (let i = 0; i < N; i++) { const v = V[i * A + a]; if (v >= lo && v <= hi) c++; } return c; };
  axis.addEventListener('input', () => { used = true; a = +axis.value - 1; tell(); s.wake(); });
  spot.addEventListener('input', () => { used = true; const m = +spot.value / 100; lo = m - .07; hi = m + .07; tell(); s.wake(); });
  const value = () => clamp(tall ? (s.x - x0) / (x1 - x0) : (yb - s.y) / (yb - ya)), seek = () => { a = clamp(round(tall ? (s.y - ya) / gap : (s.x - x0) / gap), 0, A - 1); };
  tell();
  return {
    size() {
      tall = s.H > s.W; x0 = s.l ? tall ? 6 : s.l : 0; x1 = s.W - (s.l ? tall ? 6 : s.r : 10); f1 = show(tall ? clamp((s.W) * .13, 40, 84) : 30); f2 = sans(tall ? 19 : 16, 700); const fs = parseFloat(f1.slice(4)); ty = s.top + fs * (tall ? .84 : .74); ya = ty + (tall ? 54 : 22); yb = s.H - 6; gap = tall ? (s.H - ya) / (A - .35) : (x1 - x0) / (A - 1); Ay = (tall ? ya : x0) + a * gap;
      paths.length = 0; const d = s.d, all = new Path2D();
      if (!tall) for (let i = 0; i < N; i++) { const p = new Path2D(), Y = q => yb - V[i * A + q] * (yb - ya); p.moveTo(0, Y(0)); p.lineTo(x0, Y(0)); for (let q = 1; q < A; q++) { const x = x0 + q * gap; p.bezierCurveTo(x - gap * .55, Y(q - 1), x - gap * .45, Y(q), x, Y(q)); } p.lineTo(s.W + 4, Y(A - 1)); paths.push(p); all.addPath(p); }
      else for (let i = 0; i < N; i++) { const p = new Path2D(); p.moveTo(X(V[i * A]), ya - 8); p.lineTo(X(V[i * A]), ya); for (let q = 1; q < A; q++) { const y = ya + q * gap, m = X(V[i * A + q - 1]), z = X(V[i * A + q]); p.bezierCurveTo(m, y - gap * .58, z, y - gap * .42, z, y); } const e = X(V[i * A + A - 1]); p.lineTo(e, s.H + 4); paths.push(p); all.addPath(p); }
      base.width = s.cv.width; base.height = s.cv.height; h.setTransform(d, 0, 0, d, 0, 0); h.clearRect(0, 0, s.W, s.H); h.strokeStyle = C[3]; h.lineWidth = tall ? 1.1 : .9; h.stroke(all); h.fillStyle = C[2]; for (let q = 0; q < A; q++) tall ? h.fillRect(0, round(ya + q * gap), s.W, 1) : h.fillRect(round(x0 + q * gap), ya - 4, 1, s.H);
      const e = axis.style; e.left = '0'; e.right = '0'; e.top = ya - 14 + 'px'; e.height = s.H - ya + 8 + 'px'; const z = spot.style; z.left = '0'; z.right = '0'; z.top = ya - 14 + 'px'; z.height = s.H - ya + 8 + 'px';
    },
    move() {
      if (s.held && !tall && !s.mouse) { seek(); const v = value(); lo = v - .1; hi = v + .1; return tell(); }
      if (s.held) { const v = value(); if (drag || abs(v - start) > .012) { drag = true; pin = true; lo = min(v, start); hi = max(v, start); tell(); } return; }
      if (!pin && s.mouse && s.y > ya - 40) { used = true; seek(); const v = value(); lo = v - .06; hi = v + .06; }
    },
    press() { used = true; drag = false; pin = false; seek(); start = value(); lo = start - (tall ? .06 : .1); hi = start + (tall ? .06 : .1); tell(); },
    lift() { drag = false; },
    draw(dt, t) {
      let busy = t < 1.3; const e = soft((t - .1) / .9);
      if (!used && !calm.matches && t > 1) { const m = .5 + .34 * sin((t - 1) * .7); lo = m - .07; hi = m + .07; busy = true; }
      La = near(La, lo, 24, dt); Ha = near(Ha, hi, 24, dt); const gy = (tall ? ya : x0) + a * gap; Ay = near(Ay, gy, 20, dt); if (abs(La - lo) + abs(Ha - hi) > .001 || abs(Ay - gy) > .3) busy = true;
      g.save(); g.beginPath(); const edge = ya - 10 + (s.H - ya + 60) * e; if (!tall) g.rect(0, 0, (s.W + 4) * e, s.H); else { g.moveTo(0, 0); g.lineTo(s.W, 0); g.lineTo(s.W, edge); for (let q = 12; q >= 0; q--) g.lineTo(s.W * q / 12, edge - (1 - e) * 60 * (.5 + .5 * sin(q * 2.4))); g.closePath(); } g.clip(); g.drawImage(base, 0, 0, s.W, s.H);
      let c = 0; g.strokeStyle = C[0]; g.lineWidth = tall ? 1.5 : 1.1; const gate = clamp((t - .8) / .3);
      for (let i = 0; i < N; i++) { const v = V[i * A + a], hit = v >= lo && v <= hi ? 1 : 0; c += hit; on[i] = near(on[i], hit, 13, dt); if (abs(on[i] - hit) > .02) busy = true; else on[i] = hit; const o = on[i] * gate; if (o > .02) { g.globalAlpha = o; g.stroke(paths[i]); } }
      g.restore(); g.globalAlpha = gate;
      if (!tall) { const p = yb - clamp(Ha) * (yb - ya), q = yb - clamp(La) * (yb - ya); g.fillStyle = C[0]; g.fillRect(Ay - 3, p, 6, q - p); g.fillRect(Ay - 9, p - 2, 18, 4); g.fillRect(Ay - 9, q - 2, 18, 4); }
      const p = X(clamp(La)), q = X(clamp(Ha)); g.fillStyle = C[0]; if (tall) g.fillRect(p, Ay - 4, q - p, 8), g.fillRect(p - 2, Ay - 11, 4, 22), g.fillRect(q - 2, Ay - 11, 4, 22);
      if (c !== n) txt = String(n = c); const l = s.l; write(g, txt, l, ty, f1, C[0]); g.font = f1; write(g, 'of 172 lines', l + this.pad(txt), ty, f2, C[0]); g.globalAlpha = 1; return busy;
    },
    w: 0, last: '', pad(v) { if (v !== this.last || this.fw !== f1) { this.last = v; this.fw = f1; this.w = wide(g, v, f1) + 12; } return this.w; }
  };
}

function proofs(s) {
  const { g } = s, N = 224, J = Float32Array.from({ length: N * 2 }, (_, i) => hash(i + 60) - .5), T = 8, tries = Array.from({ length: T }, () => ({ on: 0, x: 0, y: 0, vx: 0, vy: 0, a: 0, va: 0, k: 0, w: 0, text: '', ok: false, slot: 0 })), mine = [];
  const prime = n => { for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return n > 1; }, whole = n => floor(sqrt(n) + 1e-9) ** 2 === n, pick = (a, b) => a + floor(random() * (b - a + 1)), slip = () => random() < .5 ? 0 : [-2, -1, 1, 2, 10][pick(0, 4)];
  const CLAIM = [
    () => { const n = pick(15, 98) * 2 + 1; return [`${n} is prime`, prime(n)]; },
    () => { const a = pick(6, 19), b = pick(6, 14), c = a * b + slip(); return [`${a} × ${b} = ${c}`, a * b === c]; },
    () => { const a = pick(120, 780), b = pick(110, 690), c = a + b + slip(); return [`${a} + ${b} = ${c}`, a + b === c]; },
    () => { const r = pick(11, 24), n = r * r + slip(); return [`${n} is a square`, whole(n)]; }
  ];
  let cols = 16, rows = 14, cw = 26, ch = 26, x0 = 0, x1 = 0, y0 = 0, rest = 0, gh = 40, f1 = '', f2 = '', yes = 0, no = 0, nn = -1, right = '', tick = 6, dent = 0, dv = 0, dx = 0, turn = 0, auto = 2.3, kind = 0, slots = 10, gy = 0, sent = 0, flash = 0;
  const say = () => right = yes + no ? `tries: ${yes} in, ${no} out` : `${N} merged`;
  function send(x, y) {
    let c = CLAIM[kind++ % 4](); for (let i = 0; i < 6 && sent % 2 === (c[1] ? 1 : 0); i++) c = CLAIM[(kind - 1) % 4]();
    sent++; const b = tries[turn = (turn + 1) % T]; b.on = 1; b.text = c[0]; b.ok = c[1]; b.w = wide(g, c[0], f2) + 22; b.x = clamp(x, x0 + b.w / 2, x1 - b.w / 2); b.y = clamp(y, rest + gh + 40, s.H + 24); b.a = b.va = b.vx = 0; b.vy = 0; b.k = 0; b.slot = yes; auto = s.t + 5; s.wake();
  }
  function judge(b) { if (b.ok) { b.on = 3; b.k = 0; yes++; dv = -170; } else { b.on = 4; b.k = 0; no++; b.vx = (random() - .5) * 240; b.vy = 330; b.va = (random() < .5 ? -1 : 1) * (1 + random() * 1.6); dv = -420; } dx = b.x; say(); s.box.querySelector('[role=status]').textContent = `${b.text}: ${b.ok ? 'let in' : 'bounced'}`; }
  $('button', s.box).addEventListener('click', () => send(lerp(x0, x1, .25 + random() * .5), s.H + 20));
  const mark = (x, y, k, m) => { g.moveTo(x - m, y); g.lineTo(x - m + m * .8 * min(1, k * 2.5), y + m * .75 * min(1, k * 2.5)); if (k > .4) g.lineTo(x - m * .2 + m * 1.4 * (k - .4) / .6, y + m * .75 - m * 1.75 * (k - .4) / .6); };
  return {
    size() {
      const tall = s.H > s.W; x0 = s.l; x1 = s.W - s.r; y0 = s.top + (tall ? 4 : 0); gh = tall ? 44 : 34; const low = tall ? clamp((s.H - y0) * .27, 130, 280) : clamp(s.H * .27, 60, 100), row = tall ? 38 : 28, area = s.H - y0 - low - gh - row; let top = 0;
      for (const c of [8, 14, 16, 28, 32, 56]) { const r = N / c, m = min((x1 - x0) / c, area / r); if (m > top) { top = m; cols = c; rows = r; } } cw = (x1 - x0) / cols; ch = min(area / rows, cw * 1.25); tick = min(cw, ch) * .27; rest = y0 + rows * ch + row; f1 = sans(tall ? 17 : 14, 700); f2 = sans(tall ? 19 : 16, 700); slots = floor((x1 - x0) / 34); say();
    },
    press() { send(s.x, s.y); }, open() { auto = 2.1; },
    draw(dt, t) {
      let busy = t < 2; const P = clamp((t - .2) / 1.5), n = floor(P * N), line = P * rows, sweep = y0 + line * ch; gy = P < 1 ? sweep : near(gy, rest, 12, dt); if (abs(gy - rest) > .2) busy = true; else gy = rest;
      if (!calm.matches && t > auto && !s.held) { send(lerp(x0, x1, .2 + random() * .6), s.H + 20); auto = t + 3.6; }
      dv += (-dent * 700 - dv * 16) * min(dt, .02); dent += dv * min(dt, .02); if (calm.matches) dent = dv = 0; if (abs(dent) + abs(dv) * .02 > .05) busy = true;
      const see = clamp(t / .25); g.globalAlpha = see; g.fillStyle = C[2]; for (let i = n; i < N; i++) g.fillRect(x0 + (i % cols + .5) * cw - 2, y0 + (floor(i / cols) + .5) * ch - 2, 4, 4);
      g.globalAlpha = 1; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = C[0]; g.lineWidth = max(1.8, tick * .42); g.beginPath();
      for (let i = 0; i < n; i++) mark(x0 + (i % cols + .5) * cw + J[i * 2] * 3, y0 + (floor(i / cols) + .5) * ch + J[i * 2 + 1] * 3, clamp((P * N - i) / 9 + (P >= 1 ? 1 : 0)), tick * (1 + J[i] * .3)); g.stroke();
      for (let i = max(0, yes - slots); i < yes; i++) { let fresh = 1; for (const b of tries) if (b.on === 3 && b.slot === i) fresh = b.k; if (fresh < .5) continue; const x = x0 + 13 + i % slots * 34, y = rest - (s.H > s.W ? 20 : 15); g.fillStyle = C[0]; g.beginPath(); g.arc(x, y, 12 * out((fresh - .5) * 2), 0, TAU); g.fill(); g.strokeStyle = C[4]; g.lineWidth = 2.6; g.beginPath(); mark(x, y, clamp((fresh - .6) / .4), 5.5); g.stroke(); }
      for (const b of tries) {
        if (!b.on) continue; busy = true; b.k += dt; const goal = rest + gh + 22;
        if (calm.matches && b.on === 1) { for (const o of tries) if (o !== b) o.on = 0; judge(b); b.on = 5; b.k = 1; b.y = goal + 24; }
        if (b.on === 1) { b.vy -= 1500 * dt; b.y += b.vy * dt; if (b.y <= goal) { b.y = goal; b.on = 2; b.k = 0; dv -= 90; dx = b.x; } }
        else if (b.on === 2) { if (b.k > .42) judge(b); }
        else if (b.on === 3) { b.k += dt * .6; if (b.k >= 1) b.on = 0; }
        else if (b.on === 4) { b.vy += 900 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt; if (b.y > s.H + 60) b.on = 0; }
        if (!b.on) continue; const e = b.on === 3 ? soft(b.k * 2) : 0; if (e >= 1) continue;
        g.save(); g.translate(b.x, b.y - e * 42); g.rotate(b.a); const bad = b.on > 3 && !b.ok; g.fillStyle = bad ? C[3] : C[4]; g.strokeStyle = C[0]; g.lineWidth = 2; g.beginPath(); g.rect(-b.w / 2, -17, b.w, 34); g.fill(); g.stroke(); write(g, b.text, 0, 6.5, f2, C[0], 'center');
        if (b.on === 2) { g.fillStyle = C[0]; g.fillRect(-b.w / 2, 13, b.w * clamp(b.k / .4), 4); } if (bad) { const q = clamp(b.k / .12); g.lineWidth = 3; g.beginPath(); g.moveTo(-b.w / 2 + 6, 0); g.lineTo(lerp(-b.w / 2 + 6, b.w / 2 - 6, q), 0); g.stroke(); } g.restore();
      }
      const d = clamp(dent, -16, 16); g.fillStyle = C[0]; g.beginPath(); g.moveTo(0, gy); g.lineTo(dx - 90, gy); g.quadraticCurveTo(dx - 36, gy, dx, gy + d); g.quadraticCurveTo(dx + 36, gy, dx + 90, gy); g.lineTo(s.W, gy); g.lineTo(s.W, gy + gh); g.lineTo(dx + 90, gy + gh); g.quadraticCurveTo(dx + 36, gy + gh, dx, gy + gh + d); g.quadraticCurveTo(dx - 36, gy + gh, dx - 90, gy + gh); g.lineTo(0, gy + gh); g.closePath(); g.fill();
      if (P < 1 && n !== nn) { nn = n; right = `${n} of ${N}`; } else if (P >= 1 && nn !== N) { nn = N; say(); }
      write(g, 'Proof checker', x0 + 14, gy + gh / 2 + 6, f1, C[4]); write(g, right, x1 - 14, gy + gh / 2 + 6, f1, C[4], 'right');
      return calm.matches ? false : busy || max(40, (auto - t) * 1000);
    }
  };
}

function hear(s) {
  const { g } = s, words = [$('strong', s.f), ...$$('.in p:not(.meta,.did)', s.f)].map(e => e.textContent.trim()).join(' ').split(/\s+/), n = words.length, st = new Float32Array(n), en = new Float32Array(n), wx = new Float32Array(n), wl = new Uint8Array(n), born = new Float32Array(n), DB = .034;
  let T = .5; words.forEach((w, i) => { st[i] = T; T += .13 + .043 * w.length; en[i] = T; T += /[.,]$/.test(w) ? .3 : .05; }); T += .6;
  const amp = new Float32Array(Math.ceil(T / DB)); for (let q = 0, i = 0; q < amp.length; q++) { const t = q * DB; while (i < n - 1 && t > en[i]) i++; const k = (t - st[i]) / (en[i] - st[i]), syl = max(1, round(words[i].length / 3)); amp[q] = k > 0 && k < 1 ? (.3 + .7 * abs(sin(k * syl * 3.1416))) * sin(k * 3.1416) ** .4 * (.62 + .38 * hash(q)) : .025 + .02 * hash(q); }
  const input = $('input', s.box); let now = 0, heard = 0, hx = 0, seat = +input.value, mic = 0, x0 = 0, x1 = 0, yc = 0, H = 100, ty = 0, lh = 34, rows = 9, fs = 24, f = '', f2 = '', speed = 190, roll = 0, row = '', rowN = -1, lines = 1, hold = 0, a0 = 0, named = true;
  const say = () => input.setAttribute('aria-valuetext', `Row ${seat} of 12`);
  input.addEventListener('input', () => { seat = +input.value; say(); s.wake(); }); say();
  const seatX = v => lerp(x1 - 8, a0, (v - 1) / 11), sit = () => { seat = clamp(round(1 + (x1 - 8 - s.x) / (x1 - 8 - a0) * 11), 1, 12); input.value = seat; say(); };
  function set(size) { f = sans(size, 700); let x = 0, l = 0; const gap = wide(g, ' ', f); for (let i = 0; i < n; i++) { const w = wide(g, words[i], f); if (x + w > x1 - x0 - 4) { x = 0; l++; } wx[i] = x; wl[i] = l; x += w + gap; } return l + 1; }
  const restart = () => { now = s.W ? max(0, (x1 + 40 - seatX(seat)) / speed - .5) : 0; heard = 0; roll = 0; hold = 0; };
  return {
    open: restart, press: sit, move() { if (s.held) sit(); },
    size() {
      const tall = s.H > s.W * .8 && !piled.matches && !s.small; x0 = piled.matches ? s.l : s.x0; x1 = s.W - s.r; a0 = s.l + 4; let top = s.top, bot = tall ? min(s.inTop - 42, s.H * .47) : s.H * .42;
      named = !piled.matches && !s.small; if (tall && bot - top < 90) { bot = max(top + 60, s.inTop - 14); named = false; } yc = (top + bot) / 2; H = (bot - top) / 2; ty = bot + (tall ? 58 : 26); const room = s.H - s.cut - (tall ? s.foot : 8) - ty;
      for (fs = tall ? 40 : 19; fs > (tall ? 20 : 17); fs--) { lines = set(fs); lh = fs * 1.38; if (lines * lh <= room + lh * .6) break; } lines = set(fs); lh = fs * 1.38; rows = max(1, floor(room / lh + .85)); f2 = sans(tall ? 15 : 14, 700); speed = clamp(s.W * .2, 90, 230); mic = 0;
      const e = input.style; e.left = a0 + 'px'; e.right = s.r + 'px'; e.top = yc - H + 'px'; e.height = H * 2 + 'px';
    },
    draw(dt, t) {
      hx = seatX(seat); mic = mic && !calm.matches ? near(mic, hx, 9, dt) : hx; if (calm.matches) { now = T * .55; heard = n; } else now += dt;
      const lag = (x1 + 40 - mic) / speed, src = s.W + 20, reach = (src - a0) * .3; while (heard < n && en[heard] + lag < now) { born[heard] = t; heard++; }
      if (heard === n && !calm.matches) { hold += dt; if (hold > 4.5) restart(); }
      const step = speed * DB, q0 = floor((now - (src - 0) / speed) / DB), e = out(t / .7); const loud = (x) => .1 + .9 * exp(-(((src - x) / reach / 1.7) ** 1.5));
      for (let pass = 0; pass < 2; pass++) {
        g.fillStyle = pass ? s.fg : C[1]; g.beginPath();
        for (let q = floor(now / DB) + 1; q > q0; q--) { const x = src - (now - q * DB) * speed; if (x < -4 || x > s.W + 4 || (x > mic) !== !!pass) continue; const v = q >= 0 && q < amp.length ? amp[q] : .03, y = max(1.2, v * H * loud(x) * e); g.rect(x, yc - y, step * .52, y * 2); } g.fill();
      }
      g.globalAlpha = e; g.fillStyle = C[0]; g.fillRect(mic - 1.5, yc - H, 3, H * 2 + (piled.matches ? 0 : 8)); if (seat !== rowN) row = `Row ${rowN = seat}`; const lab = clamp(mic, a0 + 26, x1 - 26); g.fillStyle = C[0]; const z = piled.matches ? .8 : 1.25; g.beginPath(); g.moveTo(mic - 17 * z, yc - 13 * z); g.lineTo(mic + 17 * z, yc - 13 * z); g.lineTo(mic + 17 * z, yc + 9 * z); g.lineTo(mic + 24 * z, yc + 14 * z); g.lineTo(mic - 24 * z, yc + 14 * z); g.lineTo(mic - 17 * z, yc + 9 * z); g.fill(); g.fillStyle = C[3]; g.fillRect(mic - 13 * z, yc - 9 * z, 26 * z, 14 * z); if (named) write(g, row, lab, yc + H + 24, f2, s.fg, 'center'); g.globalAlpha = 1;
      const line = heard ? wl[heard - 1] : 0, goal = max(0, line - rows + 1); roll = calm.matches ? 0 : near(roll, goal, 7, dt); const fade = hold > 4 ? 1 - (hold - 4) * 2 : 1;
      for (let i = 0; i < heard; i++) {
        const y = ty + (wl[i] - roll) * lh; if (y < ty - lh || y > s.H + lh) continue; const k = calm.matches ? 1 : clamp((t - born[i]) / .42), m = out(k), X = x0 + wx[i], over = clamp((y - ty) / lh + 1);
        g.globalAlpha = max(0, fade) * over; write(g, words[i], lerp(mic, X, m), lerp(yc + H * .4, y, m), f, i === heard - 1 && !calm.matches && heard < n ? C[4] : s.fg);
      }
      g.globalAlpha = 1; return true;
    }
  };
}

function plans(s) {
  const { g } = s, input = $('input', s.box);
  const RAW = [
    ['OPERATIONAL FLIGHT PLAN  RLS 01  NOT FOR FLIGHT  PAGE 1', 2], ['FLT   ', ['OTTER 1', 0], '   TYPE OTR1  CI 30  CRZ FL350  RVSM OK'], ['MSN 000 REG KE-LP  PERF 0.0  BIAS P00  IDX 41', 1],
    ['DEP   ', ['KELP', 1], '   RWY 09  SID FLUTE1A  TRANS 5000  QNH 1013'], ['VIA   ', ['FLUTE', 1], '   M078   ', ['HOLDF', 1], '   DCT  MEA 041  TRK 291', 2], ['WPT TIME DIST FL   WIND   TAS GS  FUEL  TEMP', 1], ['FLUTE 0009 0041 210 27031 402 371 0049 M31', 1], ['HOLDF 0031 0207 350 28044 447 403 0036 M54', 1],
    ['ARR   ', ['SURF', 1], '   RWY 27  STAR HOLDF2B  ALTN SAND  DIST 88'], ['WX KELP 27008KT 9999 FEW030 11/06 Q1013', 1], ['OUT 0602  OFF   ', ['0610', 2], '   TAXI 08  SLOT NIL  CTOT NIL'], ['IN  0752  ON   ', ['0745', 2], '   BLOCK 0150  AIR 0135  DLY NIL'], ['MEL NIL  CDL NIL  NOTAM KELP TWY B CLSD', 1],
    ['FUEL TRIP 3650  CONT 0190  ALTN 0820  FINAL 0740', 1], ['FUEL BLOCK   ', ['5400', 3], '   KG  TOF 5300  LDF 1650  XTRA NIL'], ['ZFW 58200  TOW 63500  LAW 59850  PAX 0  CGO NIL', 1], ['CREW     ', ['2 PLUS 4', 4], '      CM1 A. OTTER  CM2 B. KELP  SCCM C. EEL'], ['ETOPS NIL  EDTO NIL  SURVIVAL KIT NIL', 1], ['END OF PLAN  RLS 01  SIGN . . . . . . . . . . .', 1]
  ];
  const REC = JSON.parse(input.dataset.record), M = REC.length, got = new Float32Array(M), toks = []; let rows = [], at = new Float32Array(M), smudge = 0, sm = null, x0 = 0, xr = 0, yr = 0, y0 = 0, lh = 18, fs = 13, f = '', fb = '', fl = '', fv = '', fw = '', p = 0, goal = 0, used = false, rh = 40, lw = 70, clipR = 0, tall = true, base = document.createElement('canvas'), h = base.getContext('2d'), flat = false, badW = 0;
  const read = v => { goal = clamp(v, 0, rows.length); input.value = goal / rows.length * 100; let c = 0; for (let i = 0; i < M; i++) if (goal > at[i]) c++; input.setAttribute('aria-valuetext', `${c} of ${M} fields read`); s.wake(); };
  input.addEventListener('input', () => { used = true; read(+input.value / 100 * rows.length); });
  $('button', s.box).addEventListener('click', () => { p = 0; used = false; begin = s.t; s.wake(); });
  let begin = 0; const over = () => tall ? s.y < yr - 10 : s.x < clipR + 10;
  return {
    open() { p = goal = 0; begin = .35; used = false; got.fill(0); },
    move() { if (s.mouse && !s.held ? over() : s.held) { used = true; read(s.mouse ? (s.y - y0) / lh + .5 : (s.x - x0) / (s.W - s.r - x0) * rows.length); } },
    press() { if (s.mouse) this.move(); },
    size() {
      tall = s.H > s.W; x0 = s.l; const w = s.W - x0; fs = tall ? clamp(w / 29, 13, 19) : 13; lh = round(fs * 1.36); f = sans(fs); fb = sans(fs, 700); y0 = s.top + fs;
      const bot = tall ? s.H - s.foot : s.H - 6; rh = tall ? clamp((bot - y0) * .083, 34, 70) : (bot - s.top) / M; yr = tall ? bot - rh * M : s.top; clipR = tall ? s.W : x0 + w * .43; xr = tall ? x0 : clipR + 26;
      const room = tall ? floor((yr - rh * .55 - y0) / lh) + 1 : floor((s.H - y0 + lh * .4) / lh); rows = RAW.slice(); for (let q = 1; q < 3; q++) for (let i = rows.length - 1; i >= 0 && rows.length > room; i--) if (rows[i][rows[i].length - 1] === q) rows.splice(i, 1);
      if (tall && rows.length > room) { yr = y0 + rows.length * lh; rh = (bot - yr) / M; }
      const d = s.d; base.width = s.cv.width; base.height = s.cv.height; h.setTransform(d, 0, 0, d, 0, 0); h.clearRect(0, 0, s.W, s.H); h.save(); h.beginPath(); h.rect(0, 0, clipR, s.H); h.clip(); toks.length = 0; at.fill(0);
      rows.forEach((r, i) => { let x = x0; const y = y0 + i * lh; for (const c of r) { if (c === 1 || c === 2) continue; const tok = typeof c !== 'string', v = tok ? c[0] : c; if (tok) { toks.push({ x, y, i, t: v, r: c[1], w: wide(g, v, fb), line: i }); at[c[1]] = max(at[c[1]], i + .5); } write(h, v, x, y, tok ? fb : f, C[3]); x += wide(g, v, tok ? fb : f); } });
      sm = toks.find(k => k.r === 4); h.fillStyle = C[0]; h.beginPath(); const cx = sm.x + sm.w / 2, cy = sm.y - fs * .36; for (let q = 0; q <= 22; q++) { const a = q / 22 * TAU, r = 1 + (hash(q % 22 + 5) - .5) * .34; h.lineTo(cx + cos(a) * (sm.w / 2 + 9) * r, cy + sin(a) * fs * .86 * r); } h.closePath(); h.fill(); h.beginPath(); h.arc(cx + sm.w * .74, cy + fs * .5, 3, 0, TAU); h.arc(cx - sm.w * .7, cy - fs * .6, 2, 0, TAU); h.fill(); h.restore();
      REC[4][2] = REC[4][2].replace(/\d+/, sm.line + 1); fl = sans(tall ? clamp(rh * .4, 14, 19) : 13, 700); fv = show(tall ? clamp(rh * .56, 18, 34) : 15); fw = sans(tall ? clamp(rh * .38, 13, 18) : 13); lw = tall ? clamp(w * .2, 64, 120) : 46; flat = tall && rh < 42; badW = wide(g, REC[4][1], fl) + 10; { const room = s.W - (tall ? 12 : s.r) - xr - lw; let q = parseFloat(fv.slice(4)); while (q > 13 && wide(g, REC[2][1], fv) > room) fv = show(--q); } const e = input.style; e.left = x0 - 6 + 'px'; e.top = s.top - 4 + 'px'; if (tall) { e.right = '0'; e.height = rows.length * lh + 6 + 'px'; } else { e.width = clipR - x0 + 'px'; e.height = s.H - s.top + 'px'; } if (used || goal) { goal = p = rows.length; }
    },
    draw(dt, t) {
      if (!used) { const k = soft((t - begin) / 2.4); goal = k * rows.length; if (calm.matches) goal = rows.length; if (k >= 1 && !calm.matches) { used = true; read(goal); } }
      p = used ? near(p, goal, 16, dt) : goal; let busy = !used && !calm.matches || abs(p - goal) > .01 || t < 1.2; if (abs(p - goal) < .01) p = goal;
      g.save(); g.beginPath(); g.rect(0, 0, clipR, s.top + (s.H - s.top) * out(t / .6)); g.clip(); g.drawImage(base, 0, 0, s.W, s.H);
      for (const k of toks) if (p > k.i + .5 && k !== sm) { g.fillStyle = C[4]; g.fillRect(k.x - 3, k.y - fs * .92, k.w + 6, lh - 1); write(g, k.t, k.x, k.y, fb, C[1]); }
      if (p > sm.i + .5) { g.strokeStyle = C[4]; g.lineWidth = 1.6; g.beginPath(); g.ellipse(sm.x + sm.w / 2, sm.y - fs * .36, sm.w / 2 + 16, fs * 1.02, 0, 0, TAU); g.stroke(); }
      g.restore(); const edge = y0 - fs + p * lh; if (p > .02 && p < rows.length - .02) { g.fillStyle = C[4]; g.fillRect(tall ? 0 : x0, edge, (tall ? s.W : clipR) - (tall ? 0 : x0), 2); }
      for (let i = 0; i < M; i++) {
        const want = p > at[i] ? 1 : 0; got[i] = near(got[i], want, 7, dt); if (abs(got[i] - want) > .004) busy = true; else got[i] = want;
        const y = yr + rh * i, my = y + rh * .5, vx = xr + lw, k = got[i], a = out((t - .3 - i * .06) / .4), z = s.W - (tall ? 0 : s.r); g.globalAlpha = a; g.fillStyle = C[2]; g.fillRect(xr, round(y), (z - xr) * a, 1); write(g, REC[i][0], xr, my + 5.5, fl, C[4]);
        const bad = i === 4; if (k > .01) {
          const e = soft(k); g.globalAlpha = clamp(k * 1.6 - .5); const v = REC[i][1]; write(g, v, vx + (1 - e) * 26, my + (flat && bad ? 5 : bad && tall ? -1 : parseFloat(fv.slice(4)) * .36), bad ? tall ? fl : fw : fv, C[4]); if (bad) write(g, REC[i][2], vx + (1 - e) * 26 + (flat ? badW : 0), my + (flat ? 5 : tall ? parseFloat(fw.slice(4)) + 1 : 19), fw, C[4]);
          if (k < .97 && k > .03) for (const q of toks) if (q.r === i) { const m = clamp(k * 1.25); g.globalAlpha = 1 - clamp(k * 1.7 - .7); if (!bad) write(g, q.t, lerp(q.x, vx, m), lerp(q.y, my, m), fb, C[4]); else { g.strokeStyle = C[4]; g.lineWidth = 1.6; g.beginPath(); g.moveTo(q.x + q.w / 2, q.y + fs); g.lineTo(lerp(q.x + q.w / 2, vx, m), lerp(q.y + fs, my - 8, m)); g.stroke(); } }
        } else { g.globalAlpha = a; g.fillStyle = C[2]; g.fillRect(vx, my - 1, tall ? 56 : 34, 3); }
      }
      g.globalAlpha = 1; g.fillStyle = C[2]; if (tall) g.fillRect(xr, round(yr + rh * M) - 1, s.W - xr, 1); return busy;
    }
  };
}

function promises(s) {
  const { g } = s, inputs = $$('input', s.box), n = inputs.length, name = inputs.map(e => e.dataset.name), first = inputs.map(e => +e.dataset.told), LAST = 91;
  const told = Float64Array.from(first), due = Float64Array.from(inputs, e => +e.value), T = Float64Array.from(first), D = Float64Array.from(first), spin = new Float32Array(n), lean = new Float32Array(n);
  let x0 = 0, x1 = 0, u = 4, y0 = 0, rh = 80, r = 11, fs = 40, cy = 0, pull = -1, was = 0, hot = -1, f1 = '', f2 = '', f3 = '', tall = true, big = true;
  const day = v => { const d = round(v); return d < 31 ? `${d + 1} March` : d < 61 ? `${d - 30} April` : `${d - 60} May`; }, late = i => max(0, round(due[i]) - round(told[i])), X = v => x0 + v * u;
  const say = i => inputs[i].setAttribute('aria-valuetext', `${day(due[i])}, ${late(i)} ${late(i) === 1 ? 'day' : 'days'} later than promised`);
  const put = (i, v) => { due[i] = clamp(round(v), 0, LAST); inputs[i].value = due[i]; say(i); s.wake(); };
  inputs.forEach((e, i) => { say(i); e.addEventListener('input', () => put(i, +e.value)); e.addEventListener('focus', () => { hot = i; s.wake(); }); e.addEventListener('blur', () => { hot = -1; s.wake(); }); });
  $('button', s.box).addEventListener('click', () => { for (let i = 0; i < n; i++) { told[i] = due[i]; say(i); } s.wake(); });
  const row = y => { const i = floor((y - y0) / rh); return i >= 0 && i < n ? i : -1; };
  function bike(x, y, a, k, color) {
    g.save(); g.translate(x, y); g.scale(k, k); g.strokeStyle = color; g.lineWidth = 2; g.lineCap = g.lineJoin = 'round';
    for (const w of [-12, 12]) { g.beginPath(); g.arc(w, -8, 8, 0, TAU); g.stroke(); g.lineWidth = 1; g.beginPath(); for (let q = 0; q < 3; q++) { const b = a + q * TAU / 6; g.moveTo(w - cos(b) * 7, -8 - sin(b) * 7); g.lineTo(w + cos(b) * 7, -8 + sin(b) * 7); } g.stroke(); g.lineWidth = 2; }
    g.beginPath(); g.moveTo(-12, -8); g.lineTo(-5, -20); g.lineTo(8, -20); g.lineTo(-1, -8); g.lineTo(-12, -8); g.moveTo(-1, -8); g.lineTo(-6, -24); g.moveTo(-10, -24.5); g.lineTo(-2, -24.5); g.moveTo(12, -8); g.lineTo(7, -25); g.lineTo(12, -27); g.stroke(); g.restore();
  }
  return {
    open() { for (let i = 0; i < n; i++) { T[i] = first[i]; D[i] = calm.matches ? due[i] : first[i]; } },
    size() {
      tall = s.H > s.W; x0 = s.l + 2; x1 = s.W - s.r; r = 11; u = (x1 - x0 - (tall ? 48 : 36)) / LAST; fs = tall ? 44 : 32; cy = s.top + (tall ? 34 : 20); y0 = cy + (tall ? 52 : 10); rh = (s.H - y0 - (tall ? s.foot * .7 : 6)) / n; big = tall && rh > 74;
      f1 = show(fs); f2 = sans(tall ? 16 : 14, 700); f3 = sans(tall ? 15 : 13, 700);
      inputs.forEach((e, i) => { const q = e.style; q.left = x0 - 2 + 'px'; q.right = s.r - 4 + 'px'; q.top = y0 + rh * i + 'px'; q.height = rh - 4 + 'px'; });
    },
    press() { pull = row(s.y); if (pull < 0) return; was = due[pull]; if (s.mouse) put(pull, (s.x - x0) / u); },
    move() { hot = pull >= 0 ? pull : row(s.y); if (pull >= 0) put(pull, (s.x - x0) / u); s.cv.style.cursor = hot >= 0 ? 'ew-resize' : ''; },
    lift(ok) { if (pull >= 0) put(pull, ok ? (s.x - x0) / u : was); pull = -1; if (!s.mouse) hot = -1; },
    draw(dt, t) {
      let busy = t < 1.6, sum = 0; const quick = calm.matches ? 99 : 0;
      for (let i = 0; i < n; i++) {
        const go = t > .5 + i * .16 ? due[i] : T[i], was = D[i]; D[i] = near(D[i], go, quick || (pull === i ? 24 : 5), dt); T[i] = near(T[i], told[i], quick || 6, dt);
        if (abs(D[i] - go) > .02) busy = true; else D[i] = go; if (abs(T[i] - told[i]) > .02) busy = true; else T[i] = told[i]; spin[i] += (D[i] - was) * u / 8;
        const want = hot === i ? 1 : 0; lean[i] = near(lean[i], want, quick || 14, dt); if (abs(lean[i] - want) > .01) busy = true; sum += max(0, round(D[i]) - round(T[i]));
      }
      const see = clamp(t / .4); g.globalAlpha = see; write(g, `${sum} ${sum === 1 ? 'day' : 'days'}`, x0 - 2, cy, f1, C[4]); const side = tall ? x0 : x0 + wide(g, '108 days', f1) + 14; write(g, tall ? sum ? 'late, and the customers don’t know yet' : 'late. Everyone knows where they stand.' : sum ? 'and nobody told them' : 'Everyone knows.', side, tall ? cy + 27 : cy - 3, f2, C[3]);
      for (let i = 0; i < n; i++) {
        const y = round(y0 + rh * (i + 1)) - (big ? 12 : 5), a = X(T[i]), b = X(D[i]), k = big ? 1.18 : .86, on = out((t - .15 - i * .08) / .5); g.globalAlpha = see;
        g.fillStyle = C[1]; g.fillRect(x0, y, (x1 - x0) * on, 3); if (lean[i] > .02) { g.globalAlpha = lean[i] * .5; g.fillRect(x0, y0 + rh * i + 8, x1 - x0, y - y0 - rh * i - 8); g.globalAlpha = see; }
        g.fillStyle = C[3]; const h = big ? 24 : 15; for (let d = round(T[i]); d < round(D[i]); d++) g.fillRect(X(d) + u * .5, y - h, max(1.4, u * .62), h);
        g.fillStyle = C[4]; g.fillRect(a - 1.5, y - h - 7, 3, h + 10); g.beginPath(); g.moveTo(a + 1, y - h - 7); g.lineTo(a + 11, y - h - 2.5); g.lineTo(a + 1, y - h + 2); g.fill();
        g.save(); g.beginPath(); g.rect(0, 0, s.W, s.H); g.clip(); bike(b + 21 * k, y, spin[i], k, C[4]); g.restore();
        const ty = big ? y - h - 26 : y - h - 11, now = round(D[i]) > round(T[i]); if (rh < 44) write(g, name[i], x0, y - 6, f3, C[4]); else { write(g, name[i], x0, ty, f3, C[4]); write(g, now ? `told ${day(T[i])}, now ${day(D[i])}` : `told ${day(T[i])}`, x1, ty, f3, C[3], 'right'); }
      }
      g.globalAlpha = 1; return busy;
    }
  };
}

function gateway(s) {
  const { g } = s, { ceil } = Math, input = $('input', s.box), digit = () => floor(random() * 10);
  const luhn = n => { let t = 0; for (let i = 0; i < n.length; i++) { let d = +n[n.length - 1 - i]; if (i % 2 && (d *= 2) > 9) d -= 9; t += d; } return t % 10 === 0; };
  const fours = n => n.replace(/(.{4})(?=.)/g, '$1 ');
  const card = () => { let n = '400000'; while (n.length < 15) n += digit(); for (let k = 0; ; k++) if (luhn(n + k)) return n + k; };
  const order = () => { let n = '7'; while (n.length < 16) n += digit(); return luhn(n) ? order() : n; };
  const SAY = [['Refund card ', card, ' today'], ['Order ', order, ' is late'], ['Sum up the call from Tuesday', null, ''], ['She paid with ', card, ''], ['Parcel ', order, ' to Basel'], ['Put this into French', null, ''], ['Block ', card, ' please'], ['Invoice ', order, ', again'], ['Charge ', card, ' twice?'], ['Why is ticket 4411 still open', null, '']];
  let rows = [], gx = 0, goal = 0, rib = 15, gw = 60, x0 = 0, y0 = 0, lh = 36, f = '', fb = '', yes = 0, no = 0, glow = 0, turn = 0, base = 0, fs = 16, sheen = null, used = false, f2 = '';
  function fill(q) {
    turn = (turn + 1 + floor(random() * (SAY.length - 1))) % SAY.length; const [a, make, b] = SAY[turn]; q.a = a; q.b = b; q.n = make ? make() : ''; q.hide = q.n !== '' && luhn(q.n); q.t = fours(q.n); q.wa = wide(g, a, f); q.wn = q.n ? wide(g, q.t, fb) : 0; q.wb = b ? wide(g, b, f) : 0; q.w = q.wa + q.wn + q.wb; q.past = false;
  }
  function line(q, x, y, safe) {
    write(g, q.a, x, y, f, C[3]); if (q.b) write(g, q.b, x + q.wa + q.wn, y, f, C[3]); if (!q.n) return;
    if (!q.hide) return write(g, q.t, x + q.wa, y, fb, C[3]);
    if (!safe) return write(g, q.t, x + q.wa, y, fb, C[4]);
    g.fillStyle = C[0]; const w = q.wn / 4; for (let i = 0; i < 4; i++) g.fillRect(x + q.wa + i * w, y - fs * .82, w - 6, fs * 1.06);
  }
  input.addEventListener('input', () => { used = true; goal = +input.value / 100 * (s.W - gw); s.wake(); });
  const part = (a, b, draw) => { if (b <= a) return; g.save(); g.beginPath(); g.rect(a, y0 - lh, b - a, base - y0 + lh); g.clip(); draw(); g.restore(); };
  return {
    open() { yes = no = 0; for (const q of rows) q.past = q.x + q.wa + q.wn / 2 > gx + gw / 2; },
    size() {
      const tall = s.H > s.W; x0 = 0; fs = tall ? 16 : 14; f = sans(fs); fb = sans(fs, 700); f2 = sans(tall ? 17 : 14, 700); rib = tall ? 16 : 13; gw = rib * 4; base = s.H - (tall ? s.foot + 52 : 36); y0 = s.top + (tall ? 44 : 30); lh = tall ? 37 : 26; const n = max(3, floor((base - y0) / lh)); lh = (base - y0) / n;
      if (!used) goal = gx = s.W * (tall ? .46 : .5) - gw / 2; else goal = gx = min(goal, s.W - gw);
      turn = 0; rows = []; for (let i = 0; i < n; i++) { let x = s.W - hash(i * 3 + 1) * 130; const y = y0 + lh * (i + .62), v = 30 + hash(i + 9) * 30; for (let k = 0, stay = ceil(s.W / 190) + 2; k < stay; k++) { const q = { y, v }; fill(q); x -= q.w; q.x = x; x -= 44 + hash(i * 7 + k) * 60; rows.push(q); } }
      sheen = g.createLinearGradient(0, 0, rib, 0); for (const [k, c] of [[0, 'rgba(0,0,0,.42)'], [.12, 'rgba(0,0,0,.08)'], [.55, 'rgba(227,215,164,.16)'], [.78, 'rgba(227,215,164,.40)'], [.92, 'rgba(0,0,0,.08)'], [1, 'rgba(0,0,0,.44)']]) sheen.addColorStop(k, c);
      const e = input.style; e.left = '0'; e.right = '0'; e.top = y0 - lh * .6 + 'px'; e.height = base - y0 + lh * .6 + 'px'; this.open();
    },
    draw(dt, t) {
      if (s.over) { goal = clamp(s.x - gw / 2, 0, s.W - gw); input.value = goal / (s.W - gw) * 100; used = true; } gx = near(gx, goal, calm.matches ? 99 : 14, dt); glow = near(glow, 0, 5, dt);
      const mid = gx + gw / 2; if (calm.matches) yes = no = 0;
      for (const q of rows) {
        if (!calm.matches) q.x += q.v * dt; if (q.x > s.W + 20) { let left = -20; for (const o of rows) if (o.y === q.y && o !== q) left = min(left, o.x); fill(q); q.x = left - q.w - 44 - random() * 60; } const m = q.x + q.wa + q.wn / 2;
        if (calm.matches) { if (q.n && m > mid) q.hide ? yes++ : no++; } else if (!q.past && m > mid) { q.past = true; if (q.n) { if (q.hide) { yes++; glow = 1; } else no++; } } else if (q.past && m < mid - 30) q.past = false;
      }
      g.globalAlpha = clamp(t / .5); part(0, gx, () => { for (const q of rows) if (q.x < gx) line(q, q.x, q.y, false); }); part(gx + gw, s.W, () => { for (const q of rows) if (q.x + q.w > gx + gw) line(q, q.x, q.y, true); });
      g.globalAlpha = 1; const top = y0 - lh * .5, h = base - top; g.fillStyle = C[1]; g.fillRect(gx, top, gw, h);
      for (let i = 0; i < 4; i++) { const a = gx + i * rib, push = (1.5 - i) * rib * .9; part(a, a + rib, () => { for (const q of rows) if (q.x + push < a + rib && q.x + q.w + push > a) line(q, q.x + push, q.y, i > 1); }); g.save(); g.translate(a, top); g.fillStyle = sheen; g.fillRect(0, 0, rib, h); g.restore(); }
      if (glow > .02) { g.globalAlpha = glow * .35; g.fillStyle = C[4]; g.fillRect(gx, top, gw, h); g.globalAlpha = 1; } g.fillStyle = C[4]; g.fillRect(gx, top, 2, h); g.fillRect(gx + gw - 2, top, 2, h);
      const ly = top - 10; g.globalAlpha = clamp((gx - 60) / 60); write(g, 'From a laptop', s.l, ly, f2, C[4]); g.globalAlpha = clamp((s.W - gx - gw - 60) / 60); write(g, 'To the model', s.W - s.r, ly, f2, C[4], 'right'); g.globalAlpha = 1;
      const two = s.H > s.W, by = base + (two ? 30 : 25), a = `${yes} ${yes === 1 ? 'card' : 'cards'} blacked out`, b = `${no} order ${no === 1 ? 'number' : 'numbers'} let through`; write(g, a, s.l, by, f2, C[4]); if (two) write(g, b, s.l, by + 25, f2, C[3]); else write(g, b, s.W - s.r, by, f2, C[3], 'right');
      return true;
    }
  };
}

function herd(s) {
  const { g } = s, SPOT = [[.24, .10, 1], [.70, .02, 0], [.47, .30, 0], [.84, .37, 1], [.19, .56, 0], [.63, .66, 1], [.33, .92, 0]];
  const ASK = ['Done. What’s next?', 'Shall I merge it?', 'May I delete this?', 'Blue or green?', 'Can I stop now?'], TASK = ['Running 57 tests', 'Reading 102 PDFs', 'Drawing a whale', 'Proving something', 'Renaming one file', 'Counting to 351', 'Looking busy'];
  const goats = SPOT.map(([u, v, dark], i) => ({ u, v, dark, x: 0, y: 0, k: 1, way: i % 2 ? -1 : 1, head: 0, look: 0, hop: 0, bell: 0, peek: 0, say: '', till: 0, ask: false, up: 0 }));
  let live = [], hills = document.createElement('canvas'), h = hills.getContext('2d'), my = 0, ask = 0, next = 1.4, f1 = '', f2 = '', tall = true, big = 1, base = 0;
  const waiting = () => live.find(o => o.ask);
  function nudge(o) {
    if (o.ask) { o.ask = false; o.say = 'Thanks!'; o.till = s.t + 1.3; o.hop = 1; next = s.t + 3.2; } else { o.say = TASK[goats.indexOf(o)]; o.till = s.t + 2; o.peek = s.t + 2; }
    o.bell = 1; s.wake();
  }
  $('button', s.box).addEventListener('click', () => { const o = waiting(); if (o) nudge(o); else { for (const q of live) { q.peek = s.t + 1.6; q.bell = 1; } s.wake(); } });
  const curve = (c, pts, w, close) => { g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 4) g.quadraticCurveTo(pts[i], pts[i + 1], pts[i + 2], pts[i + 3]); if (close) { g.fillStyle = c; g.fill(); } else { g.strokeStyle = c; g.lineWidth = w; g.stroke(); } };
  function goat(o, t) {
    const coat = o.dark ? C[1] : C[4], line = o.dark ? C[4] : C[0], limb = o.dark ? C[0] : C[2], e = o.head, still = calm.matches, sway = still ? 0 : sin(t * 2.1 + o.u * 9), chew = still ? 0 : sin(t * 7 + o.u * 20) * (1 - e);
    g.save(); g.translate(o.x, o.y); g.globalAlpha = .28; g.fillStyle = C[0]; g.beginPath(); g.ellipse(2 * o.k, 0, 32 * o.k, 5 * o.k, 0, 0, TAU); g.fill(); g.globalAlpha = 1; g.translate(0, -abs(sin(o.hop * Math.PI)) * 22 * o.k); g.scale(o.k * o.way, o.k); g.lineCap = g.lineJoin = 'round';
    g.strokeStyle = limb; g.lineWidth = 5; g.beginPath(); for (const [a, b] of [[-15, -19], [17, 14]]) { g.moveTo(a, -26); g.lineTo(b, -1); } g.stroke(); g.strokeStyle = coat; g.beginPath(); for (const [a, b] of [[-20, -24], [12, 9]]) { g.moveTo(a, -26); g.lineTo(b, -1); } g.stroke();
    curve(coat, [-24, -42, -31, -48, -29 + sway, -54], 5);
    const hx = lerp(40, 31, e), hy = lerp(-9 + chew, -62, e); g.strokeStyle = coat; g.lineWidth = 13; g.beginPath(); g.moveTo(17, -37); g.quadraticCurveTo(lerp(31, 26, e), lerp(-32, -44, e), hx - lerp(3, 1, e), hy - lerp(4, -4, e)); g.stroke();
    g.fillStyle = coat; g.beginPath(); g.moveTo(-26, -40); g.bezierCurveTo(-22, -50, 12, -49, 22, -44); g.bezierCurveTo(29, -38, 24, -22, 15, -19); g.bezierCurveTo(4, -14, -18, -15, -24, -21); g.bezierCurveTo(-30, -27, -30, -34, -26, -40); g.fill();
    g.globalAlpha = .35; g.strokeStyle = o.dark ? C[2] : C[3]; g.lineWidth = 2; g.beginPath(); for (let q = 0; q < 6; q++) { const a = -20 + q * 7; g.moveTo(a, -26 - q % 2 * 4); g.lineTo(a - 2, -17); } g.stroke(); g.globalAlpha = 1;
    const swing = still ? 0 : sin(t * 15) * o.bell * .7; g.save(); g.translate(lerp(29, 25, e), lerp(-24, -44, e)); g.rotate(swing); g.fillStyle = C[3]; g.strokeStyle = C[0]; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-3, 0); g.lineTo(3, 0); g.lineTo(5, 9); g.lineTo(-5, 9); g.closePath(); g.fill(); g.stroke(); g.restore();
    g.translate(hx, hy); g.scale(o.look > .5 ? o.way : 1, 1);
    if (o.look > .5) {
      curve(line, [-4, -9, -9, -20, -15, -21], 3.4); curve(line, [4, -9, 9, -20, 15, -21], 3.4); curve(coat, [-6, -4, -14, -7, -17, 0], 6); curve(coat, [6, -4, 14, -7, 17, 0], 6);
      g.fillStyle = coat; g.beginPath(); g.moveTo(-9, -8); g.quadraticCurveTo(0, -13, 9, -8); g.quadraticCurveTo(9, 6, 5, 12); g.quadraticCurveTo(0, 16, -5, 12); g.quadraticCurveTo(-9, 6, -9, -8); g.fill(); curve(coat, [-2, 13, -1, 20, 0, 23, 1, 20, 2, 13], 0, true);
      g.fillStyle = line; const shut = !still && t * .7 % 3.1 < .09 ? .15 : 1; for (const a of [-4.6, 4.6]) { g.beginPath(); g.ellipse(a, -1, 1.8, 2.3 * shut, 0, 0, TAU); g.fill(); } curve(line, [-3, 9, 0, 11, 3, 9], 1.5);
    } else {
      g.rotate(lerp(.95, .25, e)); curve(line, [-3, -6, -10, -16, -19, -13], 3.4); curve(coat, [-3, -4, -9, -2, -12, 3], 5);
      g.fillStyle = coat; g.beginPath(); g.moveTo(-6, -7); g.quadraticCurveTo(4, -9, 14, -1); g.quadraticCurveTo(16, 3, 12, 5); g.quadraticCurveTo(2, 8, -6, 5); g.closePath(); g.fill(); curve(coat, [6, 5, 5, 11, 2, 14, 10, 10, 11, 5], 0, true); g.fillStyle = line; g.beginPath(); g.arc(3, -2.4, 1.7, 0, TAU); g.fill();
    }
    g.restore();
  }
  function bubble(o) {
    const w = wide(g, o.say, f1) + 22, bh = tall ? 34 : 28, lift = o.up, x = clamp(o.x - w / 2, 4, s.W - w - 4), y = max(s.top + 2, o.y - (o.look > .5 || o.head > .5 ? 92 : 66) * o.k - bh); g.save(); g.globalAlpha = lift; g.translate(0, (1 - lift) * 8); g.fillStyle = o.ask ? C[4] : C[0]; g.fillRect(x, y, w, bh);
    const tx = clamp(o.x, x + 12, x + w - 12); g.beginPath(); g.moveTo(tx - 7, y + bh - 1); g.lineTo(tx, y + bh + 8); g.lineTo(tx + 7, y + bh - 1); g.fill(); write(g, o.say, x + 11, y + bh / 2 + 5.5, f1, o.ask ? C[0] : C[4]); g.restore();
  }
  return {
    open() { next = 1.4; for (const o of goats) { o.ask = false; o.say = ''; o.till = o.peek = o.hop = o.bell = o.head = o.look = o.up = 0; } if (calm.matches) { const o = live[2]; o.ask = true; o.say = ASK[0]; } },
    size() {
      tall = s.H > s.W; f1 = sans(tall ? 16 : 14, 700); f2 = sans(tall ? 17 : 14, 700); base = s.H - (tall ? s.foot + 4 : 10); my = s.top + (s.H - s.top) * (tall ? .27 : .40); big = clamp(min(s.W / 390, (s.H - my) / 330), .62, 1.5); live = tall ? goats : goats.filter((_, i) => i !== 2 && i !== 6);
      const top = my + (tall ? 58 : 30), low = base - (tall ? 34 : 30); live.forEach((o, i) => { const v = tall ? o.v : [.05, .0, .55, 1, .9][i], u = tall ? o.u : [.15, .84, .60, .30, .87][i]; o.x = lerp(s.l + 26, s.W - s.r - 12, u); o.y = lerp(top, low, v); o.k = big * lerp(.74, 1.16, v); });
      const { d } = s; hills.width = s.cv.width; hills.height = s.cv.height; h.setTransform(d, 0, 0, d, 0, 0); h.clearRect(0, 0, s.W, s.H); const W = s.W, span = my - s.top;
      h.fillStyle = C[3]; h.beginPath(); h.arc(W * .74, my - span * .62, span * (tall ? .24 : .34), 0, TAU); h.fill();
      const ridge = (pts, c) => { h.fillStyle = c; h.beginPath(); h.moveTo(-4, my + 60); pts.forEach(([a, b]) => h.lineTo(a * W, my - b * span)); h.lineTo(W + 4, my + 60); h.fill(); };
      ridge([[0, .34], [.10, .52], [.17, .42], [.33, .92], [.42, .64], [.48, .70], [.62, .30], [.76, .58], [.84, .44], [.93, .62], [1.02, .36]], C[1]);
      h.fillStyle = C[4]; h.beginPath(); [[.33, .92], [.375, .78], [.352, .74], [.336, .80], [.312, .70], [.292, .79]].forEach(([a, b], i) => h[i ? 'lineTo' : 'moveTo'](a * W, my - b * span)); h.fill(); h.beginPath(); [[.93, .62], [.955, .55], [.935, .52], [.918, .56], [.902, .55]].forEach(([a, b], i) => h[i ? 'lineTo' : 'moveTo'](a * W, my - b * span)); h.fill();
      const lawn = (y, a, c) => { h.fillStyle = c; h.beginPath(); h.moveTo(0, s.H); h.lineTo(0, y + a); h.bezierCurveTo(W * .3, y - a, W * .6, y + a * 1.6, W, y - a * .6); h.lineTo(W, s.H); h.fill(); }; lawn(my, span * .10, C[3]);
      h.globalAlpha = .55; h.strokeStyle = C[2]; h.lineWidth = 1.6; h.lineCap = 'round'; h.beginPath(); for (let i = 0; i < 90; i++) { const v = hash(i + 200) ** .8, x = hash(i + 300) * W, y = lerp(my + span * .22, s.H - 4, v), z = lerp(4, 11, v); h.moveTo(x, y); h.lineTo(x - z * .4, y - z); h.moveTo(x + 2, y); h.lineTo(x + z * .5, y - z * .9); } h.stroke(); h.globalAlpha = 1;
    },
    press() { let best = null, far = 1e9; for (const o of live) { const d = hypot(s.x - o.x, (s.y - o.y + 34 * o.k) * .9); if (d < far) { far = d; best = o; } } if (best && far < 62 * best.k) nudge(best); },
    move() { s.cv.style.cursor = live.some(o => hypot(s.x - o.x, s.y - o.y + 34 * o.k) < 44 * o.k) ? 'pointer' : ''; },
    draw(dt, t) {
      if (!calm.matches && t > next && !waiting()) { const o = live[(ask * 3 + 2) % live.length]; o.ask = true; o.say = ASK[ask++ % ASK.length]; o.bell = 1; next = 1e9; }
      g.globalAlpha = clamp(t / .35); g.drawImage(hills, 0, 0, s.W, s.H); g.globalAlpha = 1; let work = 0;
      for (const o of live) { const up = o.ask || t < o.peek ? 1 : 0, q = calm.matches ? 99 : 7, told = o.ask || t < o.till; o.head = near(o.head, up, q, dt); o.look = near(o.look, up, q, dt); o.up = near(o.up, told ? 1 : 0, calm.matches ? 99 : 10, dt); o.bell = near(o.bell, o.ask ? .35 : 0, 1.6, dt); if (o.hop) o.hop = max(0, o.hop - dt * 1.9); if (!o.ask) work++; goat(o, t); }
      for (const o of live) if (o.up > .03 && o.say) bubble(o);
      const w = live.length - work; write(g, `${work} grazing, ${w ? '1 waiting for you' : 'nobody needs you'}`, s.l || 4, base - (tall ? 2 : 0), f2, C[0]); return true;
    }
  };
}

function chamber(s) {
  const { g } = s, input = $('input', s.box), N = 700, NEED = 351, X = new Float32Array(N), Y = new Float32Array(N), A = new Float32Array(N), Q = new Float32Array(N), lit = new Float32Array(N);
  let tall = true, cx = 0, cy = 0, R = 200, r0 = 70, dot = 4, now = 0, goal = 0, used = false, wave = 9, had = false, fs = 40, f1 = '', f2 = '', f3 = '', ty = 0, mark = 0;
  const spot = (a, r) => tall ? [cx + sin(a) * r, cy - cos(a) * r] : [cx - cos(a) * r, cy - sin(a) * r];
  const set = v => { goal = clamp(round(v), 0, N); input.value = goal; input.setAttribute('aria-valuetext', `${goal} of 700, ${goal >= NEED ? 'the next Chancellor takes over' : 'the Chancellor stays'}`); s.wake(); };
  input.addEventListener('input', () => { used = true; set(+input.value); });
  const point = () => { const dx = s.x - cx, dy = cy - s.y; let a = tall ? Math.atan2(dx, dy) : Math.atan2(dy, -dx); if (a < 0) a = a < -Math.PI / 2 ? Math.PI : 0; let k = 0; while (k < N && A[k] < a) k++; used = true; set(k); };
  return {
    open() { now = goal = 0; used = had = false; wave = 9; lit.fill(0); if (calm.matches) set(NEED); },
    size() {
      tall = s.H > s.W; fs = tall ? 46 : 30; f1 = show(fs); f2 = sans(tall ? 18 : 15, 700); f3 = sans(tall ? 15 : 13, 700); const low = tall ? s.foot + 46 : 30;
      if (tall) { R = min(s.W - s.r - 8, (s.H - s.top - low) / 2 - 6); cx = s.l + 2; cy = s.top + 4 + (s.H - s.top - low) / 2; } else { R = min(s.W / 2 - max(s.l, 14), s.H - s.top - low - 4); cx = s.W / 2; cy = s.H - low; }
      r0 = R * .46; const d = sqrt(Math.PI * (R * R - r0 * r0) / 2 / N), rows = round((R - r0) / d); dot = d * .37; fs = min(tall ? 46 : 30, (r0 - dot * 3 - (tall ? 4 : 0)) / (tall ? 2.3 : 1.2)); f1 = show(fs); const rad = Array.from({ length: rows }, (_, i) => lerp(r0, R - dot, i / (rows - 1))), all = rad.reduce((a, b) => a + b, 0), num = rad.map(r => floor(N * r / all)); for (let i = rows - 1, more = N - num.reduce((a, b) => a + b, 0); more > 0; more--, i--) num[i]++;
      const seat = []; rad.forEach((r, q) => { const pad = (dot + 2) / r; for (let i = 0; i < num[q]; i++) seat.push([lerp(pad, Math.PI - pad, i / (num[q] - 1)), r]); }); seat.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      seat.forEach(([a, r], i) => { [X[i], Y[i]] = spot(a, r); A[i] = a; Q[i] = r / R; }); mark = (A[NEED - 1] + A[NEED]) / 2; ty = tall ? s.H - s.foot - 16 : s.H - 9; for (let q = tall ? 18 : 15; q > 12 && wide(g, 'Enough. The next Chancellor takes over.', f2 = sans(q, 700)) > s.W - s.l - 8; q--); const e = input.style; e.left = '0'; e.right = '0'; e.top = s.top + 'px'; e.height = s.H - s.top - low + 'px';
    },
    press() { point(); }, move() { if (s.held || s.mouse) point(); },
    draw(dt, t) {
      if (!used && !calm.matches) goal = t < .5 ? 0 : t < 2.6 ? 318 : NEED; const quick = calm.matches; now = quick ? goal : near(now, goal, used ? 14 : 3.4, dt); if (abs(now - goal) < .4) now = goal; let busy = now !== goal || !used && t < 4 || wave < 1.6; const n = round(now), won = n >= NEED;
      if (won && !had) { had = true; wave = quick ? 9 : 0; } else if (!won) had = false; if (wave < 9) wave += dt;
      const grow = clamp(t / .7) * 1.4; g.fillStyle = C[2]; g.beginPath(); const partly = []; for (let i = 0; i < N; i++) { const want = i < now ? 1 : 0; lit[i] = quick ? want : near(lit[i], want, 13, dt); if (abs(lit[i] - want) > .02) { busy = true; partly.push(i); } else lit[i] = want; const k = quick ? 1 : out((grow - Q[i]) / .4) * .62; if (lit[i] < 1 && k > 0) { g.moveTo(X[i] + dot * k, Y[i]); g.arc(X[i], Y[i], dot * k, 0, TAU); } } g.fill();
      g.fillStyle = C[0]; g.beginPath(); for (let i = 0; i < N; i++) { if (!lit[i]) continue; const d = wave < 1.6 ? wave * 1.5 - Q[i] : 9, hop = d > 0 && d < .5 ? sin(d / .5 * Math.PI) * .5 : 0, k = dot * lit[i] * (1 + hop + (lit[i] < 1 ? sin(lit[i] * Math.PI) * .5 : 0)); g.moveTo(X[i] + k, Y[i]); g.arc(X[i], Y[i], k, 0, TAU); } g.fill();
      const see = clamp((t - .4) / .4), a = spot(mark, r0 - dot * 2.4), b = spot(mark, R + dot * 1.6); g.globalAlpha = see; g.strokeStyle = C[4]; g.lineWidth = 3; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); if (tall) write(g, '351', min(b[0] + 6, s.W - 30), b[1] + 5, f3, C[0]); else write(g, '351', b[0], b[1] - 4 < 12 ? b[1] + 12 : b[1] - 5, f3, C[0], 'center');
      if (tall) { write(g, String(n), cx - 3, cy + fs * .22, f1, C[0]); write(g, 'of 700', cx, cy + fs * .22 + 22, f3, C[0]); } else write(g, String(n), cx, cy - 4, f1, C[0], 'center');
      const text = won ? 'Enough. The next Chancellor takes over.' : n ? 'Not enough. The Chancellor stays.' : 'Nobody has voted yet.'; write(g, text, tall ? cx : cx, ty, f2, C[0], tall ? 'left' : 'center'); g.globalAlpha = 1; return busy;
    }
  };
}

function moved(s) {
  const { g } = s, input = $('input', s.box), YEARS = 6, dots = [];
  const FIGURES = `Scope 1|-0.58 -0.66 -0.66 -0.65 -0.74 -1.46
Scope 1, added up by metal and fuel|-0.58 -0.66 -0.66 -0.65 -0.74 -1.46
Scope 1, aluminium|0 0 0 0 0 0
Scope 1, coal|0 -0 -0 0 -0 -1.46
Scope 1, copper|-21.82 -8.08 -23.32 -5.35 -4.82 -4.73
Scope 1, ferroalloys|0 0 -0 0 0 -0
Scope 1, oil|0 0 -0 0 0 0
Scope 1, added up by region|-0.58 -0.66 -0.66 -0.65 -0.74 -1.46
Scope 1, Africa|0 0 0 0 0 -2.35
Scope 1, Asia|-4.33 -3.49 -3.66 -3.58 -4.27 -3.35
Scope 1, Australia|-0.38 -0.4 -0.46 -0.49 -0.59 -0.68
Scope 1, Europe|-1.2 -1.03 -1.05 -0.99 -1.26 -1.24
Scope 1, North America|-3.03 -3.69 -3.55 -3.47 -3.84 -3.42
Scope 1, South America|0 0 -0 0.01 0.01 -0.11
Scope 1, added up by source|-0.58 -0.66 -0.66 -0.65 -0.74 -1.46
Scope 1, fossil fuels|-1.22 -1.43 -1.45 -1.32 -1.37 -1.35
Scope 1, solid fossil fuels|-0 0 0 -0 -0 0.47
Scope 1, liquid fossil fuels|-0.84 -0.91 -0.89 -0.79 -0.87 -0.52
Scope 1, gaseous fossil fuels|-5.6 -8.42 -9.44 -9.41 -6.15 -5.47
Scope 1, reductants|-0 0 0 -0 -0 -0.18
Scope 1, fossil fuel extraction|0 0 0 -0 -0 0
Scope 1, underground|-0 0 0 0 0 0
Scope 1, open pit and stockpiling|0 0 0 -0 -0 0
Scope 1, decommissioned mines|0 0 -0 0 0 0
Scope 1, other direct emissions|0 0 0 -0 0 -26.04
Biogenic CO₂|-0 0 0.05 -3.49 -2.3 -2.63
Scope 2, market-based|-2.23 -3.55 -2.68 -2.26 -13.44 -14.57
Scope 2, added up by metal and fuel|-2.23 -3.55 -2.68 -2.26 -13.44 -14.57
Scope 2, aluminium|0 0 0 0 0 0
Scope 2, coal|0 0 0 0 -0 0.11
Scope 2, copper|-29.8 -44.6 -53.91 -51.13 -99.75 -98.29
Scope 2, ferroalloys|0 0 -0 0 0 0
Scope 2, oil|-0.02 1 0.8 1.25 0.05 -0.08
Scope 2, added up by region|-2.23 -3.55 -2.68 -2.26 -13.44 -14.57
Scope 2, Africa|0 0.01 0 0.01 0 0
Scope 2, Asia|-10.03 -14.17 -12.52 -10.7 -59.97 -68.08
Scope 2, Australia|0 0 0 0 0 -0.08
Scope 2, Europe|0 0 0 0 0 7.89
Scope 2, North America|0.03 0.16 0.01 0.02 -0.01 -0.02
Scope 2, South America|0.01 -0 0 0 0 -2.02
Scope 2, location-based|-1.99 -3.43 -2.54 -2.17 -3.02 -2.08
Scope 1 + 2 (location-based)|-1.13 -1.73 -1.43 -1.26 -1.53 -1.7
Scope 1 + 2 (market-based)|-1.24 -1.85 -1.52 -1.33 -5.3 -6.73
Scope 3, total|1.72 2.07 1.03 0.55 -0.04 0.42
Scope 3, purchased goods & services|-4.64 -7.79 -9.84 -11.26 -12.83 -7.19
Scope 3, capital goods|5.79 6.27 -0.5 -28.34 -30.17 -32.94
Scope 3, fuel- and energy-related|-1.35 -1.88 -1.52 -1.44 -1.7 -1.08
Scope 3, upstream, purchased fuels|-0.53 -0.55 -0.58 -0.62 -0.72 -0.16
Scope 3, upstream, purchased electricity|-1.36 -1.84 -1.49 -1.32 -1.82 -1.2
Scope 3, grid losses|-2.74 -4.23 -3.01 -2.55 -3.42 -2.44
Scope 3, electricity sold to end users|0 0 0 -7.89 -0.04 -1.46
Scope 3, upstream transport|25.94 33.02 25.58 11.61 11.66 37.48
Scope 3, downstream transport|-8.66 -4.66 -6.79 -3.22 -0.06 -0.45
Scope 3, processing of sold products|-3.01 -3.41 -3.43 -4.88 -4.41 -4.82
Scope 3, use of sold products|0 0 -0 0 0 0
Scope 3, investments|24.88 23.53 13.8 12.3 6.09 6.07
Emissions intensity, metals mining|-0.17 -0.58 -0.1 -1.62 -13.1 -20.61
Emissions intensity, metals smelting|8.26 10.16 10.01 9.45 11.88 8.71
Emissions intensity, coal mining|0.46 -0.24 -0.43 0.61 0.86 -0.8
Emissions intensity, fuel business|-0.16 -0.26 0 0 0.41 -0.47
Direct energy consumed|12.38 14.07
Direct energy, added up by region|12.38 14.07
Direct energy, Africa|0 0
Direct energy, Asia|-12.62 -14.08
Direct energy, Australia|-1.46 -1.52
Direct energy, Europe|-4.83 -4.98
Direct energy, North America|236.4 245.84
Direct energy, South America|0.02 -0.19
Purchased electricity consumed|1.1 1.65
Renewable share of total energy|95.01 114.34
Renewable share of electricity|121.86 127.24
Total energy consumed|8.24 9.15
Energy intensity, metals mining|-1.14 -1.41
Energy intensity, metals smelting|9.75 6.12
Energy intensity, coal mining|0 0.57
Energy intensity, fuel business|0 0`;
  for (const r of FIGURES.split('\n')) { const [name, v] = r.split('|'), p = v.split(' ').map(Number); p.forEach((q, i) => dots.push({ name, p: q, year: YEARS - p.length + i, x: 0, y: 0 })); }
  const N = dots.length, bend = p => Math.sign(p) * Math.log10(1 + abs(p)), back = v => 10 ** abs(v) - 1; let limit = 5, seen = 5, x0 = 0, x1 = 0, zero = 0, unit = 90, rad = 3, cw = 60, f1 = '', f2 = '', f3 = '', cy = 0, hot = null, used = false, tall = true, pulled = false, low = 0;
  const count = () => { let k = 0; for (const d of dots) if (abs(d.p) >= limit) k++; return k; }, pct = v => v < 10 ? String(round(v * 10) / 10) : String(round(v));
  const set = v => { v = clamp(v, .5, 200); limit = v < 10 ? round(v * 2) / 2 : round(v); used = true; input.value = round(Math.log10(limit) * 100); tell(); s.wake(); }, tell = () => input.setAttribute('aria-valuetext', `${pct(limit)} percent, ${count()} of ${N} figures`);
  input.addEventListener('input', () => set(10 ** (+input.value / 100))); $('button', s.box).addEventListener('click', () => { s.t = .3; s.wake(); }); tell();
  const find = () => { let far = 13 * 13, best = null; for (const d of dots) { const q = (d.x - s.x) ** 2 + (d.y - s.y) ** 2; if (q < far) { far = q; best = d; } } return best; };
  const line = () => max(abs(s.y - (zero - bend(limit) * unit)), 0) < 9 || abs(s.y - (zero + bend(limit) * unit)) < 9;
  return {
    open() { hot = null; },
    size() {
      tall = s.H > s.W; x0 = s.l; x1 = s.W - s.r; f1 = show(tall ? 38 : 24); f2 = sans(tall ? 17 : 14, 700); f3 = sans(13, 700); cy = s.top + (tall ? 32 : 16); low = s.H - (tall ? s.foot : 8); const top = cy + (tall ? 44 : 8), bot = low - 22; unit = (bot - top) / 4.62; zero = top + unit * 2.48; const lab = 54; cw = (x1 - x0 - lab) / YEARS; rad = clamp(min(cw / 19, unit / 30), 1.7, 4.4);
      const gap = rad * 2.12, half = cw / 2 - rad - 2; for (let y = 0; y < YEARS; y++) { const mid = x0 + cw * (y + .5), done = [], col = dots.filter(d => d.year === y).sort((a, b) => abs(a.p) - abs(b.p)); for (const d of col) { const want = zero - bend(d.p) * unit, way = d.p < 0 ? 1 : d.p > 0 ? -1 : 0; place: for (let k = 0; k < 40; k++) { const dy = way ? way * k * gap * .5 : (k % 2 ? 1 : -1) * Math.ceil(k / 2) * gap; for (let q = 0; q * gap <= half * 2; q++) { const dx = (q % 2 ? 1 : -1) * Math.ceil(q / 2) * gap; if (abs(dx) > half) continue; if (done.every(o => (o.x - mid - dx) ** 2 + (o.y - want - dy) ** 2 >= gap * gap * .98)) { d.x = mid + dx; d.y = want + dy; break place; } } } done.push(d); } }
      const e = input.style; e.left = x0 + 'px'; e.right = s.r + 'px'; e.top = top + 'px'; e.height = bot - top + 'px';
    },
    press() { if (s.mouse) { pulled = true; hot = null; set(back((zero - s.y) / unit)); } else { hot = find(); pulled = true; } },
    move() { if (pulled) { if (s.mouse) set(back((zero - s.y) / unit)); else { hot = null; set(10 ** lerp(-.3, 2.3, (s.x - x0) / (x1 - x0))); } } else hot = find(); s.cv.style.cursor = pulled || line() ? 'ns-resize' : hot ? 'pointer' : ''; },
    lift() { pulled = false; },
    draw(dt, t) {
      if (!s.over && s.mouse) hot = null; seen = near(seen, limit, calm.matches ? 99 : 18, dt); let busy = t < 2.4 || abs(seen - limit) > .01; const see = clamp(t / .35), h = bend(seen) * unit;
      g.globalAlpha = see; g.fillStyle = C[3]; g.globalAlpha = see * .38; g.fillRect(x0, zero - h, x1 - x0 - 54, h * 2); g.globalAlpha = see; g.fillStyle = C[2]; g.fillRect(x0, zero - .5, x1 - x0 - 54, 1);
      for (const v of tall ? [100, 10, -10, -100] : [100, -100]) { const y = zero - bend(v) * unit; if (abs(abs(y - zero) - h) > 16) write(g, `${v > 0 ? '+' : '−'}${abs(v)}%`, x1, y + 5, f3, C[2], 'right'); }
      for (const q of [-1, 1]) { const y = zero + q * h; g.fillStyle = C[0]; g.fillRect(x0, y - 1.25, x1 - x0 - 54, 2.5); write(g, `${q < 0 ? '+' : '−'}${pct(limit)}%`, x1, y + 5, f2, C[0], 'right'); }
      for (const out_ of [0, 1]) { g.fillStyle = out_ ? C[0] : C[2]; g.beginPath(); for (const d of dots) { if (abs(d.p) >= limit !== !!out_) continue; const k = calm.matches ? 1 : out((t - .45 - d.year * .13) / .8), y = lerp(zero, d.y, k), r = out_ ? rad * 1.1 : rad * .92; g.moveTo(d.x + r, y); g.arc(d.x, y, r, 0, TAU); } g.fill(); }
      for (let y = 0; y < YEARS; y++) write(g, tall || cw > 44 ? String(2019 + y) : `’${19 + y}`, x0 + cw * (y + .5), low - 2, f3, C[0], 'center');
      write(g, `${count()} of ${N}`, x0 - 2, cy, f1, C[0]); const text = `moved by ${pct(limit)}% or more`; if (tall) write(g, text, x0, cy + 25, f2, C[0]); else write(g, text, x0 + wide(g, '392 of 392', f1) + 12, cy - 2, f2, C[0]);
      if (hot && t > 1.4) { const a = `${hot.p > 0 ? '+' : hot.p < 0 ? '−' : ''}${pct(abs(hot.p))}%`, b = `${hot.name}, ${2019 + hot.year}`, w = min(x1 - x0, max(wide(g, a, f2), wide(g, b, f3)) + 22), x = clamp(hot.x - w / 2, x0, x1 - w), up = hot.y - 66 > cy + 34, y = up ? hot.y - 62 : hot.y + 14; g.strokeStyle = C[0]; g.lineWidth = 2; g.beginPath(); g.arc(hot.x, hot.y, rad + 4, 0, TAU); g.stroke(); g.fillStyle = C[0]; g.fillRect(x, y, w, 48); write(g, a, x + 11, y + 20, f2, C[4]); write(g, b, x + 11, y + 39, f3, C[4]); }
      g.globalAlpha = 1; return busy;
    }
  };
}

function stops(s) {
  const { g } = s, input = $('input', s.box), N = 170, P = new Float32Array(N), L = new Float32Array(N), ATR = 4, TIMES = 2.5, STEP = .03;
  let p = 100, stop = 90, entry = 100, held = true, ups = 0, aim = 104, turn = 0, wait = 0, tick = 0, cam = 97, span = 38, x0 = 0, x1 = 0, xn = 0, top = 0, bot = 0, f1 = '', f2 = '', f3 = '', note = '', noteT = 9, noteX = 0, noteY = 0, keyed = -1, count = 0, tall = true, jump = 9, seed = 3;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, Yp = v => (top + bot) / 2 - (v - cam) / span * (bot - top);
  function step(live) {
    if (live !== null) aim = clamp(p + (cam - p) + ((top + bot) / 2 - live) / (bot - top) * span, p - 9, p + 9); else if (--turn < 0) { turn = 9 + floor(rnd() * 20); aim = p + (rnd() - .40) * 15; }
    p = max(20, p + (aim - p) * .07 + (rnd() - .5) * 1.15); count++;
    if (held) { const next = round((p - ATR * TIMES) * 100) / 100; if (next > stop && (next - stop) / stop >= STEP) { stop = next; ups++; jump = 0; } if (p <= stop) { const k = (stop / entry - 1) * 100; note = `Sold at ${stop.toFixed(0)}, ${k < 0 ? '−' : '+'}${abs(k).toFixed(1)}%`; noteT = 0; noteX = count; noteY = stop; held = false; wait = 34; } }
    else if (--wait < 0) { held = true; entry = p; stop = round((p - ATR * TIMES) * 100) / 100; note = `Bought at ${p.toFixed(0)}`; noteT = 0; noteX = count; noteY = p; }
    P.copyWithin(0, 1); L.copyWithin(0, 1); P[N - 1] = p; L[N - 1] = held ? stop : 0; cam += (p - 6 - cam) * .035;
  }
  input.addEventListener('input', () => { keyed = 1 - +input.value / 100; if (calm.matches) for (let i = 0; i < 14; i++) step(lerp(top, bot, keyed)); s.wake(); });
  return {
    size() { tall = s.H > s.W; x0 = 0; x1 = s.W; xn = s.W - (tall ? 92 : 84); top = s.top + (tall ? 20 : 6); bot = s.H - (tall ? s.foot + 48 : 34); f1 = show(tall ? 22 : 18); f2 = sans(tall ? 17 : 14, 700); f3 = sans(tall ? 15 : 13, 700); if (!count) { P.fill(p); L.fill(stop); for (let i = 0; i < 420; i++) step(null); ups = 0; noteT = 9; } const e = input.style; e.left = '0'; e.right = '0'; e.top = top + 'px'; e.height = bot - top + 'px'; },
    move() { keyed = -1; }, press() { keyed = -1; },
    draw(dt, t) {
      const live = s.over ? clamp(s.y, top, bot) : keyed >= 0 ? lerp(top, bot, keyed) : null; if (!calm.matches) { tick += dt; while (tick > .034) { tick -= .034; step(live); } } noteT += dt; jump += dt;
      const w = (xn - x0) / (N - 1), part = calm.matches ? 0 : tick / .034 * w, X = i => x0 + i * w - part, see = clamp(t / .5); g.save(); g.globalAlpha = see; g.beginPath(); g.rect(0, top - 14, s.W, bot - top + 14); g.clip();
      g.fillStyle = C[2]; g.beginPath(); let open = false; for (let i = 0; i < N; i++) { const x = X(i); if (L[i]) { const y = Yp(L[i]); if (!open) { g.moveTo(x, bot); g.lineTo(x, y); open = true; } else { g.lineTo(x, Yp(L[i - 1])); g.lineTo(x, y); } } else if (open) { g.lineTo(x, Yp(L[i - 1])); g.lineTo(x, bot); g.closePath(); open = false; } } if (open) { g.lineTo(xn, Yp(L[N - 1])); g.lineTo(xn, bot); g.closePath(); } g.fill();
      g.save(); g.clip(); g.fillStyle = C[1]; const off = (count * w + part) % 14; g.globalAlpha = see * .55; for (let x = -off; x < xn; x += 14) g.fillRect(x, top, 5, bot - top); g.restore();
      g.strokeStyle = C[0]; g.lineWidth = 2.4; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i < N; i++) { if (!L[i]) continue; const x = X(i), y = Yp(L[i]); if (!i || !L[i - 1]) g.moveTo(x, y); else { g.lineTo(x, Yp(L[i - 1])); g.lineTo(x, y); } } g.stroke();
      g.strokeStyle = C[0]; g.lineWidth = tall ? 2.8 : 2.2; g.beginPath(); for (let i = 0; i < N; i++) { const x = X(i), y = Yp(P[i]); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.lineTo(xn, Yp(p)); g.stroke();
      if (noteT < 5) { const x = xn - (count - noteX) * w - part, y = Yp(noteY), sold = note[0] === 'S', nw = wide(g, note, f3) + 18, nx = clamp(x - nw / 2, 4, s.W - nw - 4), ny = clamp(sold ? y + 18 : y - 52, top, bot - 34); g.globalAlpha = see * clamp(noteT / .15) * clamp((5 - noteT) / .5); g.fillStyle = C[0]; g.beginPath(); g.arc(x, y, 5.5, 0, TAU); g.fill(); g.fillRect(nx, ny, nw, 30); write(g, note, nx + 9, ny + 20.5, f3, C[4]); g.globalAlpha = see; }
      g.fillStyle = C[0]; g.beginPath(); g.arc(xn, Yp(p), 6, 0, TAU); g.fill(); write(g, p.toFixed(1), xn + 12, Yp(p) + 6, f1, C[0]);
      if (held) { const y = max(Yp(stop), Yp(p) + 34), k = jump < .6 ? 1 + sin(jump / .6 * Math.PI) * .18 : 1; g.save(); g.translate(xn + 12, y + 2); g.scale(k, k); write(g, 'Stop', 0, 0, f3, C[0]); write(g, stop.toFixed(1), 0, 19, f2, C[0]); g.restore(); }
      g.restore(); g.globalAlpha = see; g.fillStyle = C[0]; g.fillRect(0, bot, s.W, 2); const y = bot + (tall ? 32 : 24); write(g, `Stop moved up ${ups} ${ups === 1 ? 'time' : 'times'}, down 0 times`, s.l, y, f2, C[0]); g.globalAlpha = 1; return true;
    }
  };
}

function wrap(g, text, font, room) { const out = ['']; g.font = font; for (const w of text.split(' ')) { const k = out.length - 1, next = out[k] ? out[k] + ' ' + w : w; if (out[k] && g.measureText(next).width > room) out.push(w); else out[k] = next; } return out; }

function snug(g, text, n, room, w = 700) { while (n > 10 && wide(g, text, sans(n, w)) > room) n -= .5; return sans(n, w); }

function francs(s) {
  const { g } = s, input = $('input', s.box), TOP = 160000, STEP = 500, N = TOP / STEP, NAMES = ['Social insurance', 'Tax', 'Premium subsidy', 'Childcare'], INK = [C[1], C[0], C[3], C[4]];
  const owed = [y => y * .13, y => { const x = max(0, y - 18000); return .26 * (x - 60000 * (1 - exp(-x / 60000))); }, y => y >= 84000 ? 0 : -(7400 - .12 * max(0, y - 36000)), y => 2400 + .4 * clamp(y - 52000, 0, 34000) + (y >= 62000 ? 1200 : 0)];
  const part = (k, y) => owed[k](y + STEP) - owed[k](y), R = owed.map((_, k) => Float32Array.from({ length: N }, (_, i) => part(k, i * STEP))), total = i => R[0][i] + R[1][i] + R[2][i] + R[3][i], cliffs = []; for (let i = 0; i < N; i++) if (total(i) > STEP) cliffs.push(i);
  const chf = v => round(v).toLocaleString('en-GB'), seg = new Float32Array(4), over = new Float32Array(4); let at = 24000, goal = 24000, used = false, tall = true, x0 = 0, x1 = 0, top = 0, bot = 0, by = 0, bh = 50, f1 = '', f2 = '', f3 = '', cy = 0, unit = 2, full = 500;
  const set = v => { v = clamp(round(v), 0, N - 1); for (const c of cliffs) if (abs(v - c) * (x1 - x0) / N < 7) v = c; goal = v * STEP; input.value = goal; const left = STEP - total(v); input.setAttribute('aria-valuetext', `At ${chf(goal)} francs, ${left < 0 ? `earning 500 more loses ${chf(-left)}` : `${chf(left)} of the next 500 are left`}`); s.wake(); };
  input.addEventListener('input', () => { const v = +input.value / STEP; used = true; goal = v * STEP; const left = STEP - total(v); input.setAttribute('aria-valuetext', `At ${chf(goal)} francs, ${left < 0 ? `earning 500 more loses ${chf(-left)}` : `${chf(left)} of the next 500 are left`}`); s.wake(); });
  const point = () => { used = true; set((s.x - x0) / (x1 - x0) * N); };
  return {
    open() { at = goal = 24000; used = false; seg.fill(0); full = 500; if (calm.matches) set(74000 / STEP); },
    size() {
      tall = s.H > s.W; x0 = s.l; x1 = s.W - s.r; const big = tall ? 58 : 34; f1 = show(big); f2 = sans(tall ? 17 : 14, 700); f3 = sans(13, 700); cy = s.top + (tall ? 14 : 10); by = cy + big + (tall ? 18 : 10); bh = tall ? 50 : 26; top = by + bh + (tall ? 58 : 12); bot = s.H - (tall ? s.foot + 26 : 22); unit = (bot - top) / 112;
      const e = input.style; e.left = x0 + 'px'; e.right = s.r + 'px'; e.top = top + 'px'; e.height = bot - top + 'px';
    },
    press() { point(); }, move() { if (s.held || s.mouse) point(); },
    draw(dt, t) {
      const quick = calm.matches; if (!used && !quick) { goal = t < .8 ? 24000 : 74000; } at = quick ? goal : near(at, goal, used ? 22 : 1.9, dt); if (abs(at - goal) < 150) at = goal; const i = clamp(round((used ? goal : at) / STEP), 0, N - 1), sum = total(i), left = STEP - sum, w = x1 - x0; let busy = at !== goal || t < 3 && !used;
      const want = max(STEP, sum); full = quick ? want : near(full, want, 14, dt); if (abs(full - want) > 1) busy = true; for (let k = 0; k < 4; k++) { seg[k] = quick ? R[k][i] : near(seg[k], R[k][i], 14, dt); if (abs(seg[k] - R[k][i]) > .5) busy = true; }
      const see = clamp(t / .4); g.globalAlpha = see; const top_ = left < 0 ? 'Earn 500 francs more and this family loses' : 'Of the next 500 francs, this family keeps'; write(g, top_, x0, cy, snug(g, top_, tall ? 17 : 14, x1 - x0), s.fg); write(g, chf(abs(left)), x0 - 2, by - (tall ? 12 : 7), f1, left < 0 ? C[4] : s.fg);
      let x = x0; for (let k = 0; k < 4; k++) { const v = seg[k] / full * w; g.fillStyle = INK[k]; g.fillRect(x, by, v, bh); if (v > 28) write(g, chf(R[k][i]), x + v / 2, by + bh / 2 + (tall ? 6 : 5), f2, k < 2 ? C[4] : C[0], 'center'); x += v; }
      g.strokeStyle = s.fg; g.lineWidth = 2; g.strokeRect(x0 + 1, by + 1, w - 2, bh - 2); if (left > 60) write(g, 'left', (x + x1) / 2, by + bh / 2 + (tall ? 6 : 5), f2, s.fg, 'center');
      if (tall) { let m = 0; for (let k = 1; k < 4; k++) if (R[k][i] > R[m][i]) m = k; const why = left < 0 ? `A cliff: ${m === 3 ? 'a childcare discount' : 'the premium subsidy'} ends here.` : `${NAMES[m]} takes the most, ${chf(R[m][i])}.`; write(g, why, x0, by + bh + 26, snug(g, why, tall ? 17 : 14, x1 - x0), s.fg); }
      const X = y => x0 + y / TOP * w, grow = quick ? 1 : out(t / 1.1), low = new Float32Array(N); g.save(); g.beginPath(); g.rect(x0, top, w * grow, bot - top); g.clip();
      for (let k = 0; k < 4; k++) { g.fillStyle = INK[k]; g.beginPath(); g.moveTo(x0, bot - low[0]); for (let q = 0; q < N; q++) { const v = cliffs.includes(q) ? q - 1 : q; g.lineTo(X(q * STEP), bot - low[v]); } g.lineTo(x1, bot - low[N - 1]); for (let q = N - 1; q >= 0; q--) { const v = cliffs.includes(q) ? q - 1 : q, y = low[v] + R[k][v] / 5 * unit; g.lineTo(X(q * STEP + STEP), bot - y); g.lineTo(X(q * STEP), bot - y); } g.closePath(); g.fill(); for (let q = 0; q < N; q++) low[q] += R[k][cliffs.includes(q) ? q - 1 : q] / 5 * unit; }
      for (const c of cliffs) { g.fillStyle = INK[R[3][c] > R[2][c] ? 3 : 2]; g.fillRect(X(c * STEP) - 2, top, 5, bot - top - low[c]); } g.restore();
      g.fillStyle = s.fg; const y8 = bot - 80 * unit; for (let q = x0; q < x1 - 38; q += 9) g.fillRect(q, y8, 5, 1.5); write(g, '80%', x1, y8 + 5, f3, s.fg, 'right'); g.fillRect(x0, bot, w, 1.5);
      const mid_ = (k, y) => { const v = floor(y / STEP); let b = 0; for (let q = 0; q < k; q++) b += R[q][v]; return bot - (b + R[k][v] / 2) / 5 * unit; }; g.globalAlpha = see * clamp((t - .9) / .4); for (const [k, y, name, way] of [[0, 128000, NAMES[0], 0], [1, 128000, NAMES[1], 0], [2, 34000, 'Subsidy', -1], [3, 89000, NAMES[3], 1]]) { const v = R[k][floor((way ? 66000 : y) / STEP)] / 5 * unit, z = way ? 13 : min(13, v * .86); if (z >= 9.5) write(g, name, X(y), mid_(k, way ? 66000 : y) + z * .36, sans(z, 700), way ? s.fg : C[4], way < 0 ? 'right' : way ? 'left' : 'center'); } g.globalAlpha = see;
      const hx = X(at); g.fillStyle = s.fg; g.fillRect(hx - 1.5, top - 6, 3, bot - top + 6); g.beginPath(); g.arc(hx, bot, 7, 0, TAU); g.fill(); const lab = chf(used ? goal : round(at / 500) * 500), lw = wide(g, lab, f3) / 2; write(g, lab, clamp(hx, x0 + lw, x1 - lw), bot + 21, f3, s.fg, 'center'); for (const v of [0, TOP]) { const q = X(v), end = v ? '160,000 a year' : '0'; if (abs(q - hx) > wide(g, end, f3) + lw + 10) write(g, end, q, bot + 21, f3, s.fg, v ? 'right' : 'left'); }
      g.globalAlpha = 1; return busy;
    }
  };
}

function uplift(s) {
  const { g } = s, input = $('input', s.box), N = 3410, DAYS = 14, U = new Float32Array(N), F = [0, 1].map(on => { const f = [0]; let miss = 1; for (let d = 1; d <= DAYS; d++) { miss *= 1 - .00165 * (1 + .15 * sin(d / 2)) - on * .0042 * exp(-(d - 1) / 3.2); f.push(1 - miss); } return f; });
  let seed = 388031, held = .2, seen = .2, clock = 0, tall = true, x0 = 0, x1 = 0, top = 0, bot = 0, cols = 60, rows = 57, cell = 5, f1 = '', f2 = '', f3 = '', cy = 0, ay = 0, lo = 0, hi = 0, mid = 0, note = '';
  const deal = () => { for (let i = 0; i < N; i++) { seed = seed * 16807 % 2147483647; U[i] = seed / 2147483647; } }; for (let i = 0; i < 1; i++) deal();
  const count = day => { const n1 = round(N * (1 - held)), n0 = N - n1; let a = 0, b = 0; for (let i = 0; i < N; i++) if (i < n1) { if (U[i] < F[1][day]) a++; } else if (U[i] < F[0][day]) b++; const p = a / n1, q = b / n0, e = 1.96 * sqrt(p * (1 - p) / n1 + q * (1 - q) / n0); return [p - q, e]; };
  const tell = () => { const [d, e] = count(DAYS); input.setAttribute('aria-valuetext', `${round(held * 100)} percent held back, uplift ${(d * 100).toFixed(1)} points, give or take ${(e * 100).toFixed(1)}`); }, set = v => { held = clamp(round(v * 100) / 100, .02, .5); input.value = round(held * 100); tell(); s.wake(); };
  input.addEventListener('input', () => set(+input.value / 100)); $('button', s.box).addEventListener('click', () => { deal(); clock = calm.matches ? 9 : 0; tell(); s.wake(); }); tell();
  return {
    open() { clock = calm.matches ? 9 : 0; seen = held; },
    size() {
      tall = s.H > s.W; x0 = s.l; x1 = s.W - s.r; const big = tall ? 46 : 28; f1 = show(big); f2 = sans(tall ? 17 : 14, 700); f3 = sans(13, 700); cy = s.top + big * .8; top = cy + (tall ? 62 : 30); ay = s.H - (tall ? s.foot + 62 : 34); bot = ay - (tall ? 58 : 34);
      const w = x1 - x0, h = max(40, bot - top); cell = sqrt(w * h / N); cols = Math.ceil(w / cell); rows = Math.ceil(N / cols); const e = input.style; e.left = x0 + 'px'; e.right = s.r + 'px'; e.top = top + 'px'; e.height = h + 'px';
    },
    press() { if (s.mouse) set(1 - (s.x - x0) / (x1 - x0)); }, move() { if (s.held) set(1 - (s.x - x0) / (x1 - x0)); s.cv.style.cursor = 'ew-resize'; }, lift(ok) { if (ok && !s.mouse) set(1 - (s.x - x0) / (x1 - x0)); },
    draw(dt, t) {
      const quick = calm.matches; clock += dt; const day = clamp(floor((clock - .5) / .13), 0, DAYS); seen = quick ? held : near(seen, held, 20, dt); if (abs(seen - held) < .001) seen = held; const [d, e] = count(max(1, day)); let busy = day < DAYS || seen !== held;
      const k = quick ? 999 : 12; mid = near(mid, d * 100, k, dt); lo = near(lo, (d - e) * 100, k, dt); hi = near(hi, (d + e) * 100, k, dt); if (abs(mid - d * 100) + abs(hi - (d + e) * 100) > .01) busy = true;
      const see = clamp(t / .4), w = x1 - x0, n1 = round(N * (1 - held)), cw = w / cols, ch = (bot - top) / rows, r = max(1, min(cw, ch) * .3), sets = [[], [], [], []]; g.globalAlpha = see;
      for (let i = 0; i < N; i++) { const on = i < n1 ? 1 : 0, hit = U[i] < F[on][day]; sets[on * 2 + (hit ? 1 : 0)].push(i); }
      const lx = x0 + (1 - seen) * w; [[0, C[0], 1], [2, C[2], 1], [1, C[4], 1.9], [3, C[4], 1.9]].forEach(([q, ink, z]) => { g.fillStyle = ink; g.beginPath(); const a = r * z; for (const i of sets[q]) g.rect(x0 + (floor(i / rows) + .5) * cw - a, top + (i % rows + .5) * ch - a, a * 2, a * 2); g.fill(); });
      g.fillStyle = C[4]; g.fillRect(lx - 1.5, top - 8, 3, bot - top + 16); g.beginPath(); g.arc(lx, (top + bot) / 2, 8, 0, TAU); g.fill(); g.fillStyle = C[1]; for (const q of [-1, 1]) { g.beginPath(); g.moveTo(lx + q * 5.5, (top + bot) / 2); g.lineTo(lx + q * 2, (top + bot) / 2 - 3.5); g.lineTo(lx + q * 2, (top + bot) / 2 + 3.5); g.fill(); }
      const la = 'Got the email', lb = `${round(held * 100)}% held back`; write(g, la, x0, bot + 20, f3, C[4]); write(g, lb, x1, bot + 20, f3, C[4], 'right');
      write(g, `${d < 0 ? '−' : '+'}${abs(d * 100).toFixed(1)} points`, x0 - 2, cy, f1, C[4]); const say = day < DAYS ? `more bookings, day ${day} of ${DAYS}` : `more bookings, give or take ${(e * 100).toFixed(1)}`; if (tall) write(g, say, x0, cy + 28, f2, C[4]); else write(g, say, x0, cy + 20, f3, C[4]);
      const A = v => x0 + (v + 3) / 9 * w; g.fillStyle = C[2]; g.fillRect(x0, ay - 1, w, 2); for (let v = -2; v <= 6; v += 2) { g.fillRect(A(v) - 1, ay - 4, 2, 8); if (tall) write(g, v ? `${v > 0 ? '+' : '−'}${abs(v)}` : '0', A(v), ay + 24, f3, C[4], v === 6 ? 'right' : 'center'); } g.fillStyle = C[4]; g.fillRect(A(0) - 1.5, ay - 15, 3, 30);
      g.save(); g.beginPath(); g.rect(x0, ay - 20, w, 40); g.clip(); const sure = lo > 0; g.fillStyle = sure ? C[4] : C[3]; g.fillRect(A(lo), ay - 6, max(2, A(hi) - A(lo)), 12); g.fillStyle = C[0]; g.fillRect(A(mid) - 1.5, ay - 6, 3, 12); g.restore();
      note = day < DAYS ? 'Waiting for bookings.' : sure ? 'Zero is outside the interval. The email worked.' : 'Zero is inside the interval. This could be luck.'; write(g, note, x0, ay + (tall ? 52 : 28), snug(g, note, tall ? 17 : 13, x1 - x0), C[4]); g.globalAlpha = 1; return busy;
    }
  };
}

function editions(s) {
  const { g } = s, input = $('input', s.box), ROWS = [['Fund, CHF m', 'Fonds, Mio.', '87.96'], ['Per unit', 'Je Anteil', '108.28'], ['This year', 'Dieses Jahr', '1.68%'], ['1 month', '1 Monat', '0.13%'], ['3 months', '3 Monate', '0.90%'], ['1 year', '1 Jahr', '2.08%'], ['3 years', '3 Jahre', '7.10%'], ['Since launch', 'Seit Auflage', '8.28%'], ['3 years p.a.', '3 Jahre p. a.', '2.31%'], ['Launch p.a.', 'Auflage p. a.', '1.86%'], ['Volatility 1y', 'Volatilität 1 J.', '1.37%'], ['Volatility 3y', 'Volatilität 3 J.', '2.33%'], ['Volatility all', 'Volatilität ges.', '2.62%'], ['Issue fee', 'Ausgabe', '0.00%'], ['Redemption', 'Rücknahme', '5.00%'], ['Management', 'Verwaltung', '0.5064%'], ['Total cost', 'Gesamtkosten', '1.27%']], N = ROWS.length;
  const slip = v => { const a = [...v], at = a.map((c, i) => /\d/.test(c) ? i : -1).filter(i => i >= 0); for (let q = at.length - 1; q > 0; q--) if (a[at[q]] !== a[at[q - 1]]) { [a[at[q]], a[at[q - 1]]] = [a[at[q - 1]], a[at[q]]]; return a.join(''); } a[at[at.length - 1]] = '5'; return a.join(''); }, bad = ROWS.map(r => slip(r[2])), broke = new Uint8Array(N), when = new Float32Array(N).fill(-9);
  let hot = -1, last = -1, tall = true, x0 = 0, x1 = 0, sw = 150, gap = 100, y0 = 0, rh = 28, top = 0, f1 = '', f2 = '', fl = '', fv = '', cy = 0, cw = 100, fs = 13, px = 0, py = 0;
  const left = () => N - broke.reduce((a, b) => a + b, 0), tell = i => input.setAttribute('aria-valuetext', `${ROWS[i][0]}: ${ROWS[i][2]} in English, ${broke[i] ? bad[i] : ROWS[i][2]} in German. ${left()} of ${N} figures agree`);
  const flip = i => { broke[i] ^= 1; when[i] = s.t; last = broke[i] ? i : broke.indexOf(1); input.value = i + 1; tell(i); s.wake(); }, find = () => { if (tall) { const i = floor((s.y - y0) / rh); return i >= 0 && i < N ? i : -1; } const a = floor((s.x - x0) / cw), b = floor((s.y - y0) / rh), i = b * 3 + a; return a >= 0 && a < 3 && b >= 0 && i < N ? i : -1; };
  input.addEventListener('input', () => { hot = +input.value - 1; tell(hot); s.wake(); }); $('button', s.box).addEventListener('click', () => { let i = hot; if (i < 0 || !s.over && document.activeElement !== input && i === last) { const free = [...broke.keys()].filter(q => !broke[q]); i = free.length ? free[floor(random() * free.length)] : 0; } flip(i); hot = -1; }); tell(0);
  return {
    open() { when.fill(-9); hot = -1; },
    size() {
      tall = s.H > s.W; x0 = s.l; x1 = s.W - s.r; const w = x1 - x0; f1 = show(tall ? 40 : 24); f2 = sans(tall ? 16 : 13, 700); cy = s.top + (tall ? 30 : 16);
      if (tall) { top = cy + 50; gap = clamp(w * .2, 44, 120); sw = (w - gap) / 2; rh = (s.H - s.foot - top - 12) / (N + 1.3); y0 = top + rh * 1.3; for (fs = 14; fs > 11; fs--) { fl = sans(fs); fv = sans(fs, 700); if (ROWS.every(r => max(wide(g, r[0], fl), wide(g, r[1], fl)) + wide(g, r[2], fv) + 26 < sw)) break; } }
      else { top = y0 = cy + 14; cw = w / 3; rh = (s.H - 26 - y0) / 6; fv = sans(14, 700); }
      const e = input.style; e.left = (tall ? x0 + sw + gap : x0) + 'px'; e.right = s.r + 'px'; e.top = y0 + 'px'; e.height = rh * (tall ? N : 6) + 'px';
    },
    move() { hot = s.mouse ? find() : -1; s.cv.style.cursor = hot >= 0 ? 'pointer' : ''; }, press() { px = s.x; py = s.y; }, lift(ok) { const i = find(); if (ok && i >= 0 && hypot(s.x - px, s.y - py) < 10) flip(i); if (!s.mouse) hot = -1; },
    draw(dt, t) {
      const quick = calm.matches; if (!s.over && s.mouse && document.activeElement !== input) hot = -1; const see = clamp(t / .4); let busy = t < 2; g.globalAlpha = see; write(g, `${left()} of ${N}`, x0 - 2, cy, f1, C[4]);
      const b = last >= 0 && broke[last] ? last : -1, text = b < 0 ? 'figures agree' : `${ROWS[b][0]}: ${ROWS[b][2]} in English, ${bad[b]} in German`;
      if (tall) { let f = f2; for (let q = 16; q > 12 && wide(g, text, f = sans(q, 700)) > x1 - x0; q--); write(g, text, x0, cy + 28, f, C[4]); } else write(g, b < 0 ? 'All figures agree.' : text, x0, s.H - 6, f2, C[4]);
      if (!tall) { for (let i = 0; i < N; i++) { const x = x0 + (i % 3) * cw, y = y0 + floor(i / 3) * rh, k = quick ? 1 : clamp((t - i * .05) / .25), v = broke[i] ? bad[i] : ROWS[i][2]; g.globalAlpha = see * k; g.fillStyle = broke[i] ? C[4] : i === hot ? C[2] : C[1]; g.fillRect(x + 1.5, y + 1.5, cw - 3, rh - 3); write(g, v, x + cw / 2, y + rh / 2 + 5, fv, broke[i] ? C[0] : C[4], 'center'); if (broke[i]) { g.fillStyle = C[0]; g.fillRect(x + cw / 2 - 30, y + rh / 2 + 9, 60, 2); } } g.globalAlpha = 1; return busy; }
      const xr = x0 + sw + gap, bot = y0 + rh * N + rh * .3; for (const [x, name] of [[x0, 'English'], [xr, 'Deutsch']]) { g.fillStyle = C[4]; g.fillRect(x, top, sw, bot - top); write(g, name, x + 10, top + rh * .9, show(min(17, rh * .62)), C[0]); }
      for (let i = 0; i < N; i++) {
        const y = y0 + rh * i, m = y + rh / 2, ty = m + fs * .36, since = t - when[i];
        if (i === hot || broke[i]) { g.fillStyle = i === hot ? C[3] : '#cfc68f'; g.fillRect(x0, y, sw, rh); g.fillRect(xr, y, sw, rh); } g.fillStyle = C[3]; g.fillRect(x0 + 10, y, sw - 20, 1); g.fillRect(xr + 10, y, sw - 20, 1);
        write(g, ROWS[i][0], x0 + 10, ty, fl, C[0]); write(g, ROWS[i][2], x0 + sw - 10, ty, fv, C[0], 'right'); write(g, ROWS[i][1], xr + 10, ty, fl, C[0]); const v = broke[i] ? bad[i] : ROWS[i][2]; write(g, v, xr + sw - 10, ty, fv, C[0], 'right'); if (broke[i]) { const vw = wide(g, v, fv); g.fillStyle = C[0]; g.fillRect(xr + sw - 10 - vw, ty + 3, vw, 2); }
        const a = x0 + sw, z = xr, k = quick ? 1 : out((t - .35 - i * .055) / .4); g.strokeStyle = broke[i] ? C[4] : C[3]; g.lineWidth = i === hot ? 3 : 1.8; g.beginPath();
        if (broke[i]) { if (since < 2.5) busy = true; const drop = quick ? 1 : 1 - exp(-since * 5) * cos(since * 13), l = gap * .4; for (const [q, w] of [[a, 1], [z, -1]]) { g.moveTo(q, m); g.quadraticCurveTo(q + w * l * .7, m, q + w * l * .78, m + min(rh * 1.4, 34) * drop); } }
        else { const ring = !quick && since < .9 ? sin(since * 40) * exp(-since * 5) * 7 : 0; if (since < .9) busy = true; g.moveTo(a, m); g.quadraticCurveTo((a + z) / 2, m + ring, lerp(a, z, k), m); } g.stroke(); g.fillStyle = g.strokeStyle; g.beginPath(); g.arc(a, m, 3.4, 0, TAU); g.arc(z, m, 3.4, 0, TAU); g.fill();
      }
      g.globalAlpha = 1; return busy;
    }
  };
}

function thesis(s) {
  const { g } = s, input = $('input', s.box), sheet = document.createElement('canvas'), o = sheet.getContext('2d'), PARTS = [
    ['The Convergent Crisis', 'This consensus has now collapsed, and the collapse was overdetermined.', [113, 168, 121, 132]], ['Anatomy of the Decline', 'It is not possible to operate a chlorine plant or an aluminium pot line at three times your competitor’s energy cost.', [53, 161, 181, 124, 112, 130, 133, 122]],
    ['The Strategic Awakening', 'European countries had ammunition stocks measured in days of intense combat, not months.', [86, 106, 131, 135, 154, 71, 135]], ['The Procurement Architecture', 'A Europe that waits for full integration before building capability will build no capability at all.', [55, 122, 136, 150, 101, 181, 60]],
    ['The Institutional Mismatch', 'The European Union was designed, in its essential features, for a strategic environment that no longer exists.', [90, 104, 103, 96, 101, 134, 111]], ['The Central European Pivot', 'Poland’s emergence is the most dramatic case.', [69, 134, 98, 109, 130, 120, 94]],
    ['The Fiscal Question', 'National parliaments retain the legitimacy but lack the EU-level scope.', [96, 69, 104, 93, 133, 99, 92, 115, 80]], ['What Credible Reindustrialisation Requires', 'First, it would require sustained reduction in industrial energy costs.', [72, 166, 133, 155, 112, 108, 132, 121, 114]],
    ['Scenarios', 'The first scenario is managed decline.', [54, 146, 168, 125, 138, 68, 137]], ['Coda', 'The answer matters, and not only for Europeans.', [88, 95, 99, 120, 83, 79]]], N = PARTS.length, X = new Float32Array(N), Y = new Float32Array(N), Z = new Float32Array(N), lit = new Float32Array(N);
  let now = 0, used = false, turn = 0, born = 0, tall = true, x0 = 0, x1 = 0, top = 0, bot = 0, f2 = '', f3 = '', head = [], text = [], hs = 24, ts = 18, hy = 0, cols = 1, wide_ = 100, space = 14;
  const pick = i => { i = clamp(i, 0, N - 1); if (i === now && head.length) return; now = i; born = s.t; tell(); lay(); s.wake(); }, tell = () => { input.value = now + 1; input.setAttribute('aria-valuetext', `Chapter ${now + 1}, ${PARTS[now][0]}. ${PARTS[now][1]}`); }, lay = () => { const w = x1 - x0; head = wrap(g, `${now + 1}. ${PARTS[now][0]}`, f2, w); text = wrap(g, PARTS[now][1], f3, w); };
  input.addEventListener('input', () => { used = true; pick(+input.value - 1); }); const find = () => { used = true; if (s.y < top - 30) return; const per = N / cols, c = clamp(floor((s.x - x0) / (wide_ + space)), 0, cols - 1); let i = c * per; while (i < c * per + per - 1 && s.y > top + Y[i + 1]) i++; pick(i); }; tell();
  return {
    open() { used = false; turn = 0; now = 0; born = 0; tell(); lay(); },
    size() {
      tall = s.H > s.W; x0 = s.l; x1 = s.W - s.r; hs = tall ? 24 : 17; ts = tall ? 19 : 14; f2 = show(hs); f3 = sans(ts); hy = s.top + hs * .8; top = hy + (tall ? hs * 1.2 * 2 + ts * 1.45 * 4 : hs * 1.2 + ts * 1.4 * 3) - hs * .5; bot = s.H - (tall ? s.foot : 10); const few = tall ? 3 : 4; cols = tall ? 1 : 5; const per = N / cols; lay();
      const w = wide_ = (x1 - x0 - space * (cols - 1)) / cols, h = bot - top; let cw = 1.5, pitch = 3, lines = [], tallest = 0;
      for (; cw > .12; cw *= .94) { pitch = cw * 3.1; lines = []; tallest = 0; let y = 0; for (let p = 0; p < N; p++) { if (p % per === 0) y = 0; lines.push([-1, y, 0, p]); for (let q = 0; q < PARTS[p][2].length; q++) { let x = 0; for (let k = 0; k < PARTS[p][2][q] / few; k++) { const l = (2 + floor(hash(p * 911 + q * 97 + k) * 6)) * cw; if (x + l > w) { x = 0; y += pitch; } lines.push([x, y, l, p]); x += l + cw * 1.6; } y += pitch * 1.55; } y += pitch * 2.2; tallest = max(tallest, y); } if (tallest <= h) break; }
      sheet.width = max(1, round(s.W * s.d)); sheet.height = max(1, round(h * s.d)); o.setTransform(s.d, 0, 0, s.d, 0, 0); o.clearRect(0, 0, s.W, h); o.fillStyle = C[4]; const give = h / tallest, thick = max(.7, pitch * .5); for (const [x, y, l, p] of lines) { const c = floor(p / per); if (x < 0) { X[p] = x0 + c * (wide_ + space); Y[p] = max(0, y * give - pitch); Z[p] = h; if (p % per) Z[p - 1] = Y[p]; } else o.fillRect(x0 + c * (wide_ + space) + x, y * give, l, thick); }
      const e = input.style; e.left = x0 + 'px'; e.right = s.r + 'px'; e.top = top + 'px'; e.height = h + 'px';
    },
    press() { if (s.mouse) find(); }, move() { if (s.held || s.mouse) find(); }, lift(ok) { if (ok) find(); },
    draw(dt, t) {
      const quick = calm.matches; if (!used && !quick) { turn += dt; if (turn > 4.2) { turn = 0; pick((now + 1) % N); } } let busy = !used && !quick || t - born < .7 || t < 1.2; const see = clamp(t / .4);
      for (let i = 0; i < N; i++) { const want = i === now ? 1 : 0; lit[i] = quick ? want : near(lit[i], want, 9, dt); if (abs(lit[i] - want) > .01) busy = true; const y = Y[i], h = Z[i] - y, k = quick ? 1 : clamp((t - i * .07) / .4); g.globalAlpha = k * (.36 + .64 * lit[i]); g.drawImage(sheet, X[i] * s.d, y * s.d, wide_ * s.d, h * s.d, X[i], top + y, wide_, h); }
      const k = quick ? 1 : soft((t - born) / .35); g.globalAlpha = see * k; head.forEach((l, i) => write(g, l, x0, hy + i * hs * 1.2, f2, C[4])); const ty = hy + head.length * hs * 1.2 + ts * .35; text.forEach((l, i) => { const q = quick ? 1 : clamp((t - born - .1 - i * .08) / .3); g.globalAlpha = see * q; write(g, l, x0, ty + i * ts * 1.42, f3, C[4]); }); g.globalAlpha = 1; return busy;
    }
  };
}

function outlook(s) {
  const { g } = s, input = $('input', s.box), SHAPE = [8, 6, 8, 5, 5, 16, 8, 6, 6, 10, 8, 14], SUM = [31000, 27000, 19000], SEEN = 8;
  const H = SUM.map((v, y) => { const a = SHAPE.map((q, m) => q * (.72 + hash(y * 31 + m * 7) * .56)), k = a.reduce((p, q) => p + q, 0); return a.map(q => q / k * v); }), pace = H.map((a, y) => y < 2 ? SUM[y] : a.slice(0, SEEN).reduce((p, q) => p + q, 0) * 12 / SEEN), avg = SHAPE.map((_, m) => { const a = H.filter((_, y) => y < 2 || m < SEEN); return a.reduce((p, q) => p + q[m], 0) / a.length; }), all = avg.reduce((p, q) => p + q, 0), share = avg.map(q => q / all * .5 + .5 / 12);
  const mean = pace.reduce((a, b) => a + b, 0) / 3, floor_ = min(mean, pace[2]), roof = max(mean, pace[2]), num = v => (round(v / 100) * 100).toLocaleString('en-GB'), at = w => [(1 - w) / 3, (1 - w) * 2 / 3, w], next = w => at(w).reduce((a, q, y) => a + q * pace[y], 0), miss = w => { const b = (1 - w) * 2 / 3; return ((w * pace[1] + b * pace[0]) / (w + b) / pace[2] - 1) * 100; };
  let w = .7, seen = .7, tall = true, x0 = 0, x1 = 0, top = 0, bot = 0, cy = 0, ky = 0, f1 = '', f2 = '', f3 = '', unit = .05;
  const LOW = .34, tell = () => input.setAttribute('aria-valuetext', `Newest year counts ${round(w * 100)} percent, forecast ${num(next(w))} parts`), set = v => { w = clamp(round(v * 100) / 100, LOW, 1); input.value = round(w * 100); tell(); s.wake(); }, drag = () => set(lerp(LOW, 1, (s.x - x0) / (x1 - x0))); input.addEventListener('input', () => set(+input.value / 100)); tell();
  return {
    size() { tall = s.H > s.W; x0 = s.l; x1 = s.W - s.r; const big = tall ? 50 : 30; f1 = show(big); f2 = sans(tall ? 17 : 14, 700); f3 = sans(13, 700); cy = s.top + big * .8; top = cy + (tall ? 64 : 30); ky = s.H - (tall ? s.foot + 40 : 12); bot = ky - (tall ? 74 : 56); unit = (bot - top) / (max(...H.flat(), ...share.map(q => q * roof)) * 1.03); const e = input.style; e.left = x0 + 'px'; e.right = s.r + 'px'; e.top = top + 'px'; e.height = ky + 10 - top + 'px'; },
    press() { if (s.mouse) drag(); }, move() { if (s.held) drag(); s.cv.style.cursor = 'ew-resize'; }, lift(ok) { if (ok && !s.mouse) drag(); },
    draw(dt, t) {
      const quick = calm.matches; seen = quick ? w : near(seen, w, 14, dt); if (abs(seen - w) < .001) seen = w; const busy = seen !== w || t < 2.2, see = clamp(t / .4), q = at(seen), total = next(seen), W = x1 - x0, gap = tall ? 12 : 9, gw = (W - gap * 3) / 4, bw = gw / 12; g.globalAlpha = see; write(g, num(total), x0 - 2, cy, f1, s.fg);
      const line = `parts next year, between ${num(floor_)} and ${num(roof)}`; write(g, line, x0, cy + (tall ? 28 : 20), snug(g, line, tall ? 17 : 13, W), s.fg);
      for (let y = 0; y < 4; y++) {
        const gx = x0 + y * (gw + gap); for (let m = 0; m < 12; m++) { const k = quick ? 1 : out((t - .2 - y * .22 - m * .025) / .5), x = gx + m * bw, v = (y < 3 ? y === 2 && m >= SEEN ? pace[2] * share[m] : H[y][m] : total * share[m]) * unit * k; g.globalAlpha = see;
          if (y === 3) { g.fillStyle = C[4]; g.fillRect(x + bw * .12, bot - v, bw * .76, v); g.fillStyle = C[0]; g.fillRect(x + bw / 2 - 1, bot - share[m] * roof * unit * k, 2, share[m] * (roof - floor_) * unit * k); }
          else if (y === 2 && m >= SEEN) { g.strokeStyle = C[3]; g.lineWidth = 1.2; g.strokeRect(x + bw * .12 + .6, bot - v, bw * .76 - 1.2, v); } else { g.globalAlpha = see * (.3 + .7 * min(1, q[y] / .7)); g.fillStyle = C[3]; g.fillRect(x + bw * .12, bot - v, bw * .76, v); } }
        g.globalAlpha = see; g.fillStyle = s.fg; g.fillRect(gx, bot, gw, 1.5); write(g, y === 3 ? 'Next year' : y === 2 ? 'This year' : y ? 'Last year' : '2 years ago', gx + gw / 2, bot + 18, snug(g, '2 years ago', tall ? 13 : 12, gw), s.fg, 'center'); if (y < 3) write(g, `${round(q[y] * 100)}%`, gx + gw / 2, bot + (tall ? 41 : 35), tall ? show(17) : f3, s.fg, 'center');
      }
      const kx = lerp(x0, x1, (seen - LOW) / (1 - LOW)), off = miss(w); if (tall) { g.fillStyle = C[3]; g.fillRect(x0, ky - 1.5, W, 3); g.fillStyle = s.fg; g.fillRect(x0, ky - 1.5, kx - x0, 3); g.beginPath(); g.arc(kx, ky, 9, 0, TAU); g.fill(); const past = `Backtest: this year would have come out ${round(abs(off))}% too ${off < 0 ? 'low' : 'high'}.`; write(g, past, x0, ky + 36, snug(g, past, 13, W), s.fg); } else write(g, `Backtest: ${round(abs(off))}% too ${off < 0 ? 'low' : 'high'} for this year.`, x0, ky + 6, f3, s.fg);
      g.globalAlpha = 1; return busy;
    }
  };
}

const flutes = $$('.flute'), projects = $('#projects'), MAKE = [records, budget, trial, tax, lines, proofs, hear, plans, promises, gateway, herd, chamber, moved, stops, francs, uplift, editions, thesis, outlook];
let act = null, raf = 0, last = 0, nap = 0, tapped = null, tapY = 0;
const arts = flutes.map((f, i) => {
  const box = $('.art', f), cv = $('canvas', box), g = cv.getContext('2d'), s = { f, box, cv, g, W: 0, H: 0, d: 1, t: 0, x: 0, y: 0, over: false, held: false, mouse: true, idle: 9, seen: false, stale: true, fresh: true, wake() { if (act === s) wake(); } };
  s.k = MAKE[i](s);
  const put = e => { ready(s); s.x = e.offsetX; s.y = e.offsetY; s.idle = 0; s.mouse = e.pointerType === 'mouse'; };
  cv.addEventListener('pointermove', e => { put(e); if (s.mouse || s.held) s.over = true; s.k.move && s.k.move(); s.wake(); });
  cv.addEventListener('pointerdown', e => { if (e.button) return; put(e); s.over = s.held = true; cv.setPointerCapture(e.pointerId); s.k.press && s.k.press(); s.wake(); });
  const end = e => { if (s.held) { s.held = false; s.k.lift && s.k.lift(e.type === 'pointerup'); } if (e.pointerType !== 'mouse') s.over = false; s.wake(); };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  cv.addEventListener('pointerleave', () => { if (!s.held) { s.over = false; s.wake(); } });
  for (const k of ['input', 'click']) box.addEventListener(k, () => ready(s), true);
  return s;
});
function fit(s) {
  const { cv } = s, w = cv.clientWidth, h = cv.clientHeight, d = min(devicePixelRatio || 1, 2.5); if (!w || !h) return false;
  s.stale = false; if (w === s.W && h === s.H && d === s.d) return true;
  const st = piled.matches, css = getComputedStyle(s.f), bar = $('.bar', s.box), txt = $('.in', s.f), pad = parseFloat(getComputedStyle($('h3 button', s.f)).paddingLeft) || 20;
  s.key = ''; s.cut = 0; s.small = false; s.W = w; s.H = h; s.d = d; cv.width = round(w * d); cv.height = round(h * d); s.bg = css.getPropertyValue('--bg').trim(); s.fg = css.getPropertyValue('--fg').trim();
  s.l = st ? pad : s.box.classList.contains('wide') ? pad : 0; s.r = st ? pad : clamp(w * .06, 18, 40); s.top = st ? 16 : bar.offsetTop + bar.offsetHeight + 22; s.foot = clamp(innerHeight * .06, 28, 60); s.x0 = bar.offsetLeft; s.inTop = txt.offsetTop;
  s.k.size(); return true;
}
function ready(s) { if (s !== act || s.stale && !fit(s)) return false; if (s.fresh) { s.fresh = false; s.k.open && s.k.open(); } return true; }
function wake() { clearTimeout(nap); if (!raf && act && act.seen) raf = requestAnimationFrame(tick); }
function tick(now) {
  raf = 0; const s = act; if (!s || !s.seen || !ready(s)) return void (last = 0);
  const quiet = calm.matches, dt = quiet ? 1 : last ? clamp((now - last) / 1000, .001, .034) : .008; last = now; s.t = quiet ? 99 : s.t + dt; s.idle += dt;
  const { g } = s; g.setTransform(s.d, 0, 0, s.d, 0, 0); g.clearRect(0, 0, s.W, s.H); g.globalAlpha = 1;
  const more = s.k.draw(dt, s.t);
  if (quiet) last = 0; else if (more === true) raf = requestAnimationFrame(tick); else { last = 0; if (more) nap = setTimeout(() => { s.t += more / 1000; wake(); }, more); }
}
function look() {
  const flow = root.classList.contains('flow'), now = flow && !projects.classList.contains('here') ? null : arts.find(s => s.f.classList.contains('on')) || null; if (now === act) return;
  cancelAnimationFrame(raf); clearTimeout(nap); raf = last = 0; act = now; if (act) { shut(act); act.t = 0; act.fresh = true; act.over = act.held = false; wake(); }
  if (tapped && piled.matches) {
    root.style.overflowAnchor = 'none'; setTimeout(() => root.style.overflowAnchor = '', 1200);
    scrollBy({ top: tapped.getBoundingClientRect().top - tapY, behavior: 'instant' }); if (!calm.matches && tapY + 330 > innerHeight) scrollBy({ top: tapY - 84, behavior: 'smooth' });
  }
  tapped = null;
}
const shelf = $('.flutes'), spines = flutes.map(f => $('h3 button', f)), titles = spines.map(b => b.textContent.trim()), MUTE = { 1: 17, 4: 99, 11: 20 }, READ = { 5: 8, 6: 8, 7: 0, 9: 0, 10: 0, 14: 8, 16: 8, 17: 8 }, CUT = { 5: 40, 6: 130, 13: 26, 17: 260, 18: 46 }, ZOOM = { 17: 380 }, VIEW = 440, inkText = CanvasRenderingContext2D.prototype.fillText;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const book = (i, tag, cls) => { const e = el(tag, cls), cv = el('canvas'); cv.setAttribute('aria-hidden', 'true'); e.append(cv, el('b', '', titles[i]), el('span', '', spines[i].dataset.line)); return { e, cv, i, done: false, seen: false }; };
const wall = el('div', 'wall'), lead = el('p'), steer = el('div', 'steer'), peek = book(0, 'div', 'peek');
wall.setAttribute('role', 'group'); wall.setAttribute('aria-label', 'All projects'); peek.e.setAttribute('aria-hidden', 'true');
lead.append(el('b', '', `${flutes.length} projects`), el('span', 'fine', 'They all move. Point at one to play it, click to open it.'), el('span', 'coarse', 'They all move. Tap one to open it.')); wall.append(lead);
const covers = flutes.map((f, i) => { const c = book(i, 'button', 'cover'), css = getComputedStyle(f); c.e.type = 'button'; c.e.style.cssText = `--i:${i};--bg:${css.getPropertyValue('--bg')};--fg:${css.getPropertyValue('--fg')}`; wall.append(c.e); return c; });
const minis = flutes.map((_, i) => { const cv = el('canvas', 'mini'); cv.setAttribute('aria-hidden', 'true'); spines[i].append(cv); return { e: spines[i], cv, i, done: false, seen: false }; });
const back = el('button', '', `All ${flutes.length} projects`), before = el('button', 'step', '←'), after = el('button', 'after'), upNext = el('span'); after.append(upNext, el('i', '', '→')); before.setAttribute('aria-label', 'Previous project');
for (const b of [back, before, after]) { b.type = 'button'; steer.append(b); }
shelf.append(wall, steer, peek.e);

const plays = new Map(), order = flutes.map((_, i) => i * 7 % flutes.length); let loop = 0, then = 0, beat = 0, turn = 0, wander = 0, over = null, dwell = 0;
const walled = () => shelf.classList.contains('walled') && !piled.matches, shown = () => { const r = shelf.getBoundingClientRect(); return r.top < innerHeight * .75 && r.bottom > innerHeight * .25 && (!root.classList.contains('flow') || projects.classList.contains('here')); };
function stage(s, c) {
  const { cv } = c, w = cv.clientWidth, h = cv.clientHeight, d = min(devicePixelRatio || 1, 2.5), k = w / (ZOOM[c.i] || VIEW), css = getComputedStyle(s.f); if (!w || !h) return false;
  const W = round(w * d), H = round(h * d); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  s.cut = CUT[c.i] || 0; s.small = true; s.W = w / k; s.H = h / k + s.cut; s.d = d * k; s.k_ = k; s.bg = css.getPropertyValue('--bg').trim(); s.fg = css.getPropertyValue('--fg').trim();
  s.l = s.r = s.x0 = (c.cv.className === 'mini' ? 14 : parseFloat(getComputedStyle(c.cv.parentNode).paddingLeft)) / k; const under = c.cv.nextElementSibling?.nextElementSibling; s.top = (c.cv.className === 'mini' ? 8 : under.offsetTop + under.offsetHeight + (s.f.className.includes('flute') && c.e.className.includes('tile') ? 13 : 8)) / k; s.foot = 14; s.inTop = s.H + 90; s.over = s.held = false; s.stale = s.fresh = true;
  const key = [W, H, s.top, s.cut].join(); if (s.key !== key) { s.key = key; s.cv.width = W; s.cv.height = H; s.k.size(); } return true;
}
function paint(s, c, dt, t) {
  const { g } = s, k = s.k_; s.t = t; g.setTransform(s.d, 0, 0, s.d, 0, 0); g.clearRect(0, 0, s.W, s.H); g.globalAlpha = 1;
  const least = max(READ[c.i] ?? 10, (MUTE[c.i] || 0) * k); if (least) g.fillText = function (...a) { if (parseFloat(/([\d.]+)px/.exec(this.font)[1]) * k > least) inkText.apply(this, a); };
  const more = s.k.draw(dt, t); delete g.fillText;
  const o = c.cv.getContext('2d'); o.clearRect(0, 0, c.cv.width, c.cv.height); o.drawImage(s.cv, 0, 0); return more;
}
function shut(s) { if (!plays.delete(s)) return; s.W = 0; s.stale = s.fresh = true; s.over = s.held = false; }
function still(c) {
  const s = arts[c.i]; if (s === act || plays.has(s)) return; frozen = true;
  if (stage(s, c)) { s.k.open && s.k.open(); paint(s, c, 1, 99); c.done = true; } frozen = false; s.W = 0; s.stale = s.fresh = true;
}
function play(c, until) {
  const s = arts[c.i], p = plays.get(s); if (s === act || motion.matches) return; if (p && p.c === c) { p.until = until; return; }
  shut(s); if (!stage(s, c)) return; s.k.open && s.k.open(); s.idle = 9; plays.set(s, { c, until, t: 0, nap: 0, owed: 0, odd: c.i % 2 }); if (!loop) loop = requestAnimationFrame(roll);
}
function roll(now) {
  loop = 0; const dt = then ? clamp((now - then) / 1000, .001, .034) : .008; then = now; beat++;
  for (const [s, p] of plays) {
    const step = p.owed + dt; if (p.until < 1e9 && (beat + p.odd) % 2) { p.owed = min(step, .04); continue; } p.owed = 0; p.t += step; p.nap -= step; s.idle += step;
    if (p.nap <= 0) { const more = paint(s, p.c, min(step, .04), p.t); p.nap = more === true ? 0 : more ? more / 1000 : 1e9; }
    if (p.t > p.until) shut(s);
  }
  if (plays.size) loop = requestAnimationFrame(roll); else then = 0;
}
function hover(c) {
  clearTimeout(dwell); if (over === c) return; if (over) { const p = plays.get(arts[over.i]); if (p && p.c === over) p.until = max(p.t, 4.5); arts[over.i].over = false; }
  over = c; if (c) dwell = setTimeout(() => play(c, 1e9), 90);
}
function touchUp(c, e) {
  const s = arts[c.i], p = plays.get(s); if (!p || p.c !== c || p.t < 1.4) return; const r = c.cv.getBoundingClientRect(); s.x = (e.clientX - r.left) / s.k_; s.y = (e.clientY - r.top) / s.k_; s.over = s.mouse = true; s.idle = 0; p.nap = 0; s.k.move && s.k.move();
}
function stroll() {
  clearTimeout(wander); wander = setTimeout(stroll, 1500); if (motion.matches || document.hidden) return;
  const deck = decks.find(d => d.on && d.e.getBoundingClientRect().bottom > 60 && d.e.getBoundingClientRect().top < innerHeight); if (deck) { if (plays.size > 2 || motion.matches || document.hidden) return; for (let n = 0; n < deck.tiles.length; n++) { const c = deck.tiles[deck.turn = ((deck.turn ?? -1) + 1) % deck.tiles.length]; if (c === over || plays.has(arts[c.i])) continue; play(c, 5.5); return; } return; }
  if (!shown() || (!piled.matches && !walled())) return;
  const set = piled.matches ? minis : covers; if (plays.size > 2) return;
  for (let n = 0; n < set.length; n++) { const c = set[order[turn = (turn + 1) % order.length]]; if (c === over || !c.done || plays.has(arts[c.i]) || (piled.matches && (!c.seen || arts[c.i] === act))) continue; play(c, 5.5); return; }
}
let queue = 0, close = false;
function stills() {
  cancelIdleCallback(queue); if (!close) return; const todo = (piled.matches ? minis : covers).filter(c => !c.done && arts[c.i] !== act);
  if (todo.length) queue = requestIdleCallback(() => { still(todo[0]); if (todo[0].done) stills(); }, { timeout: 400 });
}
function label() {
  const i = flutes.indexOf(flutes.find(f => f.classList.contains('on'))), on = shelf.classList.contains('walled') && !piled.matches; flutes.forEach(f => f.inert = on);
  if (i >= 0) upNext.textContent = `Next: ${titles[(i + 1) % flutes.length]}`; else if (!on) peekAt(-1);
}
function take(i) {
  hover(null); [...plays.keys()].forEach(shut); const cols = getComputedStyle(wall).gridTemplateColumns.split(' ').length, at = n => { const q = n + (cols > 5 ? 2 : 1); return [q % cols, floor(q / cols)]; }, [x, y] = at(i);
  covers.forEach((c, n) => { const [u, v] = at(n); c.e.style.setProperty('--far', round(hypot(u - x, v - y) * 10) / 10); }); choose(flutes[i]); label();
}
const go = by => { const i = flutes.findIndex(f => f.classList.contains('on')); if (i >= 0) { peekAt(-1); choose(flutes[(i + by + flutes.length) % flutes.length]); } };
function shelve() { const i = flutes.findIndex(f => f.classList.contains('on')); peekAt(-1); choose(null); label(); if (i >= 0) { covers[i].done = false; setTimeout(stills, 500); covers[i].e.focus({ preventScroll: true }); } }
let peeked = -1, drop = 0;
function peekAt(i) {
  clearTimeout(drop); if (i === peeked) return; if (peeked >= 0) { hover(null); shut(arts[peeked]); } peeked = i; if (i < 0) { peek.e.classList.remove('out'); return; }
  const f = flutes[i], r = f.getBoundingClientRect(), css = getComputedStyle(f), cover = covers[i], w = cover.e.offsetWidth; peek.i = i; peek.e.style.width = `${w}px`; peek.e.style.height = `${cover.e.offsetHeight}px`; $('b', peek.e).textContent = titles[i]; $('span', peek.e).textContent = spines[i].dataset.line;
  peek.e.style.setProperty('--bg', css.getPropertyValue('--bg')); peek.e.style.setProperty('--fg', css.getPropertyValue('--fg')); peek.e.style.setProperty('--x', `${round(clamp(r.left + r.width / 2 - w / 2, 12, shelf.clientWidth - w - 12))}px`);
  peek.e.classList.add('out'); still(peek); hover(peek);
}
covers.forEach((c, i) => {
  c.e.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover(c); }); c.e.addEventListener('pointerleave', () => { if (over === c) hover(null); }); c.e.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') touchUp(c, e); });
  c.e.addEventListener('focus', () => { if (c.e.matches(':focus-visible')) hover(c); }); c.e.addEventListener('blur', () => { if (over === c) hover(null); });
  c.e.addEventListener('click', () => { take(i); spines[i].focus({ preventScroll: true }); });
});
flutes.forEach((f, i) => {
  const can = () => !piled.matches && !walled() && !f.classList.contains('on');
  spines[i].addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && can()) peekAt(i); }); spines[i].addEventListener('pointerleave', () => { clearTimeout(drop); drop = setTimeout(() => peekAt(-1), 90); });
  spines[i].addEventListener('focus', () => { if (can() && spines[i].matches(':focus-visible')) peekAt(i); }); spines[i].addEventListener('blur', () => { if (peeked === i) peekAt(-1); }); spines[i].addEventListener('click', () => peekAt(-1), true);
});
back.addEventListener('click', shelve); before.addEventListener('click', () => go(-1)); after.addEventListener('click', () => go(1));
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || piled.matches || !shown() || e.target.closest?.('input,textarea,select')) return;
  const books = !walled(), i = covers.findIndex(c => c.e === document.activeElement), cols = getComputedStyle(wall).gridTemplateColumns.split(' ').length, by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key];
  if (books) { if (e.key === 'Escape') shelve(); else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { go(by); if (spines.includes(document.activeElement)) spines[flutes.findIndex(f => f.classList.contains('on'))].focus({ preventScroll: true }); } else return; e.preventDefault(); }
  else if (by && i >= 0 && covers[i + by]) { e.preventDefault(); covers[i + by].e.focus({ preventScroll: true }); }
});
const sizes = new ResizeObserver(() => { [...plays.keys()].forEach(shut); for (const c of [...covers, ...minis]) c.done = false; stills(); }), sight = new IntersectionObserver(es => es.forEach(e => minis.find(c => c.cv === e.target).seen = e.isIntersecting));
minis.forEach(c => sight.observe(c.cv));
const nearby = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { nearby.disconnect(); close = true; stills(); } }, { rootMargin: '120% 0px' }); nearby.observe(shelf);
piled.addEventListener('change', () => { peekAt(-1); label(); });
new MutationObserver(() => { label(); if (act) shut(act); if (piled.matches) stills(); }).observe(shelf, { subtree: true, attributes: true, attributeFilter: ['class'] });
if (!piled.matches) choose(null);
document.fonts.ready.then(() => { sizes.observe(wall); minis.length && sizes.observe(minis[0].cv); stroll(); });
label();

projects.addEventListener('click', e => { tapped = e.target.closest('.flute h3 button'); if (tapped) tapY = tapped.getBoundingClientRect().top; }, true);
shelf.classList.add('drawn');
if (root.classList.contains('flow') && !projects.classList.contains('here')) flutes.forEach(f => { f.classList.remove('on'); $('h3 button', f).setAttribute('aria-expanded', 'false'); });
new MutationObserver(look).observe(projects, { subtree: true, attributes: true, attributeFilter: ['class'] });
const grow = new ResizeObserver(es => es.forEach(e => { const s = arts.find(a => a.cv === e.target); s.stale = true; s.wake(); }));
const eye = new IntersectionObserver(es => es.forEach(e => { const s = arts.find(a => a.cv === e.target); s.seen = e.isIntersecting; s.wake(); }));
arts.forEach(s => { grow.observe(s.cv); eye.observe(s.cv); });
document.fonts.load('60px "Dela Gothic One"', 'a').then(() => document.fonts.ready).then(() => arts.forEach(s => { s.W = 0; s.stale = true; s.wake(); })).catch(() => {});
motion.addEventListener('change', wake);
look();

const tx = (s, n, w = 700) => sans(max(n, 11.5 / s.k_), w), disc = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }, MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function years(s) {
  const { g } = s, A = 2023.55, B = 2027.3, NOW = 2026.98, seen = new Float32Array(12);
  const D = [['Computer science, Newcastle', 2023.7, 2026.45, 0], ['MSc, Zurich', 2026.7, 2027.4, 0], ['Tyne and Wear Metro', 2024.25, 2026.4, 1], ['Council', 2026.7, 2027.4, 1], ['IKEA depot', 2024.5, 2025.37, 2], ['Amazon', 2025.5, 2025.74, 2, 1], ['Amazon', 2026.5, 2026.69, 2, -1], ['Study-abroad ambassador', 2024.75, 2026.4, 3], ['Singapore', 2026.5, 2026.6, 3, 1], ['Teaching', 2024.42, 2024.55, 4, -1], ['Aarhus', 2024.5, 2024.65, 4, 1], ['Benefits office', 2025.37, 2025.55, 4, 1]];
  let q = A, top = A, h = 20, X = v => v, font = '', big = '', y0 = 0, ink = [];
  return {
    size() { X = v => s.l + (v - A) / (B - A) * (s.W - s.l); y0 = s.top + 4; h = (s.H - y0 - 26) / 5; font = tx(s, clamp(h * .5, 11, 15)); big = tx(s, 13); ink = D.map(d => wide(g, d[0], font)); },
    open() { q = top = A; seen.fill(0); },
    draw(dt, t) {
      const aim = s.over ? clamp(A + (s.x - s.l) / (s.W - s.l) * (B - A), A + .15, NOW) : calm.matches ? 2025.15 : t < 3.4 ? A + (NOW - A) * soft(t / 3.4) : 2025.15; q = near(q, aim, s.over ? 14 : 5, dt); top = max(top, calm.matches ? B : t > 2.8 ? B : q + .1); let live = 0;
      D.forEach((d, i) => {
        const on = q >= d[1] && q < d[2]; live += on; seen[i] = near(seen[i], on ? 1 : 0, 12, dt); if (top <= d[1]) return;
        const a = X(d[1]), b = X(min(d[2], top)), y = y0 + d[3] * h + h * .5, r = h * .4, e = min(r * 1.3, (b - a) / 2), w = calm.matches ? 0 : sin(t * 1.7 + i * 2) * 1.3;
        g.beginPath(); g.moveTo(a, y + w); g.quadraticCurveTo(a + e * .4, y - r, a + e, y - r); g.lineTo(b - e, y - r); g.quadraticCurveTo(b - e * .4, y - r, b, y - w); g.quadraticCurveTo(b - e * .4, y + r, b - e, y + r); g.lineTo(a + e, y + r); g.quadraticCurveTo(a + e * .4, y + r, a, y + w);
        g.fillStyle = C[2]; g.fill(); g.globalAlpha = seen[i]; g.fillStyle = C[4]; g.fill(); g.globalAlpha = 1;
        if (i === 6 && seen[6] < .5 || i === 5 && seen[6] >= .5) return; const inside = !d[4], x = inside ? a + e * .8 : d[4] > 0 ? b + 5 : a - 5; if (inside && b - a < ink[i] + e) return;
        write(g, d[0], x, y + h * .17, font, inside ? seen[i] > .5 ? C[0] : '#fdf6da' : seen[i] > .5 ? C[4] : C[3], d[4] < 0 ? 'right' : 'left');
      });
      for (let y = 2024; y < 2028; y++) write(g, y, X(y) + 4, s.H - 8, big, C[3]);
      g.fillStyle = C[3]; for (let y = 2024; y < 2028; y++) g.fillRect(X(y), s.H - 20, 1.2, 20);
      const m = floor((q % 1) * 12), say = `${MON[m]} ${floor(q)}: ${live} at once`, w = wide(g, say, big) + 16, x = clamp(X(q) - w / 2, s.l, s.W - w);
      g.fillStyle = C[4]; g.fillRect(X(q) - .8, y0 - 4, 1.6, s.H - y0 - 14); g.fillRect(x, s.H - 23, w, 23); write(g, say, x + 8, s.H - 7, big, C[0]); return true;
    }
  };
}

function panes(s) {
  const { g } = s, n = titles.length, w = new Float32Array(n), tone = [0, 1, 2, 3, 4, 3, 2, 1]; let q = 5, font = '';
  return {
    size() { font = show(max(13, 11.5 / s.k_)); },
    draw(dt, t) {
      q = near(q, s.over ? s.x / s.W * n : calm.matches ? 7.5 : n / 2 + n * .42 * sin(t * .9 - 1), s.over ? 10 : 6, dt); let sum = 0, x = 0;
      for (let i = 0; i < n; i++) sum += w[i] = .55 + 3.6 * exp(-((i + .5 - q) ** 2) / 1.6);
      for (let i = 0; i < n; i++) {
        const a = w[i] / sum * s.W, y = s.top + (calm.matches ? 0 : 5 * sin(t * 2.2 - i * .5)), k = tone[i % 8]; g.fillStyle = C[k]; g.fillRect(x, y, a + .5, s.H - y); g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x, y, 1.6, s.H - y); g.fillStyle = 'rgba(255,250,225,.2)'; g.fillRect(x + a * .74, y, a * .12, s.H - y);
        if (a > 24) { g.save(); g.globalAlpha = clamp((a - 24) / 9); g.beginPath(); g.rect(x, y, a, s.H); g.clip(); g.translate(x + a / 2 - 5, y + 10); g.rotate(TAU / 4); write(g, titles[i], 0, 0, font, k > 2 ? C[0] : C[4]); g.restore(); } x += a;
      } return true;
    }
  };
}

function soar(s) {
  const { g } = s, T = 26, tail = new Float32Array(T * 2); let x = 0, y = 0, b = 0, first = true;
  const hill = (base, amp, f, ph, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, s.H); for (let i = 0; i <= 24; i++) { const u = i / 24; g.lineTo(u * s.W, base - amp * (.5 + .5 * sin(u * f + ph)) - amp * .3 * sin(u * f * 2.3 + ph)); } g.lineTo(s.W, s.H); g.fill(); };
  return {
    size() { first = true; },
    draw(dt, t) {
      const H = s.H - s.top, W = s.W, ax = s.over ? s.x : W * (.5 + .34 * sin(t * .8)), ay = s.over ? s.y : s.top + H * (.22 + .13 * sin(t * 1.6)); if (first) { x = ax; y = ay; for (let i = 0; i < T; i++) { tail[i * 2] = x; tail[i * 2 + 1] = y; } first = false; }
      const ox = x; x = near(x, ax, 3.2, dt); y = near(y, min(ay, s.H - H * .4), 3.2, dt); b = near(b, clamp((x - ox) / max(dt, .004) / 90, -1, 1), 5, dt);
      g.fillStyle = C[4]; disc(g, W * .8, s.top + H * .3, H * .17); hill(s.H - H * .32, H * .2, 5, 1, '#7d8659'); hill(s.H - H * .2, H * .16, 7, 3.2, C[2]);
      const v = s.H - H * .2, gap = 19; g.fillStyle = C[1]; g.fillRect(0, v, W, 5); for (let a = 4; a < W; a += gap) { g.beginPath(); g.moveTo(a - 2, v); g.lineTo(a - 2, s.H); g.lineTo(a + 3, s.H); g.lineTo(a + 3, v + 12); g.quadraticCurveTo(a + gap / 2 + .5, v + 2, a + gap - 2, v + 12); g.lineTo(a + gap - 2, v); g.fill(); }
      const tr = (calm.matches ? .62 : (t * .16 + .3) % 1.3) * (W + 40); for (let i = 0; i < 4; i++) { g.fillStyle = i ? C[0] : C[4]; g.beginPath(); g.roundRect(tr - i * 21 - 19, v - 9, 19, 9, i ? 1.5 : [1.5, 6, 1.5, 1.5]); g.fill(); g.fillStyle = i ? C[4] : C[0]; for (let k = 0; k < 3; k++) g.fillRect(tr - i * 21 - 16 + k * 5, v - 7, 3, 2.6); }
      tail.copyWithin(2, 0); tail[0] = x; tail[1] = y; g.lineWidth = 1.4; g.strokeStyle = C[2]; for (let i = 1; i < T; i++) { g.globalAlpha = .7 * (1 - i / T); g.beginPath(); g.moveTo(tail[i * 2 - 2], tail[i * 2 - 1]); g.lineTo(tail[i * 2], tail[i * 2 + 1]); g.stroke(); } g.globalAlpha = 1;
      const f = b < 0 ? -1 : 1, span = 34; g.save(); g.translate(x, y); g.rotate(b * .16); g.fillStyle = C[0]; g.beginPath(); g.moveTo(-span, -5 - abs(b) * 4); g.quadraticCurveTo(0, -1, span, -5 - abs(b) * 4); g.quadraticCurveTo(0, 5, -span, -5 - abs(b) * 4); g.fill(); g.beginPath(); g.ellipse(f * 5, 1, 12, 3.4, 0, 0, TAU); g.fill(); g.fillRect(f > 0 ? -20 : 2, .2, 18, 1.8); g.fillRect(f > 0 ? -21 : 17, -8, 4, 9); g.fillStyle = C[4]; g.beginPath(); g.ellipse(f * 10, -.4, 3.6, 1.7, 0, 0, TAU); g.fill(); g.restore(); return true;
    }
  };
}

function modules(s) {
  const { g } = s, N = ['Algorithm Design and Analysis', 'Foundations of Data Science', 'Computer Systems Design', 'Security Programming', 'Visual Analytics', 'Software Systems Design', 'Team Project'], n = N.length, w = new Float32Array(n), y = new Float32Array(n), hot = new Float32Array(n);
  let order = [], i = 1, j = 1, wait = 0, font = '', h = 20, done = false, a = -1, b = -1;
  const mix = () => { order = [0, 2, 5, 1, 3, 4, 6]; i = j = 1; done = false; wait = .5; }; mix();
  return {
    size() { h = (s.H - s.top - 8) / n; const fit = clamp(h * .62, 11, 14); font = sans(max(10.4 / s.k_, min(max(fit, 11.5 / s.k_), parseFloat(snug(g, N[0], 20, s.W - s.l - 16).split(' ')[1]))), 700); for (let k = 0; k < n; k++) w[k] = wide(g, N[k], font) + 14; order.forEach((k, p) => y[k] = s.top + p * h); },
    open() { mix(); order.forEach((k, p) => y[k] = s.top + p * h); },
    draw(dt, t) {
      if (calm.matches) { order.sort((p, q) => w[p] - w[q]); done = true; a = b = -1; }
      else if ((wait -= dt) < 0) {
        if (done) mix(); else if (i >= n) { done = true; wait = 2.4; a = b = -1; }
        else { a = order[j - 1]; b = order[j]; if (w[a] > w[b]) { order[j - 1] = b; order[j] = a; j--; if (!j) j = ++i; } else j = ++i; wait = .2; }
      }
      order.forEach((k, p) => {
        const Y = s.top + p * h; y[k] = near(y[k], Y, 15, dt); const on = s.over ? s.y > Y && s.y < Y + h : done ? 1 : k === a || k === b; hot[k] = near(hot[k], on ? 1 : 0, 14, dt);
        const grow = done && !calm.matches ? 1 + .04 * sin(t * 5 - p * .7) : 1, L = min((s.W - s.l) * .99, w[k] * grow + hot[k] * 8); g.fillStyle = C[1]; g.fillRect(0, y[k] + 1.5, s.l + L, h - 3); g.globalAlpha = hot[k]; g.fillStyle = C[4]; g.fillRect(0, y[k] + 1.5, s.l + L, h - 3); g.globalAlpha = 1;
        write(g, N[k], s.l + hot[k] * 5, y[k] + h * .5 + 4.6, font, hot[k] > .5 ? C[0] : '#fdf6da');
      }); return true;
    }
  };
}

function hands(s) {
  const { g } = s, c = 7, r = 3, n = c * r, up = new Float32Array(n), want = new Uint8Array(n), glad = new Float32Array(n), X = new Float32Array(n), Y = new Float32Array(n); let x = 0, y = 0, next = 0, R = 7, set = false;
  return {
    size() { const w = (s.W - s.l * 2) / c, h = (s.H - s.top - 14) / r; R = min(w * .2, h * .17); for (let i = 0; i < n; i++) { X[i] = s.l + (i % c + .5) * w; Y[i] = s.top + 6 + (floor(i / c) + .66) * h; } if (!set) { x = s.W / 2; y = s.top; set = true; } want.fill(0); for (const i of [2, 8, 11, 19]) want[i] = 1; },
    draw(dt, t) {
      if ((next -= dt) < 0) { next = .32; const i = floor(random() * n); if (hypot(X[i] - x, Y[i] - y) > R * 6) want[i] = 1; }
      let ax = x, ay = y, d = 1e9; if (s.over) { ax = s.x; ay = s.y; } else for (let i = 0; i < n; i++) if (want[i]) { const e = hypot(X[i] - x, Y[i] - y); if (e < d) { d = e; ax = X[i] + R * 2.1; ay = Y[i] - R; } }
      if (!calm.matches) { x = near(x, ax, s.over ? 14 : 5, dt); y = near(y, ay, s.over ? 14 : 5, dt); }
      for (let i = 0; i < n; i++) {
        if (want[i] && !calm.matches && hypot(X[i] - x, Y[i] - y) < R * 3.2) { want[i] = 0; glad[i] = 1; } up[i] = near(up[i], want[i], 11, dt); glad[i] = max(0, glad[i] - dt * 1.3);
        const a = X[i], b = Y[i], u = up[i], hop = glad[i] * abs(sin(glad[i] * 9)) * 4; if (glad[i] > 0) { g.globalAlpha = glad[i]; g.strokeStyle = C[4]; g.lineWidth = 3; g.beginPath(); g.arc(a, b - hop, R * (1.3 + (1 - glad[i]) * 1.6), 0, TAU); g.stroke(); g.globalAlpha = 1; }
        g.strokeStyle = C[0]; g.lineWidth = R * .62; g.lineCap = 'round'; if (u > .05) { const s1 = sin(t * 9 + i) * u * R * .25; g.beginPath(); g.moveTo(a + R * 1.05, b + R * 1.5); g.lineTo(a + R * 1.25 + s1, b + R * 1.5 - u * R * 3.7); g.stroke(); }
        g.fillStyle = C[0]; disc(g, a, b - hop, R); g.beginPath(); g.ellipse(a, b + R * 2.35 - hop * .4, R * 1.5, R * 1.25, 0, Math.PI, TAU); g.fill(); g.fillStyle = C[2]; g.fillRect(a - R * 2, b + R * 2.35, R * 4, 2.4);
      }
      g.lineCap = 'butt'; g.fillStyle = C[4]; disc(g, x, y - R * .6, R * 1.35); g.beginPath(); g.ellipse(x, y + R * 2.6, R * 1.9, R * 1.7, 0, Math.PI, TAU); g.fill(); return true;
    }
  };
}

function depot(s) {
  const { g } = s, n = 40, S = 24, v = Array.from({ length: n }, (_, i) => ({ x: 0, y: 0, d: i % 4, p: 26 + hash(i) * 30, on: 0 })), DX = [1, 0, -1, 0], DY = [0, 1, 0, -1]; let x = 0, y = 0, next = 0, set = false, x0 = 0, y0 = 0, nx = 1, ny = 1;
  return {
    size() { nx = Math.ceil(s.W / S); ny = max(2, floor((s.H - s.top) / S)); x0 = (s.W - (nx - 1) * S) / 2; y0 = s.H - (ny - .5) * S; v.forEach((o, i) => { o.x = x0 + floor(hash(i + 50) * nx) * S; o.y = y0 + floor(hash(i + 90) * ny) * S; o.on = i % 9 ? 0 : 1; o.left = 0; }); if (!set) { set = true; x = s.W / 2; y = (s.top + s.H) / 2; } },
    draw(dt, t) {
      g.fillStyle = C[1]; for (let i = 0; i < nx; i++) g.fillRect(x0 + i * S - 4, y0 - 4, 8, s.H); for (let i = 0; i < ny; i++) g.fillRect(0, y0 + i * S - 4, s.W, 8);
      x = near(x, s.over ? s.x : s.W / 2, 9, dt); y = near(y, s.over ? s.y : y0 + (ny - 1) * S / 2, 9, dt);
      if ((next -= dt) < 0) { next = .17; let b = null, bd = 1e9; if (s.over) v.forEach(o => { const d = hypot(o.x - x, o.y - y) + o.on * 200; if (d < bd) { bd = d; b = o; } }); else b = v[floor(random() * n)]; b.on = 1; }
      g.lineWidth = 1.5; g.strokeStyle = C[4]; for (const o of v) if (o.on > .02) { g.globalAlpha = min(1, o.on * 1.6); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + o.x) / 2, min(y, o.y) - 12, o.x, o.y); g.stroke(); } g.globalAlpha = 1;
      v.forEach((o, i) => {
        if (!calm.matches) { let go = min(dt, .04) * o.p; while (go > 0) { if (o.left <= 0) { const f = hash(i * 3 + floor(t * 7)), turn = f < .5 ? 0 : f < .75 ? 1 : 3; for (let k = 0; k < 4; k++) { const d = (o.d + turn + k) % 4, X = o.x + DX[d] * S, Y = o.y + DY[d] * S; if (k !== 2 && X > -2 && X < s.W + 2 && Y > y0 - 2 && Y < s.H) { o.d = d; break; } if (k === 3) o.d = (o.d + 2) % 4; } o.left = S; } const m = min(go, o.left); o.x += DX[o.d] * m; o.y += DY[o.d] * m; o.left -= m; go -= m; } }
        o.on = max(0, o.on - dt * .8); const side = o.d % 2; g.fillStyle = o.on > .05 ? C[4] : C[3]; g.beginPath(); g.roundRect(o.x - (side ? 3.6 : 6), o.y - (side ? 6 : 3.6), side ? 7.2 : 12, side ? 12 : 7.2, 2); g.fill();
      });
      g.fillStyle = C[4]; g.fillRect(x - 11, y - 8, 22, 16); g.fillStyle = C[0]; g.fillRect(x - 8, y - 5, 16, 7); g.fillRect(x - 3, y + 3.4, 6, 2); return true;
    }
  };
}

function metro(s) {
  const { g } = s, P = [[.02, .16, 'Airport'], [.18, .16], [.33, .24], [.36, .38], [.36, .52, 'Monument'], [.36, .66], [.46, .76], [.56, .78], [.86, .95, 'Sunderland'], [.68, .95], [.72, .7], [.95, .62], [.24, .52], [.5, .5], [.66, .46], [.84, .42], [.95, .3], [.88, .14, 'Whitley Bay'], [.68, .13], [.5, .15]], n = P.length, X = new Float32Array(n), Y = new Float32Array(n), crowd = Float32Array.from({ length: n }, (_, i) => 1 + hash(i) * 6);
  const L = [[12, 4, 13, 14, 15, 16, 17, 18, 19, 2, 3, 4, 5, 6, 7, 10, 11], [0, 1, 2, 3, 4, 5, 6, 7, 9, 8]], cars = [0, 0, 0, 0, 0, 1, 1, 1].map((l, i) => ({ l, p: (i * .213) % 1 * 2, v: .1 + .012 * i })), len = L.map(() => [0]); let font = '';
  const at = (l, d) => { const q = L[l], m = len[l]; let i = 1; while (i < m.length - 1 && m[i] < d) i++; const u = clamp((d - m[i - 1]) / (m[i] - m[i - 1])), a = q[i - 1], b = q[i]; return [lerp(X[a], X[b], u), lerp(Y[a], Y[b], u), Math.atan2(Y[b] - Y[a], X[b] - X[a])]; };
  return {
    size() { const w = s.W - s.l * 2 - 8, h = s.H - s.top - 8; P.forEach((p, i) => { X[i] = s.l + 4 + p[0] * w; Y[i] = s.top - 6 + p[1] * h; }); L.forEach((q, l) => { len[l] = [0]; for (let i = 1; i < q.length; i++) len[l].push(len[l][i - 1] + hypot(X[q[i]] - X[q[i - 1]], Y[q[i]] - Y[q[i - 1]])); }); font = tx(s, 11.5); },
    draw(dt, t) {
      g.lineJoin = 'round'; L.forEach((q, l) => { g.strokeStyle = l ? C[2] : C[3]; g.lineWidth = l ? 7 : 3; g.beginPath(); q.forEach((k, i) => g[i ? 'lineTo' : 'moveTo'](X[k], Y[k])); g.stroke(); });
      for (let i = 0; i < n; i++) {
        crowd[i] = min(9, crowd[i] + dt * (.5 + hash(i + 7) * .7)); const near_ = s.over && hypot(X[i] - s.x, Y[i] - s.y) < 26; if (near_) crowd[i] = max(0, crowd[i] - dt * 14);
        g.fillStyle = near_ ? C[4] : C[1]; g.strokeStyle = C[4]; g.lineWidth = 1.8; g.beginPath(); g.arc(X[i], Y[i], near_ ? 6 : 4, 0, TAU); g.fill(); g.stroke();
        g.fillStyle = C[4]; for (let k = 0; k < floor(crowd[i]); k++) { const a = k * 2.4 + i, d = 7.5 + k * .75; g.fillRect(X[i] + cos(a) * d - 1.2, Y[i] + sin(a) * d - 1.2, 2.4, 2.4); }
      }
      for (const o of cars) {
        o.p = (o.p + (calm.matches ? 0 : dt * o.v * .5)) % 2; const m = len[o.l], d = (o.p > 1 ? 2 - o.p : o.p) * m[m.length - 1], [x, y, a] = at(o.l, d); for (let i = 0; i < n; i++) if (L[o.l].includes(i) && hypot(X[i] - x, Y[i] - y) < 9) crowd[i] = max(0, crowd[i] - dt * 22);
        g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = C[0]; g.beginPath(); g.roundRect(-11, -4.6, 22, 9.2, 3); g.fill(); g.fillStyle = C[4]; g.beginPath(); g.roundRect(-9.6, -3.2, 19.2, 6.4, 2); g.fill(); g.fillStyle = C[1]; for (let k = -1; k < 2; k++) g.fillRect(k * 5.6 - 1.7, -1.5, 3.4, 3); g.restore();
      }
      P.forEach((p, i) => { if (p[2]) { const w = wide(g, p[2], font), x = clamp(X[i] - w / 2, s.l - 4, s.W - w - 6), y = Y[i] + (i === 4 ? 4 : i === 8 ? -11 : 19), X0 = i === 4 ? max(4, X[i] - w - 24) : x; g.fillStyle = C[1]; g.globalAlpha = .82; g.fillRect(X0 - 3, y - 10, w + 6, 13); g.globalAlpha = 1; write(g, p[2], X0, y, font, C[4]); } }); return true;
    }
  };
}

function floor65(s) {
  const { g } = s, n = 65, glow = new Float32Array(n); let c = 12, r = 4, U = 17, x0 = 0, y1 = 0, px = 9, pr = 4.4, bots = [];
  return {
    size() { c = 13; U = (s.W - s.l * 2) / c; const people = 3, h = s.H - s.top; pr = U * .23; px = (s.W - s.l * 2) / 22; y1 = s.H - people * px * .86 - 2; r = max(2, floor((y1 - s.top - U * .7) / U)); x0 = s.l; bots = Array.from({ length: 11 }, (_, i) => ({ a: i * 5 % c, b: i * 3 % r, k: hash(i) * 3, go: floor(hash(i + 9) * c), v: .5 + hash(i + 3) * .3 })); for (let i = 0; i < n; i += 4) glow[i] = 1; },
    draw(dt, t) {
      const gone = new Set(bots.map(o => o.b * c + o.a)); g.fillStyle = C[2]; for (let i = 0; i < c * r; i++) if (!gone.has(i)) { const x = x0 + i % c * U, y = s.top + floor(i / c) * U, d = s.over ? hypot(x + U / 2 - s.x, y + U / 2 - s.y) : 99, m = d < 40 ? (40 - d) * .12 : 0; g.fillRect(x + 2 + m / 2, y + 2 + m / 2, U - 4 - m, U - 4 - m); }
      g.fillStyle = C[3]; g.fillRect(x0, y1 - U * .42, s.W - s.l * 2, 2);
      for (const o of bots) {
        if (!calm.matches) o.k += dt * o.v * (s.over ? 1.7 : 1); if (o.k >= 3) { o.k = 0; o.a = floor(random() * c); o.b = floor(random() * r); o.go = clamp(round(s.over ? s.x / s.W * c + random() * 4 - 2 : random() * c), 0, c - 1); }
        const hx = x0 + o.a * U, hy = s.top + o.b * U, wx = x0 + o.go * U, wy = y1 - U * 1.35, k = o.k, out_ = soft(k), across = soft(k - .75), home = soft((k - 1.9) / 1.1), x = lerp(lerp(hx, wx, across), hx, home), y = lerp(lerp(hy, wy, out_), hy, home);
        if (k > 1.62 && k < 1.72) { const p = clamp(floor(o.go / c * 22) + floor(hash(o.a + floor(t)) * 3) * 22, 0, n - 1); glow[p] = 1; }
        g.fillStyle = C[4]; g.fillRect(x + 1, y + 1, U - 2, U - 2); g.fillStyle = C[1]; for (let q = 0; q < 2; q++) g.fillRect(x + 3.4, y + U * (.28 + q * .3), U - 6.8, 1.6);
      }
      for (let i = 0; i < n; i++) { glow[i] = max(0, glow[i] - dt * .55); const x = x0 + (i % 22 + .5 + floor(i / 22) % 2 * .3) * px - 1, y = y1 + (floor(i / 22) + .4) * px * .86, k = glow[i]; g.fillStyle = C[3]; disc(g, x, y - k * 2.4, pr); if (k > .02) { g.globalAlpha = min(1, k * 2); g.fillStyle = C[4]; disc(g, x, y - k * 2.4, pr * 1.15); g.globalAlpha = 1; } } return true;
    }
  };
}

function belt(s) {
  const { g } = s, n = 7, bad = i => i % 3 === 1, box = Array.from({ length: n }, (_, i) => ({ i, up: 0, hit: 0 })); let x = 0, gap = 40, off = 0, y = 0, z = 26, tags = 0, pop = 0;
  return {
    size() { gap = (s.W + 30) / (n - 1.2); z = min(gap * .66, (s.H - s.top) * .3); y = s.H - 20; },
    draw(dt, t) {
      off += calm.matches ? 0 : dt * 34; const sx = near(x, s.over ? s.x : calm.matches ? s.W * .6 : s.W * (.55 + .26 * sin(t * 1.3)), 9, dt); x = sx; pop = max(0, pop - dt * 2.4);
      const tray = s.top + z * .5 + 4; g.fillStyle = C[1]; g.fillRect(0, y, s.W, s.H - y); g.fillStyle = C[3]; for (let i = -1; i < s.W / 16 + 1; i++) disc(g, i * 16 + off % 16, y + 10, 4.4); g.fillStyle = C[0]; g.fillRect(0, y - 1, s.W, 3);
      g.globalAlpha = .26; g.fillStyle = C[4]; g.beginPath(); g.moveTo(sx - 6, s.top); g.lineTo(sx + 6, s.top); g.lineTo(sx + 26, y); g.lineTo(sx - 26, y); g.fill(); g.globalAlpha = 1;
      for (const o of box) {
        const raw = o.i * gap + off, lap = floor(raw / (n * gap)), px = raw % (n * gap) - gap * .5; if (o.lap !== lap) { o.lap = lap; o.up = o.hit = 0; } const id = o.i + lap * n, b = bad(id); if (b && !o.hit && abs(px - sx) < z * .5) { o.hit = 1; pop = 1; tags++; }
        o.up = near(o.up, o.hit, 6, dt); const size = z * (.8 + hash(id) * .34), py = lerp(y - size - 1, tray, o.up), rot = o.up * sin(t * 5 + id) * .09; g.save(); g.translate(px, py + size / 2); g.rotate(rot); g.fillStyle = o.up > .4 ? C[4] : C[3]; g.fillRect(-size / 2, -size / 2, size, size); g.fillStyle = o.up > .4 ? C[3] : C[2]; g.fillRect(-size * .09, -size / 2, size * .18, size);
        if (b) { g.strokeStyle = C[0]; g.lineWidth = 2; g.beginPath(); g.moveTo(size * .5, -size * .3); g.lineTo(size * .2, -size * .12); g.lineTo(size * .34, size * .06); g.lineTo(size * .06, size * .3); g.stroke(); } g.restore();
      }
      g.fillStyle = C[0]; g.beginPath(); g.roundRect(sx - 15, s.top - 6 + pop * 3, 30, 11, 3); g.fill(); g.fillStyle = pop > .05 ? '#fff6d2' : C[4]; g.fillRect(sx - 9, s.top + 2 + pop * 3, 18, 2.4); return true;
    }
  };
}

function quartile(s) {
  const { g } = s, n = 64, v = Array.from({ length: n }, (_, i) => { const u = (i + .5) / n, z = log(u / (1 - u)) * .1; return .62 + z; }).sort((a, b) => a - b), P = new Float32Array(n * 2), low = n / 4; let wk = 0, X = q => q, base = 0, r = 4, big = '', small = '';
  const pile = new Int8Array(60);
  return {
    size() { X = q => s.l + clamp((q - .14) / 1.02, 0, 1) * (s.W - s.l * 2); base = s.H - 24; r = min((s.W - s.l * 2) / 60, (base - s.top) / 22); r = max(r, 2.6); big = show(clamp((base - s.top) * .34, 20, 44)); small = tx(s, 12); P.fill(0); },
    open() { wk = 0; },
    draw(dt, t) {
      wk = near(wk, s.over ? clamp((s.x - s.l) / (s.W - s.l * 2)) * 3 : calm.matches ? 3 : clamp((t - .5) / 1.05, 0, 3), s.over ? 12 : 8, dt); if (abs(wk - 3) < .01) wk = 3; const k = wk / 3; pile.fill(0);
      const idx = v.map((q, i) => [i < low ? q * (1 + .27 * k) : q, i]).sort((a, b) => a[0] - b[0]);
      for (const [q, i] of idx) { const bin = clamp(floor((X(q) - s.l) / (r * 2.25)), 0, 59), x = s.l + (bin + .5) * r * 2.25, y = base - 4 - (pile[bin]++ + .5) * r * 2.15; if (!P[i * 2]) { P[i * 2] = x; P[i * 2 + 1] = y; } P[i * 2] = near(P[i * 2], x, 13, dt); P[i * 2 + 1] = near(P[i * 2 + 1], y, 13, dt); g.fillStyle = i < low ? C[0] : C[3]; disc(g, P[i * 2], P[i * 2 + 1], i < low ? r * 1.12 : r); }
      g.fillStyle = C[0]; g.fillRect(s.l, base, s.W - s.l * 2, 2); const w = (s.W - s.l * 2) / 3; for (let i = 0; i < 3; i++) { g.fillStyle = C[2]; g.globalAlpha = .35; g.fillRect(s.l + i * w, base + 5, w - 3, 14); g.globalAlpha = 1; g.fillStyle = C[0]; g.fillRect(s.l + i * w, base + 5, (w - 3) * clamp(wk - i), 14); write(g, `week ${i + 1}`, s.l + i * w + 5, base + 16.4, small, wk - i > .5 ? C[4] : C[0]); }
      write(g, wk > 2.96 ? '+27%' : `Week ${floor(wk) + 1}`, s.l, s.top + clamp((base - s.top) * .34, 20, 44) * .82, big, C[0]); return true;
    }
  };
}

function weeks(s) {
  const { g } = s, n = 52, c = 13; let q = 0, big = '', small = '', fs = 30, u = 14, y0 = 0, last = -1, text = '';
  return {
    size() { fs = clamp((s.H - s.top) * .28, 20, 50); fs *= min(1, (s.W - s.l * 2) * .72 / wide(g, '£20,800', show(fs))); big = show(fs); small = tx(s, 12); u = (s.W - s.l * 2) / c; y0 = s.top + fs + 10; },
    open() { q = 0; },
    draw(dt, t) {
      const h = (s.H - y0 - 10) / 4; let aim = calm.matches ? n : clamp((t - .3) / 2.6) * n; if (s.over && s.y > y0 - 8) aim = floor(clamp((s.y - y0) / h, 0, 3.99)) * c + clamp((s.x - s.l) / u, 0, c); q = near(q, aim, 12, dt); if (abs(q - aim) < .04) q = aim; const w = round(q); if (w !== last) { last = w; text = money(w * 400); }
      for (let i = 0; i < n; i++) { const x = s.l + i % c * u, y = y0 + floor(i / c) * h, f = clamp(q - i), k = 1 + .5 * (f > 0 && f < 1 ? 1 : 0); g.fillStyle = C[2]; g.fillRect(x, y, u - 2.4, h - 2.4); if (f > 0) { const e = (h - 2.4) * f; g.fillStyle = C[4]; g.fillRect(x, y + h - 2.4 - e, u - 2.4, e); g.fillStyle = C[3]; for (let j = 1; j < 5; j++) if (e > j * (h - 2.4) / 5) g.fillRect(x, y + (h - 2.4) * (1 - j / 5), u - 2.4, 1.2 * k); } }
      write(g, text, s.l, s.top + fs * .8, big, C[4]); g.font = big; const m = g.measureText(text).width, note = w === 1 ? '1 week' : `${w} weeks`; if (s.W - s.l * 2 - m > wide(g, note, small) + 10) write(g, note, s.W - s.l, s.top + fs * .8, small, C[3], 'right'); return true;
    }
  };
}

function nightly(s) {
  const { g } = s, c = 6; let r = 6, q = 0, w = 30, h = 14, R = 26, cx = 0, cy = 0;
  return {
    size() { const H = s.H - s.top - 12; R = min(H * .32, (s.W - s.l * 2) * .16); cx = s.W - s.l - R; cy = s.top + R + 4; r = max(4, floor(H / 17)); h = H / r; w = (s.W - s.l * 2 - R * 2 - 16) / c; },
    open() { q = 0; },
    draw(dt, t) {
      const n = r * c; let aim = calm.matches ? n : (t * 11) % (n + 16); if (s.over) aim = clamp(floor((s.y - s.top) / h), 0, r - 1) * c + clamp((s.x - s.l) / w, 0, c); if (aim < q - n * .6) q = 0; q = near(q, aim, 14, dt);
      for (let j = 0; j < r; j++) for (let i = 0; i < c; i++) {
        const x = s.l + i * w, y = s.top + j * h, f = clamp(q - (j * c + i)), v = .25 + .7 * hash(j * 7 + i * 13); g.fillStyle = C[1]; g.fillRect(x, y, w - 2.4, h - 2.4); if (!f) continue; if (!i) { g.fillStyle = C[3]; g.fillRect(x + 3, y + h * .28, (w - 9) * f * (.6 + .4 * v), h * .3); } else { g.fillStyle = f < 1 ? C[4] : v > .8 ? C[4] : C[2]; g.fillRect(x, y, (w - 2.4) * v * f, h - 2.4); }
      }
      const k = clamp(q / n), k2 = floor(min(q, n - .01)); if (q < n) { g.strokeStyle = C[4]; g.lineWidth = 2; g.strokeRect(s.l + k2 % c * w - 1, s.top + floor(k2 / c) * h - 1, w - .4, h - .4); }
      g.fillStyle = C[1]; disc(g, cx, cy, R); g.strokeStyle = C[3]; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke(); g.fillStyle = C[3]; for (let i = 0; i < 12; i++) disc(g, cx + sin(i * TAU / 12) * R * .82, cy - cos(i * TAU / 12) * R * .82, i % 3 ? 1.1 : 2); const hr = 7 + k * 10; for (const [a, l, wd] of [[hr / 12, .5, 3.4], [hr, .72, 2]]) { g.strokeStyle = C[4]; g.lineWidth = wd; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + sin(a * TAU) * R * l, cy - cos(a * TAU) * R * l); g.stroke(); } g.lineCap = 'butt';
      const by = cy + R + 10, bh = s.H - 12 - by; if (bh > 14) for (let i = 0; i < 6; i++) { const e = clamp(k * 7 - i) * bh * (.35 + .6 * hash(i + 31)); g.fillStyle = i === 5 ? C[4] : C[3]; g.fillRect(cx - R + i * R / 3, s.H - 12 - e, R / 3 - 2.4, e); } return true;
    }
  };
}

function checks(s) {
  const { g } = s, n = 7, live = new Float32Array(n), said = new Float32Array(n), shown = new Float32Array(n), ok = new Float32Array(n); let q = -1, was = -1, w = 30, y1 = 0, top = 0, R = 6, round_ = 0;
  const deal = () => { round_++; for (let i = 0; i < n; i++) { live[i] = .38 + .55 * hash(i + round_ * 9); said[i] = hash(i * 3 + round_) > .52 ? live[i] : clamp(live[i] + (hash(i + round_) > .5 ? .3 : -.3), .16, 1); shown[i] = said[i]; ok[i] = 0; } };
  deal();
  return {
    size() { w = (s.W - s.l * 2) / n; R = min(w * .24, 8); y1 = s.H - R * 3.6; top = s.top + 8; },
    open() { deal(); q = was = -1; },
    draw(dt, t) {
      if (calm.matches) q = n; else if (s.over) q = clamp((s.x - s.l) / w, 0, n - .01); else { q += dt * 2.1; if (q > n + 3) { deal(); q = was = -1; } } const at = floor(q); if (at !== was && at >= 0 && at < n) { was = at; ok[at] = 1; } if (calm.matches) ok.fill(1);
      for (let i = 0; i < n; i++) {
        const x = s.l + i * w, H = y1 - top, done = ok[i] > 0, wrong = abs(said[i] - live[i]) > .02; shown[i] = near(shown[i], done ? live[i] : said[i], 9, dt); if (done && ok[i] < 9) ok[i] += dt;
        g.fillStyle = done ? C[1] : C[2]; g.fillRect(x + 2, y1 - H * live[i], w * .4 - 2, H * live[i]); g.fillStyle = done ? C[0] : 'rgba(8,19,15,.35)'; g.fillRect(x + 1 + w * .42, y1 - H * shown[i], w * .4, H * shown[i]); if (!done) { g.strokeStyle = C[0]; g.lineWidth = 1.4; g.setLineDash([3, 3]); g.strokeRect(x + 1.7 + w * .42, y1 - H * shown[i], w * .4 - 1.4, H * shown[i]); g.setLineDash([]); }
        const cx = x + w * .42, on = at === i && !calm.matches; g.fillStyle = C[0]; disc(g, cx, y1 + R * 1.35 - (on ? 2 : 0), R * .72); g.beginPath(); g.ellipse(cx, y1 + R * 3.6, R * 1.15, R * 1.3, 0, Math.PI, TAU); g.fill();
        if (done) { const y = y1 - H * max(live[i], shown[i]) - 12, p = out(ok[i] - 1 + .2); g.strokeStyle = C[0]; g.lineWidth = 2.6; g.globalAlpha = calm.matches ? 1 : clamp((ok[i] - 1) * 6); g.beginPath(); if (wrong && ok[i] < 1.6 && !calm.matches) { g.moveTo(cx - 4, y - 4); g.lineTo(cx + 4, y + 4); g.moveTo(cx + 4, y - 4); g.lineTo(cx - 4, y + 4); } else { g.moveTo(cx - 5, y); g.lineTo(cx - 1.5, y + 4); g.lineTo(cx + 6, y - 5); } g.stroke(); g.globalAlpha = 1; }
      } return true;
    }
  };
}

const LAND = '000000000809012924602484a080801234026e00c048083023270062cccc098917213f676635e5b7b8f7f75edefedfd9fbdb6f6fef7facadd7f7b7f7f7dedacbdb597bbf7f65edecac959fb3b2337e6e4acdd959593337a566ec8c9c9b9312b37eee4fccc909f93337a7e7e4ccdc9b9393737e6e4fcdc969b93737a7e6e4dcde9b9353727e6e4fc9c9a9393737a7e4e4dcde9b9353727a6e67cdc9a9393737a6e6e4dc8c8b93d37272664dc9c989391323a7e4f4dc8a8391137a6e6e4dc9c9893517272664d48c9a8393137a664c4ec989093513262664d49c988113137a664e4cc8c909193326a664c48c8e9193523a764c4dc88909153326a464f4889a9113523a624c49c8e929153726a464d48c929353527a6a4c49c9a9293537a6a4e41498929352527a4a4c49c929213537a4a4e4149a929252523a0a4949c929213505a4a4e41492928252522a4a4941c929251525a4a0c49492928252582a6a49410929253414a4a0c0949292025358284a49418929251404a6a0c090929202525828084d410121251404a4a0f0109a9202425828084d41012825250486a090109a9202415808080d41612825240482a09010928202405848080141212025040482a0b010120a02405848280901212025251582a29010121a02404a4828010521a025251480829050120a8240494828010501a025251480829054120a0240494828000501a0a0051400828454500a0200410828000501a8a0051400828450500a0201510a28000501a8a0041502a20450100a0241510a28044500a0a0041402a22454500a0041510a28244500a0a8041012a22454540a0841411a20240500a8a80410128200545c0a0841411820260504a0a80410128200705c8a0841411820260504a0a8041012a20054480a0841410820260500a0a0041092820050480a0041410820240500a0a0041092820050480a8041411822250500a080041582820050480a0041411822050500a8800415828220545a0a804111182a050500a880041182222054120a804111182a050440a880041182222054128a8041111822054440a8200511822220540a888041501a22054440a8200511822024540a888041501a22054040a80c1111822024540a808041101222054040a8041111822024540a808041103222054040a8041101822024440a80804110320205404888041101820064040a008001002202050048080410010200400408008000002002040080000010010200400408008000002002040080000010010000402000000100002000000080000000010000402000000100002002000080000000000000400000000100000000020080000000020000000000000100000004000080000000020000000000000100000004000000000000020000000000000000000004000000000000020000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000004040000921012424a44484909292525a7a4b4b69e92d2db5e5a4fcfe9f97f3fb7e7edfcbebf97dbfb7e7f7fefffefff';
function globe(s) {
  const { g } = s, N = 9000, pts = []; for (let i = 0; i < N; i++) if (parseInt(LAND[i >> 2], 16) >> (i & 3) & 1) { const z = 1 - 2 * (i + .5) / N, r = sqrt(1 - z * z), a = i * 2.399963229; pts.push(r * cos(a), r * sin(a), z); }
  const vec = (la, lo) => { la *= TAU / 360; lo *= TAU / 360; return [cos(la) * cos(lo), cos(la) * sin(lo), sin(la)]; }, T = [['Newcastle', 54.98, -1.61, 1], ['Aarhus', 56.16, 10.2, 1], ['Brussels', 50.85, 4.35, 1], ['Strasbourg', 48.57, 7.75, 1], ['Singapore', 1.35, 103.82, 1], ['Zurich', 47.37, 8.54, 1]].map(c => [...c, vec(c[1], c[2])]);
  let lon = 4, lat = 42, leg = 0, R = 90, zoom = 2, cx = 0, cy = 0, font = '';
  const slerp = (a, b, k) => { const d = Math.acos(clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1)); if (d < 1e-4) return a; const p = sin((1 - k) * d) / sin(d), q = sin(k * d) / sin(d), up = 1 + .09 * d * sin(k * Math.PI); return [0, 1, 2].map(i => (a[i] * p + b[i] * q) * up); };
  return {
    size() { R = min(s.W * .5, (s.H - s.top) * .5) * .96; cx = s.W / 2; cy = s.top + (s.H - s.top) / 2; font = tx(s, 13); },
    open() { leg = 0; },
    draw(dt, t) {
      leg = calm.matches || s.over ? 4.999 : (t / 1.9) % (T.length + .3); const i = min(T.length - 2, floor(leg)), k = soft((leg - i) * 1.15), far = i >= 3 && leg < 5.3 ? 1 : 0, p = slerp(T[i][4], T[i + 1][4], k), la = Math.asin(clamp(p[2], -1, 1)) * 360 / TAU, lo = Math.atan2(p[1], p[0]) * 360 / TAU;
      zoom = near(zoom, calm.matches || s.over ? 1 : far ? 1.02 : s.H > s.W * 1.3 ? 2.3 : 1.9, 2.6, dt); if (s.over) { lon = near(lon, 40 + (s.x - cx) / s.W * 260, 5, dt); lat = near(lat, clamp((cy - s.y) / s.H * 130 + 20, -60, 75), 5, dt); } else { const d = ((lo - lon + 540) % 360) - 180; lon += d * (1 - exp(-3.4 * dt)); lat = near(lat, la * .85, 3.4, dt); } if (calm.matches) { lon = 48; lat = 28; }
      const a = lon * TAU / 360, b = lat * TAU / 360, ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b), Z = R * zoom, see = (x, y, z) => { const u = x * ca + y * sa; return [cx + (y * ca - x * sa) * Z, cy - (z * cb - u * sb) * Z, u * cb + z * sb]; };
      g.save(); g.beginPath(); g.rect(0, s.top - 4, s.W, s.H); g.clip(); g.fillStyle = C[1]; disc(g, cx, cy, Z); g.strokeStyle = C[2]; g.lineWidth = 1.4; g.beginPath(); g.arc(cx, cy, Z, 0, TAU); g.stroke();
      const e = .82 * sqrt(Z / 90); g.fillStyle = C[3]; for (let q = 0; q < pts.length; q += 3) { const x = pts[q], y = pts[q + 1], z = pts[q + 2], u = x * ca + y * sa, d = u * cb + z * sb; if (d < .04) continue; const X = cx + (y * ca - x * sa) * Z, Y = cy - (z * cb - u * sb) * Z, m = e * (.45 + .75 * d); if (X > -4 && X < s.W + 4 && Y > s.top - 8 && Y < s.H + 4) g.fillRect(X - m, Y - m, m * 2, m * 2); }
      g.strokeStyle = C[4]; g.lineWidth = 2.2; g.lineJoin = 'round'; for (let q = 0; q <= i; q++) { const end = q < i ? 1 : k; g.globalAlpha = q < i ? .55 : 1; g.beginPath(); let pen = false; for (let m = 0; m <= 26; m++) { const v = see(...slerp(T[q][4], T[q + 1][4], m / 26 * end)); if (v[2] < -.05) { pen = false; continue; } g[pen ? 'lineTo' : 'moveTo'](v[0], v[1]); pen = true; } g.stroke(); } g.globalAlpha = 1;
      const boxes = []; [...T.keys()].sort((x, y) => (y === i + (k > .5)) - (x === i + (k > .5))).forEach(q => { const v = see(...T[q][4]); if (v[2] < .05 || q > i + 1) return; const on = q === i + (k > .5 ? 1 : 0); g.fillStyle = C[4]; disc(g, v[0], v[1], on ? 5 : 3.4); g.fillStyle = C[1]; disc(g, v[0], v[1], 1.6); const w = wide(g, T[q][0], font), x = clamp(v[0] - w / 2, 6, s.W - w - 6), y = v[1] - 10; if (boxes.some(o => x < o[0] + o[2] + 4 && x + w + 4 > o[0] && abs(y - o[1]) < 17)) return; boxes.push([x, y, w]); g.globalAlpha = on ? 1 : .8; g.fillStyle = on ? C[4] : C[0]; g.fillRect(x - 4, y - 12, w + 8, 16); g.globalAlpha = 1; write(g, T[q][0], x, y, font, on ? C[0] : C[4]); });
      g.restore(); return true;
    }
  };
}

function cluster(s) {
  const { g } = s, n = 96, K = 3, P = new Float32Array(n * 2), own = new Uint8Array(n), c = new Float32Array(K * 2), go = new Float32Array(K * 2), tone = [C[0], C[2], '#fdf6da']; let wait = 0, seed = 1, steps = 0;
  const deal = () => { seed++; steps = 0; for (let i = 0; i < n; i++) { const k = i % 3, a = hash(i + seed * 7) * TAU, r = sqrt(-log(1 - hash(i * 2 + seed) * .93)) * .105; P[i * 2] = clamp([.22, .55, .82][k] + cos(a) * r * 1.1, .02, .98); P[i * 2 + 1] = clamp([.62, .26, .7][(k + seed) % 3] + sin(a) * r * 1.5, .03, .97); } for (let k = 0; k < K; k++) { c[k * 2] = go[k * 2] = .3 + .2 * k; c[k * 2 + 1] = go[k * 2 + 1] = .5; } };
  const step = () => { const S = new Float32Array(K * 3); for (let i = 0; i < n; i++) { let b = 0, bd = 9; for (let k = 0; k < K; k++) { const d = (P[i * 2] - go[k * 2]) ** 2 + (P[i * 2 + 1] - go[k * 2 + 1]) ** 2; if (d < bd) { bd = d; b = k; } } own[i] = b; S[b * 3] += P[i * 2]; S[b * 3 + 1] += P[i * 2 + 1]; S[b * 3 + 2]++; } for (let k = 0; k < K; k++) if (S[k * 3 + 2]) { go[k * 2] = S[k * 3] / S[k * 3 + 2]; go[k * 2 + 1] = S[k * 3 + 1] / S[k * 3 + 2]; } };
  deal();
  return {
    size() { }, open() { deal(); wait = .5; },
    draw(dt, t) {
      const W = s.W - 16, H = s.H - s.top - 12, X = u => 8 + u * W, Y = v => s.top + 2 + v * H; if (calm.matches) { for (let i = 0; i < 12; i++) step(); c.set(go); }
      if (s.over) { step(); go[0] = clamp((s.x - 8) / W); go[1] = clamp((s.y - s.top) / H); steps = 0; } else if ((wait -= dt) < 0) { wait = .55; if (++steps > 9) deal(); else step(); }
      for (let q = 0; q < K * 2; q++) c[q] = near(c[q], go[q], s.over && q < 2 ? 22 : 7, dt); g.lineWidth = 1; for (let i = 0; i < n; i++) { const k = own[i], x = X(P[i * 2]), y = Y(P[i * 2 + 1]); g.globalAlpha = .28; g.strokeStyle = tone[k]; g.beginPath(); g.moveTo(X(c[k * 2]), Y(c[k * 2 + 1])); g.lineTo(x, y); g.stroke(); g.globalAlpha = 1; g.fillStyle = tone[k]; disc(g, x, y, 3.7); }
      for (let k = 0; k < K; k++) { const x = X(c[k * 2]), y = Y(c[k * 2 + 1]); g.fillStyle = tone[k]; g.fillRect(x - 9, y - 9, 18, 18); g.fillStyle = k === 2 ? C[0] : '#fdf6da'; g.fillRect(x - 5, y - 1.3, 10, 2.6); g.fillRect(x - 1.3, y - 5, 2.6, 10); } return true;
    }
  };
}

function lamps(s) {
  const { g } = s, n = 8, walk = Array.from({ length: n }, (_, i) => ({ f: i, p: hash(i + 2), d: hash(i) > .5 ? 1 : -1 })), lit = new Float32Array(400); let c = 9, r = 6, w = 20, h = 16, x0 = 0, y0 = 0, save = .5, font = '';
  return {
    size() { const H = s.H - s.top; font = tx(s, 12); r = max(3, round((H - 30) / 19)); h = (H - 30) / r; c = 11; w = (s.W - s.l * 2) / c; x0 = s.l; y0 = s.top; lit.fill(0); },
    draw(dt, t) {
      let on = 0; for (const o of walk) { if (!calm.matches) { o.p += o.d * dt * (.09 + .05 * hash(o.f + 5)); if (o.p > .97 || o.p < .03) { o.d *= -1; o.p = clamp(o.p, .03, .97); } } }
      for (let j = 0; j < r; j++) for (let i = 0; i < c; i++) {
        const x = x0 + (i + .5) * w, y = y0 + (j + .5) * h; let a = 0; for (const o of walk) if (o.f % r === j) a = max(a, 1 - abs(x0 + o.p * c * w - x) / (w * 1.7)); if (s.over) a = max(a, 1 - hypot(s.x - x, (s.y - y) * 1.2) / (w * 2.2)); a = clamp(a * 1.7); const k = j * c + i; lit[k] = near(lit[k], a, a > lit[k] ? 16 : 3, dt); on += lit[k] / (r * c);
        g.fillStyle = C[0]; g.fillRect(x - w / 2 + 1.2, y - h / 2 + 1.2, w - 2.4, h - 2.4); g.globalAlpha = lit[k]; g.fillStyle = C[4]; g.fillRect(x - w / 2 + 1.2, y - h / 2 + 1.2, w - 2.4, h - 2.4); g.globalAlpha = 1;
      }
      for (const o of walk) { const x = x0 + o.p * c * w, y = y0 + (o.f % r + 1) * h - 2; g.fillStyle = C[1]; disc(g, x, y - h * .56, h * .13); g.beginPath(); g.roundRect(x - h * .12, y - h * .42, h * .24, h * .42, 1); g.fill(); }
      save = near(save, 1 - on, 3, dt); const y = s.H - 22, W = s.W - s.l * 2; g.fillStyle = C[2]; g.fillRect(s.l, y, W, 16); g.fillStyle = C[3]; g.fillRect(s.l, y, W * (1 - save), 16); const a = 'used', b = 'saved for the tenant'; if (W * (1 - save) > wide(g, a, font) + 10) write(g, a, s.l + 5, y + 12.4, font, C[0]); write(g, b, s.l + W - 5, y + 12.4, font, '#fdf6da', 'right'); return true;
    }
  };
}

function seats(s) {
  const { g } = s, P = [], v = [], u = []; let r = 5, font = '', swing = 0, cx = 0, cy = 0;
  return {
    size() { const H = s.H - s.top - 6, R = min((s.W - s.l * 2) / 2, H); cx = s.W / 2; cy = s.top + (H + R) / 2 + 2; r = R * .037; const fs = R * .3; font = show(fs * min(1, R * .62 / wide(g, '88:88', show(fs)))); P.length = v.length = u.length = 0; for (let k = 0; k < 7; k++) { const q = R * (.42 + k * .093) - r, n = round(q * Math.PI / (r * 2.75)); for (let i = 0; i < n; i++) { const a = Math.PI * (1 - i / (n - 1)); P.push(cx + cos(a) * q, cy - sin(a) * q - r, a); v.push(a > 1.62 ? 1 : 0); u.push(0); } } },
    draw(dt, t) {
      swing = near(swing, .5 + (calm.matches ? .06 : .17 * sin(t * 1.1)), 4, dt); let yes = 0; const n = v.length; for (let i = 0; i < n; i++) {
        const x = P[i * 3], y = P[i * 3 + 1], a = P[i * 3 + 2], d = s.over ? hypot(x - s.x, y - s.y) : 1e3; let aim = a / Math.PI + (hash(i) - .5) * .16 > 1 - swing ? 1 : 0; if (d < r * 11) aim = 1; const was = v[i]; v[i] = near(was, aim, 9, dt); u[i] = max(near(u[i], 0, 5, dt), abs(v[i] - was) > .05 ? 1 : 0); yes += v[i] > .5; g.fillStyle = C[2]; disc(g, x, y - u[i] * r, r * (1 + u[i] * .3)); if (v[i] > .02) { g.globalAlpha = v[i]; g.fillStyle = C[4]; disc(g, x, y - u[i] * r, r * (1 + u[i] * .3)); g.globalAlpha = 1; }
      }
      write(g, `${yes}:${n - yes}`, cx, cy - 2, font, C[4], 'center'); return true;
    }
  };
}

function layers(s) {
  const { g } = s, N = ['Digital Government', 'Information Management', 'Enterprise IT Architectures', 'Public Debt Management'], up = new Float32Array(4), bits = Array.from({ length: 9 }, (_, i) => ({ x: .12 + .76 * hash(i + 4), p: hash(i + 1) * 4, v: (.5 + hash(i) * .6) * (i % 2 ? 1 : -1) })); let h = 20, d = 14, font = '', gap = 30;
  return {
    size() { const H = s.H - s.top - 6; d = clamp(H * .085, 7, 16); gap = (H - d) / 4; h = gap * .56; font = sans(max(10.6 / s.k_, parseFloat(snug(g, N[2], 14, s.W - s.l * 2 - d - 14).split(' ')[1])), 700); },
    draw(dt, t) {
      const L = s.l, W = s.W - s.l * 2 - d, yy = i => s.top + d + 2 + i * gap - up[i] * 4;
      for (let i = 0; i < 4; i++) up[i] = near(up[i], s.over ? (s.y > s.top + i * gap && s.y < s.top + (i + 1) * gap ? 1 : 0) : calm.matches ? 0 : max(0, sin(t * 2.2 - i * 1.1)) ** 3, 12, dt);
      for (const b of bits) { if (!calm.matches) b.p = (b.p + dt * b.v + 4) % 4; const x = L + d / 2 + b.x * W, y = s.top + d + 2 + b.p * gap; g.fillStyle = C[4]; g.fillRect(x - 1.4, y - 8, 2.8, 16); }
      for (let i = 0; i < 4; i++) { const y = yy(i), on = up[i] > .4, x = L + up[i] * 3; g.fillStyle = on ? '#fff6d2' : C[2]; g.beginPath(); g.moveTo(x, y); g.lineTo(x + d, y - d); g.lineTo(x + W + d, y - d); g.lineTo(x + W, y); g.fill(); g.fillStyle = on ? C[3] : C[0]; g.beginPath(); g.moveTo(x + W, y); g.lineTo(x + W + d, y - d); g.lineTo(x + W + d, y - d + h); g.lineTo(x + W, y + h); g.fill(); g.fillStyle = on ? C[4] : C[1]; g.fillRect(x, y, W, h); write(g, N[i], x + 8, y + h * .5 + 4.8, font, on ? C[0] : '#fdf6da'); }
      return true;
    }
  };
}

function genders(s) {
  const { g } = s, W = [['Zug', 0], ['Brücke', 1], ['Wasser', 2], ['Berg', 0], ['Stadt', 1], ['Gleis', 2], ['See', 0], ['Uhr', 1], ['Glas', 2], ['Fisch', 0], ['Alge', 1], ['Boot', 2]], A = ['der', 'die', 'das'], fall = []; let next = 0, k = 0, big = '', font = '', w = 70, y1 = 0, y2 = 0; const hit = new Float32Array(3);
  const drop = y => { const [name, bin] = W[k++ % W.length]; fall.push({ name, bin, x: s.W * (.2 + .6 * hash(k)), y, a: 0 }); };
  return {
    size() { font = tx(s, 14); big = show(clamp((s.H - s.top) * .15, 15, 28)); w = (s.W - s.l * 2) / 3; y2 = s.H - 26; y1 = y2 - clamp((s.H - s.top) * .24, 22, 46); fall.length = 0; for (let i = 0; i < 3; i++) drop(s.top + 16 + i * (y1 - s.top) * .26); },
    draw(dt, t) {
      if (!calm.matches && (next -= dt) < 0) { next = s.over ? .45 : .75; drop(s.top + 7); }
      for (let i = 0; i < 3; i++) { hit[i] = max(0, hit[i] - dt * 2); const x = s.l + i * w; g.fillStyle = C[1]; g.fillRect(x + 1.5, y1 + hit[i] * 3, w - 3, y2 - y1 - 5); if (hit[i]) { g.globalAlpha = hit[i]; g.fillStyle = C[0]; g.fillRect(x + 1.5, y1 + hit[i] * 3, w - 3, y2 - y1 - 5); g.globalAlpha = 1; } write(g, A[i], x + w / 2, (y1 + y2) / 2 + 3 + hit[i] * 3, big, C[4], 'center'); }
      for (let i = fall.length - 1; i >= 0; i--) { const f = fall[i], tx_ = s.l + (f.bin + .5) * w; if (!calm.matches) { f.y += dt * (26 + (f.y - s.top) * .9); f.x = near(f.x, tx_, 1.1 + (f.y - s.top) / (y1 - s.top) * 5, dt); f.a += dt; if (s.over && hypot(f.x - s.x, f.y - s.y) < 34) f.x += (f.x < s.x ? -1 : 1) * 90 * dt; if (f.y > y1 + 6) { hit[f.bin] = 1; fall.splice(i, 1); continue; } } const m = wide(g, f.name, font) + 12; g.globalAlpha = calm.matches ? 1 : clamp((f.y - s.top - 8) / 9); g.fillStyle = C[4]; g.fillRect(f.x - m / 2, f.y - 13, m, 19); write(g, f.name, f.x, f.y + 1.4, font, C[0], 'center'); g.globalAlpha = 1; }
      const u = (s.W - s.l * 2) / 6; ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].forEach((q, i) => { const goal = i > 1 && i < 4; g.fillStyle = i < 2 ? C[0] : C[2]; g.globalAlpha = i < 2 ? 1 : goal ? calm.matches ? .75 : .55 + .3 * sin(t * 4 - i) : .3; g.fillRect(s.l + i * u, s.H - 22, u - 2.4, 15); g.globalAlpha = 1; write(g, q, s.l + i * u + u / 2 - 1.2, s.H - 10.4, tx(s, 11.5), i < 4 ? '#fdf6da' : C[1], 'center'); }); return true;
    }
  };
}

function calendar(s) {
  const { g } = s, D = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], P = []; let c = 4, w = 50, h = 40, u = 6, font = '', hot = -1;
  let f = 4; D.forEach((n, m) => { for (let d = 0; d < n; d++) { P.push([m, (d + f) % 7, floor((d + f) / 7), d + 1]); } f = (f + n) % 7; });
  return {
    size() { const H = s.H - s.top - 30, W = s.W - s.l * 2; c = W / H > 2.6 ? 6 : 4; const r = 12 / c; w = W / c; h = H / r; u = min((w - 8) / 7, (h - 6) / 6); font = tx(s, 12.5); },
    draw(dt, t) {
      let b = -1, bd = 14; const wave = calm.matches ? 99 : t * 1.0; P.forEach(([m, x, y], i) => { const X = s.l + m % c * w + (x + .5) * u, Y = s.top + 4 + floor(m / c) * h + (y + .5) * u, free = i >= 31, on = free && i - 31 < (wave - .3) * 190, k = calm.matches ? 0 : max(0, 1 - abs((i - 31) - ((wave * 190) % 520 - 57)) / 26); if (s.over) { const d = hypot(X - s.x, Y - s.y); if (d < bd) { bd = d; b = i; } } g.fillStyle = on ? C[0] : '#b9b083'; const r = u * (on ? .37 + (free ? .13 * k : 0) : .22); g.fillRect(X - r, Y - r, r * 2, r * 2); });
      hot = s.over && b >= 0 ? b : 31; const [m, x, y, d] = P[hot], X = s.l + m % c * w + (x + .5) * u, Y = s.top + 4 + floor(m / c) * h + (y + .5) * u; g.strokeStyle = C[0]; g.lineWidth = 1.8; g.strokeRect(X - u * .75, Y - u * .75, u * 1.5, u * 1.5); const say = `${WD[x]} ${d} ${MON[m]} 2027: ${hot >= 31 ? 'free to start' : 'not yet'}`; g.fillStyle = C[0]; g.fillRect(0, s.H - 24, s.W, 24); write(g, say, s.l, s.H - 7.6, font, C[4]); return true;
    }
  };
}

const FACTS = { years, panes, soar, modules, hands, depot, metro, floor65, belt, quartile, weeks, nightly, checks, globe, cluster, lamps, seats, layers, genders, calendar };
function openBook(i) {
  shelf.classList.add('quick'); choose(flutes[i] || null); label(); const f = piled.matches && i >= 0 ? flutes[i] : projects, to = f.getBoundingClientRect().top + scrollY - (f === projects ? 0 : 72);
  requestAnimationFrame(() => shelf.classList.remove('quick')); glide(to, clamp(500 + abs(to - scrollY) / innerHeight * 260, 700, 2400)); (i < 0 ? piled.matches ? spines[0] : covers[0].e : spines[i]).focus({ preventScroll: true });
}
const decks = $$('.deck').map(e => ({ e, on: false, tiles: $$('.tile', e).map(a => {
  const cv = el('canvas'), book = a.dataset.book, all = a.dataset.art === 'panes'; cv.setAttribute('aria-hidden', 'true'); a.prepend(cv); if (book || all) a.addEventListener('click', ev => { if (ev.ctrlKey || ev.metaKey || ev.shiftKey) return; ev.preventDefault(); ev.stopPropagation(); openBook(all ? -1 : +book); }); if (book) return { e: a, cv, i: +book, done: false };
  const own = el('canvas'), s = { f: a, cv: own, g: own.getContext('2d'), W: 0, H: 0, d: 1, t: 0, x: 0, y: 0, over: false, held: false, mouse: true, idle: 9, wake() { } }, i = arts.push(s) - 1; s.k = FACTS[a.dataset.art](s); ZOOM[i] = +a.dataset.zoom || 260; return { e: a, cv, i, done: false };
}) }));
function meet(d, on) {
  if (d.on === on) return; d.on = on; d.tiles.forEach((c, n) => {
    clearTimeout(c.wait); const p = plays.get(arts[c.i]); if (!on) { if (over === c) hover(null); if (p && p.c === c) shut(arts[c.i]); return; }
    c.wait = setTimeout(() => { if (motion.matches) still(c); else if (over !== c) play(c, 4.2 + n * .35); }, motion.matches ? 0 : 140 + n * 60);
  });
}
for (const d of decks) {
  if (root.classList.contains('gl')) new MutationObserver(() => meet(d, d.e.classList.contains('on'))).observe(d.e, { attributes: true, attributeFilter: ['class'] });
  else new IntersectionObserver(es => meet(d, es.at(-1).isIntersecting), { threshold: .15 }).observe(d.e);
  if (d.e.classList.contains('on')) meet(d, true);
  new ResizeObserver(() => { d.tiles.forEach(c => { const s = arts[c.i], p = plays.get(s); if (p && p.c === c) shut(s); }); if (d.on) { d.on = false; meet(d, true); } }).observe(d.e);
  for (const c of d.tiles) {
    c.e.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover(c); }); c.e.addEventListener('pointerleave', () => { if (over === c) hover(null); }); c.e.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') touchUp(c, e); });
    c.e.addEventListener('focus', () => { if (c.e.matches(':focus-visible')) hover(c); }); c.e.addEventListener('blur', () => { if (over === c) hover(null); });
  }
}
document.fonts.ready.then(() => decks.forEach(d => { if (d.on) { d.on = false; meet(d, true); } }));
}

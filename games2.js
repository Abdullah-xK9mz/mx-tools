(function () {
  var MX = window.__mx, h = MX.h;
  var AR = function (a, e) { return a; };
  MX.css('.gx-wrap{display:flex;flex-direction:column;gap:8px;align-items:center;direction:ltr}.gx-hud{display:flex;justify-content:space-between;width:100%;max-width:420px;font-weight:700;font-size:14px;direction:rtl}.gx-cv{width:100%;max-width:420px;touch-action:none;border-radius:14px;background:#0b0b10;display:block;max-height:68vh;object-fit:contain;user-select:none;-webkit-user-select:none}.gx-pad{display:flex;gap:8px;justify-content:center;width:100%;max-width:420px}.gx-pad button{flex:1;min-height:48px;font-size:22px;border-radius:12px;border:1px solid #888;background:transparent;color:inherit;touch-action:manipulation}.gx-msg{font-size:13px;opacity:.7;text-align:center;direction:rtl}.gx-go{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(0,0,0,.6);color:#fff;border-radius:14px;direction:rtl;font-weight:700}.gx-box{position:relative;width:100%;max-width:420px}');
  function best(id, s) { var k = 'mx_best_' + id, b = +localStorage.getItem(k) || 0; if (s > b) { b = s; try { localStorage.setItem(k, b); } catch (e) {} } return b; }
  function getBest(id) { return +localStorage.getItem('mx_best_' + id) || 0; }

  /* generic arena: canvas game with hud, loop, input, game-over overlay */
  function arena(id, title, W, H, G, pad) {
    var dead = false, raf = 0, keys = {}, st = { score: 0, over: false, started: false };
    var cv = h('canvas', { class: 'gx-cv', width: W, height: H });
    var ctx = cv.getContext('2d');
    var sc = h('span', null, '0'), bs = h('span', null, 'الأفضل ' + getBest(id)), extra = h('span', null, '');
    var box = h('div', { class: 'gx-box' }, cv);
    var wrap = h('div', { class: 'gx-wrap' }, h('div', { class: 'gx-hud' }, sc, extra, bs), box);
    var m;
    function onkd(e) { keys[e.key] = 1; if ([' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].indexOf(e.key) > -1) e.preventDefault(); if (G.key) G.key(e.key, api); }
    function onku(e) { delete keys[e.key]; }
    document.addEventListener('keydown', onkd); document.addEventListener('keyup', onku);
    var api = {
      ctx: ctx, W: W, H: H, keys: keys, st: st, cv: cv,
      score: function (s) { st.score = s; sc.textContent = s; },
      info: function (t) { extra.textContent = t; },
      pos: function (e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; },
      over: function () {
        if (st.over) return; st.over = true;
        var b = best(id, st.score); bs.textContent = 'الأفضل ' + b;
        var o = h('div', { class: 'gx-go' }, h('div', null, 'خلصت اللعبة'), h('div', null, 'النتيجة: ' + st.score), MX.btn('العب تاني', function () { o.remove(); start(); }));
        box.appendChild(o);
      }
    };
    function start() { st.over = false; st.started = true; api.score(0); G.init(api); }
    ['pointerdown', 'pointermove', 'pointerup'].forEach(function (n) {
      cv.addEventListener(n, function (e) { if (n !== 'pointermove') e.preventDefault(); if (G[n]) G[n](api.pos(e), api, e); });
    });
    var last = 0;
    function loop(t) {
      if (dead) return; raf = requestAnimationFrame(loop);
      var dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
      if (!st.over) G.step(api, dt);
      G.draw(api);
    }
    if (pad) wrap.appendChild(h('div', { class: 'gx-pad' }, pad.map(function (p) {
      var b = h('button', { type: 'button' }, p[0]);
      var on = function (e) { e.preventDefault(); p[1](api, true); }, off = function (e) { e.preventDefault(); if (p[2]) p[2](api); };
      b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off);
      return b;
    })));
    if (G.hint) wrap.appendChild(h('div', { class: 'gx-msg' }, G.hint));
    m = MX.modal(title, wrap, { onclose: function () { dead = true; cancelAnimationFrame(raf); document.removeEventListener('keydown', onkd); document.removeEventListener('keyup', onku); if (G.close) G.close(api); } });
    start(); raf = requestAnimationFrame(loop);
    return api;
  }
  function rr(c, x, y, w, hh, r, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + hh, r); c.arcTo(x + w, y + hh, x, y + hh, r); c.arcTo(x, y + hh, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); c.fill(); }
  function txt(c, s, x, y, size, col) { c.fillStyle = col || '#fff'; c.font = '700 ' + size + 'px sans-serif'; c.textAlign = 'center'; c.fillText(s, x, y); }

  /* ---------- 2D: Breakout ---------- */
  function breakout() {
    var P, B, bricks, lives, launched, cols = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7'];
    arena('breakout', 'بريك أوت', 360, 480, {
      hint: 'حرّك صوباعك أو الأسهم. اضغط لإطلاق الكرة.',
      init: function (a) { P = { x: 180, w: 70 }; bricks = []; for (var r = 0; r < 6; r++) for (var c = 0; c < 8; c++) bricks.push({ x: 8 + c * 43, y: 50 + r * 22, w: 39, h: 18, col: cols[r], on: 1 }); lives = 3; launched = 0; B = { x: 180, y: 430, vx: 0, vy: 0, sp: 300 }; a.info('❤ ' + lives); },
      pointerdown: function (p) { launch(); }, pointermove: function (p) { P.x = Math.max(P.w / 2, Math.min(360 - P.w / 2, p.x)); },
      key: function (k) { if (k === ' ') launch(); },
      step: function (a, dt) {
        if (a.keys.ArrowLeft) P.x = Math.max(P.w / 2, P.x - 380 * dt); if (a.keys.ArrowRight) P.x = Math.min(360 - P.w / 2, P.x + 380 * dt);
        if (!launched) { B.x = P.x; B.y = 462; return; }
        B.x += B.vx * dt; B.y += B.vy * dt;
        if (B.x < 6) { B.x = 6; B.vx = Math.abs(B.vx); } if (B.x > 354) { B.x = 354; B.vx = -Math.abs(B.vx); } if (B.y < 6) { B.y = 6; B.vy = Math.abs(B.vy); }
        if (B.vy > 0 && B.y > 452 && B.y < 470 && Math.abs(B.x - P.x) < P.w / 2 + 6) { var d = (B.x - P.x) / (P.w / 2); var sp = B.sp; B.vx = sp * d * 0.9; B.vy = -Math.sqrt(Math.max(sp * sp - B.vx * B.vx, 8000)); B.y = 452; }
        bricks.forEach(function (b) { if (b.on && B.x > b.x - 5 && B.x < b.x + b.w + 5 && B.y > b.y - 5 && B.y < b.y + b.h + 5) { b.on = 0; var ox = Math.min(B.x - b.x, b.x + b.w - B.x), oy = Math.min(B.y - b.y, b.y + b.h - B.y); if (ox < oy) B.vx *= -1; else B.vy *= -1; a.score(a.st.score + 10); B.sp = Math.min(520, B.sp + 4); } });
        if (!bricks.some(function (b) { return b.on; })) { a.score(a.st.score + 100); bricks.forEach(function (b) { b.on = 1; }); launched = 0; B.sp += 40; }
        if (B.y > 490) { lives--; a.info('❤ ' + lives); launched = 0; if (lives <= 0) a.over(); }
      },
      draw: function (a) { var c = a.ctx; a.cv.dataset.bx = B.x; a.cv.dataset.l = launched; c.fillStyle = '#0b0b10'; c.fillRect(0, 0, 360, 480); bricks.forEach(function (b) { if (b.on) rr(c, b.x, b.y, b.w, b.h, 4, b.col); }); rr(c, P.x - P.w / 2, 466, P.w, 10, 5, '#fff'); c.fillStyle = '#fff'; c.beginPath(); c.arc(B.x, B.y, 6, 0, 7); c.fill(); if (!launched && !a.st.over) txt(c, 'اضغط للإطلاق', 180, 300, 18, '#aaa'); }
    });
    function launch() { if (!launched) { launched = 1; B.vx = 120; B.vy = -Math.sqrt(B.sp * B.sp - 14400); } }
  }

  /* ---------- 2D: Flappy (design from user-supplied file, own code) ---------- */
  function flappy() {
    var VH = 640, W = 360, GROUND = 96, GRAV = 1500, FLAP = -430, SPEED = 165, PIPE_W = 68, GAP = 158, SPACING = 225, R = 15;
    var state, bird, pipes, score, bestS = +localStorage.getItem('flappy.best') || 0, newBest, gX, cX, hX, flapA, overAt, paused, tm;
    function reset() { bird = { x: 100, y: VH * .42, vy: 0, rot: 0 }; pipes = []; score = 0; newBest = false; state = 'ready'; paused = false; }
    function spawn(x) { var mn = 70, mx = VH - GROUND - GAP - 70; pipes.push({ x: x, top: mn + Math.random() * (mx - mn), passed: false }); }
    function flap() { if (paused) { paused = false; return; } if (state === 'ready') { state = 'play'; pipes = []; spawn(W + 60); } if (state === 'play') { bird.vy = FLAP; flapA = 1; } else if (state === 'over' && Date.now() - overAt > 700) reset(); }
    function die() { if (state !== 'play') return; state = 'over'; overAt = Date.now(); try { navigator.vibrate && navigator.vibrate([0, 60, 40, 120]); } catch (e) { } if (score > bestS) { bestS = score; newBest = true; try { localStorage.setItem('flappy.best', bestS); } catch (e) { } } }
    function cloud(c, x, y, s) { c.beginPath(); c.arc(x, y, 18 * s, 0, 7); c.arc(x + 20 * s, y - 10 * s, 22 * s, 0, 7); c.arc(x + 44 * s, y, 18 * s, 0, 7); c.rect(x, y, 44 * s, 18 * s); c.fill(); }
    function pipe(c, x, y, hh, top) { var g = c.createLinearGradient(x, 0, x + PIPE_W, 0); g.addColorStop(0, '#5AA329'); g.addColorStop(.35, '#9BE15D'); g.addColorStop(1, '#4A8C1F'); c.fillStyle = g; c.fillRect(x, y, PIPE_W, hh); c.strokeStyle = '#2F5E12'; c.lineWidth = 2; c.strokeRect(x + 1, y, PIPE_W - 2, hh); var cy = top ? y + hh - 28 : y; c.fillRect(x - 5, cy, PIPE_W + 10, 28); c.strokeRect(x - 4, cy + 1, PIPE_W + 8, 26); }
    function otext(c, s, x, y, size, fill, al) { c.font = '800 ' + size + 'px system-ui,sans-serif'; c.textAlign = al || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = size / 6; c.strokeStyle = '#543847'; c.strokeText(s, x, y); c.fillStyle = fill || '#fff'; c.fillText(s, x, y); }
    function rrp(c, x, y, w, hh, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + hh, r); c.arcTo(x + w, y + hh, x, y + hh, r); c.arcTo(x, y + hh, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    function medal() { return score >= 40 ? ['بلاتينية', '#E5E4E2'] : score >= 30 ? ['ذهبية', '#F5C542'] : score >= 20 ? ['فضية', '#C0C7CF'] : score >= 10 ? ['برونزية', '#CD7F32'] : null; }
    arena('flappy', 'فلابي بيرد', 360, 640, {
      hint: 'المس الشاشة أو مسافة للقفز. بتتحول لليل كل 25 نقطة. P للإيقاف المؤقت.',
      init: function () { reset(); gX = 0; cX = 0; hX = 0; flapA = 0; overAt = 0; tm = 0; },
      pointerdown: flap, key: function (k) { if (k === ' ' || k === 'ArrowUp' || k === 'Enter') flap(); if (k === 'p' || k === 'P') { if (state === 'play') paused = !paused; } },
      step: function (a, dt) {
        if (paused) return; tm += dt; var sc = state === 'over' ? 0 : SPEED * dt; gX = (gX - sc) % 24; hX = (hX - sc * .4) % 240; cX = (cX - sc * .15) % 300; flapA = Math.max(0, flapA - dt * 4);
        if (state === 'ready') { bird.y = VH * .42 + Math.sin(tm * 3.3) * 8; bird.rot = 0; return; }
        bird.vy = Math.min(bird.vy + GRAV * dt, 900); bird.y += bird.vy * dt; bird.rot += (Math.max(-.45, Math.min(1.4, bird.vy / 600)) - bird.rot) * Math.min(1, dt * 10);
        var fl = VH - GROUND - R; if (bird.y > fl) { bird.y = fl; bird.vy = 0; die(); } if (bird.y < -40) { bird.y = -40; bird.vy = 0; }
        if (state !== 'play') return;
        pipes.forEach(function (p) { p.x -= sc; if (!p.passed && p.x + PIPE_W < bird.x) { p.passed = true; score++; try { navigator.vibrate && navigator.vibrate(8); } catch (e) { } }
          var r = R - 2;[[p.x, -1000, PIPE_W, p.top + 1000], [p.x, p.top + GAP, PIPE_W, VH]].forEach(function (q) { var cx = Math.max(q[0], Math.min(bird.x, q[0] + q[2])), cy = Math.max(q[1], Math.min(bird.y, q[1] + q[3])); if ((bird.x - cx) * (bird.x - cx) + (bird.y - cy) * (bird.y - cy) < r * r) die(); }); });
        if (pipes.length && pipes[0].x < -PIPE_W - 10) pipes.shift(); var lp = pipes[pipes.length - 1]; if (!lp || lp.x < W - SPACING) spawn((lp ? lp.x : W) + SPACING);
      },
      draw: function (a) {
        var c = a.ctx; c.setTransform(1, 0, 0, 1, 0, 0); var night = Math.floor(score / 25) % 2 === 1;
        var g = c.createLinearGradient(0, 0, 0, VH); if (night) { g.addColorStop(0, '#0f172a'); g.addColorStop(.75, '#334155'); } else { g.addColorStop(0, '#4EC0CA'); g.addColorStop(.75, '#A7E3E8'); } c.fillStyle = g; c.fillRect(0, 0, W, VH);
        if (night) { c.fillStyle = '#fff'; for (var s = 0; s < 40; s++) c.fillRect((s * 83) % W, (s * 47) % 300, 2, 2); c.fillStyle = '#fef3c7'; c.beginPath(); c.arc(290, 90, 22, 0, 7); c.fill(); }
        c.fillStyle = night ? 'rgba(148,163,184,.5)' : 'rgba(255,255,255,.9)'; for (var x = cX - 300; x < W + 300; x += 300) { cloud(c, x + 30, 120, 1); cloud(c, x + 180, 200, .7); }
        var base = VH - GROUND; c.fillStyle = night ? '#1f6f4a' : '#86D99A'; for (x = hX - 240; x < W + 240; x += 240) { c.beginPath(); c.ellipse(x + 60, base, 110, 60, 0, Math.PI, 0); c.ellipse(x + 190, base, 80, 42, 0, Math.PI, 0); c.fill(); }
        c.fillStyle = night ? '#475569' : '#B9E5C9'; for (x = hX - 240; x < W + 240; x += 240) [[0, 40, 14], [18, 62, 12], [34, 30, 16], [54, 74, 14], [72, 46, 12], [88, 58, 18], [110, 36, 14], [128, 66, 12], [144, 44, 16], [164, 52, 14], [182, 34, 12], [198, 60, 16], [218, 40, 14]].forEach(function (d) { c.fillRect(x + d[0], base - 30 - d[1], d[2], d[1] + 30); });
        c.fillStyle = night ? '#166534' : '#73C987'; for (x = ((hX * 1.6) % 120) - 120; x < W + 120; x += 60) { c.beginPath(); c.arc(x, base, 26, Math.PI, 0); c.fill(); }
        pipes.forEach(function (p) { pipe(c, p.x, -10, p.top + 10, true); pipe(c, p.x, p.top + GAP, VH - GROUND - p.top - GAP, false); });
        var y = VH - GROUND; c.fillStyle = '#DED895'; c.fillRect(0, y, W, GROUND); c.fillStyle = '#73BF2E'; c.fillRect(0, y, W, 16); c.fillStyle = '#5DA024'; for (x = gX - 24; x < W + 24; x += 24) { c.beginPath(); c.moveTo(x, y + 16); c.lineTo(x + 12, y + 16); c.lineTo(x + 20, y); c.lineTo(x + 8, y); c.fill(); } c.fillStyle = '#543847'; c.fillRect(0, y - 2, W, 3); c.fillStyle = '#CBC27A'; c.fillRect(0, y + 16, W, 4);
        c.save(); c.translate(bird.x, bird.y); c.rotate(bird.rot); c.fillStyle = '#F8D33A'; c.strokeStyle = '#543847'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(0, 0, 19, 15, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#FBE9A0'; c.beginPath(); c.ellipse(-2, 5, 12, 7, 0, 0, 7); c.fill();
        var wy = state === 'play' ? Math.sin(tm * 20) * 4 * (.4 + flapA) : Math.sin(tm * 8) * 3; c.fillStyle = '#FFF4C2'; c.beginPath(); c.ellipse(-9, wy, 9, 6, -.3, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(8, -6, 6.5, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#111'; c.beginPath(); c.arc(10, -6, 2.6, 0, 7); c.fill(); c.fillStyle = '#F2672E'; c.beginPath(); c.moveTo(12, 1); c.lineTo(26, 3); c.lineTo(12, 9); c.closePath(); c.fill(); c.stroke(); c.restore();
        a.score(score); var cx = W / 2; var np = pipes.filter(function (q) { return q.x + PIPE_W > bird.x - 20; })[0]; a.cv.dataset.s = state; a.cv.dataset.y = bird.y; a.cv.dataset.vy = bird.vy; a.cv.dataset.gy = np ? np.top + GAP / 2 : ''; a.cv.dataset.px = np ? np.x : '';
        if (state === 'play') otext(c, String(score), cx, 80, 52);
        if (state === 'ready') { otext(c, 'فلابي بيرد', cx, 150, 44, '#FDE047'); otext(c, 'المس للقفز', cx, VH * .58, 18); otext(c, 'الأفضل: ' + bestS, cx, VH * .58 + 34, 18); }
        if (state === 'over') {
          otext(c, 'انتهت اللعبة', cx, 150, 44, '#F97316'); var bw = 280, bx = cx - bw / 2, by = 200; c.fillStyle = '#DED895'; c.strokeStyle = '#543847'; c.lineWidth = 3; rrp(c, bx, by, bw, 150, 14); c.fill(); c.stroke();
          var m = medal(); c.fillStyle = '#D7A64A'; c.font = '800 14px system-ui'; c.textAlign = 'center'; c.fillText('الميدالية', bx + 62, by + 28); c.beginPath(); c.arc(bx + 62, by + 82, 34, 0, 7); c.fillStyle = m ? m[1] : '#CBC27A'; c.fill(); c.stroke();
          if (m) { c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.arc(bx + 52, by + 70, 9, 0, 7); c.fill(); c.fillStyle = '#543847'; c.font = '800 12px system-ui'; c.fillText(m[0], bx + 62, by + 132); } else { c.fillStyle = '#9C9455'; c.font = '700 11px system-ui'; c.fillText('10 للبرونزية', bx + 62, by + 132); }
          c.fillStyle = '#D7A64A'; c.font = '800 14px system-ui'; c.textAlign = 'right'; c.fillText('النتيجة', bx + bw - 20, by + 28); c.fillText('الأفضل', bx + bw - 20, by + 86); otext(c, String(score), bx + bw - 20, by + 56, 30, '#fff', 'right'); otext(c, String(bestS), bx + bw - 20, by + 114, 30, '#fff', 'right');
          if (newBest) { c.fillStyle = '#EF4444'; rrp(c, bx + bw - 120, by + 76, 44, 20, 6); c.fill(); c.fillStyle = '#fff'; c.font = '800 11px system-ui'; c.textAlign = 'center'; c.fillText('جديد', bx + bw - 98, by + 86); }
          if (Date.now() - overAt > 700) otext(c, 'المس للعب مرة أخرى', cx, by + 190, 20);
        }
        if (paused) { c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, 0, W, VH); otext(c, 'متوقف مؤقتًا', cx, VH * .4, 44); otext(c, 'المس للمتابعة', cx, VH * .4 + 50, 20); }
      }
    });
  }

  /* ---------- 2D: Runner ---------- */
  function runner() {
    var y, vy, obs, t, sp, d;
    arena('runner', 'العدّاء', 480, 240, {
      hint: 'اضغط أو مسافة أو سهم لفوق عشان تنط من الحواجز.',
      init: function () { y = 0; vy = 0; obs = []; t = 0; sp = 220; d = 0; },
      pointerdown: jump, key: function (k) { if (k === ' ' || k === 'ArrowUp') jump(); },
      step: function (a, dt) {
        vy -= 1700 * dt; y += vy * dt; if (y <= 0) { y = 0; vy = 0; } sp += 5 * dt; d += sp * dt; a.score(Math.floor(d / 10)); t -= dt;
        if (t <= 0) { var w = 16 + Math.random() * 20; obs.push({ x: 500, w: w, h: 26 + Math.random() * 28 }); t = 0.7 + Math.random() * 0.9 + 80 / sp; }
        obs.forEach(function (o) { o.x -= sp * dt; if (o.x < 70 && o.x + o.w > 40 && y < o.h - 4) a.over(); }); obs = obs.filter(function (o) { return o.x > -50; });
      },
      draw: function (a) { var c = a.ctx; c.fillStyle = '#f5f5f4'; c.fillRect(0, 0, 480, 240); c.fillStyle = '#444'; c.fillRect(0, 200, 480, 3); obs.forEach(function (o) { c.fillStyle = '#15803d'; c.fillRect(o.x, 200 - o.h, o.w, o.h); }); rr(c, 40, 200 - 30 - y, 28, 30, 5, '#111'); c.fillStyle = '#fff'; c.fillRect(58, 200 - 24 - y, 5, 5); }
    });
    function jump() { if (y <= 0.1) vy = 620; }
  }

  /* ---------- 2D: Tetris ---------- */
  function tetris() {
    var S = { I: [[1, 1, 1, 1]], O: [[1, 1], [1, 1]], T: [[0, 1, 0], [1, 1, 1]], S: [[0, 1, 1], [1, 1, 0]], Z: [[1, 1, 0], [0, 1, 1]], J: [[1, 0, 0], [1, 1, 1]], L: [[0, 0, 1], [1, 1, 1]] };
    var COL = { I: '#06b6d4', O: '#eab308', T: '#a855f7', S: '#22c55e', Z: '#ef4444', J: '#3b82f6', L: '#f97316' }, names = Object.keys(S);
    var grid, cur, nxt, acc, lines, apiR;
    function bag() { return names[Math.floor(Math.random() * 7)]; }
    function mk(n) { return { n: n, s: S[n].map(function (r) { return r.slice(); }), x: 3, y: 0 }; }
    function hit(p, dx, dy, s) { s = s || p.s; for (var r = 0; r < s.length; r++) for (var c = 0; c < s[r].length; c++) if (s[r][c]) { var X = p.x + c + dx, Y = p.y + r + dy; if (X < 0 || X > 9 || Y > 19 || (Y >= 0 && grid[Y][X])) return true; } return false; }
    function spawn(a) { cur = mk(nxt); nxt = bag(); if (hit(cur, 0, 0)) a.over(); }
    function lock(a) { cur.s.forEach(function (row, r) { row.forEach(function (v, c) { if (v && cur.y + r >= 0) grid[cur.y + r][cur.x + c] = COL[cur.n]; }); }); var n = 0; for (var r = 19; r >= 0; r--) if (grid[r].every(Boolean)) { grid.splice(r, 1); grid.unshift(Array(10).fill(0)); n++; r++; } if (n) { lines += n; a.score(a.st.score + [0, 100, 300, 500, 800][n]); } a.info('خطوط ' + lines); spawn(a); }
    function move(dx) { if (cur && !hit(cur, dx, 0)) cur.x += dx; }
    function rot() { var s = cur.s, n = s[0].map(function (_, i) { return s.map(function (r) { return r[i]; }).reverse(); }); [0, -1, 1, -2, 2].some(function (k) { if (!hit(cur, k, 0, n)) { cur.s = n; cur.x += k; return true; } }); }
    function down() { if (!hit(cur, 0, 1)) { cur.y++; return 1; } lock(apiR); return 0; }
    function drop() { while (down()); }
    var tx, ty, tt;
    arena('tetris', 'تتريس', 240, 480, {
      hint: 'الأزرار تحت: يمين/شمال/لف/نزّل/إسقاط. أو اسحب على الشاشة، واضغط للف.',
      init: function (a) { apiR = a; grid = []; for (var i = 0; i < 20; i++) grid.push(Array(10).fill(0)); lines = 0; acc = 0; nxt = bag(); spawn(a); a.info('خطوط 0'); },
      pointerdown: function (p) { tx = p.x; ty = p.y; tt = Date.now(); },
      pointermove: function (p, a, e) { if (tx == null || e.buttons === 0) return; if (p.x - tx > 24) { move(1); tx = p.x; tt = 0; } else if (tx - p.x > 24) { move(-1); tx = p.x; tt = 0; } if (p.y - ty > 30) { down(); ty = p.y; tt = 0; } },
      pointerup: function (p) { if (tt && Date.now() - tt < 250) rot(); tx = null; },
      key: function (k) { if (apiR.st.over) return; if (k === 'ArrowLeft') move(-1); if (k === 'ArrowRight') move(1); if (k === 'ArrowUp') rot(); if (k === 'ArrowDown') down(); if (k === ' ') drop(); },
      step: function (a, dt) { acc += dt; var iv = Math.max(0.08, 0.7 - lines * 0.025); if (acc > iv) { acc = 0; down(); } },
      draw: function (a) { var c = a.ctx; c.fillStyle = '#0b0b10'; c.fillRect(0, 0, 240, 480); c.strokeStyle = '#1c1c26'; for (var i = 0; i <= 10; i++) { c.beginPath(); c.moveTo(i * 24, 0); c.lineTo(i * 24, 480); c.stroke(); } for (i = 0; i <= 20; i++) { c.beginPath(); c.moveTo(0, i * 24); c.lineTo(240, i * 24); c.stroke(); } grid.forEach(function (row, r) { row.forEach(function (v, cc) { if (v) rr(c, cc * 24 + 1, r * 24 + 1, 22, 22, 4, v); }); }); if (cur) cur.s.forEach(function (row, r) { row.forEach(function (v, cc) { if (v) rr(c, (cur.x + cc) * 24 + 1, (cur.y + r) * 24 + 1, 22, 22, 4, COL[cur.n]); }); }); }
    }, [['◀', function () { move(-1); }], ['⟳', function () { rot(); }], ['▶', function () { move(1); }], ['▼', function () { down(); }], ['⤓', function () { drop(); }]]);
  }

  /* ---------- 2D: Space shooter ---------- */
  function shooter() {
    var sx, bullets, en, parts, t, ft, lives, lvl;
    arena('shooter', 'مدفع الفضاء', 360, 520, {
      hint: 'اسحب صوباعك يمين وشمال عشان تحرك المركبة. النار أوتوماتيك.',
      init: function (a) { sx = 180; bullets = []; en = []; parts = []; t = 0; ft = 0; lives = 3; lvl = 1; a.info('❤ 3'); },
      pointerdown: function (p) { sx = p.x; }, pointermove: function (p, a, e) { if (e.buttons || e.pointerType === 'touch') sx = Math.max(18, Math.min(342, p.x)); },
      step: function (a, dt) {
        if (a.keys.ArrowLeft) sx = Math.max(18, sx - 320 * dt); if (a.keys.ArrowRight) sx = Math.min(342, sx + 320 * dt);
        ft -= dt; if (ft <= 0) { bullets.push({ x: sx, y: 470 }); ft = 0.22; }
        t -= dt; lvl = 1 + Math.floor(a.st.score / 200); if (t <= 0) { en.push({ x: 20 + Math.random() * 320, y: -20, hp: 1 + (lvl > 3 && Math.random() < .3 ? 1 : 0), vy: 60 + lvl * 12 + Math.random() * 40, ph: Math.random() * 6 }); t = Math.max(0.35, 1.1 - lvl * 0.07); }
        bullets.forEach(function (b) { b.y -= 520 * dt; }); bullets = bullets.filter(function (b) { return b.y > -10; });
        en.forEach(function (e) { e.y += e.vy * dt; e.x += Math.sin(e.y / 40 + e.ph) * 40 * dt; bullets.forEach(function (b) { if (b.y >= 0 && Math.abs(b.x - e.x) < 18 && Math.abs(b.y - e.y) < 18) { b.y = -99; e.hp--; if (e.hp <= 0) { e.dead = 1; a.score(a.st.score + 10); for (var i = 0; i < 8; i++) parts.push({ x: e.x, y: e.y, vx: (Math.random() - .5) * 200, vy: (Math.random() - .5) * 200, l: 0.5 }); } } }); if (!e.dead && e.y > 440 && Math.abs(e.x - sx) < 24) { e.dead = 1; lives--; a.info('❤ ' + lives); if (lives <= 0) a.over(); } if (e.y > 540 && !e.dead) { e.dead = 1; lives--; a.info('❤ ' + lives); if (lives <= 0) a.over(); } });
        en = en.filter(function (e) { return !e.dead; }); parts.forEach(function (p) { p.x += p.vx * dt; p.y += p.vy * dt; p.l -= dt; }); parts = parts.filter(function (p) { return p.l > 0; });
      },
      draw: function (a) { var c = a.ctx; c.fillStyle = '#05050a'; c.fillRect(0, 0, 360, 520); c.fillStyle = '#334'; for (var i = 0; i < 30; i++) c.fillRect((i * 97) % 360, (i * 53 + Date.now() / 20 * (1 + i % 3)) % 520, 2, 2); bullets.forEach(function (b) { c.fillStyle = '#facc15'; c.fillRect(b.x - 2, b.y - 8, 4, 12); }); en.forEach(function (e) { c.fillStyle = e.hp > 1 ? '#a855f7' : '#ef4444'; c.beginPath(); c.moveTo(e.x - 16, e.y - 12); c.lineTo(e.x + 16, e.y - 12); c.lineTo(e.x, e.y + 16); c.closePath(); c.fill(); }); parts.forEach(function (p) { c.fillStyle = '#fb923c'; c.fillRect(p.x, p.y, 3, 3); }); c.fillStyle = '#38bdf8'; c.beginPath(); c.moveTo(sx, 450); c.lineTo(sx + 18, 492); c.lineTo(sx, 482); c.lineTo(sx - 18, 492); c.closePath(); c.fill(); }
    });
  }

  /* ---------- Board: Reversi ---------- */
  function reversi() {
    var b, turn, ended, lock, body = h('div', { class: 'gx-wrap' }), gridEl, info = h('div', { class: 'gx-hud' });
    var D = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
    var WT = [[100, -20, 10, 5, 5, 10, -20, 100], [-20, -50, -2, -2, -2, -2, -50, -20], [10, -2, 1, 1, 1, 1, -2, 10], [5, -2, 1, 0, 0, 1, -2, 5], [5, -2, 1, 0, 0, 1, -2, 5], [10, -2, 1, 1, 1, 1, -2, 10], [-20, -50, -2, -2, -2, -2, -50, -20], [100, -20, 10, 5, 5, 10, -20, 100]];
    function flips(bd, r, c, p) { if (bd[r][c]) return []; var out = []; D.forEach(function (d) { var rr_ = r + d[0], cc = c + d[1], t = []; while (rr_ >= 0 && rr_ < 8 && cc >= 0 && cc < 8 && bd[rr_][cc] === -p) { t.push([rr_, cc]); rr_ += d[0]; cc += d[1]; } if (t.length && rr_ >= 0 && rr_ < 8 && cc >= 0 && cc < 8 && bd[rr_][cc] === p) out = out.concat(t); }); return out; }
    function moves(bd, p) { var o = []; for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) { var f = flips(bd, r, c, p); if (f.length) o.push([r, c, f]); } return o; }
    function count(p) { var n = 0; b.forEach(function (r) { r.forEach(function (v) { if (v === p) n++; }); }); return n; }
    function reset() { b = []; for (var i = 0; i < 8; i++) b.push(Array(8).fill(0)); b[3][3] = b[4][4] = -1; b[3][4] = b[4][3] = 1; turn = 1; ended = 0; lock = 0; render(); }
    function apply(r, c, f, p) { b[r][c] = p; f.forEach(function (x) { b[x[0]][x[1]] = p; }); }
    function after() {
      var next = -turn; if (moves(b, next).length) turn = next; else if (!moves(b, turn).length) ended = 1;
      render();
      if (!ended && turn === -1) { lock = 1; setTimeout(ai, 550); } else lock = 0;
    }
    function ai() {
      var ms = moves(b, -1); if (!ms.length) { lock = 0; return; }
      ms.sort(function (x, y) { return (WT[y[0]][y[1]] + y[2].length) - (WT[x[0]][x[1]] + x[2].length); });
      var pick = Math.random() < .15 && ms.length > 1 ? ms[1] : ms[0]; apply(pick[0], pick[1], pick[2], -1); after();
    }
    function render() {
      var mv = turn === 1 && !ended ? moves(b, 1) : [];
      var me = count(1), cp = count(-1);
      info.textContent = ''; info.appendChild(h('span', null, 'إنت (أسود): ' + me)); info.appendChild(h('span', null, ended ? (me > cp ? 'كسبت!' : me < cp ? 'الكمبيوتر كسب' : 'تعادل') : (turn === 1 ? 'دورك' : 'الكمبيوتر بيفكر…'))); info.appendChild(h('span', null, 'الكمبيوتر (أبيض): ' + cp));
      gridEl.textContent = '';
      for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) {
        (function (r, c) {
          var can = mv.some(function (x) { return x[0] === r && x[1] === c; });
          var cell = h('button', { type: 'button', style: 'border-radius:0;aspect-ratio:1;background:#15803d;border:1px solid #166534;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer', onclick: function () { if (lock || ended || turn !== 1) return; var f = flips(b, r, c, 1); if (!f.length) return; apply(r, c, f, 1); after(); } });
          if (b[r][c]) cell.appendChild(h('span', { style: 'width:78%;height:78%;border-radius:50%;background:' + (b[r][c] === 1 ? '#111' : '#f5f5f5') + ';box-shadow:0 2px 3px rgba(0,0,0,.5)' }));
          else if (can) cell.appendChild(h('span', { style: 'width:22%;height:22%;border-radius:50%;background:rgba(255,255,255,.45)' }));
          gridEl.appendChild(cell);
        })(r, c);
      }
    }
    gridEl = h('div', { style: 'display:grid;grid-template-columns:repeat(8,1fr);width:100%;max-width:420px;direction:ltr;border:3px solid #14532d;border-radius:10px;overflow:hidden' });
    body.appendChild(info); body.appendChild(gridEl);
    body.appendChild(h('div', { class: 'gx-msg' }, 'اقلب قطع الكمبيوتر بإنك تحاصرها بين قطعتين من لونك. النقط البيضا بتوريك الأماكن المتاحة.'));
    body.appendChild(MX.btn('ابدأ من جديد', reset));
    MX.modal('ريفيرسي (أوثيلو)', body); reset();
  }

  /* ---------- Board: Checkers (Dama) ---------- */
  function checkers() {
    var b, turn, sel, mustFrom, ended, lock, body = h('div', { class: 'gx-wrap' }), gridEl, info = h('div', { class: 'gx-hud' });
    function reset() { b = []; for (var r = 0; r < 8; r++) { b.push(Array(8).fill(0)); for (var c = 0; c < 8; c++) if ((r + c) % 2 === 1) { if (r < 3) b[r][c] = -1; else if (r > 4) b[r][c] = 1; } } turn = 1; sel = null; mustFrom = null; ended = 0; lock = 0; render(); }
    function dirs(v) { var k = Math.abs(v) === 2 ? [-1, 1] : (v > 0 ? [-1] : [1]); return k; }
    function movesOf(bd, r, c) {
      var v = bd[r][c], out = [], caps = []; if (!v) return { m: [], c: [] }; var p = v > 0 ? 1 : -1;
      dirs(v).forEach(function (dr) { [-1, 1].forEach(function (dc) { var r1 = r + dr, c1 = c + dc; if (r1 < 0 || r1 > 7 || c1 < 0 || c1 > 7) return; if (!bd[r1][c1]) out.push([r1, c1]); else if (bd[r1][c1] * p < 0) { var r2 = r1 + dr, c2 = c1 + dc; if (r2 >= 0 && r2 < 8 && c2 >= 0 && c2 < 8 && !bd[r2][c2]) caps.push([r2, c2, r1, c1]); } }); });
      return { m: out, c: caps };
    }
    function allMoves(bd, p, only) {
      var res = [], anyCap = false;
      for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) if (bd[r][c] * p > 0 && (!only || (only[0] === r && only[1] === c))) { var mm = movesOf(bd, r, c); mm.c.forEach(function (x) { res.push({ f: [r, c], t: [x[0], x[1]], cap: [x[2], x[3]] }); anyCap = true; }); if (!only) mm.m.forEach(function (x) { res.push({ f: [r, c], t: x, cap: null }); }); }
      return anyCap ? res.filter(function (x) { return x.cap; }) : res;
    }
    function doMove(mv, p) {
      var v = b[mv.f[0]][mv.f[1]]; b[mv.f[0]][mv.f[1]] = 0; if (mv.cap) b[mv.cap[0]][mv.cap[1]] = 0;
      var king = (p === 1 && mv.t[0] === 0) || (p === -1 && mv.t[0] === 7); b[mv.t[0]][mv.t[1]] = king ? 2 * p : v;
      if (mv.cap && !king) { var more = allMoves(b, p, mv.t).filter(function (x) { return x.cap; }); if (more.length) { mustFrom = mv.t; return true; } }
      mustFrom = null; return false;
    }
    function endTurn() {
      turn = -turn; sel = null; if (!allMoves(b, turn).length) { ended = 1; } render();
      if (!ended && turn === -1) { lock = 1; setTimeout(ai, 600); } else lock = 0;
    }
    function ai() {
      var ms = allMoves(b, -1, mustFrom); if (!ms.length) { ended = 1; lock = 0; render(); return; }
      function sc(m) { var s = Math.random(); if (m.cap) s += 10; if (m.t[0] === 7) s += 3; s += m.t[0] * .1; var ahead = [m.t[0] + 1, m.t[1] - 1], dg = false; if (m.t[0] > 0 && m.t[0] < 7 && m.t[1] > 0 && m.t[1] < 7) { var a1 = b[m.t[0] - 1][m.t[1] - 1], a2 = b[m.t[0] - 1][m.t[1] + 1]; if ((a1 > 0 && !b[m.t[0] + 1][m.t[1] + 1]) || (a2 > 0 && !b[m.t[0] + 1][m.t[1] - 1])) s -= 4; } return s; }
      ms.sort(function (x, y) { return sc(y) - sc(x); }); var m = ms[0];
      var cont = doMove(m, -1); render(); if (cont) { setTimeout(ai, 450); } else endTurn();
    }
    function click(r, c) {
      if (lock || ended || turn !== 1) return;
      var ms = allMoves(b, 1, mustFrom);
      if (sel) { var mv = ms.filter(function (x) { return x.f[0] === sel[0] && x.f[1] === sel[1] && x.t[0] === r && x.t[1] === c; })[0]; if (mv) { var cont = doMove(mv, 1); if (cont) { sel = mustFrom; render(); } else endTurn(); return; } }
      if (ms.some(function (x) { return x.f[0] === r && x.f[1] === c; })) { sel = [r, c]; render(); } else { sel = null; render(); }
    }
    function render() {
      var n1 = 0, n2 = 0; b.forEach(function (r) { r.forEach(function (v) { if (v > 0) n1++; if (v < 0) n2++; }); });
      info.textContent = ''; info.appendChild(h('span', null, 'إنت (أبيض): ' + n1)); info.appendChild(h('span', null, ended ? (turn === -1 ? 'كسبت!' : 'الكمبيوتر كسب') : (turn === 1 ? (mustFrom ? 'كمّل الأكل' : 'دورك') : 'الكمبيوتر بيفكر…'))); info.appendChild(h('span', null, 'الكمبيوتر (أسود): ' + n2));
      var ms = turn === 1 && !ended ? allMoves(b, 1, mustFrom) : [];
      gridEl.textContent = '';
      for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) (function (r, c) {
        var dark = (r + c) % 2 === 1, isSel = sel && sel[0] === r && sel[1] === c, tgt = sel && ms.some(function (x) { return x.f[0] === sel[0] && x.f[1] === sel[1] && x.t[0] === r && x.t[1] === c; }), can = !sel && ms.some(function (x) { return x.f[0] === r && x.f[1] === c; });
        var cell = h('button', { type: 'button', style: 'border-radius:0;aspect-ratio:1;border:0;padding:0;display:flex;align-items:center;justify-content:center;background:' + (dark ? '#92400e' : '#fde68a') + ';outline:' + (isSel ? '3px solid #38bdf8' : tgt ? '3px solid #22c55e' : 'none') + ';outline-offset:-3px', onclick: function () { click(r, c); } });
        var v = b[r][c];
        if (v) { var pc = h('span', { style: 'width:76%;height:76%;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;color:#facc15;box-shadow:0 2px 3px rgba(0,0,0,.5);background:' + (v > 0 ? '#f5f5f5' : '#171717') + (can ? ';border:3px solid #22c55e' : '') }, Math.abs(v) === 2 ? '★' : ''); cell.appendChild(pc); }
        gridEl.appendChild(cell);
      })(r, c);
    }
    gridEl = h('div', { style: 'display:grid;grid-template-columns:repeat(8,1fr);width:100%;max-width:420px;direction:ltr;border:3px solid #451a03;border-radius:10px;overflow:hidden' });
    body.appendChild(info); body.appendChild(gridEl);
    body.appendChild(h('div', { class: 'gx-msg' }, 'اللعبة زي الداما: الأكل إجباري، والوصول لآخر الصف بيعمل ملك ★. اختار قطعة (إطار أخضر) وبعدين المربع.'));
    body.appendChild(MX.btn('ابدأ من جديد', reset));
    MX.modal('داما (Checkers)', body); reset();
  }

  /* ---------- 3D (three.js, loaded on demand) ---------- */
  var THREE_URLS = ['https://cdn.jsdelivr.net/npm/three@0.152.2/build/three.min.js', 'https://unpkg.com/three@0.152.2/build/three.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r152/three.min.js'];
  function loadThree(cb, fail) {
    if (window.THREE) return cb();
    var i = 0;
    (function next() { if (i >= THREE_URLS.length) return fail(); var s = document.createElement('script'); s.src = THREE_URLS[i++]; s.onload = function () { window.THREE ? cb() : next(); }; s.onerror = next; document.head.appendChild(s); })();
  }
  function arena3(id, title, hint, G, pad) {
    var dead = false, raf = 0, keys = {};
    var cv = h('canvas', { class: 'gx-cv', style: 'aspect-ratio:3/4;height:auto' });
    var sc = h('span', null, '0'), bs = h('span', null, 'الأفضل ' + getBest(id)), extra = h('span', null, '');
    var box = h('div', { class: 'gx-box' }, cv);
    var wrap = h('div', { class: 'gx-wrap' }, h('div', { class: 'gx-hud' }, sc, extra, bs), box);
    var st = { score: 0, over: false }, ctx3;
    var api = { cv: cv, st: st, keys: keys, score: function (s) { st.score = s; sc.textContent = s; }, info: function (t) { extra.textContent = t; },
      over: function () { if (st.over) return; st.over = true; var b = best(id, st.score); bs.textContent = 'الأفضل ' + b; var o = h('div', { class: 'gx-go' }, h('div', null, 'خلصت اللعبة'), h('div', null, 'النتيجة: ' + st.score), MX.btn('العب تاني', function () { o.remove(); st.over = false; api.score(0); G.init(api); })); box.appendChild(o); } };
    function onkd(e) { keys[e.key] = 1; if ([' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].indexOf(e.key) > -1) e.preventDefault(); if (G.key) G.key(e.key, api); }
    function onku(e) { delete keys[e.key]; }
    ['pointerdown', 'pointermove', 'pointerup'].forEach(function (n) { cv.addEventListener(n, function (e) { if (n !== 'pointermove') e.preventDefault(); var r = cv.getBoundingClientRect(); if (G[n]) G[n]({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }, api, e); }); });
    if (pad) wrap.appendChild(h('div', { class: 'gx-pad' }, pad.map(function (p) { var b = h('button', { type: 'button' }, p[0]); var on = function (e) { e.preventDefault(); p[1](api, true); }, off = function (e) { e.preventDefault(); if (p[2]) p[2](api); }; b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); return b; })));
    wrap.appendChild(h('div', { class: 'gx-msg' }, hint));
    var loadMsg = h('div', { class: 'gx-go' }, 'بحمّل المحرك ثلاثي الأبعاد…'); box.appendChild(loadMsg);
    MX.modal(title, wrap, { onclose: function () { dead = true; cancelAnimationFrame(raf); document.removeEventListener('keydown', onkd); document.removeEventListener('keyup', onku); try { if (api.renderer) { api.renderer.dispose(); api.renderer.forceContextLoss && api.renderer.forceContextLoss(); } } catch (e) {} } });
    loadThree(function () {
      if (dead) return;
      var T = window.THREE, rd;
      try { rd = new T.WebGLRenderer({ canvas: cv, antialias: true }); } catch (e) { loadMsg.textContent = 'جهازك مش بيدعم WebGL، اللعبة دي محتاجاه.'; return; }
      var w = cv.clientWidth || 360, hh = cv.clientHeight || 480; rd.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); rd.setSize(w, hh, false);
      api.renderer = rd; api.T = T; api.aspect = w / hh; loadMsg.remove();
      document.addEventListener('keydown', onkd); document.addEventListener('keyup', onku);
      G.init(api); var last = 0;
      (function loop(t) { if (dead) return; raf = requestAnimationFrame(loop); var dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t; if (!st.over) G.step(api, dt); G.draw(api); })(0);
    }, function () { loadMsg.textContent = 'مش قادر أحمّل المحرك ثلاثي الأبعاد. تأكد من النت وجرّب تاني.'; });
    return api;
  }
  function ball(T, r, col) { return new T.Mesh(new T.SphereGeometry(r, 16, 12), new T.MeshLambertMaterial({ color: col })); }
  function box3(T, w, hh, d, col) { return new T.Mesh(new T.BoxGeometry(w, hh, d), new T.MeshLambertMaterial({ color: col })); }
  function lights(T, scene) { scene.add(new T.AmbientLight(0xffffff, 0.65)); var d = new T.DirectionalLight(0xffffff, 0.8); d.position.set(3, 8, 5); scene.add(d); }

  /* 3D: Stack tower */
  function stack3d() {
    var S = {};
    arena3('stack3d', 'برج الأبعاد (3D)', 'اضغط على الشاشة أو مسافة عشان تنزّل القطعة فوق اللي قبلها. اللي بيطلع بره بيتقطع.', {
      init: function (a) {
        var T = a.T; S.scene = new T.Scene(); S.scene.background = new T.Color(0x101018); lights(T, S.scene);
        var s = 5; S.cam = new T.OrthographicCamera(-s * a.aspect, s * a.aspect, s, -s, 0.1, 100); S.cam.position.set(6, 6, 6); S.cam.lookAt(0, 0, 0); S.camY = 0; S.layers = [];
        S.top = { x: 0, z: 0, w: 2, d: 2 }; S.h = 0; S.dirX = true; S.layers.push(mkLayer(a, 0)); S.moving = mkMove(a); S.t = 0; S.cut = [];
      },
      pointerdown: function (p, a) { place(a); }, key: function (k, a) { if (k === ' ') place(a); },
      step: function (a, dt) { var m = S.moving; if (!m) return; S.t += dt * (1.6 + Math.min(2.5, a.st.score * 0.06)); var v = Math.sin(S.t) * 3.2; if (S.dirX) m.mesh.position.x = S.top.x + v; else m.mesh.position.z = S.top.z + v; S.camY += (S.h * 0.5 - S.camY) * Math.min(1, dt * 4); S.cam.position.y = 6 + S.camY; S.cam.lookAt(0, S.camY, 0); S.cut.forEach(function (c) { c.vy -= 14 * dt; c.m.position.y += c.vy * dt; c.m.rotation.x += dt; }); S.cut = S.cut.filter(function (c) { if (c.m.position.y < S.h - 12) { S.scene.remove(c.m); return false; } return true; }); },
      draw: function (a) { a.renderer.render(S.scene, S.cam); }
    });
    function col(n) { return new (window.THREE.Color)().setHSL((n * 0.04) % 1, 0.6, 0.55); }
    function mkLayer(a, n) { var T = a.T, m = box3(T, S.top.w, 0.5, S.top.d, 0x888888); m.material.color = col(n); m.position.set(S.top.x, n * 0.5, S.top.z); S.scene.add(m); return m; }
    function mkMove(a) { var T = a.T, m = box3(T, S.top.w, 0.5, S.top.d, 0); m.material.color = col(S.h + 1); m.position.set(S.top.x, (S.h + 1) * 0.5, S.top.z); S.scene.add(m); S.t = 0; return { mesh: m }; }
    function place(a) {
      if (a.st.over || !S.moving) return; var m = S.moving.mesh, T = a.T, p = S.top;
      var delta = S.dirX ? m.position.x - p.x : m.position.z - p.z, size = S.dirX ? p.w : p.d, ov = size - Math.abs(delta);
      if (ov <= 0.05) { S.cut.push({ m: m, vy: 0 }); S.moving = null; a.over(); return; }
      var nw = ov, c = (S.dirX ? p.x : p.z) + delta / 2;
      var cutW = Math.abs(delta), cm = box3(T, S.dirX ? cutW : p.w, 0.5, S.dirX ? p.d : cutW, 0); cm.material.color = m.material.color; var sign = delta > 0 ? 1 : -1;
      if (S.dirX) { cm.position.set(p.x + sign * (size / 2 + cutW / 2) + delta - sign * 0, m.position.y, m.position.z); cm.position.x = (m.position.x) + sign * (ov / 2 + cutW / 2) - 0; } else { cm.position.set(m.position.x, m.position.y, m.position.z + sign * (ov / 2 + cutW / 2)); }
      S.scene.add(cm); S.cut.push({ m: cm, vy: 0 });
      if (S.dirX) { m.geometry.dispose(); m.geometry = new T.BoxGeometry(ov, 0.5, p.d); m.position.x = c; S.top = { x: c, z: p.z, w: ov, d: p.d }; } else { m.geometry.dispose(); m.geometry = new T.BoxGeometry(p.w, 0.5, ov); m.position.z = c; S.top = { x: p.x, z: c, w: p.w, d: ov }; }
      S.h++; a.score(S.h); S.dirX = !S.dirX; S.moving = mkMove(a);
    }
  }

  /* 3D: Lane runner (hop across traffic) */
  function lanes3d() {
    var S = {};
    function hop(a, dx, dz) { if (a.st.over) return; var nx = Math.max(-4, Math.min(4, S.gx + dx)); S.gx = nx; if (dz > 0) { S.gz++; if (S.gz > S.best) { S.best = S.gz; a.score(S.best); } } else if (dz < 0 && S.gz > S.best - 4) S.gz--; S.hop = 1; }
    arena3('lanes3d', 'عدّي الطريق (3D)', 'اسحب لفوق أو اضغط للتقدّم، واسحب يمين وشمال للجنب. الأزرار تحت برضه شغالة. اهرب من العربيات.', {
      init: function (a) {
        var T = a.T; S.scene = new T.Scene(); S.scene.background = new T.Color(0x9ad1ff); S.scene.fog = new T.Fog(0x9ad1ff, 12, 26); lights(T, S.scene);
        S.cam = new T.PerspectiveCamera(50, a.aspect, 0.1, 60); S.gx = 0; S.gz = 0; S.best = 0; S.rows = {}; S.cars = []; S.hop = 0; S.px = 0; S.pz = 0;
        S.me = box3(T, 0.7, 0.7, 0.7, 0xf5f5f5); S.me.position.y = 0.4; S.scene.add(S.me); for (var z = -3; z < 18; z++) row(a, z);
      },
      pointerdown: function (p) { S.dn = p; }, pointerup: function (p, a) { var d = S.dn; S.dn = null; if (!d) return; var dx = p.x - d.x, dy = p.y - d.y; if (Math.abs(dx) > 0.08 && Math.abs(dx) > Math.abs(dy)) hop(a, dx > 0 ? 1 : -1, 0); else if (dy > 0.1) hop(a, 0, -1); else hop(a, 0, 1); },
      key: function (k, a) { if (k === 'ArrowUp' || k === ' ') hop(a, 0, 1); if (k === 'ArrowLeft') hop(a, -1, 0); if (k === 'ArrowRight') hop(a, 1, 0); if (k === 'ArrowDown') hop(a, 0, -1); },
      step: function (a, dt) {
        var T = a.T; for (var z = S.gz - 4; z < S.gz + 16; z++) if (!S.rows[z]) row(a, z);
        S.px += (S.gx - S.px) * Math.min(1, dt * 16); S.pz += (S.gz - S.pz) * Math.min(1, dt * 16); S.me.position.set(S.px, 0.4 + (Math.abs(S.gz - S.pz) > .05 || Math.abs(S.gx - S.px) > .05 ? 0.5 : 0), S.pz); S.me.rotation.y += dt * 0;
        S.cars.forEach(function (c) { c.m.position.x += c.v * dt; if (c.m.position.x > 8) c.m.position.x = -8; if (c.m.position.x < -8) c.m.position.x = 8; if (Math.abs(c.m.position.z - S.gz) < 0.5 && Math.abs(c.m.position.x - S.gx) < c.w / 2 + 0.35) a.over(); });
        S.cam.position.set(S.px * 0.5 + 3, 6, S.pz - 5); S.cam.lookAt(S.px * 0.6, 0, S.pz + 3);
      },
      draw: function (a) { a.renderer.render(S.scene, S.cam); }
    }, [['◀', function (a) { hop(a, -1, 0); }], ['▲', function (a) { hop(a, 0, 1); }], ['▶', function (a) { hop(a, 1, 0); }]]);
    function row(a, z) {
      var T = a.T, road = z > 1 && (z * 7919 % 5) < 3; S.rows[z] = 1;
      var g = box3(T, 20, 0.2, 1, road ? 0x374151 : (z % 2 ? 0x4ade80 : 0x86efac)); g.position.set(0, -0.1, z); S.scene.add(g);
      if (road) { var v = (1.5 + ((z * 31) % 5) * 0.5) * (z % 2 ? 1 : -1), n = 2 + (z % 2); for (var i = 0; i < n; i++) { var w = 1.4 + (i % 2) * 0.8, car = box3(T, w, 0.6, 0.7, [0xef4444, 0xf59e0b, 0x3b82f6, 0xa855f7][(z + i) % 4]); car.position.set(-7 + i * (14 / n) + (z % 3), 0.35, z); S.scene.add(car); S.cars.push({ m: car, v: v, w: w }); } }
      else if (z > 1 && (z % 3 === 0)) { var tr = box3(T, 0.6, 1.4, 0.6, 0x166534); var tx = ((z * 13) % 9) - 4; if (tx === 0 && z < 4) tx = 3; tr.position.set(tx, 0.7, z); S.scene.add(tr); }
    }
  }

  /* 3D: Asteroid dodge */
  function space3d() {
    var S = {};
    arena3('space3d', 'مطاردة الكويكبات (3D)', 'اسحب صوباعك عشان تحرك المركبة وتهرب من الكويكبات. كل ما الوقت يعدي بتسرع.', {
      init: function (a) {
        var T = a.T; S.scene = new T.Scene(); S.scene.background = new T.Color(0x03030a); S.scene.fog = new T.Fog(0x03030a, 20, 60); lights(T, S.scene);
        S.cam = new T.PerspectiveCamera(60, a.aspect, 0.1, 100); S.cam.position.set(0, 0, 6);
        S.ship = new T.Mesh(new T.ConeGeometry(0.45, 1.4, 4), new T.MeshLambertMaterial({ color: 0x38bdf8 })); S.ship.rotation.x = -Math.PI / 2; S.scene.add(S.ship); S.tx = 0; S.ty = 0; S.ast = []; S.t = 0; S.d = 0; S.sp = 14;
        var g = new T.BufferGeometry(), pts = []; for (var i = 0; i < 400; i++) pts.push((Math.random() - .5) * 60, (Math.random() - .5) * 40, -Math.random() * 80); g.setAttribute('position', new T.Float32BufferAttribute(pts, 3)); S.stars = new T.Points(g, new T.PointsMaterial({ color: 0xffffff, size: 0.12 })); S.scene.add(S.stars);
      },
      pointerdown: mv, pointermove: function (p, a, e) { if (e.buttons || e.pointerType === 'touch') mv(p); },
      step: function (a, dt) {
        var T = a.T; if (a.keys.ArrowLeft) S.tx -= 6 * dt; if (a.keys.ArrowRight) S.tx += 6 * dt; if (a.keys.ArrowUp) S.ty += 6 * dt; if (a.keys.ArrowDown) S.ty -= 6 * dt; S.tx = Math.max(-4, Math.min(4, S.tx)); S.ty = Math.max(-3, Math.min(3, S.ty));
        S.ship.position.x += (S.tx - S.ship.position.x) * Math.min(1, dt * 10); S.ship.position.y += (S.ty - S.ship.position.y) * Math.min(1, dt * 10); S.ship.rotation.z = (S.ship.position.x - S.tx) * 0.3;
        S.d += dt; S.sp = 14 + S.d * 0.5; a.score(Math.floor(S.d * 10)); S.t -= dt;
        if (S.t <= 0) { var r = 0.5 + Math.random() * 0.9, m = new T.Mesh(new T.IcosahedronGeometry(r, 0), new T.MeshLambertMaterial({ color: 0x8b7355 })); m.position.set((Math.random() - .5) * 9, (Math.random() - .5) * 6.5, -50); m.userData = { r: r, rx: Math.random() * 2, ry: Math.random() * 2 }; S.scene.add(m); S.ast.push(m); S.t = Math.max(0.18, 0.7 - S.d * 0.01); }
        S.ast.forEach(function (m) { m.position.z += S.sp * dt; m.rotation.x += m.userData.rx * dt; m.rotation.y += m.userData.ry * dt; var dz = m.position.z - S.ship.position.z; if (Math.abs(dz) < m.userData.r + 0.5) { var dx = m.position.x - S.ship.position.x, dy = m.position.y - S.ship.position.y; if (Math.sqrt(dx * dx + dy * dy) < m.userData.r + 0.4) a.over(); } if (m.position.z > 9) { S.scene.remove(m); m.dead = 1; } });
        S.ast = S.ast.filter(function (m) { return !m.dead; });
        var pa = S.stars.geometry.attributes.position; for (var i = 0; i < pa.count; i++) { var z = pa.getZ(i) + S.sp * dt; if (z > 8) z = -80; pa.setZ(i, z); } pa.needsUpdate = true;
      },
      draw: function (a) { a.renderer.render(S.scene, S.cam); }
    });
    function mv(p) { S.tx = (p.x - 0.5) * 9; S.ty = (0.5 - p.y) * 7; }
  }

  var REG = [
    ['breakout', 'g2d', 'بريك أوت', 'Breakout', breakout], ['flappy', 'g2d', 'فلابي', 'Flappy', flappy], ['runner', 'g2d', 'العدّاء', 'Runner', runner], ['tetris', 'g2d', 'تتريس', 'Tetris', tetris], ['shooter', 'g2d', 'مدفع الفضاء', 'Shooter', shooter],
    ['reversi', 'gboard', 'ريفيرسي', 'Reversi', reversi], ['checkers', 'gboard', 'داما', 'Checkers', checkers],
    ['stack3d', 'g3d', 'برج الأبعاد', 'Stack 3D', stack3d], ['lanes3d', 'g3d', 'عدّي الطريق', 'Lanes 3D', lanes3d], ['space3d', 'g3d', 'مطاردة الكويكبات', 'Space 3D', space3d]
  ];
  REG.forEach(function (r) { MX.addTool({ id: r[0], group: 'tools', icon: '🎮', ar: r[2], en: r[3], run: r[4] }); });
})();

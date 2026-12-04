(function () {
  var C = window.CATALOG; if (!C) return;
  var BY = {}; C.tools.forEach(function (t) { BY[t[0]] = t; });
  var MOODS = [
    ['new', 'جديد', 'breakout flappy runner tetris shooter reversi checkers stack3d lanes3d space3d'],
    ['five', 'خمس دقايق', 'flappy runner breakout g2048 snakeg reaction simon stroop shooter'],
    ['brain', 'تحدّي تفكير', 'reversi checkers xo c4 wordle mines slide hangman memgame anagram nummem mathsprint'],
    ['d3', 'ثلاثية الأبعاد', 'stack3d lanes3d space3d'],
    ['fun', 'مع صحابك', 'truthdare wyr ttlie ship riddles quiz trivia personality']
  ];
  var GR = [['#7c3aed', '#c026d3'], ['#0ea5e9', '#2563eb'], ['#f97316', '#e11d48'], ['#10b981', '#0d9488'], ['#eab308', '#f97316'], ['#ec4899', '#8b5cf6'], ['#14b8a6', '#3b82f6'], ['#ef4444', '#b91c1c']];
  var st = document.createElement('style');
  st.textContent = '.gh-chips{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 10px;scrollbar-width:none}.gh-chips::-webkit-scrollbar{display:none}.gh-chip{flex:none;border:1px solid var(--line,#d4d4d8);background:transparent;color:inherit;border-radius:999px;padding:8px 16px;font:inherit;font-weight:700;cursor:pointer}.gh-chip.on{background:var(--fg,#111);color:var(--bg,#fff)}html[data-theme=dark] .gh-chip.on{background:#fff;color:#000}.gh-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}@media(min-width:720px){.gh-grid{grid-template-columns:repeat(4,1fr)}}.gh-t{position:relative;aspect-ratio:1;border:0;border-radius:18px;color:#fff;cursor:pointer;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:12px;text-align:right;overflow:hidden;font:inherit;transition:transform .15s}.gh-t:active{transform:scale(.96)}.gh-t:first-child{grid-column:span 2;aspect-ratio:2/1}.gh-t b{font-size:15px;text-shadow:0 1px 3px rgba(0,0,0,.4)}.gh-t small{opacity:.85;font-size:11px}.gh-t i{position:absolute;top:10px;left:10px;opacity:.9;filter:drop-shadow(0 2px 4px rgba(0,0,0,.3))}.gh-t em{position:absolute;inset:auto -20px -20px auto;width:90px;height:90px;border-radius:50%;background:rgba(255,255,255,.14)}.gh-t svg{width:34px;height:34px}.gh-img{position:absolute;inset:0;display:block}.gh-img img{width:100%;height:100%;object-fit:cover;display:block;transform:scale(1.01);transition:transform .4s}.gh-t:hover .gh-img img{transform:scale(1.07)}.gh-img.noimg img{display:none}.gh-t::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05) 30%,rgba(0,0,0,.62));pointer-events:none}.gh-t.has-img i{opacity:0}';
  document.head.appendChild(st);
  var sec = document.createElement('section'); sec.className = 'wrap sec'; sec.id = 'gameshub';
  sec.innerHTML = '<div class="sec-h"><h2>ألعاب</h2><p>اختار مزاجك والعب</p></div><div class="gh-chips" id="ghChips"></div><div class="gh-grid" id="ghGrid"></div>';
  var ref = document.getElementById('feat'); ref.parentNode.insertBefore(sec, ref);
  var plays = {}; try { plays = JSON.parse(localStorage.getItem('mx.plays') || '{}'); } catch (e) { }
  var op = window.__openTool;
  window.__openTool = function (id) { if (BY[id] && /^(gboard|g2d|g3d|party)$/.test(BY[id][1])) { plays[id] = (plays[id] || 0) + 1; try { localStorage.setItem('mx.plays', JSON.stringify(plays)); } catch (e) { } } return op.apply(this, arguments); };
  var cur = 'new', chips = document.getElementById('ghChips'), grid = document.getElementById('ghGrid');
  var catName = { gboard: 'لوحية', g2d: '2D', g3d: '3D', party: 'تسلية' };
  function hash(s) { var k = 0; for (var i = 0; i < s.length; i++) k += s.charCodeAt(i) * (i + 3); return k; }
  function render() {
    chips.innerHTML = '';
    var list = MOODS.map(function (m) { return m; });
    var topPlayed = Object.keys(plays).filter(function (k) { return BY[k]; }).sort(function (a, b) { return plays[b] - plays[a]; }).slice(0, 8);
    if (topPlayed.length) list.unshift(['top', 'الأكتر لعبًا عندك', topPlayed.join(' ')]);
    if (!list.some(function (m) { return m[0] === cur; })) cur = list[0][0];
    list.forEach(function (m) { var b = document.createElement('button'); b.className = 'gh-chip' + (m[0] === cur ? ' on' : ''); b.textContent = m[1]; b.onclick = function () { cur = m[0]; render(); }; chips.appendChild(b); });
    var ids = list.filter(function (m) { return m[0] === cur; })[0][2].split(' ').filter(function (i) { return BY[i]; });
    grid.innerHTML = '';
    ids.forEach(function (id, ix) {
      var t = BY[id], g = GR[(ix + hash(cur)) % GR.length], b = document.createElement('button'); b.className = 'gh-t'; b.style.background = 'linear-gradient(135deg,' + g[0] + ',' + g[1] + ')';
      var icon = window.MXI ? MXI(MXI.forTool(id, t[3]) || MXI.cat(t[1]), 34) : '';
      b.innerHTML = '<span class="gh-img"><img src="images/games/' + id + '.jpg" alt="" loading="lazy" decoding="async" onerror="this.parentNode.classList.add(\'noimg\')"></span><em></em><i>' + icon + '</i><b>' + t[3] + '</b><small>' + (catName[t[1]] || '') + (plays[id] ? ' · لعبت ' + plays[id] : '') + '</small>';
      b.onclick = function () { window.__openTool(id); };
      grid.appendChild(b);
    });
  }
  render();

  /* ---- tools hub (mono, adapted: calculator-style cards, categories, recents) ---- */
  (function () {
    var st2 = document.createElement('style');
    st2.textContent = '.th-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}@media(min-width:720px){.th-grid{grid-template-columns:repeat(4,1fr)}}.th-t{display:flex;flex-direction:column;gap:10px;align-items:flex-start;text-align:right;border:1px solid var(--line,#d4d4d8);background:transparent;color:inherit;border-radius:16px;padding:14px;font:inherit;cursor:pointer;min-height:104px;transition:transform .15s,background .15s}.th-t:active{transform:scale(.97)}.th-t:hover{background:rgba(127,127,127,.08)}.th-t span.ic{width:38px;height:38px;border-radius:12px;background:rgba(127,127,127,.14);display:flex;align-items:center;justify-content:center}.th-t svg{width:20px;height:20px}.th-img{position:relative;display:block;width:100%;aspect-ratio:16/9;border-radius:10px;overflow:hidden;background:rgba(127,127,127,.12)}.th-img img{width:100%;height:100%;object-fit:cover;display:block;filter:grayscale(1) contrast(1.05)}.th-img.noimg img{display:none}.th-img .fb{position:absolute;inset:0;display:none;align-items:center;justify-content:center}.th-img.noimg .fb{display:flex}.th-t b{font-size:14px}.th-t small{opacity:.6;font-size:11px}';
    document.head.appendChild(st2);
    var s2 = document.createElement('section'); s2.className = 'wrap sec'; s2.id = 'toolshub';
    s2.innerHTML = '<div class="sec-h"><h2>أدوات</h2><p>اختار نوع الشغل</p></div><div class="gh-chips" id="thChips"></div><div class="th-grid" id="thGrid"></div>';
    sec.parentNode.insertBefore(s2, sec);
    var TM = [['rec', 'آخر ما فتحت', null], ['calc', 'حاسبات', 'money math'], ['time', 'وقت وتواريخ', 'time'], ['text', 'نصوص', 'text'], ['study', 'مذاكرة', 'study'], ['health', 'صحة', 'health'], ['sec', 'أمان وتشفير', 'sec'], ['dev', 'مبرمجين', 'dev']];
    var cur2 = 'calc', ch = document.getElementById('thChips'), gr = document.getElementById('thGrid');
    var catN = {}; C.cats.forEach(function (c) { catN[c[0]] = c[2]; });
    function rec() { try { return JSON.parse(localStorage.getItem('mx.recent') || '[]').filter(function (i) { return BY[i]; }).slice(0, 8); } catch (e) { return []; } }
    function render2() {
      ch.innerHTML = '';
      var tabs = TM.filter(function (m) { return m[0] !== 'rec' || rec().length; });
      if (!tabs.some(function (m) { return m[0] === cur2; })) cur2 = tabs[0][0];
      tabs.forEach(function (m) { var b = document.createElement('button'); b.className = 'gh-chip' + (m[0] === cur2 ? ' on' : ''); b.textContent = m[1]; b.onclick = function () { cur2 = m[0]; render2(); }; ch.appendChild(b); });
      var m = tabs.filter(function (x) { return x[0] === cur2; })[0], ids;
      if (m[0] === 'rec') ids = rec(); else { var cs = m[2].split(' '); ids = C.tools.filter(function (t) { return cs.indexOf(t[1]) > -1; }).map(function (t) { return t[0]; }).slice(0, 16); }
      gr.innerHTML = '';
      ids.forEach(function (id) {
        var t = BY[id], b = document.createElement('button'); b.className = 'th-t';
        b.innerHTML = '<span class="th-img"><img src="images/tools/' + id + '.jpg" alt="" loading="lazy" decoding="async" onerror="this.parentNode.classList.add(\'noimg\')"><span class="fb">' + (window.MXI ? MXI(MXI.forTool(id, t[3]) || MXI.cat(t[1]), 20) : '') + '</span></span><b>' + t[3] + '</b><small>' + (catN[t[1]] || '') + '</small>';
        b.onclick = function () { window.__openTool(id); }; gr.appendChild(b);
      });
    }
    render2();
  })();
})();

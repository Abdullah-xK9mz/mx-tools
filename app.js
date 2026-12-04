/* مِكس — app shell */
(function () {
  var C = window.CATALOG || { cats: [], tools: [] };
  var TOOLS = C.tools, CATS = C.cats;

  var META = {
    time: { c: '#71717a', g: '#71717a' },
    money: { c: '#71717a', g: '#71717a' },
    math: { c: '#71717a', g: '#71717a' },
    health: { c: '#71717a', g: '#71717a' },
    study: { c: '#71717a', g: '#71717a' },
    text: { c: '#71717a', g: '#71717a' },
    sec: { c: '#71717a', g: '#71717a' },
    dev: { c: '#71717a', g: '#71717a' },
    games: { c: '#71717a', g: '#71717a' }
  };
  var CATNAME = {}, CATICON = {};
  CATS.forEach(function (k) { CATNAME[k[0]] = k[2]; CATICON[k[0]] = k[1]; });
  var BYID = {};
  TOOLS.forEach(function (t) { BYID[t[0]] = { id: t[0], cat: t[1], icon: t[2], name: t[3] }; });

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }

  /* ---------- deterministic art ---------- */
  function seed(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rnd(n) { var x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); }
  function toolArt(id, col) {
    var s = seed(id), w = 84, h = 84, parts = '';
    var k = s % 5;
    var r1 = 18 + (s % 14), r2 = 26 + ((s >> 3) % 18);
    parts += '<circle cx="' + (w - 14) + '" cy="' + (14 + (s % 10)) + '" r="' + r1 + '" fill="' + col + '" opacity=".16"/>';
    parts += '<circle cx="14" cy="' + (h - 12) + '" r="' + r2 + '" fill="' + col + '" opacity=".12"/>';
    if (k === 0) parts += '<path d="M0 ' + (h - 24) + ' Q ' + (w / 2) + ' ' + (h - 62) + ' ' + w + ' ' + (h - 24) + '" fill="none" stroke="' + col + '" stroke-opacity=".3" stroke-width="2"/>';
    else if (k === 1) { for (var i = 0; i < 4; i++) parts += '<rect x="' + (8 + i * 18) + '" y="' + (h - 18 - (i % 2) * 12) + '" width="6" height="' + (10 + (i % 3) * 6) + '" rx="3" fill="' + col + '" opacity=".22"/>'; }
    else if (k === 2) { for (var j = 0; j < 3; j++) parts += '<line x1="' + (10 + j * 22) + '" y1="' + (h - 10) + '" x2="' + (24 + j * 22) + '" y2="' + (h - 40) + '" stroke="' + col + '" stroke-opacity=".25" stroke-width="2"/>'; }
    else if (k === 3) { for (var m = 0; m < 5; m++) parts += '<circle cx="' + (12 + (m % 3) * 20) + '" cy="' + (h - 12 - Math.floor(m / 3) * 16) + '" r="2.4" fill="' + col + '" opacity=".35"/>'; }
    else parts += '<path d="M' + (w / 2) + ' 6 l' + 16 + ' ' + 16 + ' l-' + 16 + ' ' + 16 + ' l-' + 16 + ' -16 z" fill="' + col + '" opacity=".14"/>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block"><rect width="' + w + '" height="' + h + '" fill="' + col + '" opacity=".07"/>' + parts + '</svg>';
  }
  function media(id, kind, cls, icon) {
    var dir = kind === 'game' ? 'games' : kind === 'cat' ? 'cats' : 'tools';
    return '<span class="' + cls + '"><img src="images/' + dir + '/' + id + '.jpg" alt="" loading="lazy" decoding="async" onerror="this.parentNode.classList.add(\'noimg\')"><span class="fb">' + icon + '</span></span>';
  }

  function artURI(svg) { return 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) + '")'; }

  function catArt(cat, col) {
    if (/^(gboard|g2d|g3d|party)$/.test(cat)) cat = 'games';
    var g = '';
    if (cat === 'time') {
      g = '<circle cx="250" cy="30" r="62" fill="none" stroke="' + col + '" stroke-opacity=".28" stroke-width="2"/><circle cx="250" cy="30" r="46" fill="none" stroke="' + col + '" stroke-opacity=".18" stroke-width="10" stroke-dasharray="8 14"/><path d="M250 30 L250 2 M250 30 L268 40" stroke="' + col + '" stroke-opacity=".5" stroke-width="2.5" stroke-linecap="round"/>';
    } else if (cat === 'money') {
      g = '<circle cx="255" cy="26" r="34" fill="' + col + '" opacity=".14"/><circle cx="255" cy="26" r="22" fill="none" stroke="' + col + '" stroke-opacity=".35" stroke-width="2"/><rect x="20" y="100" width="18" height="34" rx="5" fill="' + col + '" opacity=".22"/><rect x="46" y="82" width="18" height="52" rx="5" fill="' + col + '" opacity=".28"/><rect x="72" y="64" width="18" height="70" rx="5" fill="' + col + '" opacity=".34"/>';
    } else if (cat === 'math') {
      g = '<path d="M236 20 h34 M253 3 v34" stroke="' + col + '" stroke-opacity=".4" stroke-width="2.5" stroke-linecap="round"/><path d="M228 78 h34 M228 90 h34" stroke="' + col + '" stroke-opacity=".22" stroke-width="2.5" stroke-linecap="round"/><circle cx="60" cy="60" r="28" fill="none" stroke="' + col + '" stroke-opacity=".16" stroke-width="8" stroke-dasharray="4 10"/>';
    } else if (cat === 'health') {
      g = '<path d="M0 80 h70 l14 -34 l16 62 l14 -44 l12 16 h94" fill="none" stroke="' + col + '" stroke-opacity=".4" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="250" cy="34" r="30" fill="' + col + '" opacity=".12"/>';
    } else if (cat === 'study') {
      g = '<rect x="212" y="26" width="76" height="52" rx="8" fill="none" stroke="' + col + '" stroke-opacity=".3" stroke-width="2"/><rect x="222" y="16" width="76" height="52" rx="8" fill="none" stroke="' + col + '" stroke-opacity=".18" stroke-width="2"/><path d="M28 44 h70 M28 60 h48 M28 76 h60" stroke="' + col + '" stroke-opacity=".25" stroke-width="2.5" stroke-linecap="round"/>';
    } else if (cat === 'text') {
      g = '<path d="M20 36 h96 M20 54 h140 M20 72 h72 M20 90 h120 M20 108 h60" stroke="' + col + '" stroke-opacity=".24" stroke-width="3" stroke-linecap="round"/><path d="M232 30 l30 30 -30 30" fill="none" stroke="' + col + '" stroke-opacity=".3" stroke-width="2.5" stroke-linecap="round"/>';
    } else if (cat === 'sec') {
      g = '<path d="M250 14 l30 12 v24 c0 22 -14 34 -30 40 c-16 -6 -30 -18 -30 -40 v-24 z" fill="' + col + '" opacity=".14"/><path d="M250 14 l30 12 v24 c0 22 -14 34 -30 40 c-16 -6 -30 -18 -30 -40 v-24 z" fill="none" stroke="' + col + '" stroke-opacity=".35" stroke-width="2"/><circle cx="250" cy="46" r="6" fill="' + col + '" opacity=".45"/>';
    } else if (cat === 'dev') {
      g = '<path d="M232 40 l-22 26 22 26 M272 40 l22 26 -22 26" fill="none" stroke="' + col + '" stroke-opacity=".35" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M262 30 l-20 76" stroke="' + col + '" stroke-opacity=".2" stroke-width="3" stroke-linecap="round"/>';
    } else {
      g = '<circle cx="242" cy="40" r="30" fill="' + col + '" opacity=".14"/><circle cx="242" cy="40" r="6" fill="' + col + '" opacity=".4"/><circle cx="228" cy="28" r="4" fill="' + col + '" opacity=".35"/><circle cx="256" cy="52" r="4" fill="' + col + '" opacity=".35"/><path d="M60 96 l10 -22 10 22 -22 -14 h24 z" fill="' + col + '" opacity=".25"/>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 150" preserveAspectRatio="xMaxYMin slice" style="width:100%;height:100%;display:block"><g>' + g + '</g></svg>';
  }

  /* ---------- render ---------- */
  var state = { cat: 'all', q: '', favOnly: false };

  function catOf(id) { var t = BYID[id]; return t ? t.cat : 'text'; }
  function iconOf(t) { return (window.MXI && MXI.forTool(t.id || t[0], t.name || t[3])) || (window.MXI ? MXI.cat(t.cat || t[1]) : 'grid'); }
  function colOf(cat) { return (META[cat] || META.text).c; }

  function toolCard(t) {
    var cat = t[1], c = colOf(cat);
    var b = el('button', 'tool');
    b.style.setProperty('--c', c);
    b.dataset.id = t[0];
    b.innerHTML =
      media(t[0], 'tool', 'tool-media', MXI(iconOf(t), 30)) +
      '<span class="tool-t"><b>' + t[3] + '</b><small>' + CATNAME[cat] + '</small></span>';
    var star = el('button', 'star' + (isFav(t[0]) ? ' on' : ''), isFav(t[0]) ? '★' : '☆');
    star.setAttribute('aria-label', 'مفضلة');
    star.onclick = function (e) { e.stopPropagation(); toggleFav(t[0]); };
    b.appendChild(star);
    b.onclick = function () { openTool(t[0]); };
    return b;
  }

  function isFav(id) { var f = store('mx.favs') || []; return f.indexOf(id) > -1; }
  function toggleFav(id) {
    var f = store('mx.favs') || [], i = f.indexOf(id);
    if (i > -1) f.splice(i, 1); else f.unshift(id);
    store('mx.favs', f.slice(0, 200)); renderAll();
  }

  function norm(s) {
    return (s || '').toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
  }

  function renderCats() {
    var g = $('#catGrid'); g.innerHTML = '';
    CATS.forEach(function (c) {
      var key = c[0], n = TOOLS.filter(function (t) { return t[1] === key; }).length;
      if (!n) return;
      var sample = TOOLS.filter(function (t) { return t[1] === key; }).slice(0, 3).map(function (t) { return t[3]; }).join(' · ');
      var b = el('button', 'cat');
      b.style.setProperty('--c', colOf(key));
      b.innerHTML = media(key, 'cat', 'cat-media', MXI(MXI.cat(key), 44)) +
        '<span class="cat-n">' + n + ' أداة</span>' +
        '<span class="cat-in"><b>' + c[2] + '</b><small>' + sample + '</small></span>';
      b.onclick = function () { state.cat = key; state.q = ''; $('#q').value = ''; renderAll(); document.getElementById('all').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
      g.appendChild(b);
    });
  }

  var FEAT = ['loan', 'pomo', 'grades', 'timetable', 'xo', 'g2048', 'wordle', 'notes'];
  function renderFeat() {
    var g = $('#featGrid'); g.innerHTML = '';
    FEAT.forEach(function (id) {
      var t = TOOLS.filter(function (x) { return x[0] === id; })[0]; if (!t) return;
      var c = colOf(t[1]);
      var b = el('button', 'feat'); b.style.setProperty('--c', c);
      b.innerHTML = media(id, 'tool', 'feat-media', MXI(iconOf(t), 34)) +
        '<span class="feat-badge">' + MXI(iconOf(t), 19) + '</span>' +
        '<span class="feat-t"><b>' + t[3] + '</b><small>' + CATNAME[t[1]] + '</small></span>';
      b.onclick = function () { openTool(id); };
      g.appendChild(b);
    });
  }

  function renderFilters() {
    var f = $('#filters'); f.innerHTML = '';
    var items = [['all', 'الكل', TOOLS.length]];
    CATS.forEach(function (c) { items.push([c[0], c[2], TOOLS.filter(function (t) { return t[1] === c[0]; }).length]); });
    items.forEach(function (it) {
      var b = el('button', 'fchip' + (state.cat === it[0] && !state.favOnly ? ' on' : ''));
      b.innerHTML = it[1] + ' <span class="n">' + it[2] + '</span>';
      b.onclick = function () { state.cat = it[0]; state.favOnly = false; renderAll(); };
      f.appendChild(b);
    });
    if (state.favOnly) {
      var b2 = el('button', 'fchip on'); b2.textContent = '★ المفضلة'; b2.onclick = function () { state.favOnly = false; renderAll(); }; f.appendChild(b2);
    }
  }

  function renderTools() {
    var g = $('#toolGrid'); g.innerHTML = '';
    var k = norm(state.q.trim());
    var list = TOOLS.filter(function (t) {
      if (state.favOnly && !isFav(t[0])) return false;
      if (state.cat !== 'all' && t[1] !== state.cat) return false;
      if (k && norm(t[3] + ' ' + t[0] + ' ' + CATNAME[t[1]]).indexOf(k) < 0) return false;
      return true;
    });
    var frag = document.createDocumentFragment();
    list.forEach(function (t) { frag.appendChild(toolCard(t)); });
    g.appendChild(frag);
    $('#empty').hidden = list.length > 0;
    $('#allTitle').textContent = state.favOnly ? 'المفضلة' : (state.cat === 'all' ? (k ? 'نتايج البحث' : 'كل الأدوات') : CATNAME[state.cat]);
    $('#allSub').textContent = list.length + ' أداة' + (k ? ' فيها "' + state.q.trim() + '"' : '');
  }

  function renderQuick() {
    var q = $('#quick'); q.innerHTML = '';
    var rec = (store('mx.recent') || []).filter(function (id) { return BYID[id]; }).slice(0, 3);
    var picks = rec.length ? rec.map(function (id) { return BYID[id].name; }) : ['حاسبة القسط', 'بومودورو', 'ووردل'];
    var ids = rec.length ? rec : ['loan', 'pomo', 'wordle'];
    ids.forEach(function (id, i) {
      if (!BYID[id]) return;
      var b = el('button', 'quick-b', (i === 0 && rec.length ? '↺ ' : '') + BYID[id].name);
      b.onclick = function () { openTool(id); };
      q.appendChild(b);
    });
  }

  function renderAll() { renderFilters(); renderTools(); renderQuick(); }

  /* ---------- theme ---------- */
  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    store('mx.theme', t);
    var m = document.querySelector('meta[name=theme-color]');
    if (m) m.setAttribute('content', t === 'dark' ? '#08080a' : '#ffffff');
  }
  (function () {
    var t = store('mx.theme');
    if (!t) t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    setTheme(t);
  })();

  /* ---------- tool modal skin ---------- */
  var SKIN_READY = false, pend = [], loading = false, curTool = null;

  function injectSkin() {
    if (SKIN_READY) return;
    ['skin.css?v=6', 'colors.css?v=13', 'tools.css?v=11', 'games.css?v=6', 'motion.css?v=6', 'mono.css?v=14'].forEach(function (h) {
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = h; document.head.appendChild(l);
    });
    SKIN_READY = true;
  }

  function patch(MX) {
    if (MX.__patched) return; MX.__patched = true;
    MX.openPalette = function () {};
    MX.openHub = function () {};
    MX.insert = function (txt) { try { navigator.clipboard.writeText(txt); } catch (e) {} MX.toast('اتنسخ ✓'); return true; };
    MX.sendFile = function (f) { MX.download(f, f && f.name || 'file'); return true; };
    MX.composer = function () { return null; };
    var orig = MX.modal;
    MX.modal = function (title, body, opts) {
      var m = orig(title, body, opts);
      try { decorate(m, title); } catch (e) { console.warn(e); }
      return m;
    };
  }

  function decorate(m, title) {
    var id = curTool, t = BYID[id] || { cat: 'text', icon: '✦', name: title };
    var c = colOf(t.cat);
    m.ov.dataset.cat = /^(gboard|g2d|g3d|party)$/.test(t.cat) ? 'games' : t.cat;
    m.ov.dataset.tool = id || '';
    m.ov.style.setProperty('--c', c);
    m.ov.style.setProperty('--c2', (META[t.cat] || META.text).g);
    var hd = m.card.querySelector('.mx-card-h');
    if (!hd || hd.dataset.skinned) return;
    hd.dataset.skinned = '1';
    var oldX = hd.querySelector('.mx-x');
    var titleTxt = oldX ? (hd.querySelector('b') || {}).textContent || title : title;
    hd.innerHTML = '';
    var badge = el('span', 'sk-badge');
    badge.innerHTML = '<i class="tool-art">' + toolArt(id || 'x', c) + '</i><span class="tb-ic" style="color:' + c + '">' + MXI(iconOf(t), 21) + '</span>';
    var tw = el('span', 'sk-title');
    tw.innerHTML = '<b>' + (titleTxt || '') + '</b><small>' + CATNAME[t.cat] + '</small>';
    var acts = el('span', 'sk-acts');
    var star = el('button', 'sk-star' + (isFav(id) ? ' on' : ''));
    star.innerHTML = MXI('star', 17);
    star.setAttribute('aria-label', 'مفضلة');
    star.onclick = function () { toggleFav(id); star.classList.toggle('on', isFav(id)); };
    var x = el('button', 'sk-x');
    x.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
    x.setAttribute('aria-label', 'رجوع');
    x.onclick = function () { if (history.state && history.state.mx) history.back(); else m.close(); };
    acts.append(star, x);
    hd.append(badge, tw, acts);
    m.card.classList.add('sk-card');
    fixLabels(m.card);
    var mo = new MutationObserver(function () { fixLabels(m.card); });
    mo.observe(m.card, { childList: true, subtree: true });
  }

  /* the shared engine was written for a chat app: drop chat wording from the web tools */
  function fixLabels(root) {
    if (!root) return;
    var bs = root.querySelectorAll ? root.querySelectorAll('button') : [];
    [].forEach.call(bs, function (b) {
      if (b.dataset.fx) return;
      var s = (b.textContent || '').trim();
      if (!s) return;
      if (/في الرسالة|في الشات|للرسالة|أدخل في/.test(s)) {
        var card = b.closest('.mx-card') || root;
        var hasCopy = [].some.call(card.querySelectorAll('button'), function (o) { return o !== b && /انسخ|نسخ/.test(o.textContent.trim()); });
        if (hasCopy) { b.style.display = 'none'; b.dataset.fx = '1'; return; }
        b.textContent = s.replace(/حط\S*\s*(النتيجة\s*)?في الرسالة/, 'انسخ').replace(/أدخل في الشات|في الرسالة|في الشات/g, '').replace(/\s+/g, ' ').trim() || 'انسخ';
      } else if (/^(ابعت|ابعتها|ابعته|أرسل)/.test(s)) {
        b.textContent = s.replace(/ابعتها كصورة|ابعت(ها|ه)? كصورة/, 'نزّلها كصورة').replace(/^(ابعت|ابعتها|ابعته|أرسل)/, 'نزّل');
      }
      b.dataset.fx = '1';
    });
  }

  function ensureTools(cb) {
    if (window.__mx && window.__mx.tools && window.__mx.tools.length) { cb(); return; }
    pend.push(cb);
    if (loading) return;
    loading = true;
    injectSkin();
    var s = document.createElement('script');
    s.charset = 'utf-8'; s.src = 'tools.js?v=4';
    s.onload = function () {
      var s2 = document.createElement('script'); s2.charset = 'utf-8'; s2.src = 'games2.js?v=2';
      s2.onload = s2.onerror = function () {
      setTimeout(function () {
        try { patch(window.__mx); } catch (e) { console.warn(e); }
        var list = pend; pend = []; list.forEach(function (f) { try { f(); } catch (e) { console.warn(e); } });
      }, 30);
      };
      document.head.appendChild(s2);
    };
    s.onerror = function () { $('#empty').hidden = false; $('#empty').textContent = 'مشكلة في تحميل الأداة، جرّب تحديث الصفحة'; };
    document.head.appendChild(s);
  }


  /* ---------- extra page sections: intro, tips, related, history ---------- */
  var INTRO = {
    time: ['أدوات الوقت والتواريخ بتحسبلك بدقة من غير ما تعد على صوابعك.', ['اكتب التواريخ بالأرقام الإنجليزية لو الحقل مش بيقبل العربي.', 'النتيجة بتتحدث لوحدها مع كل تغيير.', 'استخدم المؤقتات والعدّادات والشاشة لسه مفتوحة.']],
    money: ['حاسبات المال بتشتغل على جهازك بس، ومفيش حاجة بتتبعت لأي مكان.', ['جرّب أرقام مختلفة وشوف الفرق في النتيجة على طول.', 'الأرقام تقريبية، راجع البنك أو الجهة الرسمية قبل أي قرار.', 'انسخ النتيجة وابعتها لأي حد.']],
    math: ['أرقام وتحويلات سريعة، اكتب القيمة والنتيجة تظهر قدامك.', ['تقدر تكتب كسور وأرقام عشرية.', 'غيّر الوحدة وشوف باقي الوحدات.', 'النتائج مقرّبة لعدد منازل مناسب.']],
    health: ['أدوات للصحة واللياقة والحياة اليومية، للاسترشاد فقط.', ['دي مش بديل لرأي الدكتور.', 'اكتب أرقامك الحقيقية عشان النتيجة تفيدك.', 'سجّل نتايجك وقارنها بعد أسبوع.']],
    study: ['أدوات تساعدك تذاكر وتنظم وقتك وتخلص أسرع.', ['ابدأ بجلسة قصيرة وبعدين كبّرها.', 'اتحكم في المؤقت من غير ما تقفل الصفحة.', 'بياناتك بتتحفظ على جهازك.']],
    text: ['أدوات النصوص: الصق، عدّل، وانسخ النتيجة.', ['الصق النص كله مرة واحدة.', 'استخدم زر النسخ بدل التحديد باليد.', 'جرّب أكتر من نمط وقارن.']],
    sec: ['أدوات التشفير والأمان بتشتغل بالكامل جوه المتصفح.', ['متستخدمش كلمة سر حقيقية في أدوات الاختبار.', 'الهاش والتشفير هنا للتعلّم والتحقق السريع.', 'كل حاجة بتتمسح لما تقفل الصفحة.']],
    dev: ['أدوات للمبرمجين: نسّق، حوّل، واختبر بسرعة.', ['الصق الكود أو JSON كما هو.', 'الأخطاء بتظهر برسالة واضحة.', 'استخدم النسخ بعد التنسيق.']],
    g2d: ['ألعاب أركيد سريعة بتتلعب باللمس أو الكيبورد.', ['لو علقت ابدأ من جديد.']],
    g3d: ['ألعاب ثلاثية الأبعاد بتشتغل على WebGL.', ['محتاجة نت أول مرة عشان تحميل المحرك.']],
    gboard: ['ألعاب لوحية كلاسيكية.', ['لو علقت ابدأ من جديد.']],
    party: ['أسئلة وألعاب خفيفة للتسلية.', ['لو علقت ابدأ من جديد.']],
    games: ['ألعاب خفيفة تلعبها لوحدك أو مع صحابك.', ['لو علقت ابدأ من جديد.', 'العب على وضع الأفقي لو الشاشة صغيرة.', 'رقمك القياسي بيتحفظ على جهازك.']]
  };

  var EX = {
    loan: [250000, 18, 60], loancalc: [250000, 18, 60], bmi: [70, 175], bmic: [70, 175], percent: [200, 15], pct: [15, 200],
    vat: [1000, 14], compound: [10000, 12, 5], margin: [80, 100], pchange: [50, 65], disc2: [1000, 20, 10], salary: [12000, 40],
    fuel: [300, 8, 13], fuelc: [300, 8, 13], speed: [120, 60], water: [70, 30], waterc: [70, 30], pace: [10, 55], pacec: [10, 55],
    avg: ['3 5 8 13 21'], gcd: ['48 180'], gcdlcm: ['48 180'], prime: [97], primechk: [97], roman: [2026], romannum: [2026], num2w: [12345],
    fraction: [0.375], quad: [1, -3, -4], pyth: [3, 4], ratio: [2, 5, 8], bin: ['255'], numbase: ['255'], datasize: [1024], hhmm: ['1:30\n2:45\n0:50'],
    ts: [1700000000], thousands: [1234567.891, 2], caesar: ['hello world', 3], slug: ['مرحبا بالعالم 2026'], slugify: ['مرحبا بالعالم 2026'],
    wc: ['ده نص تجريبي عشان تشوف عدد الكلمات والحروف ووقت القراءة.'], hash: ['hello'], hashx: ['hello'], morse: ['SOS'], pwstr: ['Abc12345!xyz'], passmeter: ['Abc12345!xyz'],
    extract: ['كلمني على ali@example.com أو زور https://example.com رقمي 01012345678'], clean: ['  سطر   فيه   مسافات   زيادة  '],
    acro: ['الله أكبر من كل حاجة'], repeat: ['هاي', 3, ' '], layout: ['ا]شفخ'], tashkeel: ['السَّلَامُ عَلَيْكُمْ'], dedupe: ['تفاح\nموز\nتفاح\nبرتقال\nموز'],
    shapes: [5], datediff: ['2026-12-03', '2027-01-01'], age: ['2000-05-04'], dow: ['2026-12-25'], units: [10]
  };
  function addExample(id, card) {
    var vals = EX[id]; if (!vals || card.querySelector('.xs-ex')) return;
    var sel = 'input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]):not([type=button]),textarea';
    var b = el('button', 'xs-ex'); b.type = 'button'; b.textContent = 'جرّب مثال جاهز';
    b.onclick = function () {
      var ins = [].filter.call(card.querySelectorAll(sel), function (x) { return !x.closest('.xs-wrap'); });
      vals.forEach(function (v, i) { var f = ins[i]; if (!f) return; f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); f.dispatchEvent(new Event('change', { bubbles: true })); });
      b.classList.add('done'); b.textContent = 'اتحط مثال، غيّر الأرقام براحتك';
    };
    var wrap = el('div', 'xs-exwrap'); wrap.appendChild(b);
    card.insertBefore(wrap, card.querySelector('.xs-wrap'));
  }

  function withInfo(cb) {
    if (window.__MXI) return cb();
    var sc = document.createElement('script'); sc.charset = 'utf-8'; sc.src = 'info.js?v=13';
    sc.onload = cb; sc.onerror = cb; document.head.appendChild(sc);
  }
  function extraSections(id) { withInfo(function () { extraSections2(id); }); }
  function extraSections2(id) {
    var t = BYID[id]; if (!t) return;
    var ov0 = document.querySelector('.mx-ov'); if (!ov0 || ov0.dataset.tool !== id) return;
    var card = document.querySelector('.mx-ov .mx-card-b') || document.querySelector('.mx-ov .mx-card'); if (!card || card.querySelector('.xs-wrap')) return;
    var I = (window.__MXI && window.__MXI[id]) || INTRO[t.cat] || INTRO.text;
    var w = el('div', 'xs-wrap');
    var h = '<section class="xs xs-intro"><h3>عن الأداة</h3><p><b>' + t.name + '</b> · ' + (CATNAME[t.cat] || '') + '</p><p>' + I[0] + '</p></section>';
    h += '<section class="xs xs-tips"><h3>نصايح</h3><ul>' + I[1].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></section>';
    var rel = Object.keys(BYID).map(function (q) { return BYID[q]; }).filter(function (x) { return x.cat === t.cat && x.id !== id; });
    var k = 0; for (var i = 0; i < id.length; i++) k += id.charCodeAt(i);
    var pick = []; for (var j = 0; j < rel.length && pick.length < 6; j++) pick.push(rel[(k + j * 7) % rel.length]);
    var seen = {}; pick = pick.filter(function (x) { if (seen[x.id]) return false; seen[x.id] = 1; return true; });
    h += '<section class="xs xs-rel"><h3>أدوات مشابهة</h3><div class="xs-chips">' + pick.map(function (x) { return '<a href="#' + x.id + '" data-rel="' + x.id + '">' + MXI(iconOf(x), 16) + '<span>' + x.name + '</span></a>'; }).join('') + '</div></section>';
    var rec = (store('mx.recent') || []).filter(function (x) { return x !== id && BYID[x]; }).slice(0, 6);
    if (rec.length) h += '<section class="xs xs-his"><h3>فتحتها قريب</h3><div class="xs-chips">' + rec.map(function (x) { return '<a href="#' + x + '" data-rel="' + x + '"><span>' + BYID[x].name + '</span></a>'; }).join('') + '</div></section>';
    w.innerHTML = h;
    card.appendChild(w);
    addExample(id, card);
    if (id === 'backup') {
      [].forEach.call(card.querySelectorAll('div,p,small,span'), function (n) {
        if (!n.children.length && /^بيحفظ كل بيانات/.test((n.textContent || '').trim())) n.textContent = 'بيحفظ بيانات أدواتك المخزنة على الجهاز: الملاحظات والمهام والقوايم والسجلات والمظهر. نزّل نسخة في ملف، وارجع استرجعها من الملف في أي وقت أو على جهاز تاني.';
      });
    }
    [].forEach.call(w.querySelectorAll('[data-rel]'), function (a) {
      a.onclick = function (e) { e.preventDefault(); var o = document.querySelector('.mx-ov'); if (o) o.remove(); setTimeout(function () { openTool(a.dataset.rel); }, 40); };
    });
  }

  var openFlag = false;
  function openTool(id) {
    var t = BYID[id];
    if (!t) return;
    curTool = id; openFlag = true;
    var rec = (store('mx.recent') || []).filter(function (x) { return x !== id; });
    rec.unshift(id); store('mx.recent', rec.slice(0, 12));
    if (!(history.state && history.state.mx)) history.pushState({ mx: id }, '', '#' + encodeURIComponent(id));
    else history.replaceState({ mx: id }, '', '#' + encodeURIComponent(id));
    document.title = t.name + ' · مِكس';
    var ld = el('div', 'mx-loading'); ld.innerHTML = '<span class="sp"></span>'; document.body.appendChild(ld);
    ensureTools(function () {
      var MX = window.__mx;
      var tool = MX.tools.filter(function (x) { return x.id === id; })[0];
      ld.remove();
      if (!tool) { $('#empty').hidden = false; return; }
      try { tool.run(); } catch (e) { console.warn(e); MX.toast('حصلت مشكلة في الأداة'); }
      var ov = document.querySelector('.mx-ov');
      setTimeout(function () { try { extraSections(id); } catch (e) { console.warn(e); } }, 60);
      if (ov) {
        document.body.classList.add('sheet-open');
        new MutationObserver(function (_, o) {
          if (!document.body.contains(ov)) { o.disconnect(); document.body.classList.remove('sheet-open'); if (!(history.state && history.state.mx)) history.replaceState(null, '', location.pathname); document.title = 'مِكس — كل الأدوات في مكان واحد'; renderQuick(); }
        }).observe(document.body, { childList: true });
      }
      renderQuick();
    });
  }

  /* ---------- wiring ---------- */
  var qi = $('#q');
  var tmr;
  qi.addEventListener('input', function () {
    clearTimeout(tmr);
    tmr = setTimeout(function () { state.q = qi.value; state.favOnly = false; renderAll(); if (qi.value.trim()) document.getElementById('all').scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120);
  });
  $('#btnSearch').onclick = function () { qi.focus(); window.scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(function () { qi.focus(); }, 320); };
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); qi.focus(); qi.select(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    else if (e.key === '/' && document.activeElement !== qi && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); qi.focus(); }
  });
  $('#btnTheme').onclick = function () { setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'); };
  $('#navFav').onclick = function () { state.favOnly = true; state.cat = 'all'; state.q = ''; qi.value = ''; renderAll(); document.getElementById('all').scrollIntoView({ behavior: 'smooth' }); };
  $$('.nav-b[data-jump]').forEach(function (b) {
    b.onclick = function () { $$('.nav-b').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); document.getElementById(b.dataset.jump).scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  });
  $('#btnClear').onclick = function () {
    if (!confirm('هتمسح كل البيانات المحفوظة في الأدوات على الجهاز ده. متأكد؟')) return;
    try {
      Object.keys(localStorage).forEach(function (k) { if (k.indexOf('mx.') === 0 && k !== 'mx.theme' && k !== 'mx.favs' && k !== 'mx.recent') localStorage.removeItem(k); });
    } catch (e) {}
    alert('اتمسحت.');
  };
  window.addEventListener('popstate', function () {
    if (!location.hash) { var x = document.querySelector('.sk-x'); if (x) x.click(); }
  });
  window.addEventListener('scroll', function () { $('#top').classList.toggle('stuck', window.scrollY > 8); }, { passive: true });

  window.__openTool = openTool;
  window.__closeTool = function () { var ov = document.querySelector('.mx-ov'); if (ov) ov.remove(); };

  /* ---------- boot ---------- */
  $('#heroCount').textContent = TOOLS.length + ' أداة';
  $('#footCount').textContent = TOOLS.length;
  $('#stTools').textContent = TOOLS.length;
  renderCats(); renderFeat(); renderAll();
  var h = decodeURIComponent((location.hash || '').slice(1));
  if (h && BYID[h]) setTimeout(function () { openTool(h); }, 60);
})();

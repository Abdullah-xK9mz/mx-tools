/* مِكس — app shell */
(function () {
  var C = window.CATALOG || { cats: [], tools: [] };
  var TOOLS = C.tools, CATS = C.cats;

  var META = {
    time:  { c: '#4f46e5', g: '#6366f1' },
    money: { c: '#059669', g: '#10b981' },
    math:  { c: '#7c3aed', g: '#8b5cf6' },
    health:{ c: '#e11d48', g: '#f43f5e' },
    study: { c: '#0284c7', g: '#0ea5e9' },
    text:  { c: '#ea580c', g: '#f97316' },
    sec:   { c: '#0d9488', g: '#14b8a6' },
    dev:   { c: '#db2777', g: '#ec4899' },
    games: { c: '#e11d48', g: '#8b5cf6' }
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
  function artURI(svg) { return 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) + '")'; }

  function catArt(cat, col) {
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
      '<span class="tool-badge" style="background:' + c + '0f"><i class="tool-art">' + toolArt(t[0], c) + '</i><span class="tb-ic">' + MXI(iconOf(t), 21) + '</span></span>' +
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
      var sample = TOOLS.filter(function (t) { return t[1] === key; }).slice(0, 3).map(function (t) { return t[3]; }).join(' · ');
      var b = el('button', 'cat');
      b.style.setProperty('--c', colOf(key));
      b.innerHTML = '<i class="cat-art">' + catArt(key, colOf(key)) + '</i>' +
        '<span class="cat-go">←</span>' +
        '<span class="cat-ico">' + MXI(MXI.cat(key), 22) + '</span>' +
        '<span class="cat-b"><h3>' + c[2] + '</h3><span class="cat-meta">' + n + ' أداة</span><span class="cat-sample">' + sample + '</span></span>';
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
      b.innerHTML = '<i class="feat-art">' + toolArt(id, c) + '</i>' +
        '<span class="feat-badge" style="background:' + c + '1a;border:1px solid ' + c + '30;color:' + c + '">' + MXI(iconOf(t), 21) + '</span>' +
        '<b>' + t[3] + '</b><small>' + CATNAME[t[1]] + '</small>';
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
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'skin.css?v=3';
    document.head.appendChild(l); SKIN_READY = true;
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
    m.ov.dataset.cat = t.cat;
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
    var x = el('button', 'sk-x', '✕');
    x.setAttribute('aria-label', 'إغلاق');
    x.onclick = function () { m.close(); };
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
    s.charset = 'utf-8'; s.src = 'tools.js?v=3';
    s.onload = function () {
      setTimeout(function () {
        try { patch(window.__mx); } catch (e) { console.warn(e); }
        var list = pend; pend = []; list.forEach(function (f) { try { f(); } catch (e) { console.warn(e); } });
      }, 30);
    };
    s.onerror = function () { $('#empty').hidden = false; $('#empty').textContent = 'مشكلة في تحميل الأداة، جرّب تحديث الصفحة'; };
    document.head.appendChild(s);
  }

  var openFlag = false;
  function openTool(id) {
    var t = BYID[id];
    if (!t) return;
    curTool = id; openFlag = true;
    var rec = (store('mx.recent') || []).filter(function (x) { return x !== id; });
    rec.unshift(id); store('mx.recent', rec.slice(0, 12));
    history.replaceState(null, '', '#' + encodeURIComponent(id));
    document.title = t.name + ' · مِكس';
    var ld = el('div', 'mx-loading'); ld.innerHTML = '<span class="sp"></span>'; document.body.appendChild(ld);
    ensureTools(function () {
      var MX = window.__mx;
      var tool = MX.tools.filter(function (x) { return x.id === id; })[0];
      ld.remove();
      if (!tool) { $('#empty').hidden = false; return; }
      try { tool.run(); } catch (e) { console.warn(e); MX.toast('حصلت مشكلة في الأداة'); }
      var ov = document.querySelector('.mx-ov');
      if (ov) {
        document.body.classList.add('sheet-open');
        new MutationObserver(function (_, o) {
          if (!document.body.contains(ov)) { o.disconnect(); document.body.classList.remove('sheet-open'); history.replaceState(null, '', location.pathname); document.title = 'مِكس — كل الأدوات في مكان واحد'; renderQuick(); }
        }).observe(document.body, { childList: true });
      }
      renderQuick();
    });
  }

  /* ---------- auth (Supabase + Google) ---------- */
  var AUTH = window.MX_AUTH || null;
  var sb = null;
  function note(txt) {
    var n = $('#authNote'); $('#authNoteTxt').textContent = txt; n.hidden = false;
  }
  $('#authNoteX').onclick = function () { $('#authNote').hidden = true; };
  $('#authNote').onclick = function (e) { if (e.target.id === 'authNote') $('#authNote').hidden = true; };

  function loadSupabase(cb) {
    if (!AUTH || !AUTH.url) return cb(null);
    if (window.supabase) return cb(window.supabase.createClient(AUTH.url, AUTH.key));
    var s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
    s.onload = function () { cb(window.supabase.createClient(AUTH.url, AUTH.key)); };
    s.onerror = function () { cb(null); };
    document.head.appendChild(s);
  }

  function paintAuth(user) {
    var b = $('#btnAuth'), tx = $('#authTxt');
    if (user) {
      b.classList.add('on');
      var nm = (user.user_metadata && (user.user_metadata.full_name || user.user_metadata.name)) || (user.email || '').split('@')[0];
      tx.textContent = nm.split(' ')[0];
      b.title = user.email || '';
    } else { b.classList.remove('on'); tx.textContent = 'تسجيل الدخول'; b.title = ''; }
  }

  $('#btnAuth').onclick = function () {
    if (!AUTH || !AUTH.url) { note('تسجيل الدخول بجوجل لسه بيجهز. كل الأدوات شغالة من غير حساب.'); return; }
    loadSupabase(function (client) {
      if (!client) { note('مش قادر أوصل لخدمة التسجيل دلوقتي. جرّب تاني بعد شوية.'); return; }
      sb = client;
      if (sb.auth.getUser) {
        sb.auth.getUser().then(function (r) {
          if (r && r.data && r.data.user) { signOut(); } else { signIn(); }
        });
      } else signIn();
    });
  };
  function signIn() {
    sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } });
  }
  function signOut() { sb.auth.signOut().then(function () { paintAuth(null); }); }

  if (AUTH && AUTH.url) {
    loadSupabase(function (client) {
      if (!client) return; sb = client;
      client.auth.getSession().then(function (r) { paintAuth(r && r.data && r.data.session ? r.data.session.user : null); });
      client.auth.onAuthStateChange(function (_e, s) { paintAuth(s ? s.user : null); });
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
  window.addEventListener('scroll', function () { $('#top').classList.toggle('stuck', window.scrollY > 8); }, { passive: true });

  window.__openTool = openTool;
  window.__closeTool = function () { var x = document.querySelector('.sk-x') || document.querySelector('.mx-x'); if (x) x.click(); };

  /* ---------- boot ---------- */
  $('#heroCount').textContent = TOOLS.length + ' أداة';
  $('#footCount').textContent = TOOLS.length;
  $('#stTools').textContent = TOOLS.length;
  renderCats(); renderFeat(); renderAll();
  var h = decodeURIComponent((location.hash || '').slice(1));
  if (h && BYID[h]) setTimeout(function () { openTool(h); }, 60);
})();

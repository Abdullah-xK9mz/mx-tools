/* مِكس — game skin loader: one stylesheet per game, plus a stage + cover image */
(function () {
  var G = ('xo g2048 snakeg c4 mines slide wordle hangman anagram memgame flags nummem simon ' +
    'reversi checkers breakout flappy runner tetris shooter reaction stroop mathsprint ' +
    'stack3d lanes3d space3d rps guess quiz piano dice score decide teamrnd typetest typetestx ' +
    'truthdare wyr trivia riddles ship horoscope personality ttlie challenge quote fun randpick teams').split(' ');
  var IS = {}; G.forEach(function (i) { IS[i] = 1; });
  var loaded = {};
  var NAMES = {};

  function css(id) {
    if (loaded[id]) return; loaded[id] = 1;
    var l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = 'gcss/' + id + '.css?v=2'; l.setAttribute('data-g', id);
    document.head.appendChild(l);
  }
  function shared() {
    if (loaded.__s) return; loaded.__s = 1;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'gskin.css?v=2';
    document.head.appendChild(l);
  }

  /* tag the generic game DOM with semantic hooks the per-game css can hit */
  function tag(card, id) {
    if (!card) return;
    card.classList.add('gstage');
    var cv = card.querySelector('canvas'); if (cv) cv.classList.add('g-canvas');
    [].forEach.call(card.querySelectorAll('div'), function (d) {
      if (d.classList.contains('g-board')) return;
      if (/grid/.test(d.style.display || '') && d.children.length > 3) d.classList.add('g-board');
    });
    [].forEach.call(card.querySelectorAll('.g-board > *'), function (c) {
      c.classList.add('g-cell');
      if (c.dataset.v === undefined && !c.dataset.k) {
        var tx = (c.textContent || '').trim(), bg = c.style.background || '';
        if (id === 'xo') c.dataset.v = tx ? tx.toLowerCase() : '';
        else if (id === 'mines') c.dataset.v = tx;
        else if (id === 'g2048') c.dataset.v = tx;
        else if (id === 'snakeg') {
          if (/231, 76, 60|e74c3c/.test(bg)) c.dataset.k = 'food';
          else if (/46, 204, 113|2ecc71/.test(bg)) c.dataset.k = 'head';
          else if (/39, 174, 96|27ae60/.test(bg)) c.dataset.k = 'body';
          else c.dataset.k = '';
        } else if (id === 'c4') {
          if (/229, 72, 77|e5484d/.test(bg)) c.dataset.v = '1';
          else if (/229, 165, 10|e5a50a/.test(bg)) c.dataset.v = '2';
          else c.dataset.v = '';
        }
      }
    });
    [].forEach.call(card.querySelectorAll('button'), function (b) {
      if (b.closest('.g-board')) { b.classList.add('g-cell'); return; }
      if (b.closest('.gx-pad')) { b.classList.add('g-padbtn'); return; }
      b.classList.add('g-btn');
    });
    [].forEach.call(card.querySelectorAll('.mx-lbl'), function (m) { m.classList.add('g-msg'); });
    [].forEach.call(card.querySelectorAll('.gx-hud'), function (m) { m.classList.add('g-hud'); });
    [].forEach.call(card.querySelectorAll('.gx-wrap'), function (m) { m.classList.add('g-wrap'); });
  }

  function cover(ov, id) {
    if (ov.querySelector('.g-cover')) return;
    var t = (window.CATALOG ? CATALOG.tools.filter(function (x) { return x[0] === id; })[0] : null);
    var name = t ? t[3] : (NAMES[id] || '');
    var el = document.createElement('div');
    el.className = 'g-cover';
    el.innerHTML = '<img src="images/games/' + id + '.jpg" alt="" loading="lazy" onerror="this.parentNode.classList.add(\'noimg\')">' +
      '<span class="g-cover-fb">' + (window.MXI ? MXI(MXI.forTool(id, name) || 'grid', 44) : '') + '</span>' +
      '<span class="g-cover-t">' + name + '</span>';
    var hd = ov.querySelector('.mx-card-h');
    if (hd && hd.nextSibling) ov.querySelector('.mx-card').insertBefore(el, hd.nextSibling);
    else if (hd) hd.parentNode.appendChild(el);
    else ov.appendChild(el);
  }

  function decorate(id) {
    if (!IS[id]) return;
    shared(); css(id);
    var ov = document.querySelector('.mx-ov');
    if (!ov || ov.dataset.tool !== id) return;
    ov.classList.add('gpage'); ov.setAttribute('data-g', id);
    cover(ov, id);
    var card = ov.querySelector('.mx-card-b') || ov.querySelector('.mx-card');
    if (!card) return;
    tag(card, id);
    if (card.__gobs) return;
    card.__gobs = new MutationObserver(function () {
      if (card.__gt) return;
      card.__gt = setTimeout(function () { card.__gt = 0; tag(card, id); }, 60);
    });
    card.__gobs.observe(card, { childList: true, subtree: true });
  }

  setInterval(function () {
    var ov = document.querySelector('.mx-ov');
    if (!ov) return;
    var id = ov.getAttribute('data-tool');
    if (!id || !IS[id]) return;
    if (!ov.classList.contains('gpage')) { decorate(id); return; }
    var card = ov.querySelector('.mx-card-b') || ov.querySelector('.mx-card');
    if (card) tag(card, id);
  }, 350);

  var prev = window.__openTool;
  window.__openTool = function (id) {
    var r = prev.apply(this, arguments);
    setTimeout(function () { decorate(id); }, 80);
    setTimeout(function () { decorate(id); }, 420);
    return r;
  };
  window.addEventListener('hashchange', function () {
    var id = decodeURIComponent((location.hash || '').slice(1));
    if (IS[id]) setTimeout(function () { decorate(id); }, 120);
  });
  if (document.readyState !== 'loading') {
    var h = decodeURIComponent((location.hash || '').slice(1)); if (IS[h]) setTimeout(function () { decorate(h); }, 300);
  } else document.addEventListener('DOMContentLoaded', function () {
    var h = decodeURIComponent((location.hash || '').slice(1)); if (IS[h]) setTimeout(function () { decorate(h); }, 300);
  });
})();

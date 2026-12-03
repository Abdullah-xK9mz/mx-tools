(function () {
  var P = { 2: ['#eee4da', '#776e65'], 4: ['#ede0c8', '#776e65'], 8: ['#f2b179', '#fff'], 16: ['#f59563', '#fff'], 32: ['#f67c5f', '#fff'], 64: ['#f65e3b', '#fff'], 128: ['#edcf72', '#fff'], 256: ['#edcc61', '#fff'], 512: ['#edc850', '#fff'], 1024: ['#edc53f', '#fff'], 2048: ['#edc22e', '#fff'] };
  function arrows(card) { var m = {}; [].forEach.call(card.querySelectorAll('button'), function (b) { var t = b.textContent; if (/⬆/.test(t)) m.u = b; if (/⬇/.test(t)) m.d = b; if (/⬅/.test(t)) m.l = b; if (/➡/.test(t)) m.r = b; }); return m; }
  function swipe(grid, card) {
    if (grid.dataset.sw) return; grid.dataset.sw = 1; var x0, y0; grid.style.touchAction = 'none';
    grid.addEventListener('touchstart', function (e) { var t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; }, { passive: true });
    grid.addEventListener('touchend', function (e) { var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0, a = arrows(card); if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return; var k = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u'); if (a[k]) a[k].click(); }, { passive: true });
  }
  function fit(grid, card) {
    if (grid.dataset.fit) return; var w = grid.getBoundingClientRect().width, avail = card.getBoundingClientRect().width - 32; if (!w || avail <= 0) return;
    grid.dataset.fit = 1; var z = Math.min(1.9, avail / w); if (z > 1.05) grid.style.zoom = z.toFixed(2);
  }
  function up() {
    var ov = document.querySelector('.mx-ov'); if (!ov) return; var id = ov.dataset.tool; if (!/^(c4|g2048|snakeg|xo)$/.test(id)) return;
    var card = ov.querySelector('.mx-card-b'); if (!card) return;
    var grid = [].filter.call(card.querySelectorAll('div'), function (d) { return d.style.display === 'grid'; })[0]; if (!grid) return;
    fit(grid, card);
    if (id === 'c4') { grid.style.background = '#1e40af'; grid.style.padding = '8px'; grid.style.borderRadius = '16px'; grid.style.width = 'max-content'; grid.style.margin = '0 auto'; [].forEach.call(grid.children, function (b) { if (/42, ?42, ?53/.test(b.style.background)) b.style.background = '#0b1020'; }); }
    if (id === 'g2048') { grid.style.background = '#bbada0'; grid.style.padding = '6px'; grid.style.borderRadius = '12px'; grid.style.width = 'max-content'; grid.style.margin = '6px auto'; [].forEach.call(grid.children, function (c) { var v = +c.textContent; if (!v) { c.style.background = 'rgba(238,228,218,.35)'; c.textContent = ''; return; } var p = P[v] || ['#3c3a32', '#fff']; c.style.background = p[0]; c.style.color = p[1]; c.style.fontSize = v > 999 ? '16px' : '22px'; }); swipe(grid, card); }
    if (id === 'xo') { grid.style.background = '#1f2937'; grid.style.padding = '8px'; grid.style.borderRadius = '16px'; grid.style.width = 'max-content'; grid.style.margin = '8px auto'; if (!grid.style.zoom) grid.style.zoom = '1.5'; [].forEach.call(grid.children, function (b) { var t = (b.textContent || '').trim(); b.style.background = t ? (/[Xx✕❌]/.test(t) ? '#2563eb' : '#e11d48') : '#374151'; b.style.color = '#fff'; b.style.borderColor = 'transparent'; b.style.fontWeight = '800'; }); }
    if (id === 'snakeg') { grid.style.background = '#14532d'; grid.style.padding = '4px'; grid.style.borderRadius = '12px'; grid.style.width = 'max-content'; grid.style.margin = '6px auto'; swipe(grid, card); }
  }
  setInterval(up, 200);
})();

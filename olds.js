/* مِكس — small helpers for the classic board games: swipe + board fit (visuals live in gcss/) */
(function () {
  function arrows(card) {
    var m = {};
    [].forEach.call(card.querySelectorAll('button'), function (b) {
      var t = b.textContent;
      if (/⬆/.test(t)) m.u = b; if (/⬇/.test(t)) m.d = b; if (/⬅/.test(t)) m.l = b; if (/➡/.test(t)) m.r = b;
    });
    return m;
  }
  function swipe(grid, card) {
    if (grid.dataset.sw) return; grid.dataset.sw = 1;
    var x0, y0; grid.style.touchAction = 'none';
    grid.addEventListener('touchstart', function (e) { var t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; }, { passive: true });
    grid.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0, a = arrows(card);
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
      var k = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u');
      if (a[k]) a[k].click();
    }, { passive: true });
  }
  function up() {
    var ov = document.querySelector('.mx-ov'); if (!ov) return;
    var id = ov.dataset.tool; if (!/^(g2048|snakeg)$/.test(id)) return;
    var card = ov.querySelector('.mx-card-b'); if (!card) return;
    var grid = card.querySelector('.g-board'); if (!grid) return;
    swipe(grid, card);
  }
  setInterval(up, 400);
})();

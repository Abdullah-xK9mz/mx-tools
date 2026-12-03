(function () {
  function grow(t) { t.style.height = 'auto'; t.style.height = Math.max(64, t.scrollHeight + 4) + 'px'; }
  function fix(card) {
    var ov = card.closest('.mx-ov'); if (!ov || ov.dataset.cat === 'games') return;
    [].forEach.call(card.querySelectorAll('textarea'), function (t) {
      if (t.dataset.lx) { grow(t); return; }
      var lab = t.previousElementSibling, txt = lab ? (lab.textContent || '') : '';
      if (t.readOnly || /النتيجة|الناتج/.test(txt)) { t.dataset.lx = 1; t.classList.add('lx-res'); t.readOnly = true; t.rows = 1; if (lab) lab.classList.add('lx-lab'); grow(t); }
    });
    [].forEach.call(card.querySelectorAll('input.mx-in'), function (i) {
      if (i.dataset.lx) return; i.dataset.lx = 1;
      var v = i.value || '', ph = i.placeholder || '';
      if (i.type === 'number' || /^-?[0-9.,]+$/.test(v) && !/[a-zA-Z\u0600-\u06FF]/.test(v) && v.length < 14) { i.classList.add('lx-num'); if (i.type === 'text') i.setAttribute('inputmode', 'decimal'); }
    });
  }
  setInterval(function () { var c = document.querySelector('.mx-ov .mx-card'); if (c) fix(c); }, 250);
})();

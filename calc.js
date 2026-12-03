(function () {
  var ref = document.getElementById('cats'); if (!ref) return;
  var st = document.createElement('style');
  st.textContent = '.qc{max-width:380px;margin:0 auto;border:1px solid var(--line,#d4d4d8);border-radius:20px;padding:14px;direction:ltr}.qc-d{text-align:right;min-height:74px;display:flex;flex-direction:column;justify-content:flex-end;padding:4px 8px 10px;overflow:hidden}.qc-e{font-size:14px;opacity:.6;min-height:20px;word-break:break-all}.qc-r{font-size:34px;font-weight:700;word-break:break-all}.qc-k{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.qc-k button{height:52px;border-radius:14px;border:1px solid var(--line,#d4d4d8);background:transparent;color:inherit;font:inherit;font-size:20px;font-weight:600;cursor:pointer;touch-action:manipulation}.qc-k button:active{transform:scale(.95)}.qc-k .op{background:rgba(127,127,127,.15)}.qc-k .eq{background:var(--fg,#111);color:var(--bg,#fff)}html[data-theme=dark] .qc-k .eq{background:#fff;color:#000}';
  document.head.appendChild(st);
  var sec = document.createElement('section'); sec.className = 'wrap sec'; sec.id = 'qcalc';
  sec.innerHTML = '<div class="sec-h"><h2>حاسبة سريعة</h2><p>اضغط وخد النتيجة فورًا</p></div><div class="qc"><div class="qc-d"><div class="qc-e" id="qcE"></div><div class="qc-r" id="qcR">0</div></div><div class="qc-k" id="qcK"></div></div>';
  ref.parentNode.insertBefore(sec, ref);
  var e = '', last = '', E = document.getElementById('qcE'), R = document.getElementById('qcR');
  function calc(s) {
    var t = s.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'), out = [], ops = [], i = 0, pr = { '+': 1, '-': 1, '*': 2, '/': 2 }, prev = null;
    function pop() { var o = ops.pop(), b = out.pop(), a = out.pop(); if (a === undefined || b === undefined) throw 0; out.push(o === '+' ? a + b : o === '-' ? a - b : o === '*' ? a * b : a / b); }
    while (i < t.length) {
      var c = t[i];
      if (/[0-9.]/.test(c)) { var n = ''; while (i < t.length && /[0-9.]/.test(t[i])) n += t[i++]; if (isNaN(+n)) throw 0; out.push(+n); prev = 'n'; continue; }
      if (c === '(') { ops.push(c); prev = '('; } else if (c === ')') { while (ops.length && ops[ops.length - 1] !== '(') pop(); if (!ops.length) throw 0; ops.pop(); prev = 'n'; }
      else if (c === '%') { out.push(out.pop() / 100); }
      else if (pr[c]) { if ((prev === null || prev === '(' || prev === 'o') && c === '-') { out.push(0); } else if (prev !== 'n') throw 0; while (ops.length && pr[ops[ops.length - 1]] >= pr[c]) pop(); ops.push(c); prev = 'o'; }
      else throw 0; i++;
    }
    while (ops.length) { if (ops[ops.length - 1] === '(') throw 0; pop(); }
    if (out.length !== 1 || !isFinite(out[0])) throw 0; return out[0];
  }
  function fmt(x) { return String(+x.toPrecision(12)); }
  function show() { E.textContent = e; try { R.textContent = e ? (function () { try { return fmt(calc(e.replace(/[+\-×÷−(.]$/, ''))); } catch (z) { return last || '0'; } })() : '0'; } catch (z) { } }
  var K = [['AC', 'op'], ['(', 'op'], [')', 'op'], ['÷', 'op'], ['7'], ['8'], ['9'], ['×', 'op'], ['4'], ['5'], ['6'], ['−', 'op'], ['1'], ['2'], ['3'], ['+', 'op'], ['0'], ['.'], ['⌫', 'op'], ['=', 'eq']];
  var kb = document.getElementById('qcK');
  K.forEach(function (k) {
    var b = document.createElement('button'); b.textContent = k[0]; if (k[1]) b.className = k[1];
    b.onclick = function () {
      var v = k[0];
      if (v === 'AC') { e = ''; last = ''; } else if (v === '⌫') e = e.slice(0, -1);
      else if (v === '=') { try { var r = fmt(calc(e)); last = r; e = r; R.textContent = r; E.textContent = ''; return; } catch (z) { R.textContent = 'خطأ'; return; } }
      else e += v;
      show();
    };
    kb.appendChild(b);
  });
})();

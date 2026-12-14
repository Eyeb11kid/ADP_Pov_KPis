/* Column order inside each period group: Actual | Fcst | Plan | variances.
   Source tables list Plan before Fcst; this swaps each adjacent Plan/Fcst pair (header cell + every body cell) once per table, before the
   other table scripts run. The "bs" (band start) marker moves with the position so the Comparison band keeps its left border. */
(function () {
  function txt(th) { return (th.textContent || '').replace(/\s+/g, ' ').trim(); }
  function grp(th) { var m = /(?:^|\s)g([1-5])(?:\s|$)/.exec(th.className); return m ? m[1] : null; }
  function isPlan(th) { return th.classList.contains('gp') && /^Plan$/i.test(txt(th)); }
  function isFcst(th) { return !th.classList.contains('gk') && (th.hasAttribute('data-fc') || /^(Fcst|Working Fcst|Published Fcst)$/i.test(txt(th))); }
  function isVP(th) { return /^Var Plan$/i.test(txt(th)); }
  function isVF(th) { return /^Var (Forecast|FC|Working Fcst|Wrk Fcst)$/i.test(txt(th)); }
  function swapBs(a, b) { if (a.classList.contains('bs')) { a.classList.remove('bs'); b.classList.add('bs'); } }
  function run(tbl) {
    var head = tbl.tHead; if (!head) return;
    var leaf = head.querySelector('tr.wp-col-row') || head.rows[head.rows.length - 1]; if (!leaf) return;
    if (!leaf.cells.length || !tbl.tBodies[0] || !tbl.tBodies[0].rows.length) return; /* built later by script: retry on the next pass */
    var ths = Array.prototype.slice.call(leaf.cells), pairs = [];
    for (var i = 0; i < ths.length - 1; i++) {
      if (isPlan(ths[i]) && isFcst(ths[i + 1]) && grp(ths[i]) === grp(ths[i + 1])) { pairs.push(i); i++; }
      else if (isVP(ths[i]) && isVF(ths[i + 1]) && grp(ths[i]) === grp(ths[i + 1])) { pairs.push(i); i++; }
    }
    if (!pairs.length) return; /* already in the new order, or nothing to swap */
    var rows = []; Array.prototype.forEach.call(tbl.tBodies, function (tb) { rows = rows.concat(Array.prototype.slice.call(tb.rows)); });
    pairs.forEach(function (i) {
      var p = ths[i], f = ths[i + 1]; swapBs(p, f); leaf.insertBefore(f, p);
      rows.forEach(function (tr) {
        var a = tr.cells[i + 2], b = tr.cells[i + 3];
        if (!a || !b || tr.cells.length < ths.length + 2) return;
        swapBs(a, b); tr.insertBefore(b, a);
      });
    });
  }
  var busy = false;
  function all() { Array.prototype.forEach.call(document.querySelectorAll('table.wp-grid'), run); }
  window.polarisPlanFcstOrder = all;
  all();
  if (document.readyState !== 'complete') window.addEventListener('load', all);
  /* tables rebuilt by page scripts (e.g. the Sales Analysis channel table): swap them once their rows exist */
  if (window.MutationObserver) new MutationObserver(function () { if (busy) return; busy = true; try { all(); } finally { setTimeout(function () { busy = false; }, 0); } }).observe(document.body || document.documentElement, { childList: true, subtree: true });
})();

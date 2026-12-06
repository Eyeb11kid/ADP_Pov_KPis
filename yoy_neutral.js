/* YoY columns in data tables render in a neutral colour (never red or green; the direction arrow and sign are kept).
   Finds every column whose header text contains "YoY" (any header row, colspan/rowspan aware) and tags its body cells
   with .yoy-neu. Re-runs when tables are rebuilt. Display only; values and signs are unchanged. */
(function () {
  'use strict';
  var css = '.yoy-neu, .yoy-neu.fav, .yoy-neu.unf, .yoy-neu.neu, td.yoy-neu.fav, td.yoy-neu.unf { color: #424b57 !important; background: transparent; }' +
            '.yoy-neu::before { color: #424b57 !important; }' +
            'td.yoy-neu:hover, td.yoy-neu.fav:hover, td.yoy-neu.unf:hover, td.yoy-neu.neu:hover { background-color: #eef0f3 !important; }';
  var st = document.createElement('style'); st.setAttribute('data-yoy-neutral', ''); st.textContent = css; document.head.appendChild(st);

  function cols(table) {
    var rows = table.tHead ? Array.prototype.slice.call(table.tHead.rows) : [];
    var yoy = {}, grid = [];
    rows.forEach(function (tr, r) {
      grid[r] = grid[r] || [];
      var c = 0;
      Array.prototype.forEach.call(tr.cells, function (th) {
        while (grid[r][c]) c++;
        var cs = th.colSpan || 1, rs = th.rowSpan || 1, isY = /YoY/i.test(th.textContent) && cs === 1;
        for (var i = 0; i < rs; i++) for (var j = 0; j < cs; j++) { grid[r + i] = grid[r + i] || []; grid[r + i][c + j] = true; }
        if (isY) yoy[c] = true;
        c += cs;
      });
    });
    return yoy;
  }
  function apply() {
    Array.prototype.forEach.call(document.querySelectorAll('table'), function (t) {
      var y = cols(t);
      if (!Object.keys(y).length) return;
      Array.prototype.forEach.call(t.tBodies, function (tb) {
        Array.prototype.forEach.call(tb.rows, function (tr) {
          var c = 0;
          Array.prototype.forEach.call(tr.cells, function (td) {
            if (y[c] && (td.colSpan || 1) === 1) td.classList.add('yoy-neu');
            c += td.colSpan || 1;
          });
        });
      });
    });
  }
  var timer;
  function later() { clearTimeout(timer); timer = setTimeout(apply, 60); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
  window.addEventListener('load', apply);
  document.addEventListener('cfo:periods', later);
  new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true });
})();

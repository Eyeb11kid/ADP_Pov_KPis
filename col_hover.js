/* Column hover for table.wp-grid: pointing at a data cell highlights its whole column (header + every row). Label and comment columns are skipped. */
(function () {
  var cur = null, cells = [];
  function clear() { cells.forEach(function (c) { c.classList.remove('ch'); }); cells = []; cur = null; }
  function paint(tbl, idx, leafIdx) {
    var key = tbl.id + '|' + idx; if (cur === key && cells.length) return; clear(); cur = key;
    var leaf = tbl.querySelector('thead tr.wp-col-row');
    if (leaf && leaf.cells[leafIdx]) cells.push(leaf.cells[leafIdx]);
    Array.prototype.forEach.call(tbl.tBodies, function (tb) {
      Array.prototype.forEach.call(tb.rows, function (tr) { if (tr.cells.length > idx) cells.push(tr.cells[idx]); });
    });
    cells.forEach(function (c) { c.classList.add('ch'); });
  }
  document.addEventListener('mouseover', function (e) {
    var c = e.target.closest && e.target.closest('table.wp-grid td, table.wp-grid th');
    if (!c) { if (cells.length) clear(); return; }
    var tbl = c.closest('table'), tr = c.parentNode, i = c.cellIndex, inHead = tr.parentNode.tagName === 'THEAD';
    if (inHead && !tr.classList.contains('wp-col-row')) { clear(); return; }
    var idx = inHead ? i + 2 : i; if (idx < 2 || c.classList.contains('cx') || c.classList.contains('cv')) { clear(); return; }
    if (tr.cells.length < (inHead ? 1 : 30) && !inHead) { clear(); return; }
    paint(tbl, idx, idx - 2);
  });
  document.addEventListener('mouseleave', clear);
  document.addEventListener('mouseout', function (e) { if (!e.relatedTarget) clear(); });
})();

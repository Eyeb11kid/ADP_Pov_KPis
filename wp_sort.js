/* Column sort for every table.wp-grid / table.epm-table (same behaviour as the Management P&L tables on the Executive dashboard):
   click a column header: ascending, again: descending, again: original order. Display only.
   Hierarchical tables (rows with data-id / data-parent) sort among siblings only, so each child stays under its parent; top-level rows
   keep their place, section / total rows stay at the end of their group and rows with no value always sort last. Flat tables
   (no parent rows) sort every row. Tables that are rebuilt by a page script (period / filter changes) are picked up again automatically. */
(function () {
  'use strict';
  var UP = 'M7 14L12 9L17 14H7Z', DOWN = 'M7 10L12 15L17 10H7Z'; // Waypoint action-menu-close / action-menu-open
  var NUM = /^[+\u2212\-(]*\$?\(?[\d,]*\.?\d+\)?(%|bps|[KMBx])?$/;
  var MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };

  function val(s) {
    var t = String(s || '').replace(/\s+/g, ''), d;
    if (!/[A-Za-z0-9]/.test(t)) return null;
    d = /^(\d{1,2})-([A-Za-z]{3})-(\d{2,4})$/.exec(t); // 04-Oct-22
    if (d && MON[d[2].toLowerCase()] !== undefined) { var y = +d[3]; return { n: Date.UTC(y < 100 ? 2000 + y : y, MON[d[2].toLowerCase()], +d[1]) }; }
    if (NUM.test(t)) {
      var v = parseFloat(t.replace(/[^0-9.]/g, ''));
      return isNaN(v) ? { s: t } : { n: /^\(|^[\u2212-]/.test(t) ? -v : v };
    }
    return { s: String(s).replace(/\s+/g, ' ').trim() };
  }
  function cmp(x, y) { // x, y: non-null values
    if (x.n !== undefined && y.n !== undefined) return x.n - y.n;
    if (x.n !== undefined) return -1;
    if (y.n !== undefined) return 1;
    return x.s.localeCompare(y.s, undefined, { numeric: true, sensitivity: 'base' });
  }

  function init(tbl) {
    var thead = tbl.tHead, tbody = tbl.tBodies[0];
    if (!thead || !tbody || thead.querySelector('.wp-sort') || tbl.hasAttribute('data-nosort')) return;
    var hrow = thead.querySelector('tr.wp-col-row') || thead.rows[thead.rows.length - 1];
    if (!hrow || !tbody.rows.length) return;
    var heads = Array.prototype.slice.call(hrow.cells), rows, kids, flat, rowSet;
    var state = { col: -1, dir: 0 };

    function collect() {
      var all = Array.prototype.slice.call(tbody.rows), xr = all.filter(function (r) { return r.classList.contains('xr'); });
      rows = xr.length ? xr : all;
      kids = {}; flat = true; rowSet = [];
      rows.forEach(function (r, i) {
        r._o = i; rowSet.push(r);
        var p = r.getAttribute('data-parent') || '';
        if (p) flat = false;
        (kids[p] = kids[p] || []).push(r);
      });
    }
    function cell(r, i) { if (i === -2) return r.cells[0]; return r.children[r.children.length - heads.length + i]; }
    function order() {
      var out = [];
      function walk(parentId, sortable) {
        var list = (kids[parentId] || []).slice();
        if (sortable && state.dir) {
          var top = parentId === ''; // top-level rows are sorted as a group (with their children) and nothing is pinned
          var last = top ? [] : list.filter(function (r) { return r.classList.contains('xk-total') || r.classList.contains('xk-sect'); });
          var first = top ? [] : list.filter(function (r) { return r.classList.contains('xk-band'); });
          var free = list.filter(function (r) { return last.indexOf(r) < 0 && first.indexOf(r) < 0; });
          var v = function (r) { var c = cell(r, state.col); if (!c) return null; var t = c.textContent; if (state.col === -2) { var l = c.querySelector('.wp-ltx'); t = l ? l.textContent : t.replace(/^\s*[+\u2212-]\s*(?=\D)/, ''); return t.trim() ? { s: t.trim() } : null; } return val(t); };
          free.sort(function (a, b) {
            var x = v(a), y = v(b);
            if (!x && !y) return a._o - b._o;
            if (!x) return 1;
            if (!y) return -1;
            var d = cmp(x, y);
            return d ? d * state.dir : a._o - b._o;
          });
          list = first.concat(free, last);
        }
        list.forEach(function (r) {
          out.push(r);
          var id = r.getAttribute('data-id');
          if (id) walk(id, true);
        });
      }
      // top-level rows are sorted too when there are several of them (a flat list, or a P&L of separate lines); a table with only one or two
      // top-level rows (a single tree) keeps them in place and sorts the siblings under each parent
      walk('', flat || (kids[''] || []).length >= 5);
      return out;
    }
    function apply() {
      (state.dir ? order() : rows.slice().sort(function (a, b) { return a._o - b._o; })).forEach(function (r) { tbody.appendChild(r); });
      (labTh ? heads.concat([labTh]) : heads).forEach(function (h, k) {
        var i = h === labTh ? -2 : k;
        if (!h.querySelector('.wp-sort')) return;
        h.setAttribute('aria-sort', i === state.col && state.dir ? (state.dir > 0 ? 'ascending' : 'descending') : 'none');
        h.querySelector('.wp-sort-ic path').setAttribute('d', i === state.col && state.dir < 0 ? DOWN : UP);
      });
    }

    var labTh = null;
    (function () { // the row-label column header (spans the header rows, so it is not in the leaf row)
      var f = thead.rows[0] && thead.rows[0].cells[0];
      if (f && f.parentNode !== hrow && !f.classList.contains('wp-cc') && f.textContent.trim() && !f.querySelector('button, a')) labTh = f;
    })();
    collect();
    (labTh ? heads.concat([labTh]) : heads).forEach(function (h, k) {
      var i = h === labTh ? -2 : k;
      if (h.classList.contains('wp-cc') || h.querySelector('button:not(.wp-pf), a') || !h.textContent.trim()) return;
      var b = document.createElement('button'), ta = window.getComputedStyle(h).textAlign;
      b.type = 'button'; b.className = 'wp-sort';
      b.style.justifyContent = (ta === 'left' || ta === 'start') ? 'flex-start' : ta === 'center' ? 'center' : 'flex-end';
      b.setAttribute('aria-label', 'Sort by ' + h.textContent.trim());
      var pf = h.querySelector('.wp-pf'); while (h.firstChild) { if (h.firstChild === pf) { pf.remove(); continue; } b.appendChild(h.firstChild); }
      b.insertAdjacentHTML('beforeend', '<svg class="wp-sort-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="' + UP + '"/></svg>');
      h.appendChild(b);
      if (pf) h.insertBefore(pf, b); /* fold button stays to the left of the label */
      h.setAttribute('aria-sort', 'none');
      b.addEventListener('click', function () {
        if (state.col !== i) { state.col = i; state.dir = 1; }
        else if (state.dir === 1) state.dir = -1;
        else { state.dir = 0; state.col = -1; }
        apply();
      });
    });
    // the page rebuilt the rows (same header): start again from the new rows
    tbl._wpSortCheck = function () {
      var r0 = tbody.rows[0];
      if (r0 && rowSet.indexOf(r0) < 0 && rowSet.indexOf(tbody.rows[tbody.rows.length - 1]) < 0) { collect(); state.col = -1; state.dir = 0; apply(); }
    };
  }

  var queued = false;
  function scan() {
    queued = false;
    Array.prototype.forEach.call(document.querySelectorAll('table.wp-grid, table.epm-table'), function (t) {
      init(t);
      if (t._wpSortCheck) t._wpSortCheck();
    });
  }
  function schedule() { if (!queued) { queued = true; setTimeout(scan, 0); } }
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  scan();
})();

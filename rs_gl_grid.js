/* RS transaction detail: General Ledger grid (shared by RS and NAS transaction detail).
   - header row + filter row sticky at the top of the scroll area, content flows under them
   - a select filter under every column header, plus one search box that matches every column
   - badges for Region, Product, Category, JRNL_Code and RVRSL_Code
   - 20 rows per page (sample data: 60 rows = 3 pages)
   Data: window.RS_GL_ROWS (rs_gl_sample.js), columns follow RS_GL_v1.xls.xlsx plus Debit / Credit.
   Rows hidden by a filter get class "gl-f" (the Excel export skips them); rows off the current page get "gl-pg". */
(function () {
  'use strict';
  var tbl = document.getElementById('glTable'), DATA = window.GL_ROWS || window.RS_GL_ROWS || window.NAS_GL_ROWS;
  if (!tbl || !DATA) return;
  var PAGE = 20;
  var COLS = [
    ['Region', 't'], ['Prd', 't'], ['Month', 't'], ['SubAcct (Trim)', 't'], ['Acct', 't'], ['Acct1', 't'], ['Acct2', 't'], ['Acct2 (2)', 't'],
    ['Product', 'b'], ['Category', 'b'], ['JRNL_Code', 'b'], ['RVRSL_Code', 'b'], ['Region (2)', 't'], ['LOB', 't'], ['DEPT', 't'], ['ACCT', 't'],
    ['SUBACCT', 't'], ['IC', 't'], ['PROD', 't'], ['Location', 't'], ['Project', 't'], ['Country', 't'], ['Future1', 't'], ['Debit ($)', 'n'], ['Credit ($)', 'n']
  ];
  var BADGE = { /* column index -> value -> css class */
    0: { US01: 'gb-blue', US60: 'gb-teal' }, 12: { US01: 'gb-blue', US60: 'gb-teal' },
    8: { Large: 'gb-indigo', Mid: 'gb-sky', Small: 'gb-gray' },
    9: { AR: 'gb-amber', ASSET: 'gb-sky', HD: 'gb-indigo', SETUP: 'gb-gray', DCIO: 'gb-green' },
    10: { ACCR: 'gb-amber', MJE: 'gb-red', REV: 'gb-green', RCL: 'gb-indigo' },
    11: { RVR: 'gb-amber' }
  };
  /* a page can add or replace badge colours per column: window.GL_BADGES = { 8: {...}, 9: {...} } */
  if (window.GL_BADGES) Object.keys(window.GL_BADGES).forEach(function (k) { BADGE[k] = window.GL_BADGES[k]; });
  var state = { q: '', f: {}, page: 1, sort: -1, dir: 1 };
  var rows = DATA.map(function (r, i) { return { i: i, v: r.slice(), text: r.join(' ').toLowerCase() }; });

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function money(x) { return parseFloat(x).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function cell(c, v) {
    if (COLS[c][1] === 'n') return '<td class="num">' + money(v) + '</td>';
    if (COLS[c][1] === 'b') {
      if (v === '') return '<td><span class="gl-dash">—</span></td>';
      return '<td><span class="gl-badge ' + ((BADGE[c] || {})[v] || 'gb-gray') + '">' + esc(v) + '</span></td>';
    }
    if (BADGE[c] && BADGE[c][v]) return '<td><span class="gl-badge ' + BADGE[c][v] + '">' + esc(v) + '</span></td>';
    return '<td>' + (v === '' ? '<span class="gl-dash">—</span>' : esc(v)) + '</td>';
  }

  /* ---- header: titles row + filter row ---- */
  var h1 = '', h2 = '';
  COLS.forEach(function (c, i) {
    var vals = {}, n = DATA.length;
    DATA.forEach(function (r) { vals[r[i]] = true; });
    var opts = Object.keys(vals).sort(function (a, b) { return a.localeCompare(b, undefined, { numeric: true }); });
    h1 += '<th' + (c[1] === 'n' ? ' class="num"' : '') + ' data-c="' + i + '" tabindex="0" role="columnheader" aria-sort="none" title="Sort by ' + esc(c[0]) + '"><span class="gl-ttl">' + esc(c[0]) + '</span></th>';
    h2 += '<th' + (c[1] === 'n' ? ' class="num"' : '') + '><select class="gl-sel" data-c="' + i + '" aria-label="Filter ' + esc(c[0]) + '"><option value="">All</option>' +
      (c[1] === 'n' ? '' : opts.map(function (o) { return '<option value="' + esc(o) + '">' + (o === '' ? '(blank)' : esc(o)) + '</option>'; }).join('')) + '</select></th>';
  });
  tbl.innerHTML = '<thead><tr class="gl-heads">' + h1 + '</tr><tr class="gl-filters">' + h2 + '</tr></thead><tbody></tbody>';
  var body = tbl.tBodies[0];
  /* amount columns: filter by sign / zero instead of a long list of amounts */
  [23, 24].forEach(function (c) {
    var s = tbl.querySelector('.gl-sel[data-c="' + c + '"]');
    s.innerHTML = '<option value="">All</option><option value="nz">Has amount</option><option value="z">Zero</option>';
  });

  /* ---- rows ---- */
  rows.forEach(function (r) {
    var tr = document.createElement('tr');
    tr.innerHTML = r.v.map(function (v, c) { return cell(c, v); }).join('');
    r.tr = tr; body.appendChild(tr);
  });

  /* ---- pager ---- */
  var wrap = tbl.parentNode, pager = document.createElement('div');
  pager.className = 'gl-pager'; pager.setAttribute('role', 'navigation'); pager.setAttribute('aria-label', 'Ledger pagination');
  pager.innerHTML = '<span class="gl-count" id="glRowCount" aria-live="polite"></span><span class="gl-nav" id="glNav"></span>';
  wrap.insertAdjacentElement('afterend', pager);
  var countEl = pager.querySelector('#glRowCount'), navEl = pager.querySelector('#glNav');

  function matches(r) {
    if (state.q && r.text.indexOf(state.q) < 0) return false;
    for (var c in state.f) {
      var f = state.f[c], v = r.v[c];
      if (f === '') continue;
      if (c >= 23) { var z = parseFloat(v) === 0; if ((f === 'z') !== z) return false; }
      else if (v !== f) return false;
    }
    if (window.glLineCats && window.glLineCats.indexOf(r.v[9]) < 0) return false;
    return true;
  }
  function keyOf(r, c) { var v = r.v[c]; return c >= 23 ? parseFloat(v) : v; }

  function render(resetPage) {
    var list = rows.filter(matches);
    if (state.sort >= 0) list.sort(function (a, b) {
      var x = keyOf(a, state.sort), y = keyOf(b, state.sort);
      var d = typeof x === 'number' ? x - y : String(x).localeCompare(String(y), undefined, { numeric: true });
      return (d || a.i - b.i) * state.dir;
    });
    if (resetPage) state.page = 1;
    var pages = Math.max(1, Math.ceil(list.length / PAGE));
    if (state.page > pages) state.page = pages;
    var from = (state.page - 1) * PAGE, to = from + PAGE, on = {};
    list.forEach(function (r, k) { on[r.i] = k >= from && k < to; });
    list.forEach(function (r) { body.appendChild(r.tr); }); /* keep DOM order = sort order */
    rows.forEach(function (r) {
      var inList = r.i in on;
      r.tr.classList.toggle('gl-f', !inList);
      r.tr.classList.toggle('gl-pg', inList && !on[r.i]);
    });
    /* stats */
    var d = 0, c = 0; list.forEach(function (r) { d += parseFloat(r.v[23]); c += parseFloat(r.v[24]); });
    var net = d - c, fm = function (x) { return '$' + x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
    function set(id, t) { var e = document.getElementById(id); if (e) e.textContent = t; }
    set('statCount', list.length + ' Lines'); set('statDebit', fm(d)); set('statCredit', fm(c));
    set('statNet', (net < 0 ? '(' + fm(Math.abs(net)) + ')' : fm(net)));
    set('tableMatchLabel', 'Showing ' + list.length + ' of ' + rows.length + ' journal records');
    var empty = document.getElementById('glEmpty'); if (empty) empty.hidden = list.length > 0;
    countEl.textContent = list.length ? 'Showing ' + (from + 1) + '–' + Math.min(to, list.length) + ' of ' + list.length + ' rows' : 'No rows';
    /* page buttons */
    var h = '<button type="button" data-p="' + (state.page - 1) + '"' + (state.page <= 1 ? ' disabled' : '') + ' aria-label="Previous page">‹ Prev</button>';
    for (var p = 1; p <= pages; p++) h += '<button type="button" data-p="' + p + '"' + (p === state.page ? ' class="active" aria-current="page"' : '') + '>' + p + '</button>';
    h += '<button type="button" data-p="' + (state.page + 1) + '"' + (state.page >= pages ? ' disabled' : '') + ' aria-label="Next page">Next ›</button>';
    navEl.innerHTML = h;
    /* sort arrows */
    Array.prototype.forEach.call(tbl.querySelectorAll('.gl-heads th'), function (th) {
      th.setAttribute('aria-sort', +th.getAttribute('data-c') === state.sort ? (state.dir > 0 ? 'ascending' : 'descending') : 'none');
    });
    var sc = wrap.querySelector('.gl-scroll') || wrap; sc.scrollTop = 0;
  }

  navEl.addEventListener('click', function (e) { var b = e.target.closest('button[data-p]'); if (!b || b.disabled) return; state.page = +b.getAttribute('data-p'); render(false); });
  tbl.querySelector('.gl-filters').addEventListener('change', function (e) {
    var s = e.target.closest('.gl-sel'); if (!s) return; state.f[s.getAttribute('data-c')] = s.value; s.classList.toggle('on', s.value !== ''); render(true); syncClear();
  });
  function sortBy(th) {
    var c = +th.getAttribute('data-c');
    if (state.sort === c) { if (state.dir > 0) state.dir = -1; else { state.sort = -1; state.dir = 1; } } else { state.sort = c; state.dir = 1; }
    render(false);
  }
  tbl.querySelector('.gl-heads').addEventListener('click', function (e) { var th = e.target.closest('th'); if (th) sortBy(th); });
  tbl.querySelector('.gl-heads').addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('th')) { e.preventDefault(); sortBy(e.target.closest('th')); } });

  var search = document.getElementById('glSearch'), clear = document.getElementById('glClear');
  function syncClear() { if (!clear) return; var any = state.q || Object.keys(state.f).some(function (k) { return state.f[k] !== ''; }); clear.disabled = !any; }
  if (search) search.addEventListener('input', function () { state.q = search.value.toLowerCase().trim(); render(true); syncClear(); });
  if (clear) clear.addEventListener('click', function () {
    state.q = ''; state.f = {}; if (search) search.value = '';
    Array.prototype.forEach.call(tbl.querySelectorAll('.gl-sel'), function (s) { s.value = ''; s.classList.remove('on'); });
    render(true); syncClear();
  });

  window.glRender = render;
  render(true); syncClear();
})();

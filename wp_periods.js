/* Period toggle for the linked pages (same behaviour as the Executive dashboard, index.html). Second header bar, right of the Fiscal Period button:
   Month / QTD / YTD / FY are each on or off (several can be on; at least one stays on). It
   - shows or hides the matching period columns of every table.wp-grid that has period groups (th.wp-grp[data-grp]), and
   - adds one labelled Headline KPI row per selected period (a copy of the KPI strip under a period label). Display only; the figures are not recalculated.
   Only the periods the page's tables actually carry get a button. A page that handles its own columns can define window.cfoSetPeriods(list), as index.html does.
   Fires a "cfo:periods" event on document (detail: sorted array of period keys) and exposes window.wpApplyPeriods() to re-apply after a table is rebuilt.
   Load after the page's tables are built (end of <body>, before polaris_header.js). */
(function () {
  'use strict';
  var fy = document.querySelector('.app-subbar .fy-btn');
  if (!fy || document.getElementById('rsPeriod') || document.getElementById('cfoPeriods')) return;

  var ALL = window.WP_PERIODS || [['1', 'Month'], ['2', 'QTD'], ['3', 'YTD'], ['5', 'FY']]; /* a page may override the buttons, e.g. Sep / YTD / ROY / FY */
  var LBL = { '1': 'Month \u00B7 September', '2': 'QTD', '3': 'YTD', '4': 'ROY forecast', '5': 'FY forecast' };

  function grids() {
    return Array.prototype.slice.call(document.querySelectorAll('table.wp-grid')).filter(function (t) { return t.querySelector('th.wp-grp[data-grp]'); });
  }
  var avail = {};
  grids().forEach(function (t) {
    Array.prototype.forEach.call(t.querySelectorAll('th.wp-grp[data-grp]'), function (th) { avail[th.getAttribute('data-grp')] = true; });
  });
  var P = ALL.filter(function (p) { return avail[p[0]]; });
  if (!P.length) return;

  var on = {};
  on[P[0][0]] = true; // Month only on load
  if (window.POLARIS_PERIOD_MONTH_ON_LOAD) { on = {}; (window.POLARIS_PERIODS_ON_LOAD || [P[0][0]]).forEach(function (k) { if (avail[k]) on[k] = true; }); if (!Object.keys(on).length) on[P[0][0]] = true; }
  var PKEY = 'polaris.periods'; // shared by every linked page, so the Month / QTD / YTD / FY choice follows you
  try {
    var saved = (sessionStorage.getItem(PKEY) || '').split(',').filter(function (k) { return P.some(function (p) { return p[0] === k; }); });
    if (saved.length && !window.POLARIS_PERIOD_MONTH_ON_LOAD) { on = {}; saved.forEach(function (k) { on[k] = true; }); }
  } catch (e) {}

  /* ---------- columns ---------- */
  function setColumns(list) {
    var want = {};
    list.forEach(function (g) { want[g] = true; });
    grids().forEach(function (tbl) {
      list.forEach(function (g) { // a period switched on is shown expanded
        var gb = tbl.querySelector('th.wp-grp[data-grp="' + g + '"] .wp-gt');
        if (gb && gb.getAttribute('aria-expanded') !== 'true') gb.click();
      });
      Array.prototype.forEach.call(tbl.querySelectorAll('th, td'), function (c) {
        var g = c.getAttribute('data-grp'), m = /(?:^|\s)g([1-5])(?:\s|$)/.exec(c.className);
        g = g || (m && m[1]);
        if (g) c.classList.toggle('cx', !want[g]);
      });
    });
  }

  /* ---------- KPI rows ---------- */
  var hk = document.getElementById('headline-kpis'), extra = null, lbl0 = null;
  /* Dummy figures for the extra rows: money amounts ($..K / M / B) are scaled by a fixed factor per period; %, bps and counts are kept as they are */
  var SCALE = { '1': 1, '2': 3, '3': 9, '4': 3, '5': 12 };
  var NAME = { '1': 'September', '2': 'QTD', '3': 'YTD', '4': 'ROY', '5': 'FY' };
  function dummy(root, g) {
    var f = SCALE[g];
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (t) {
      t.nodeValue = t.nodeValue.replace(/Plan \u00B7 September/, 'Plan \u00B7 ' + NAME[g]).replace(/\$([\d,]*\.?\d+)([KMB])/g, function (m, num, u) {
        var v = parseFloat(num.replace(/,/g, '')) * f, d = /\./.test(num) ? 1 : 0;
        if (u === 'M' && v >= 1000) { v = v / 1000; u = 'B'; d = 2; }
        return '$' + v.toFixed(d).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + u;
      });
    });
  }
  function label(text) {
    var l = document.createElement('div');
    l.className = 'hkpi-row-lbl'; l.textContent = text;
    return l;
  }
  function setKpiRows(list) {
    if (!hk || !hk.parentNode) return;
    if (!extra) {
      extra = document.createElement('div');
      hk.parentNode.insertBefore(extra, hk.nextSibling);
      lbl0 = label('');
      hk.parentNode.insertBefore(lbl0, hk);
    }
    extra.textContent = '';
    var multi = list.length > 1;
    lbl0.hidden = !multi; lbl0.textContent = LBL[list[0]];
    list.slice(1).forEach(function (g) {
      var c = hk.cloneNode(true);
      c.removeAttribute('id'); c.setAttribute('role', 'group'); c.setAttribute('aria-label', 'KPIs, ' + LBL[g]);
      Array.prototype.forEach.call(c.querySelectorAll('[id]'), function (e) { e.removeAttribute('id'); });
      Array.prototype.forEach.call(c.querySelectorAll('.kpi-comment-btn, .pa-ind-wrap'), function (e) { e.parentNode.removeChild(e); });
      dummy(c, g);
      extra.appendChild(label(LBL[g]));
      extra.appendChild(c);
    });
  }

  /* ---------- toggle ---------- */
  var seg = document.createElement('div');
  seg.className = 'wp-seg'; seg.id = 'rsPeriod'; seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Show periods (select one or more)');
  var btns = P.map(function (p) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('data-p', p[0]); b.textContent = p[1]; seg.appendChild(b);
    b.addEventListener('click', function () {
      var k = p[0];
      if (on[k]) { if (Object.keys(on).length === 1) return; delete on[k]; } else on[k] = true;
      sync();
    });
    return b;
  });
  function sync() {
    var list = P.map(function (p) { return p[0]; }).filter(function (k) { return on[k]; });
    try { sessionStorage.setItem(PKEY, list.join(',')); } catch (e) {}
    btns.forEach(function (b) { b.setAttribute('aria-pressed', on[b.getAttribute('data-p')] ? 'true' : 'false'); });
    if (window.cfoSetPeriods) window.cfoSetPeriods(list); else setColumns(list);
    setKpiRows(list);
    document.dispatchEvent(new CustomEvent('cfo:periods', { detail: list }));
  }
  window.wpApplyPeriods = sync;
  fy.insertAdjacentElement('afterend', seg);
  sync();
  window.addEventListener('load', sync); // once more when late scripts have finished building the tables
})();

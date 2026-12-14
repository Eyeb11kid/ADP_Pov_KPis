/* Collapse / expand the Plan and Fcst columns of every period group, together, with a +/- button in the Plan and Fcst column headers.
   Collapsed: the Fcst column is hidden and the Plan column (or Fcst, when Plan is switched off by the comparison filter) shrinks to a narrow
   stub that carries the "+" button. The state applies to every table on the page and is kept for the browser session.
   Called by compare_toggle.js (PolarisFold.apply) each time it recalculates the visible columns; the button itself has no text,
   so other scripts that read header text (Plan / Fcst) are not affected. */
(function () {
  'use strict';
  var KEY = 'polaris.planfcst', collapsed = false;
  try { collapsed = sessionStorage.getItem(KEY) === '1'; } catch (e) {}

  var st = document.createElement('style');
  st.textContent = [
    '.wp-grid .cf{display:none !important}',
    '.wp-grid th.cf-stub,.wp-grid td.cf-stub,.wp-grid thead tr.wp-col-row th.cf-stub{width:28px !important;min-width:28px !important;max-width:28px !important;padding-left:0;padding-right:0;font-size:0;color:transparent;overflow:hidden;text-align:center}',
    '.wp-grid th.cf-stub>:not(.wp-pf){display:none}',
    '.wp-grid td.cf-stub *{visibility:hidden}',
    '.wp-pf{all:unset;box-sizing:border-box;position:absolute;left:4px;top:50%;margin-top:-8px;display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;cursor:pointer;',
    'background:var(--surface,#fff);border:1px solid var(--link,#476bc3);border-radius:2px;color:var(--link,#476bc3);font:700 13px/1 var(--font-family,inherit);flex:none}',
    '.wp-pf:hover{background:var(--surface-info,#eef2fb);border-color:var(--action-active,#2f4f9e);color:var(--action-active,#2f4f9e)}',
    '.wp-pf:focus-visible{outline:2px solid var(--action,#476bc3);outline-offset:1px}',
    '.wp-pf::before{content:"\\2212"}.wp-pf[aria-expanded="false"]::before{content:"+"}',
    ':where(.wp-grid th:has(>.wp-pf)){position:relative}',
    '.wp-grid th.cf-stub .wp-pf{position:static;margin:0}'
  ].join('');
  document.head.appendChild(st);

  function txt(th) { return (th.textContent || '').replace(/\s+/g, ' ').trim(); }
  function grp(th) { var m = /(?:^|\s)g([1-5])(?:\s|$)/.exec(th.className); return m ? m[1] : null; }
  function isPlan(th) { return th.classList.contains('gp') && /^Plan$/i.test(txt(th)); }
  function isFcst(th) { return !th.classList.contains('gk') && (th.hasAttribute('data-fc') || /^(Fcst|Working Fcst|Published Fcst)$/i.test(txt(th))); }
  function off(th) { return th.classList.contains('cx') || th.classList.contains('cv'); }

  function button(th) {
    var b = th.querySelector('.wp-pf');
    if (!b) {
      b = document.createElement('button');
      b.type = 'button'; b.className = 'wp-pf';
      b.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        collapsed = !collapsed;
        try { sessionStorage.setItem(KEY, collapsed ? '1' : '0'); } catch (x) {}
        document.dispatchEvent(new CustomEvent('polaris:foldchange', { detail: { collapsed: collapsed } }));
      });
      th.insertBefore(b, th.firstChild); /* before the label, outside any sort button */
    }
    b.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    b.setAttribute('aria-label', (collapsed ? 'Expand' : 'Collapse') + ' Plan and Forecast columns');
    b.title = (collapsed ? 'Show' : 'Hide') + ' Plan and Forecast columns';
    return b;
  }

  /* leaf: [{ th, col }] for the column-label row of one table (col = index among the data columns) */
  function apply(tbl, leaf) {
    var rows = [];
    Array.prototype.forEach.call(tbl.tBodies, function (tb) { rows = rows.concat(Array.prototype.slice.call(tb.rows)); });
    function cells(x) { var a = [x.th]; rows.forEach(function (tr) { if (tr.cells.length >= leaf.length + 2 && tr.cells[x.col]) a.push(tr.cells[x.col]); }); return a; }
    leaf.forEach(function (x) { cells(x).forEach(function (c) { c.classList.remove('cf', 'cf-stub'); }); });
    var byG = {};
    leaf.forEach(function (x) {
      var g = grp(x.th); if (!g) return;
      byG[g] = byG[g] || [];
      if (isPlan(x.th) || isFcst(x.th)) byG[g].push(x);
    });
    Object.keys(byG).forEach(function (g) {
      var cols = byG[g]; if (cols.length < 1) return;
      var vis = cols.filter(function (x) { return !off(x.th); });
      var stub = vis[0];
      /* one fold button per period group, to the left of the first visible Plan / Fcst label (it controls both columns) */
      cols.forEach(function (x) { if (x === stub) button(x.th); else { var o = x.th.querySelector('.wp-pf'); if (o) o.remove(); } });
      if (!collapsed) return;
      cols.forEach(function (x) {
        if (x === stub) { cells(x).forEach(function (c) { c.classList.add('cf-stub'); }); }
        else if (!off(x.th)) { cells(x).forEach(function (c) { c.classList.add('cf'); }); }
      });
    });
  }
  window.PolarisFold = { apply: apply, isCollapsed: function () { return collapsed; } };
})();

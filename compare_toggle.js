/* Comparison toggle in the blue sub-header: Act vs. Plan (default) | Act vs. Fcst ; each is an on/off button and any combination can be on (at least one stays on).
   Hides/shows columns in every .wp-grid table. Only period groups that carry an Actual column are filtered
   (Month, QTD, YTD); the Rest-of-year and FY groups are forecast-based and are left as they are.
   Rules, from each column header (text + tooltip):
     Actual            : Act vs Plan, Act vs Fcst
     Plan              : Act vs Plan, Fcst vs Plan
     Fcst              : Act vs Fcst, Fcst vs Plan
     Var .. vs PL      : Act vs Plan (Actual less Plan);  Fcst vs Plan when the tooltip says "Fcst less Plan"
     Var .. vs FC      : Act vs Fcst
     plan-based extras (% of FY plan achieved, Growth needed, Still to deliver): Act vs Plan
     YoY $ / YoY % / Prior Year: the YoY button in the Month / QTD / YTD / FY toggle (applies to every period group, including ROY and FY)
   Uses its own class (.cv) so it does not clash with the period toggle's .cx. Fires "polaris:comparechange". */
(function () {
  'use strict';
  var anchor = document.getElementById('forecastVersion') || document.querySelector('.app-subbar .fy-btn');
  if (!anchor || document.getElementById('compareMode')) return;

  var KEY = 'polaris.compare';
  try { var qc = /[?&]cm=([A-Z,]+)/.exec(location.search), qy = /[?&]yoy=([01])/.exec(location.search); if (qc) sessionStorage.setItem(KEY, qc[1]); sessionStorage.setItem(KEY + '.yoy', '1'); /* YoY is always on at page load */ } catch (e) {}
  var M = [['AP', 'Act vs. Plan'], ['AF', 'Act vs. Fcst']]; /* Fcst vs. Plan (Plan to Forecast) removed from the header toggle */
  var on = { AP: true, AF: true, YY: true }; /* YY = YoY, switched from the YoY button in the Month / QTD / YTD / FY toggle */ /* several can be on at once; Act vs. Plan on at load */
  try { var s = sessionStorage.getItem(KEY); if (s) { var o = {}; s.split(',').forEach(function (k) { if (/^(AP|AF)$/.test(k)) o[k] = true; }); if (Object.keys(o).length) on = o; } } catch (e) {}

  /* YoY always starts on: a saved "off" choice is not restored */
  on.YY = true; /* the restore above replaces the whole object, so set YoY again */
  var yoyBtn = null;
  /* YoY button: added to the period toggle (Month | QTD | YTD | FY). It is not a period, so it has no data-p and the period scripts ignore it. */
  function addYoy() {
    var ps = document.getElementById('cfoPeriods') || document.getElementById('rsPeriod');
    if (!ps) return false;
    if (ps.querySelector('[data-yoy]')) return true;
    yoyBtn = document.createElement('button');
    yoyBtn.type = 'button'; yoyBtn.setAttribute('data-yoy', '1'); yoyBtn.textContent = 'YoY';
    yoyBtn.title = 'Show / hide the YoY and Prior Year columns';
    yoyBtn.setAttribute('aria-pressed', on.YY ? 'true' : 'false');
    yoyBtn.addEventListener('click', function () { on.YY = !on.YY; set(true); });
    ps.appendChild(yoyBtn);
    return true;
  }
  (function wait(n) { if (!addYoy() && n < 40) setTimeout(function () { wait(n + 1); }, 150); })(0);

  var st = document.createElement('style');
  st.textContent = '.wp-grid .cv{display:none !important}.wp-grid th.pdiv,.wp-grid td.pdiv{border-right:1px solid #726c66 !important}#compareMode{margin-left:12px}#forecastVersion.is-disabled{opacity:.45}#forecastVersion.is-disabled button{cursor:not-allowed}';
  document.head.appendChild(st);

  var seg = document.createElement('div');
  seg.className = 'wp-seg'; seg.id = 'compareMode';
  seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Comparisons to show (select one or more)');
  var btns = M.map(function (m) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('data-m', m[0]); b.textContent = m[1];
    b.addEventListener('click', function () {
      var k = m[0];
      if (on[k]) { if (Object.keys(on).length === 1) return; delete on[k]; } else on[k] = true; /* keep at least one comparison showing */
      manual(); set(true);
    });
    seg.appendChild(b); return b;
  });
  anchor.insertAdjacentElement('afterend', seg);

  function kind(th) {
    var t = (th.textContent || '').replace(/\s+/g, ' ').trim(), ti = th.getAttribute('title') || '';
    if (th.getAttribute('data-kind') === 'y') return 'y';
    if (/vs (FC|WF|PF)\b|^Var (\$ )?(Forecast|FC|Working)/i.test(t) || /to forecast/i.test(ti)) return 'vf';
    if (/vs PL\b|^vs Plan|^Var (\$ )?Plan\b/i.test(t) || /to plan/i.test(ti)) return /Fcst less Plan/i.test(ti) ? 'vpf' : 'vp';
    if (/^Actual$/i.test(t)) return 'a';
    if (/^Plan$/i.test(t)) return 'p';
    if (/^Fcst$/i.test(t) || th.hasAttribute('data-fc')) return 'f';
    if (/of FY plan|Growth needed|Still to deliver/i.test(t)) return 'x';
    if (/^YoY|^Prior Year/i.test(t)) return 'y';
    return '';
  }
  var SHOW = { // kind -> modes in which it is visible
    a: 'AP AF', p: 'AP', f: 'AF', vp: 'AP', vpf: 'AP', vf: 'AF', x: 'AP', y: 'YY'
  };

  /* absolute column index of every header cell (handles rowspan/colspan) */
  function mapHead(tbl) {
    var rows = tbl.tHead ? Array.prototype.slice.call(tbl.tHead.rows) : [], used = [], cells = [];
    rows.forEach(function (tr, r) {
      used[r] = used[r] || [];
      var c = 0;
      Array.prototype.forEach.call(tr.cells, function (th) {
        while (used[r][c]) c++;
        var cs = +(th.getAttribute('data-cs0') || th.colSpan || 1), rs = th.rowSpan || 1;
        for (var i = 0; i < rs; i++) { used[r + i] = used[r + i] || []; for (var j = 0; j < cs; j++) used[r + i][c + j] = true; }
        cells.push({ th: th, row: r, col: c, cs: cs, rs: rs });
        c += cs;
      });
    });
    return { rows: rows, cells: cells };
  }

  function apply(tbl) {
    var h = mapHead(tbl), leaf = tbl.querySelector('thead tr.wp-col-row');
    if (!leaf) return;
    var leafCells = h.cells.filter(function (x) { return x.th.parentNode === leaf; });
    /* group id of each leaf column: from gN class, else data-grp */
    function grp(th) {
      var g = th.getAttribute('data-grp'), m = /(?:^|\s)g([1-5])(?:\s|$)/.exec(th.className);
      return g || (m && m[1]) || 'x';
    }
    var hasAct = {};
    leafCells.forEach(function (x) { if (kind(x.th) === 'a') hasAct[grp(x.th)] = true; });
    var hide = {};
    leafCells.forEach(function (x) {
      var k = kind(x.th), g = grp(x.th);
      hide[x.col] = !!(k && (hasAct[g] || k === 'y') && !SHOW[k].split(' ').some(function (m) { return on[m]; }));
    });
    var body = tbl.tBodies;
    function mark(el, off) { if (el) el.classList.toggle('cv', off); }
    leafCells.forEach(function (x) { mark(x.th, hide[x.col]); var k = kind(x.th); x.th.classList.toggle('cv-fc', k === 'f' || k === 'vf'); });
    Array.prototype.forEach.call(body, function (tb) {
      Array.prototype.forEach.call(tb.rows, function (tr) {
        if (tr.cells.length < leafCells.length) return;
        leafCells.forEach(function (x) { var c = tr.cells[x.col]; mark(c || null, hide[x.col]); if (c) c.classList.toggle('cv-fc', x.th.classList.contains('cv-fc')); });
      });
    });
    if (window.PolarisFold) window.PolarisFold.apply(tbl, leafCells);
    /* spanning header cells: recount the visible columns they cover */
    h.cells.forEach(function (x) {
      if (x.th.parentNode === leaf || x.cs < 2) return;
      if (x.th.getAttribute('data-cs0') == null) x.th.setAttribute('data-cs0', x.cs);
      var vis = 0;
      for (var c = x.col; c < x.col + x.cs; c++) {
        var lc = leafCells.filter(function (l) { return l.col === c; })[0];
        if (!lc || (!hide[c] && !lc.th.classList.contains('cx') && !lc.th.classList.contains('cf'))) vis++;
      }
      x.th.classList.toggle('cv', vis === 0);
      if (vis > 0) x.th.colSpan = vis;
    });
    /* period divider: keep the keyline on the last VISIBLE column of each period, top to bottom, whichever columns are switched off */
    var lastOf = {};
    leafCells.forEach(function (x) { if (!x.th.classList.contains('cx') && !x.th.classList.contains('cv')) lastOf[grp(x.th)] = x.col; });
    var keep = {}; Object.keys(lastOf).forEach(function (g) { keep[lastOf[g]] = true; });
    leafCells.forEach(function (x) { x.th.classList.toggle('pdiv', !!keep[x.col]); }); /* column-label row: its cells are matched directly (the label columns sit in rowspan cells above) */
    var rowsAll = [];
    Array.prototype.forEach.call(tbl.tBodies, function (tb) { rowsAll = rowsAll.concat(Array.prototype.slice.call(tb.rows)); });
    rowsAll.forEach(function (tr) {
      if (tr.cells.length < leafCells.length) return;
      leafCells.forEach(function (x) { var c = tr.cells[x.col]; if (c) c.classList.toggle('pdiv', !!keep[x.col]); });
    });
    /* upper header rows (period title, Actual | Comparison | Variance band): the cell that covers a period's last visible column carries the line too */
    h.cells.forEach(function (x) {
      if (x.th.parentNode === leaf) return;
      var hit = false;
      if (!x.th.classList.contains('cx') && !x.th.classList.contains('cv')) Object.keys(keep).forEach(function (c) { if (+c >= x.col && +c < x.col + x.cs) hit = true; });
      x.th.classList.toggle('pdiv', hit);
    });
  }

  function applyAll() {
    Array.prototype.forEach.call(document.querySelectorAll('table.wp-grid, table'), function (t) {
      if (t.querySelector('thead tr.wp-col-row')) apply(t);
    });
  }

  /* Working Forecast / Forecast only matters when a Forecast comparison (Act vs. Fcst) is selected; otherwise it is disabled. */
  function syncWf(list) {
    var wf = document.getElementById('forecastVersion'); if (!wf) return;
    var off = list.indexOf('AF') === -1;
    wf.classList.toggle('is-disabled', off);
    wf.setAttribute('aria-disabled', off ? 'true' : 'false');
    wf.title = off ? 'Select Act vs. Fcst to choose Working Forecast or Forecast' : '';
    Array.prototype.forEach.call(wf.querySelectorAll('button'), function (b) { b.disabled = off; });
  }
  function set(announce) {
    var list = M.map(function (m) { return m[0]; }).filter(function (k) { return on[k]; });
    if (yoyBtn) yoyBtn.setAttribute('aria-pressed', on.YY ? 'true' : 'false');
    btns.forEach(function (b) { b.setAttribute('aria-pressed', on[b.getAttribute('data-m')] ? 'true' : 'false'); });
    document.documentElement.setAttribute('data-compare', list.join(' '));
    window.polarisCompare = list;
    try { sessionStorage.setItem(KEY, list.join(',')); sessionStorage.setItem(KEY + '.yoy', on.YY ? '1' : '0'); } catch (e) {}
    syncWf(list);
    applyAll();
    if (announce) document.dispatchEvent(new CustomEvent('polaris:comparechange', { detail: { modes: list } }));
  }

  var busy = false, tm = null; /* busy guards against re-entry from our own DOM changes */
  function later() { clearTimeout(tm); tm = setTimeout(function () { busy = true; applyAll(); busy = false; }, 60); }
  document.addEventListener('cfo:periods', later);
  document.addEventListener('polaris:foldchange', later);
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.wp-gt')) setTimeout(later, 30); });
  if (window.MutationObserver) new MutationObserver(function (ms) {
    if (busy) return;
    /* only table changes matter; ignore tooltips, popovers and panels added to the page */
    for (var i = 0; i < ms.length; i++) { var t = ms[i].target; if (t && t.closest && t.closest('table') && !(t.classList && t.classList.contains('ri-btn'))) { later(); return; } }
  }).observe(document.body, { childList: true, subtree: true });

  /* ── Smart default ──
     Closed period (any month before the latest, or the latest once it is Final and its close is done): Act vs. Plan only.
     Active cycle (the latest month while its close review is running, or a Working month mid-quarter): Act vs. Plan + Act vs. Fcst,
     and the Forecast columns are highlighted. The prototype treats the latest month (polaris_header.js DATA.latest) as the open close cycle
     ("Cycle: September Close") unless its close is marked done (sessionStorage polaris.closecycle.done = '1').
     A manual change on the toggle is kept until the period state changes; the chip next to the toggle shows the state and re-applies the default. */
  var SM = 'polaris.compare.manual', FQ_END = { '09': 1, '12': 1, '03': 1, '06': 1 }; // fiscal year starts July
  var chip = document.createElement('button');
  chip.type = 'button'; chip.className = 'cv-smart'; chip.id = 'compareSmart';
  // chip kept detached (not shown in the header); smart default logic still runs
  st.textContent += [
    '.cv-smart{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:6px;height:28px;margin-left:8px;padding:0 10px;border-radius:14px;cursor:pointer;',
    'font:700 12px/18px var(--font-family,inherit);background:rgba(255,255,255,.14);color:#fff;border:1px solid rgba(255,255,255,.35);white-space:nowrap}',
    '.cv-smart:hover{background:rgba(255,255,255,.24)}.cv-smart:focus-visible{box-shadow:0 0 0 1px #fff,0 0 0 3px #476bc3}',
    '.cv-smart i{width:8px;height:8px;border-radius:50%;background:#c2f2c3;flex:none}',
    '.cv-smart[data-st="active"] i{background:#db9431}.cv-smart[data-manual="1"]{opacity:.8;font-weight:500}',
    '/* smart (forecast) columns: original soft orange tint, drawn on every cell of the column (header + all body rows incl. section/total rows), no transitions */',
    '@media print{.cv-smart{display:none}}'
  ].join('');
  function ctx() {
    var ph = window.PolarisHeader, s = ph && ph.getState && ph.getState(), latest = ph && ph.latest ? ph.latest() : null, per = s && s.per;
    if (!per) { var m = /[?&]per=(\d{4}-\d{2})/.exec(location.search); per = m ? m[1] : latest; }
    if (!per || !latest) return null;
    var working = false, done = false;
    try { working = JSON.parse(sessionStorage.getItem('polaris.sim.working.v1')) === true; done = sessionStorage.getItem('polaris.closecycle.done') === '1'; } catch (e) {}
    var mm = per.slice(5, 7), qEnd = !!FQ_END[mm];
    if (per < latest) return { st: 'closed', why: 'Closed period' };
    if (per > latest) return { st: 'closed', why: 'Plan period' };
    if (working && !qEnd) return { st: 'active', why: 'Mid-quarter (Working)' };
    if (!done) return { st: 'active', why: 'Close review in progress' };
    return { st: 'closed', why: 'Closed period' };
  }
  function manual() { var c = ctx(); try { sessionStorage.setItem(SM, c ? c.st + '|' + (window.PolarisHeader ? window.PolarisHeader.getState().per : '') : '1'); } catch (e) {} }
  function smart(force) {
    var c = ctx(); if (!c) return;
    var per = window.PolarisHeader ? window.PolarisHeader.getState().per : '', tag = c.st + '|' + per, m = null;
    try { m = sessionStorage.getItem(SM); } catch (e) {}
    var keep = !force && m === tag;
    if (!keep) {
      try { sessionStorage.removeItem(SM); } catch (e) {}
      var yy = on.YY; on = { AP: true, AF: true }; if (yy) on.YY = true;
    }
    if (c.st === 'active') document.documentElement.setAttribute('data-fcst-focus', ''); else document.documentElement.removeAttribute('data-fcst-focus');
    chip.setAttribute('data-st', c.st); chip.setAttribute('data-manual', keep ? '1' : '0');
    chip.innerHTML = '<i aria-hidden="true"></i>' + (keep ? 'Custom · ' : 'Auto · ') + c.why;
    chip.title = (c.st === 'active' ? 'Active cycle: Actual vs. Plan and Actual vs. Forecast shown, Forecast columns highlighted.' : 'Closed period: Actual vs. Plan shown.') +
      (keep ? ' You changed the comparisons; click to restore the smart default.' : ' Smart default applied.');
    chip.setAttribute('aria-label', chip.textContent + '. ' + chip.title);
    set(!keep);
  }
  chip.addEventListener('click', function () { smart(true); });
  document.addEventListener('polaris:contextchange', function () { smart(false); });
  document.addEventListener('polaris:ready', function () { smart(false); });
  if (document.readyState === 'complete') smart(false); else window.addEventListener('load', function () { smart(false); });
  set(false);
})();

/* Fiscal Period button: moves from the second blue bar into the top blue bar, directly left of "Cycle:".
   Done after page load so the other header scripts (which look for the button inside the second bar) have already run.
   The button element itself is moved, so its click handler and the Fiscal Period layer keep working. */
(function () {
  function move() {
    var fy = document.querySelector('.app-subbar .fy-btn'), r = document.querySelector('header.chrome .chrome-r');
    if (!fy || !r) return;
    fy.style.margin = '0';
    var w = document.createElement('div');
    w.className = 'chrome-c';
    w.appendChild(fy);
    r.parentNode.insertBefore(w, r);
  }
  if (document.readyState === 'complete') move(); else window.addEventListener('load', move);
})();

/* Sub-bar order: Month / QTD / YTD / FY  |  Working / Published  |  comparison toggle (+ smart chip), with a thin vertical divider between the groups.
   Done after load so every script that builds those controls has already placed them. */
(function () {
  var st = document.createElement('style');
  st.textContent = '.app-subbar .sb-div{flex:none;align-self:center;width:1px;height:24px;background:rgba(255,255,255,.45);margin:0 4px}';
  document.head.appendChild(st);
  function div() { var d = document.createElement('span'); d.className = 'sb-div'; d.setAttribute('aria-hidden', 'true'); return d; }
  function order() {
    var wf = document.getElementById('forecastVersion'), per = document.getElementById('cfoPeriods') || document.getElementById('rsPeriod');
    if (!per || (wf && wf.parentNode !== per.parentNode) || document.querySelector('.app-subbar .sb-div')) return;
    var cmp = document.getElementById('compareMode'), chip = document.getElementById('compareSmart');
    per.style.marginLeft = '12px';
    var d1 = div(); per.insertAdjacentElement('afterend', d1);
    var last = d1;
    if (wf) { wf.style.marginLeft = '0'; wf.style.marginRight = '0'; d1.insertAdjacentElement('afterend', wf); last = wf; }
    if (cmp && cmp.parentNode === per.parentNode) {
      cmp.style.marginLeft = '0';
      if (wf) { var d2 = div(); last.insertAdjacentElement('afterend', d2); d2.insertAdjacentElement('afterend', cmp); } else { last.insertAdjacentElement('afterend', cmp); } /* no Working/Forecast toggle (RS, NAS): keep the single divider after the periods */ last = cmp;
      if (chip && chip.parentNode === per.parentNode) last.insertAdjacentElement('afterend', chip);
    }
  }
  if (document.readyState === 'complete') setTimeout(order, 0); else window.addEventListener('load', function () { setTimeout(order, 0); });
})();

/* $K / $M unit toggle: left of the comparison filter. Rescales dollar cells in every .wp-grid table whose card title says ($K).
   Originals are kept in data-k0 (and data-k0t for titles). Rows marked .xnu (counts, ratios) and %, bps, "-" cells are never scaled. */
(function () {
  var KEY = 'polaris.unit', unit = 'M'; /* default $M; a $K choice is remembered for the session */
  try { unit = sessionStorage.getItem(KEY) === 'K' ? 'K' : 'M'; } catch (e) {}
  var seg = document.createElement('div');
  seg.className = 'wp-seg'; seg.id = 'unitMode'; seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Dollar units');
  seg.style.marginLeft = '12px';
  var bs = ['K', 'M'].map(function (u) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = '$' + u; b.setAttribute('data-u', u);
    b.title = u === 'K' ? 'Show dollars in thousands' : 'Show dollars in millions';
    b.addEventListener('click', function () { unit = u; try { sessionStorage.setItem(KEY, u); } catch (e) {} paint(); });
    seg.appendChild(b); return b;
  });
  var NUM = /^([+(−-]?)\$?([\d,]+(?:\.\d+)?)(\)?)$/;
  function conv(t) {
    var m = NUM.exec(t); if (!m) return t;
    var x = parseFloat(m[2].replace(/,/g, '')) / 1000;
    var s = x.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    return m[1] + s + m[3];
  }
  function cardOf(tbl) { var n = tbl, i = 0; while (n && i++ < 5) { if (n.classList && n.classList.contains('wp-card')) return n; n = n.parentNode; } return tbl.parentNode; }
  function titleNodes(card) {
    var out = [], w = document.createTreeWalker(card, NodeFilter.SHOW_TEXT, null);
    while (w.nextNode()) { var n = w.currentNode; if (n.parentNode.closest('table')) continue; if (/\(\$[KM]\)/.test(n.nodeValue)) out.push(n); }
    return out;
  }
  var busy = false;
  function paint() {
    busy = true;
    bs.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-u') === unit ? 'true' : 'false'); });
    Array.prototype.forEach.call(document.querySelectorAll('table.wp-grid'), function (tbl) {
      var card = cardOf(tbl), tn = titleNodes(card);
      if (tbl.getAttribute('data-unitbase') === 'M' || (!tn.length && !card.hasAttribute("data-unitscale"))) return;
      tn.forEach(function (n) {
        if (n.__k0 == null) n.__k0 = n.nodeValue;
        n.nodeValue = unit === 'M' ? n.__k0.replace(/\(\$K\)/g, '($M)') : n.__k0;
      });
      Array.prototype.forEach.call(tbl.tBodies, function (tb) {
        Array.prototype.forEach.call(tb.rows, function (tr) {
          if (tr.classList.contains('xnu')) return;
          Array.prototype.forEach.call(tr.cells, function (td, i) {
            if (i < 2) return;
            if (td.getAttribute('data-k0') == null) { if (td.children.length) return; td.setAttribute('data-k0', td.textContent); }
            var o = td.getAttribute('data-k0');
            td.textContent = unit === 'M' ? conv(o) : o;
          });
        });
      });
    });
    /* Tables authored in $M (no ($K) title): $K view multiplies by 1000. Marked data-unitbase="M" or sit in a box whose header says ($M). */
    Array.prototype.forEach.call(document.querySelectorAll('table'), function (tbl) {
      var box = tbl.closest('.epm-box'), base = tbl.getAttribute('data-unitbase') === 'M';
      if (!base && box && !tbl.classList.contains('wp-grid')) { var h = box.querySelector('.epm-box-hdr'); base = !!(h && /\(\$M\)/.test(h.textContent)) && !/\(\$K\)/.test(h.textContent); }
      if (!base) return;
      var scope = box || tbl.closest('.wp-card') || tbl.parentNode;
      var w = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, null), ns = [];
      while (w.nextNode()) { var n = w.currentNode, v = n.__m0 != null ? n.__m0 : n.nodeValue; if (/\$M\b/.test(v) && (n.parentNode.closest('table') === tbl || !n.parentNode.closest('table'))) ns.push(n); }
      ns.forEach(function (n) { if (n.__m0 == null) n.__m0 = n.nodeValue; n.nodeValue = unit === 'K' ? n.__m0.replace(/\$M\b/g, '$K') : n.__m0; });
      Array.prototype.forEach.call(tbl.tBodies, function (tb) {
        Array.prototype.forEach.call(tb.rows, function (tr) {
          if (tr.classList.contains('xnu')) return;
          Array.prototype.forEach.call(tr.cells, function (td, i) {
            if (i < 1 || td.classList.contains('wp-cc')) return;
            if (td.getAttribute('data-m0') == null) { if (td.children.length) return; td.setAttribute('data-m0', td.textContent); }
            var o = td.getAttribute('data-m0'), m = NUM.exec(o);
            if (!m || /%|bps/.test(o)) return;
            var dec = (m[2].split('.')[1] || '').length;
            td.textContent = unit === 'K' ? m[1] + (parseFloat(m[2].replace(/,/g, '')) * 1000).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + m[3] : o;
          });
        });
      });
    });
    /* KPI cards: figures are authored in $M; $K view shows thousands */
    Array.prototype.forEach.call(document.querySelectorAll('.kpi'), function (k) {
      var w = document.createTreeWalker(k, NodeFilter.SHOW_TEXT, null), ns = [];
      while (w.nextNode()) if (/\$[\d,.]+M/.test(w.currentNode.__k0 != null ? w.currentNode.__k0 : w.currentNode.nodeValue)) ns.push(w.currentNode);
      ns.forEach(function (n) {
        if (n.__k0 == null) n.__k0 = n.nodeValue;
        n.nodeValue = unit === 'K' ? n.__k0.replace(/\$([\d,.]+)M/g, function (m, v) { return '$' + Math.round(parseFloat(v.replace(/,/g, '')) * 1000).toLocaleString('en-US') + 'K'; }) : n.__k0;
      });
    });
    busy = false;
    document.dispatchEvent(new CustomEvent('polaris:unitchange', { detail: { unit: unit } }));
  }
  var cmp = document.getElementById('compareMode');
  if (cmp) cmp.insertAdjacentElement('beforebegin', seg);
  window.addEventListener('load', function () { setTimeout(function () { var c = document.getElementById('compareMode'); if (c && seg.nextSibling !== c) c.insertAdjacentElement('beforebegin', seg); seg.style.marginLeft = '0'; paint(); }, 50); });
  var tm; if (window.MutationObserver) new MutationObserver(function (ms) {
    if (busy || unit === 'K') return;
    for (var i = 0; i < ms.length; i++) { var t = ms[i].target; if (t && t.closest && t.closest('table')) { clearTimeout(tm); tm = setTimeout(paint, 80); return; } }
  }).observe(document.body, { childList: true, subtree: true });
  paint();
})();

/* Thin vertical divider between the $K / $M unit toggle and the comparison toggle (same style as the other sub-bar dividers). */
(function () {
  function add() {
    var u = document.getElementById('unitMode'), c = document.getElementById('compareMode');
    if (!u || !c || u.parentNode !== c.parentNode || document.getElementById('sbDivUnitCmp')) return;
    var d = document.createElement('span'); d.id = 'sbDivUnitCmp'; d.className = 'sb-div'; d.setAttribute('aria-hidden', 'true');
    c.parentNode.insertBefore(d, c);
  }
  function go() { setTimeout(add, 50); setTimeout(add, 600); }
  if (document.readyState === 'complete') go(); else window.addEventListener('load', go);
})();

/* Extreme YoY / growth percentages (|x| >= 1,000%) are not meaningful (tiny prior-year base): show N/A instead.
   Applies to YoY % table cells and KPI-card YoY lines; the original text is kept in data-na0. */
(function () {
  var LIMIT = 1000, busy = false, timer = null;
  function big(t) { var m = /^[+(−-]?([\d,]+(?:\.\d+)?)%\)?$/.exec(t); return !!m && parseFloat(m[1].replace(/,/g, '')) >= LIMIT; }
  function run() {
    busy = true;
    Array.prototype.forEach.call(document.querySelectorAll('td.ge, .kpi-row b span'), function (el) {
      if (el.matches('.kpi-row b span') && !/YoY/.test(el.closest('.kpi-row').textContent)) return;
      var o = el.getAttribute('data-na0'), t = el.textContent.trim();
      if (o == null && el.children.length === 0 && big(t)) { el.setAttribute('data-na0', t); ['data-k0', 'data-m0'].forEach(function (a) { if (el.hasAttribute(a)) el.setAttribute(a, 'N/A'); }); el.textContent = 'N/A'; el.classList.remove('fav', 'unf'); el.classList.add('na'); el.title = 'Not meaningful: prior-year base too small (' + t + ')'; }
    });
    busy = false;
  }
  window.__naRun = run;
  function later() { if (timer) return; timer = setTimeout(function () { timer = null; try { run(); } catch (e) { busy = false; } }, 150); }
  if (window.MutationObserver) new MutationObserver(function () { if (!busy) later(); }).observe(document.body, { childList: true, subtree: true, characterData: true });
  window.addEventListener('load', later);
  document.addEventListener('DOMContentLoaded', later);
})();

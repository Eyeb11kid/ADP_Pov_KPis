/* Row-label audit info icon (prototype). A small, light "i" after each table row label; hover or focus it to see the LOB – LE, account and department behind the line.
   Account / department values are illustrative: they are derived from the row, so the same line always shows the same values.
   Add with: <script src="row_info.js" defer></script>. Works on every table.wp-grid and survives rebuilt / sorted tables. */
(function () {
  'use strict';
  var BU = /NAS/i.test(location.pathname) ? 'NAS' : 'RS';
  var DEPTS = [
    [/revenue|sales|start|nnb|net new|volume|client|product/i, 'Revenue Operations', 'RO'],
    [/field|sales exp|selling/i, 'Field Operations', 'FO'],
    [/nde|shared|alloc|corporate/i, 'Shared Services', 'SS'],
    [/headcount|fte|wse|labor|salar|payroll|people|nhc/i, 'Human Capital', 'HC'],
    [/margin|ebit|noi|income|earnings|cash|capex|tax|interest/i, 'Finance & Accounting', 'FA'],
    [/tech|it |software|infra|data/i, 'Technology', 'TE']
  ];
  var LES = ['LE 1010 (ADP, Inc.)', 'LE 1020 (ADP Retirement Services)', 'LE 1030 (ADP Broker-Dealer)', 'LE 1040 (ADP Canada)'];
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h; }
  function pad(n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; }
  function facts(label, id, code) {
    var h = hash(id + '|' + label), d = DEPTS.filter(function (x) { return x[0].test(label); })[0] || ['', 'Finance & Accounting', 'FA'];
    var acctType = /expense|cost|salar|alloc|nde|field/i.test(label) ? 6 : /margin|%/.test(label) ? 9 : 4;
    return {
      acct: acctType + pad(h % 9000 + 1000, 4) + '-' + pad((h >> 7) % 90 + 10, 2),
      acctName: label,
      dept: d[1],
      lob: (BU === 'NAS' ? 'NAS' : 'RS') + ' – ' + LES[(h >> 5) % LES.length],
      src: code || ''
    };
  }

  var st = document.createElement('style');
  st.textContent = '.ri-host .ri-btn{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;margin-left:6px;vertical-align:-3px;border-radius:50%;color:#b7b0aa;cursor:help;flex:none}' +
    '.ri-host .ri-btn svg{width:14px;height:14px;display:block}' +
    '.ri-host tr:hover .ri-btn{color:#938c85}.ri-host .ri-btn:hover,.ri-host .ri-btn:focus-visible,.ri-host .ri-btn[aria-expanded="true"]{color:#476bc3}' +
    '.ri-host .ri-btn:focus-visible{box-shadow:0 0 0 1px #fff,0 0 0 3px #476bc3}' +
    '.ri-tip{position:fixed;z-index:2147482000;width:260px;background:#fff;color:#262321;border:1px solid #e3dfda;border-radius:8px;box-shadow:0 8px 16px rgba(38,35,33,.16);padding:10px 12px;font:400 12px/1.4 var(--font-family,inherit);pointer-events:none}' +
    '.ri-tip[hidden]{display:none}.ri-tip h6{margin:0 0 6px;font:600 11px/1 var(--font-family,inherit);letter-spacing:.04em;text-transform:uppercase;color:#6b645f}' +
    '.ri-tip dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:3px 10px}.ri-tip dt{color:#6b645f}.ri-tip dd{margin:0;font-weight:600;word-break:break-word}' +
    '.ri-tip .ri-note{margin-top:7px;padding-top:6px;border-top:1px solid #f1eeeb;color:#6b645f;font-size:11px}';
  document.head.appendChild(st);

  var tip = document.createElement('div'); tip.className = 'ri-tip'; tip.id = 'riTip'; tip.hidden = true; tip.setAttribute('role', 'tooltip'); document.body.appendChild(tip);
  var cur = null;
  function row(dt, dd) { var a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = dt; b.textContent = dd; return [a, b]; }
  function show(btn) {
    var f = btn._ri; cur = btn; tip.textContent = '';
    var h = document.createElement('h6'); h.textContent = 'Audit information'; tip.appendChild(h);
    var dl = document.createElement('dl');
    [['LOB – LE', f.lob], ['Account', f.acct + ' · ' + f.acctName], ['Department', f.dept]].forEach(function (r) { row(r[0], r[1]).forEach(function (n) { dl.appendChild(n); }); });
    tip.appendChild(dl);
    var n = document.createElement('div'); n.className = 'ri-note'; n.textContent = 'Illustrative values for the prototype.'; tip.appendChild(n);
    tip.hidden = false; btn.setAttribute('aria-expanded', 'true'); btn.setAttribute('aria-describedby', 'riTip');
    var r = btn.getBoundingClientRect(), w = tip.offsetWidth, hh = tip.offsetHeight;
    var left = Math.max(8, Math.min(innerWidth - w - 8, r.left - 8)), top = r.bottom + 8;
    if (top + hh > innerHeight - 8) top = Math.max(8, r.top - hh - 8);
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
  }
  function hide() { if (cur) { cur.setAttribute('aria-expanded', 'false'); cur.removeAttribute('aria-describedby'); } cur = null; tip.hidden = true; }

  var SVG = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="8" r="6.2"/><path d="M8 7.2v4"/><circle cx="8" cy="4.9" r=".5" fill="currentColor"/></svg>';
  function scan() {
    Array.prototype.forEach.call(document.querySelectorAll('table.wp-grid, table.epm-table'), function (tbl) {
      if (tbl.closest('[id*="transaction"]') || /transaction|txn/i.test(tbl.id || '')) return;
      var any = false;
      Array.prototype.forEach.call(tbl.querySelectorAll('tbody tr'), function (tr) {
        var td = tr.cells && tr.cells[0];
        if (!td || td.tagName !== 'TD' || td.colSpan > 1 || tr.classList.contains('xk-band')) return;
        var lab = td.querySelector('.wp-lab, .xlab') || td;
        if (td.querySelector('.ri-btn')) { any = true; return; }
        var txt = lab.querySelector('.wp-ltx') || lab;
        var clone = txt.cloneNode(true);
        Array.prototype.forEach.call(clone.querySelectorAll('button,svg,.ri-btn'), function (n) { n.remove(); });
        var label = (clone.textContent || '').replace(/\s+/g, ' ').replace(/^[\u2212+-]\s*/, '').trim();
        if (!label) return;
        var m = /^(L-[A-Z]+-\d+)/.exec(lab.getAttribute('title') || ''), id = tr.getAttribute('data-id') || label;
        var b = document.createElement('button'); b.type = 'button'; b.className = 'ri-btn'; b.innerHTML = SVG;
        b.setAttribute('aria-label', 'Audit info for ' + label + ': LOB – LE, account and department'); b.setAttribute('aria-expanded', 'false');
        b._ri = facts(label, id, m && m[1]);
        txt.parentNode === lab && txt !== lab ? txt.insertAdjacentElement('afterend', b) : lab.appendChild(b);
        any = true;
      });
      if (any) tbl.classList.add('ri-host');
    });
  }
  document.addEventListener('mouseover', function (e) { var b = e.target.closest && e.target.closest('.ri-btn'); if (b) { if (b !== cur) show(b); } else if (cur) hide(); });
  document.addEventListener('focusin', function (e) { var b = e.target.closest && e.target.closest('.ri-btn'); if (b) show(b); else hide(); });
  document.addEventListener('focusout', function (e) { if (e.target.closest && e.target.closest('.ri-btn')) hide(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.ri-btn'); if (b) { e.preventDefault(); e.stopPropagation(); cur === b ? hide() : show(b); } }, true);
  window.addEventListener('scroll', hide, true);
  var t = null; function later() { clearTimeout(t); t = setTimeout(scan, 80); }
  if (window.MutationObserver) new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) if (ms[i].type === 'childList' && !(tip.contains(ms[i].target))) { later(); return; } }).observe(document.body, { childList: true, subtree: true });
  scan();
})();

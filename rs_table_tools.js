/* Table title-row tools shared by the RS pages: "Download .xls" and the title-row period selector
   (Month / QTD / YTD / ROY / FY / All). Matches the P&L summary table on Rs_Dashboord_3_v3.html.
   Needs rs_close_panel.css. Load at the end of <body>, after a config block:
     window.RS_TABLE_TOOLS = { card: '#rev-analysis-box', title: 'REVENUE ANALYSIS ($K)', file: 'RS_Revenue_Analysis_Sep2026' };
   The card is the box whose header (.wp-card-hdr or .epm-box-hdr) receives the links. The export covers the active table in the
   card (table.wp-grid or table.epm-table): every column and row, whether or not collapsed or hidden by the period selector. */
(function () {
  'use strict';
  var cfg = window.RS_TABLE_TOOLS;
  if (!cfg) return;
  var card = document.querySelector(cfg.card);
  if (!card) return;

  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* ---------- title-row period selector (tables with period column groups) ---------- */
  var grids = Array.prototype.slice.call(document.querySelectorAll('table.wp-grid')).filter(function (t) { return t.querySelector('th.wp-grp[data-grp]'); });
  var titleRow = document.querySelector('.title-row');
  if (grids.length && titleRow && !document.getElementById('rsPeriod')) {
    var seg = document.createElement('div');
    seg.className = 'wp-seg'; seg.id = 'rsPeriod'; seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Show period');
    [['1', 'Month'], ['2', 'QTD'], ['3', 'YTD'], ['4', 'ROY'], ['5', 'FY'], ['all', 'All']].forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('data-p', p[0]); b.setAttribute('aria-pressed', p[0] === '1' ? 'true' : 'false'); b.textContent = p[1];
      seg.appendChild(b);
    });
    titleRow.appendChild(seg);
    var applyPeriod = function (p) {
      Array.prototype.forEach.call(seg.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-p') === p ? 'true' : 'false'); });
      grids.forEach(function (tbl) {
        if (p !== 'all') { // the chosen period is shown expanded
          var gb = tbl.querySelector('th.wp-grp[data-grp="' + p + '"] .wp-gt');
          if (gb && gb.getAttribute('aria-expanded') !== 'true') gb.click();
        }
        Array.prototype.forEach.call(tbl.querySelectorAll('th, td'), function (c) {
          var g = c.getAttribute('data-grp'), m = /\bg([1-5])\b/.exec(c.className);
          g = g || (m && m[1]);
          if (g) c.classList.toggle('cx', p !== 'all' && g !== p);
        });
      });
      document.dispatchEvent(new CustomEvent('wp:period', { detail: p }));
    };
    seg.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-p]');
      if (b) applyPeriod(b.getAttribute('data-p'));
    });
    applyPeriod('1'); // Month on load
  }

  /* ---------- title-row links ---------- */
  if (card.querySelector('#wpPl3Download')) return; // the page already builds its own Download / Expand links (NAS landing page)
  var hdr = card.querySelector('.wp-card-hdr, .epm-box-hdr');
  if (!hdr) return;
  var host = hdr.classList.contains('epm-box-hdr') ? (hdr.querySelector('.tools') || hdr) : hdr;
  var dlBtn = document.createElement('button');
  dlBtn.type = 'button'; dlBtn.className = 'wp-link'; dlBtn.textContent = 'Download .xls';
  dlBtn.title = 'Download the full table (all columns and rows expanded) as an Excel file';
  var anchor = host.querySelector('.wp-link, .expand-ctrls');
  if (host === hdr && anchor) { host.insertBefore(dlBtn, anchor); }
  else { host.appendChild(dlBtn); }
  if (host !== hdr) { dlBtn.style.marginLeft = '12px'; }

  /* Expand / Collapse All for pages whose card has none (cfg.expandAll); clicks each row toggle so the page's own handler runs */
  if (cfg.expandAll && !card.querySelector('#revToggleAll, [id^="xpToggleAll"], .expand-ctrls')) {
    var exBtn = document.createElement('button');
    exBtn.type = 'button'; exBtn.className = 'wp-link'; exBtn.textContent = 'Expand / Collapse All';
    host.appendChild(exBtn);
    exBtn.addEventListener('click', function () {
      var tbl = activeTable(); if (!tbl) return;
      var btns = Array.prototype.slice.call(tbl.querySelectorAll('.wp-xt'));
      var anyClosed = btns.some(function (b) { return b.getAttribute('aria-expanded') !== 'true'; });
      btns.forEach(function (b) { if ((b.getAttribute('aria-expanded') === 'true') !== anyClosed) b.click(); });
    });
  }

  /* ---------- Download .xls (HTML table that Excel opens as a worksheet) ---------- */
  function labelOf(td) {
    var c = td.cloneNode(true);
    Array.prototype.forEach.call(c.querySelectorAll('button, .wp-sp, .sc-col-btn'), function (n) { n.parentNode.removeChild(n); });
    return c.textContent.replace(/\s+/g, ' ').trim();
  }
  function activeTable() {
    return card.querySelector('.right-tab-pane.active table.wp-grid, .lt-pane.active table.wp-grid') || card.querySelector('table.wp-grid, table.epm-table');
  }
  dlBtn.addEventListener('click', function () {
    var tbl = activeTable();
    if (!tbl) return;
    var isWp = tbl.classList.contains('wp-grid'), heads = '';
    Array.prototype.forEach.call(tbl.tHead.rows, function (tr) {
      var cells = '';
      Array.prototype.forEach.call(tr.cells, function (th) {
        if (th.classList.contains('wp-cc')) return; // comment column
        var cs = th.getAttribute('colspan'), rs = th.getAttribute('rowspan');
        if (th.classList.contains('wp-grp')) { // full width of the period, even when collapsed or hidden
          var g = th.getAttribute('data-grp');
          cs = tbl.querySelectorAll('thead tr:nth-child(2) th.g' + g).length || th.getAttribute('data-cols') || cs;
        }
        cells += '<th' + (cs && cs !== '1' ? ' colspan="' + cs + '"' : '') + (rs && rs !== '1' ? ' rowspan="' + rs + '"' : '') + '>' + esc(labelOf(th)) + '</th>';
      });
      heads += '<tr>' + cells + '</tr>';
    });
    var body = '';
    Array.prototype.forEach.call(tbl.tBodies[0].rows, function (r) {
      if (r.classList.contains('gl-f')) return; // filtered out of the ledger
      var lvl = /\bxl(\d)\b/.exec(r.className), indent = lvl ? parseInt(lvl[1], 10) * 12 : 0;
      var bold = /\bxk-(total|parent|sect)\b/.test(r.className);
      var cells = '';
      Array.prototype.forEach.call(r.cells, function (td, i) {
        if (td.classList.contains('wp-cc')) return;
        var lab = isWp && i === 0;
        cells += '<td style="text-align:' + (lab || !isWp ? 'left' : 'right') + ';mso-number-format:\'\\@\';' + (bold ? 'font-weight:bold;' : '') + (lab ? 'padding-left:' + indent + 'px' : '') + '">' + esc(lab ? labelOf(td) : td.textContent.replace(/\s+/g, ' ').trim()) + '</td>';
      });
      body += '<tr>' + cells + '</tr>';
    });
    var html = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8">' +
      '<style>table{border-collapse:collapse}th,td{border:1px solid #938c85;font-family:Arial,sans-serif;font-size:11pt}th{background:#f7f6f4;font-weight:bold;text-align:center}</style></head><body>' +
      '<table><thead>' + heads + '</thead><tbody>' + body + '</tbody></table></body></html>';
    var blob = new Blob(['\ufeff', html], { type: 'application/vnd.ms-excel;charset=utf-8' });
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = (cfg.file || 'RS_Table') + '.xls';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  });
})();

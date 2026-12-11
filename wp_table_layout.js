/* Shared table layout for .wp-grid tables inside .wp-card (same behaviour as the RS dashboard P&L Summary by Time View):
   1. compact, centered data columns; the row-label column is as narrow as its text
   2. an empty fill column on the right takes up the rest of the width
   3. the row-label column stays pinned while the data scrolls sideways underneath it
   4. both header rows pin just below the blue bar while the page scrolls, and release when you scroll back up
   Tables opt out with data-nofit. Remove this script's <script> tag from a page to restore the old layout. */
(function () {
  var CSS = [
    '.wp-card.wp-fit-card { overflow: clip; }',
    '.wp-card.wp-fit-card .wp-scroll { overflow-x: auto; overflow-y: hidden; }',
    'table.wp-fit { width: 100%; min-width: 0; }',
    'table.wp-fit thead tr:first-child th { position: sticky; top: 0; z-index: 3 !important; }',
    'table.wp-fit thead tr.wp-col-row th { position: sticky; top: var(--wp-h1, 32px); z-index: 3 !important; left: auto; white-space: nowrap; text-align: center; min-width: 0; }',
    'table.wp-fit thead tr.wp-col-row th:has(.wp-pf) { white-space: normal; }',
    'table.wp-fit thead tr:first-child th:first-child, table.wp-fit thead tr:first-child th.wp-cc { z-index: 30 !important; position: sticky; left: 0; }',
    'table.wp-fit thead { position: relative; z-index: 25; isolation: isolate; }',
    'table.wp-fit tbody td:first-child { z-index: 20; width: 1%; min-width: 0; max-width: none; white-space: nowrap; }',
    'table.wp-fit thead tr:first-child th:first-child { width: 1%; min-width: 0; max-width: none; white-space: nowrap; }',
    'table.wp-fit .wp-cc { left: 0; }',
    'table.wp-fit thead tr.wp-col-row th:not(:first-child):not(.wp-fill), table.wp-fit tbody td:not(:first-child):not(.wp-cc):not(.wp-fill) { width: 1%; }',
    'table.wp-fit tbody td:not(:first-child):not(.wp-cc), table.wp-fit tbody td.fav, table.wp-fit tbody td.unf { text-align: center; }',
    'table.wp-fit thead th.wp-grp { text-align: center; }',
    'table.wp-fit th.wp-fill, table.wp-fit td.wp-fill { width: 100%; min-width: 0; padding: 0; }',
    'table.wp-fit thead th.wp-fill { background: var(--surface-alt); }',
    'table.wp-fit tbody tr.xk-parent > td:not(.wp-fill), table.wp-fit tbody tr.xk-total > td:not(.wp-fill), table.wp-fit tbody tr.xk-tbold > td:not(.wp-fill), table.wp-fit tbody tr.xk-bold > td:not(.wp-fill), table.wp-fit tbody tr:has(.wp-xt) > td:not(.wp-fill) { background: var(--surface-alt); }',
    'table.wp-fit tbody tr.xk-parent:hover > td:not(.wp-fill), table.wp-fit tbody tr.xk-total:hover > td:not(.wp-fill), table.wp-fit tbody tr.xk-tbold:hover > td:not(.wp-fill), table.wp-fit tbody tr.xk-bold:hover > td:not(.wp-fill) { background: var(--surface-accent); }',
    'table.wp-fit tbody td.wp-fill { background: transparent !important; border: 0 !important; }',
  ].join('\n');
  var st = document.createElement('style'); st.setAttribute('data-wp-fit', ''); st.textContent = CSS; document.head.appendChild(st);

  var tables = [];
  function ok(t) { return t.tHead && t.tHead.rows.length >= 2 && !t.hasAttribute('data-nofit') && t.closest('.wp-card'); }

  function fill(t) {
    if (!t.tHead) return;
    var h = t.tHead.rows;
    if (!h[0].querySelector('.wp-fill')) {
      var th = document.createElement('th'); th.className = 'wp-fill'; th.setAttribute('rowspan', h.length); h[0].appendChild(th);
    }
    Array.prototype.forEach.call(t.tBodies, function (b) {
      Array.prototype.forEach.call(b.rows, function (r) {
        if (r.querySelector(':scope > .wp-fill') || r.cells.length < 3) return;
        var td = document.createElement('td'); td.className = 'wp-fill'; r.appendChild(td);
      });
    });
  }

  var busy = false;
  function setup(t) {
    if (!ok(t)) return;
    if (tables.indexOf(t) < 0) {
      tables.push(t);
      var card = t.closest('.wp-card'); card.classList.add('wp-fit-card');
      new MutationObserver(function () { if (busy) return; busy = true; try { fill(t); } finally { setTimeout(function () { busy = false; }, 0); } })
        .observe(t, { childList: true, subtree: true });
    }
    t.classList.add('wp-fit');
    fill(t);
  }

  function barBottom() {
    var bar = document.getElementById('appSubbar');
    if (bar) { var r = bar.getBoundingClientRect(); if (r.height) return r.bottom; }
    var ch = document.querySelector('.chrome'); return ch ? ch.getBoundingClientRect().bottom : 0;
  }
  /* The wrapper scrolls sideways (so the label column stays pinned), so CSS cannot pin the header to the page vertically.
     The header cells are shifted down as the page scrolls so they stay just under the blue bar. */
  function follow() {
    var stick = barBottom();
    tables.forEach(function (t) {
      if (!t.offsetParent || !t.tHead) return;
      var g = t.tHead.querySelector('th.wp-grp') || t.tHead.rows[0].cells[0];
      t.style.setProperty('--wp-h1', Math.round(g.getBoundingClientRect().height) + 'px');
      var r = t.getBoundingClientRect(), hh = t.tHead.getBoundingClientRect().height;
      var d = Math.max(0, Math.min(stick - r.top, r.height - hh - 28));
      var v = d ? 'translateY(' + d + 'px)' : '';
      Array.prototype.forEach.call(t.tHead.querySelectorAll('th'), function (th) { if (th.style.transform !== v) th.style.transform = v; });
    });
  }

  /* make sure no ancestor of the cards clips the page scroll (otherwise the pinned header could not follow it) */
  function unclip() {
    var seen = [];
    tables.forEach(function (t) {
      var n = t.closest('.wp-card'); n = n && n.parentElement;
      while (n && n !== document.body && n !== document.documentElement) {
        if (seen.indexOf(n) < 0) {
          seen.push(n);
          var cs = getComputedStyle(n);
          if (/(auto|scroll|hidden)/.test(cs.overflowY + cs.overflowX) && !n.classList.contains('wp-scroll')) {
            var before = document.documentElement.scrollHeight;
            n.style.overflow = 'clip';
            if (document.documentElement.scrollHeight <= window.innerHeight + 4 && n.scrollHeight > n.clientHeight + 4) n.style.overflow = ''; /* container is the real scroller: leave it */
          }
        }
        n = n.parentElement;
      }
    });
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll('.wp-card table.wp-grid'), setup);
    unclip(); follow();
  }
  var again = function () { Array.prototype.forEach.call(document.querySelectorAll('.wp-card table.wp-grid'), setup); follow(); };
  window.addEventListener('load', function () { init(); setTimeout(again, 400); setTimeout(again, 1200); });
  window.addEventListener('scroll', follow, true);
  /* belt and braces: also follow on animation frames while the page position changes (covers scroll containers that do not emit scroll events) */
  var lastY = -1;
  (function tick() { var y = window.pageYOffset; if (y !== lastY) { lastY = y; follow(); } requestAnimationFrame(tick); })();
  window.addEventListener('resize', follow);
  document.addEventListener('click', function () { setTimeout(again, 60); }, true);
  window.polarisFitTables = again;
})();

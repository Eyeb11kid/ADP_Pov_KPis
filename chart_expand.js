/* Expandable charts. Each chart card in a chart row (.charts-row > .epm-box) and each visualization card (.viz-card)
   gets an expand icon in its upper right corner. Clicking it opens that chart two chart cards wide, expanding toward the
   nearest side so it stays close to where it was. In a 3-chart row: chart 1 takes positions 1-2, the middle chart takes 2-3,
   chart 3 takes 2-3. The remaining charts fill the space that is left and move down. In a 2-column or 1-column grid the chart takes the full row.
   The icon turns into a close icon; clicking it (or pressing Esc) puts the chart back in its original place.
   Only one chart is open at a time. Add with: <script src="chart_expand.js" defer></script> */
(function () {
  'use strict';
  var HOST_SEL = '.charts-row > .epm-box, .viz-card';
  var ICON_OPEN = '<svg class="ce-ic" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 2.5h4v4M13.5 2.5L9 7M6.5 13.5h-4v-4M2.5 13.5L7 9"/></svg>';
  var ICON_CLOSE = '<svg class="ce-ic" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>';

  var css = [
    '.ce-host { position: relative; }',
    '.ce-host > .epm-box-hdr, .ce-host > .viz-title { padding-right: 46px !important; }',
    '.ce-btn { position: absolute; top: 10px; right: 12px; z-index: 2; width: 28px; height: 28px; padding: 0; display: inline-flex; align-items: center; justify-content: center; background: transparent; color: var(--text-secondary, #5f5b57); border: 0; border-radius: 4px; cursor: pointer; }',
    '.ce-btn:hover { background: var(--surface-alt, #f2f0ee); color: var(--text-primary, #262321); }',
    '.ce-btn:focus-visible { outline: 2px solid var(--action, #0f62fe); outline-offset: 1px; }',
    '.ce-open .epm-box-body svg[viewBox]:not(.ce-ic), .ce-open.viz-card svg[viewBox]:not(.ce-ic) { height: auto; max-height: 480px; }'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function titleOf(host) {
    var t = host.querySelector('.epm-box-hdr span, .viz-title span');
    return t ? t.textContent.replace(/\s+/g, ' ').trim() : 'chart';
  }
  function paint(host, btn) {
    var open = host.classList.contains('ce-open'), name = titleOf(host);
    btn.innerHTML = open ? ICON_CLOSE : ICON_OPEN;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', (open ? 'Close expanded chart: ' : 'Expand chart: ') + name);
    btn.title = open ? 'Close' : 'Expand';
  }
  /* Index of the grid track (column or row) the card currently sits in: nearest track start to the card's edge */
  function trackIndex(parent, host, axis) {
    var cs = getComputedStyle(parent), pr = parent.getBoundingClientRect(), hr = host.getBoundingClientRect();
    var sizes = (axis === 'col' ? cs.gridTemplateColumns : cs.gridTemplateRows).split(' ').map(parseFloat).filter(function (n) { return !isNaN(n); });
    var gap = parseFloat(axis === 'col' ? cs.columnGap : cs.rowGap) || 0;
    var origin = axis === 'col' ? pr.left + parent.clientLeft + parseFloat(cs.paddingLeft) : pr.top + parent.clientTop + parseFloat(cs.paddingTop);
    var edge = axis === 'col' ? hr.left : hr.top, pos = origin, best = 0, bestD = Infinity;
    sizes.forEach(function (w, i) { var d = Math.abs(edge - pos); if (d < bestD) { bestD = d; best = i; } pos += w + gap; });
    return { index: best, count: sizes.length };
  }
  function place(host) {
    var parent = host.parentNode, c = trackIndex(parent, host, 'col'), r = trackIndex(parent, host, 'row');
    host.style.gridRow = String(r.index + 1);
    if (c.count <= 2) { host.style.gridColumn = '1 / -1'; return; }
    /* two cards wide, starting at the card's own column, or one earlier when it is in the last column */
    host.style.gridColumn = (Math.min(c.index, c.count - 2) + 1) + ' / span 2';
  }
  function setOpen(host, open) {
    var btn = host.querySelector(':scope > .ce-btn');
    if (open) {
      Array.prototype.forEach.call(document.querySelectorAll('.ce-open'), function (o) { if (o !== host) setOpen(o, false); });
      place(host);
    } else { host.style.gridColumn = ''; host.style.gridRow = ''; }
    host.classList.toggle('ce-open', open);
    if (btn) paint(host, btn);
    if (open && host.scrollIntoView) host.scrollIntoView({ block: 'nearest' });
  }
  function decorate(root) {
    Array.prototype.forEach.call((root || document).querySelectorAll(HOST_SEL), function (host) {
      if (host.querySelector(':scope > .ce-btn') || !host.querySelector('svg[viewBox]:not(.ce-ic)')) return;
      host.classList.add('ce-host');
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'ce-btn';
      paint(host, btn);
      btn.addEventListener('click', function () { setOpen(host, !host.classList.contains('ce-open')); });
      host.appendChild(btn);
    });
  }

  /* A change of window width changes the grid (3 columns to 1 and back), so put an open chart back rather than leave it misplaced */
  var lastW = window.innerWidth;
  window.addEventListener('resize', function () {
    if (window.innerWidth === lastW) return;
    lastW = window.innerWidth;
    Array.prototype.forEach.call(document.querySelectorAll('.ce-open'), function (o) { setOpen(o, false); });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var o = document.querySelector('.ce-open');
    if (o) { setOpen(o, false); var b = o.querySelector(':scope > .ce-btn'); if (b) b.focus(); }
  });

  decorate();
  var timer = null;
  new MutationObserver(function () { clearTimeout(timer); timer = setTimeout(decorate, 50); }).observe(document.body, { childList: true, subtree: true });
})();

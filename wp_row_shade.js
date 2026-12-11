/* One row-shading rule for every .wp-grid table inside a .wp-card:
     - bold rows, and any row with an expand/collapse button  -> the same gray (--surface-alt) across the whole table width
     - regular rows                                            -> white (--surface) across the whole table width
   The empty fill column on the right (.wp-fill) is never shaded. Hover on a bold row uses --surface-accent.
   Remove this script's <script> tag from a page to go back to the old per-class shading. */
(function () {
  var CSS = [
    '.wp-card table.wp-grid tbody tr[data-wp-shade="bold"] > td:not(.wp-fill):not(.ch) { background: var(--surface-alt) !important; }',
    '.wp-card table.wp-grid tbody tr[data-wp-shade="reg"] > td:not(.wp-fill):not(.ch) { background: var(--surface) !important; }',
    '.wp-card table.wp-grid tbody tr[data-wp-shade="bold"]:hover > td:not(.wp-fill):not(.ch) { background: var(--surface-accent) !important; }',
    '.wp-card table.wp-grid tbody td.wp-fill { background: transparent !important; border: 0 !important; }'
  ].join('\n');
  var st = document.createElement('style'); st.setAttribute('data-wp-shade', ''); st.textContent = CSS; document.head.appendChild(st);

  function shade(root) {
    Array.prototype.forEach.call((root || document).querySelectorAll('.wp-card table.wp-grid'), function (t) {
      Array.prototype.forEach.call(t.tBodies, function (b) {
        Array.prototype.forEach.call(b.rows, function (r) {
          if (r.classList.contains('xh') || !r.cells.length) return;
          var lab = r.cells[0];
          var bold = !!r.querySelector('.wp-xt') || parseInt(getComputedStyle(lab).fontWeight, 10) >= 600;
          var v = bold ? 'bold' : 'reg';
          if (r.getAttribute('data-wp-shade') !== v) r.setAttribute('data-wp-shade', v);
        });
      });
    });
  }

  var timer = null;
  function later() { clearTimeout(timer); timer = setTimeout(function () { shade(); }, 30); }
  window.addEventListener('load', function () { shade(); setTimeout(shade, 500); setTimeout(shade, 1500); });
  document.addEventListener('click', later, true);
  new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true });
  window.polarisShadeRows = shade;
})();

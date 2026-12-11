/* Second header bar: arrow buttons to page left / right when the controls do not fit on one row.
   The arrows overlay the bar edges (zero layout width), show only when there is hidden content on that side,
   and also work with the mouse wheel / trackpad. */
(function () {
  var bar = document.querySelector('.app-subbar'); if (!bar) return;
  var st = document.createElement('style');
  st.textContent = [
    '.app-subbar .sb-arrow{position:sticky;z-index:600;flex:none;align-self:stretch;width:30px;height:auto;margin:0;padding:0;border:0;cursor:pointer;display:none;align-items:center;justify-content:center;color:#fff;background:var(--action-active);font:700 18px/1 var(--font-family,inherit)}',
    '.app-subbar .sb-arrow:hover{background:var(--action)}',
    '.app-subbar .sb-arrow:focus-visible{outline:2px solid #fff;outline-offset:-3px}',
    '.app-subbar .sb-arrow.on{display:inline-flex}',
    '.app-subbar .sb-arrow-l{left:-16px;margin-right:-30px;box-shadow:6px 0 8px -4px rgba(0,0,0,.35)}',
    '.app-subbar .sb-arrow-r{right:-16px;margin-left:-30px;box-shadow:-6px 0 8px -4px rgba(0,0,0,.35)}'
  ].join('');
  document.head.appendChild(st);
  function mk(cls, ch, label, dir) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'sb-arrow ' + cls; b.textContent = ch;
    b.setAttribute('aria-label', label); b.title = label;
    b.addEventListener('click', function () { bar.scrollBy({ left: dir * Math.max(160, bar.clientWidth * 0.6), behavior: 'smooth' }); });
    return b;
  }
  var L = mk('sb-arrow-l', '‹', 'Scroll left to earlier controls', -1), R = mk('sb-arrow-r', '›', 'Scroll right to more controls', 1);
  bar.insertBefore(L, bar.firstChild); bar.appendChild(R);
  function update() {
    var max = bar.scrollWidth - bar.clientWidth, x = bar.scrollLeft;
    L.classList.toggle('on', max > 2 && x > 2);
    R.classList.toggle('on', max > 2 && x < max - 2);
  }
  bar.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  bar.addEventListener('wheel', function (e) { if (bar.scrollWidth > bar.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { bar.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  if (window.ResizeObserver) new ResizeObserver(update).observe(bar);
  if (window.MutationObserver) new MutationObserver(update).observe(bar, { childList: true, subtree: true });
  update(); setTimeout(update, 400); setTimeout(update, 1500);
})();

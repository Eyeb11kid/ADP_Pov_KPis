/* KPI card tooltip delay: the shared #tip box appears 0.5 s after the pointer rests on a .kpi card (other tooltips are unchanged).
   Works with each page's existing tooltip handler: when that handler shows #tip for a KPI card, this holds it back and re-shows it after the delay. */
(function () {
  var DELAY = 500, tip = null, onKpi = false, timer = null, x = 0, y = 0, releasing = false;
  function place() {
    var px = x + 14, py = y + 14;
    if (px + tip.offsetWidth > window.innerWidth - 12) px = x - tip.offsetWidth - 14;
    if (py + tip.offsetHeight > window.innerHeight - 12) py = y - tip.offsetHeight - 14;
    tip.style.left = Math.max(8, px) + 'px'; tip.style.top = Math.max(8, py) + 'px';
  }
  function cancel() { clearTimeout(timer); timer = null; }
  function init() {
    tip = document.getElementById('tip'); if (!tip) return;
    document.addEventListener('mouseover', function (e) {
      var k = e.target.closest && e.target.closest('.kpi');
      if (!k) { onKpi = false; cancel(); return; }
      if (!onKpi) { onKpi = true; cancel(); }
    }, true);
    document.addEventListener('mousemove', function (e) { x = e.clientX; y = e.clientY; }, true);
    document.addEventListener('mouseout', function (e) {
      var k = e.target.closest && e.target.closest('.kpi');
      if (k && !(e.relatedTarget && k.contains(e.relatedTarget))) { onKpi = false; cancel(); tip.classList.remove('on'); }
    }, true);
    new MutationObserver(function () {
      if (releasing || !onKpi || !tip.classList.contains('on')) return;
      tip.classList.remove('on');                       /* hold the tooltip back ... */
      if (timer) return;
      timer = setTimeout(function () {                  /* ... and show it once the pointer has rested */
        timer = null; if (!onKpi) return;
        releasing = true; place(); tip.classList.add('on'); setTimeout(function () { releasing = false; }, 0);
      }, DELAY);
    }).observe(tip, { attributes: true, attributeFilter: ['class'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

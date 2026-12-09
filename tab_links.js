/* Tab deep links. Every tab has its own URL: page.html#<tab id>, where <tab id> is the id of the pane the tab shows
   (for example revenue_analysis_RS_2.html#tab-rev-rst, expense_pl_RS_2.html#lt-pane-alloc, index.html#cfl-tab-sales).
   On the Executive dashboard the three view buttons use #view-cockpit, #view-visualizations and #view-sec-10k.
   Opening such a link selects the tab; clicking a tab updates the address bar, so the current URL can always be copied and shared.
   Existing deep links (#retention, #headcount, #noi) keep working: they are not tab ids, so this script ignores them.
   Add with: <script src="tab_links.js" defer></script> */
(function () {
  'use strict';
  var SAFE = /^[A-Za-z0-9_-]+$/;
  var TAB_SEL = 'button[data-pane], .epm-tab[data-pane], button[data-lt-pane]';

  function setHash(id) {
    try { history.replaceState(null, '', location.pathname + location.search + '#' + id); } catch (e) { /* file:// restrictions */ }
  }
  function paneOf(tab) { return tab.getAttribute('data-pane') || tab.getAttribute('data-lt-pane'); }

  /* click on a tab that carries its pane id in an attribute */
  document.addEventListener('click', function (e) {
    var tab = e.target.closest && e.target.closest(TAB_SEL);
    var id = tab && paneOf(tab);
    if (id && SAFE.test(id)) setHash(id);
  });

  /* Executive dashboard tabs that are switched by inline onclick functions: wrap them so the URL follows */
  function wrap(name, hashFor) {
    var orig = window[name];
    if (typeof orig !== 'function') return;
    window[name] = function () {
      var r = orig.apply(this, arguments), id = hashFor.apply(null, arguments);
      if (id && SAFE.test(id)) setHash(id);
      return r;
    };
  }
  wrap('switchRightTab', function (btn, paneId) { return paneId; });
  wrap('switchMainTab', function (viewId) { return 'view-' + viewId; });

  function findTab(id) {
    if (!SAFE.test(id)) return null;
    if (id.indexOf('view-') === 0) return document.querySelector('button[onclick*="switchMainTab(\'' + id.slice(5) + '\')"]');
    return document.querySelector('button[data-pane="' + id + '"], .epm-tab[data-pane="' + id + '"], button[data-lt-pane="' + id + '"], button[onclick*="\'' + id + '\'"]');
  }

  function openFromHash() {
    var id = decodeURIComponent((location.hash || '').slice(1)), tab = findTab(id);
    if (!tab) return;
    tab.click();
    if (id.indexOf('view-') === 0) return;
    var host = tab.closest('.wp-card, [id$="-card"], [id$="-box"]') || tab.parentNode;
    if (host && host.scrollIntoView) requestAnimationFrame(function () { host.scrollIntoView({ block: 'start' }); });
  }

  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();

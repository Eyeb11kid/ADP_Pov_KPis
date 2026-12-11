/* Unique URL per tab: page.html#<pane-id> opens that tab; clicking a tab updates the address bar.
   Works for every .right-tab[data-pane] and .cfl-tab[data-pane] button; existing deep links (#retention, #headcount, #noi) are left to their own scripts. */
(function () {
  function tabs() { return Array.prototype.slice.call(document.querySelectorAll('.right-tab[data-pane], .cfl-tab[data-pane]')); }
  function find(id) {
    return tabs().filter(function (b) { var p = b.getAttribute('data-pane'); return p === id || p === 'tab-' + id; })[0];
  }
  function open(id) {
    var b = find(id);
    if (b && !b.classList.contains('active')) b.click();
    return !!b;
  }
  function init() {
    tabs().forEach(function (b) {
      b.setAttribute('data-url', location.pathname.split('/').pop() + '#' + b.getAttribute('data-pane'));
      b.addEventListener('click', function () {
        if (history.replaceState) history.replaceState(null, '', '#' + b.getAttribute('data-pane'));
      });
    });
    var h = decodeURIComponent((location.hash || '').slice(1));
    if (h) open(h);
  }
  window.addEventListener('hashchange', function () { open(decodeURIComponent(location.hash.slice(1))); });
  if (document.readyState === 'complete') setTimeout(init, 0); else window.addEventListener('load', function () { setTimeout(init, 0); });
})();

# RS summary table: recent layout changes (to copy to other pages)

All changes are in `Rs_Dashboord_3_v3.html` and apply only to `#wp-pl3-table` (the "P&L SUMMARY BY TIME VIEW" table, card `#wp-pl3-box`).
Other pages need the table/card ids swapped for their own. The CSS lives in the page's `<style>` block, right after the `.wp-grid` rules
(search for "RS summary table: column headers pin"). The two scripts sit just before `<script src="wp_sort.js">`.

## What changed (in the order it was asked)

1. **Title:** "P&L SUMMARY BY TIME VIEW ($K)" is now "P&L SUMMARY BY TIME VIEW" (no unit suffix).
   - The card has `data-unitscale="1"` so the $K/$M toggle still rescales it (`compare_toggle.js` checks for this attribute when the title has no "($K)").
2. **Compact, left-aligned columns:** every column is as narrow as its content.
3. **Narrow label column:** the row-label column shrinks to its text instead of a fixed 270px.
4. **Fill column:** an empty column at the far right takes up the rest of the page width (added by a script, see below).
5. **Sticky column headers:** both header rows pin just under the blue bar when the page scrolls, and release when you scroll back up.
6. **Centered data:** numbers and column headers are centered; row labels stay left.
7. **Pinned label column on horizontal scroll:** the row-label column stays put while the data scrolls sideways underneath it.
8. **Variance header cell stays on top** of the scrolling data cells.

## CSS (replace `#wp-pl3-table` / `#wp-pl3-box` with the target page's ids)

```css
/* column headers pin under the blue header while the page scrolls (overflow: clip keeps rounded corners without making a scroll container) */
.shell, .main { overflow: clip; }
#wp-pl3-box { overflow: clip; }
#wp-pl3-box .wp-scroll { overflow-x: auto; overflow-y: hidden; }
#wp-pl3-table thead tr:first-child th { position: sticky; top: 0; z-index: 4; }
#wp-pl3-table thead tr.wp-col-row th { position: sticky; top: var(--wp-h1, 32px); z-index: 4; left: auto; }
#wp-pl3-table thead tr:first-child th:first-child, #wp-pl3-table thead tr:first-child th.wp-cc { z-index: 30 !important; position: sticky; left: 0; }
#wp-pl3-table thead tr:first-child th:not(:first-child):not(.wp-cc), #wp-pl3-table thead tr.wp-col-row th { z-index: 3 !important; }
#wp-pl3-table tbody td:first-child { z-index: 20; }
#wp-pl3-table thead { position: relative; z-index: 25; isolation: isolate; }

/* compact, centered columns plus a right-hand fill column */
#wp-pl3-table { width: 100%; min-width: 0; }
#wp-pl3-table thead tr.wp-col-row th:not(:first-child):not(.wp-fill), #wp-pl3-table tbody td:not(:first-child):not(.wp-cc):not(.wp-fill) { width: 1%; }
#wp-pl3-table tbody td:first-child, #wp-pl3-table thead tr:first-child th:first-child { width: 1%; min-width: 0; max-width: none; white-space: nowrap; }
#wp-pl3-table .wp-cc { left: 0; }
#wp-pl3-table th.wp-fill, #wp-pl3-table td.wp-fill { width: 100%; min-width: 0; padding: 0; }
#wp-pl3-table thead th.wp-fill { background: var(--surface-alt); }
#wp-pl3-table thead tr.wp-col-row th { white-space: nowrap; }
#wp-pl3-table thead tr.wp-col-row th:has(.wp-pf) { white-space: normal; }   /* Plan/Fcst headers hold the -/+ button, so they may wrap */
#wp-pl3-table thead tr.wp-col-row th, #wp-pl3-table thead tr:nth-child(2) th { min-width: 0; text-align: center; }
#wp-pl3-table tbody td:not(:first-child):not(.wp-cc), #wp-pl3-table tbody td.fav, #wp-pl3-table tbody td.unf { text-align: center; }
#wp-pl3-table thead th.wp-grp { text-align: center; }
```

## Script 1: fill column (put before `wp_sort.js`)

```html
<script>
window.addEventListener('load', function () {
  var t = document.getElementById('wp-pl3-table'); if (!t || t.querySelector('.wp-fill')) return;
  var th = document.createElement('th'); th.className = 'wp-fill'; th.setAttribute('rowspan', t.tHead.rows.length); t.tHead.rows[0].appendChild(th);
  Array.prototype.forEach.call(t.tBodies, function (b) { Array.prototype.forEach.call(b.rows, function (r) { var td = document.createElement('td'); td.className = 'wp-fill'; r.appendChild(td); }); });
});
</script>
```

## Script 2: pin headers under the blue bar (put before `wp_sort.js`)

The scroll wrapper has to scroll sideways (so the label column stays pinned), so plain CSS `position: sticky` cannot pin the header to the
page vertically. This script shifts the header cells down as the page scrolls instead.

```html
<script>
(function () {
  function pin() {
    var t = document.getElementById('wp-pl3-table'); if (!t) return;
    var bar = document.querySelector('.app-subbar, #appSubbar, .appSubbar') || document.querySelector('[class*="ubbar"]');
    var chrome = document.querySelector('.chrome');
    var top = (chrome ? chrome.offsetHeight : 48) + (bar ? bar.offsetHeight : 53);
    var g = t.querySelector('thead th.wp-grp');
    t.style.setProperty('--wp-stick', top + 'px');
    t.style.setProperty('--wp-h1', (g ? g.getBoundingClientRect().height : 32) + 'px');
    follow();
  }
  function follow() {
    var t = document.getElementById('wp-pl3-table'); if (!t || !t.tHead) return;
    var stick = parseFloat(t.style.getPropertyValue('--wp-stick')) || 101;
    var r = t.getBoundingClientRect(), hh = t.tHead.getBoundingClientRect().height;
    var d = Math.max(0, Math.min(stick - r.top, r.height - hh - 28));
    var v = d ? 'translateY(' + d + 'px)' : '';
    Array.prototype.forEach.call(t.tHead.querySelectorAll('th'), function (th) { th.style.transform = v; });
  }
  window.addEventListener('scroll', follow, true);
  window.addEventListener('load', function () { pin(); setTimeout(pin, 600); });
  window.addEventListener('resize', pin);
})();
</script>
```

## Notes for the other pages

- The pin script reads the blue bar (`#appSubbar`) and `.chrome` heights, so it only works on pages that have that same header.
- `.shell, .main { overflow: clip; }` changes the page layout for the whole page, not just the table. Check nothing else on the page clips differently.
- Tables built from a different structure (NAS dashboard is built by `polaris_components.js`; the CFO and Expense/Revenue pages use static tables) need the table id changed in every selector above. The fill-column script assumes a header with two rows.
- Not tested: QTD/YTD/FY views and a real narrow browser window. Tested in headless Chrome only.
- Backups of the page before each step are in `/tmp/bak_rs_*.html`.

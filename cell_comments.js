/* Cell comments for the RS table pages (prototype). Add with: <script src="cell_comments.js" defer></script>
   Behaviour, modelled on the close-commentary reference image:
   1. Corner triangle: a small orange triangle in the upper-right corner of every cell that has comments (no layout change, so figures stay aligned).
      On rollover a pale outline triangle appears on any value cell to show it can take a comment.
   2. Hover pill + tally: hovering or clicking that corner reveals a compact pill above the cell: [bubble 3 | +]. Neighbouring cells stay clear until you click.
   3. Clicking the + (or the count) opens an expanded comment popover beneath the cell: thread, Resolve, reply box, Post.
   Storage: browser localStorage (same approach as comments.js). Commenter name comes from window.getDefaultCommenter() when the page has it.
   Resolved threads drop the count and the triangle turns grey. */
(function () {
  'use strict';
  var KEY = 'polaris.cellcomments.v1', SEEDED = 'polaris.cellcomments.seeded.v1';
  var PAGE = location.pathname.split('/').pop() || 'index.html';
  var store;
  try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { store = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} if (window.cmNotifRefresh) window.cmNotifRefresh(); }

  var css = [
    'td.cm-has:not(:first-child), td.cm-hov:not(:first-child), .cm-card.cm-has, .cm-card.cm-hov { position: relative; }',
    '.cm-has::after, .cm-hov::after { content: ""; position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 14px 14px 0; border-color: transparent #da7f00 transparent transparent; pointer-events: none; z-index: 3; }',
    '.cm-has.cm-done::after { border-right-color: #9a9590; }',
    '.cm-hov:not(.cm-has)::after { border-right-color: rgba(71,107,195,.45); }',
    '.cm-hov.cm-corner { cursor: pointer; }',
    '.cm-pill { position: fixed; z-index: 1250; display: inline-flex; align-items: center; height: 26px; background: #fff; border: 1px solid var(--border,#cdc7c2); border-radius: 13px; box-shadow: var(--elevation-8,0 8px 16px rgba(38,35,33,.16)); font: 600 12px/1 var(--font-family,inherit); color: var(--text-primary,#262321); overflow: hidden; }',
    '.cm-pill[hidden], .cm-pop[hidden] { display: none; }',
    '.cm-pill button { all: unset; box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center; gap: 4px; height: 26px; padding: 0 9px; cursor: pointer; font: inherit; color: inherit; }',
    '.cm-pill button:hover { background: var(--surface-info,#e8effa); color: var(--action-active,#20337d); }',
    '.cm-pill button:focus-visible { outline: 2px solid var(--action,#476bc3); outline-offset: -2px; }',
    '.cm-pill .cm-add { border-left: 1px solid var(--border,#cdc7c2); font-size: 15px; font-weight: 700; padding: 0 10px; }',
    '.cm-pop { display: flex; flex-direction: column; position: fixed; z-index: 1260; width: 540px; max-width: calc(100vw - 16px); background: #fff; border: 1px solid var(--border,#cdc7c2); border-radius: 8px; box-shadow: var(--elevation-8,0 8px 16px rgba(38,35,33,.16)); font-family: var(--font-family,inherit); color: var(--text-primary,#262321); }',
    '.cm-pop::before { content: ""; position: absolute; top: -6px; right: var(--cm-arrow,24px); width: 10px; height: 10px; background: #fff; border-left: 1px solid var(--border,#cdc7c2); border-top: 1px solid var(--border,#cdc7c2); transform: rotate(45deg); }',
    '.cm-pop::before { top: -7px !important; bottom: auto !important; left: var(--cm-arrow-x,40px) !important; right: auto !important; width: 12px !important; height: 12px !important; transform: rotate(45deg) !important; }',
    '.cm-pop.cm-up::before { top: auto !important; bottom: -7px !important; transform: rotate(225deg) !important; }',
    '.cm-pop.cm-side-l::before { top: var(--cm-arrow-y,40px) !important; bottom: auto !important; left: auto !important; right: -7px !important; transform: rotate(135deg) !important; }',
    '.cm-pop.cm-side-r::before { top: var(--cm-arrow-y,40px) !important; bottom: auto !important; right: auto !important; left: -7px !important; transform: rotate(-45deg) !important; }',
    '.cm-pop.cm-noarrow::before { display: none; }',
    '.cm-pop.cm-up::before { top: auto; bottom: -6px; transform: rotate(225deg); }',
    '.cm-hd { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 12px; border-bottom: 1px solid var(--border,#cdc7c2); }',
    '.cm-chip { max-width: 220px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 4px 10px; border-radius: 12px; background: var(--surface-info,#e8effa); font-size: 12px; font-weight: 700; }',
    '.cm-hd button { all: unset; box-sizing: border-box; cursor: pointer; padding: 4px 10px; border: 1px solid var(--border,#cdc7c2); border-radius: 6px; font-size: 12px; font-weight: 600; }',
    '.cm-hd button:hover { background: var(--surface-info,#e8effa); }',
    '.cm-hd button:focus-visible, .cm-post:focus-visible { outline: 2px solid var(--action,#476bc3); outline-offset: 2px; }',
    '.cm-list { flex: 1 1 auto; min-height: 60px; max-height: 340px; overflow-y: auto; padding: 4px 12px; }',
    '.cm-empty { padding: 12px 0; font-size: 13px; color: var(--text-tertiary,#544e4a); }',
    '.cm-item { display: flex; gap: 10px; padding: 10px 0; }',
    '.cm-item + .cm-item { border-top: 1px solid var(--border,#e3dfda); }',
    '.cm-av { flex: none; width: 32px; height: 32px; border-radius: 50%; background: var(--action,#476bc3); color: #fff; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; }',
    '.cm-body { min-width: 0; flex: 1; font-size: 14px; line-height: 20px; }',
    '.cm-meta { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; }',
    '.cm-meta b { font-weight: 700; } .cm-meta span { color: var(--text-tertiary,#544e4a); white-space: nowrap; }',
    '.cm-txt { margin-top: 2px; white-space: pre-wrap; overflow-wrap: anywhere; }',
    '.cm-txt .cm-at { color: var(--link,#324fa5); font-weight: 600; }',
    '.cm-item.cm-res { opacity: .55; }',
    '.cm-ft { padding: 10px 12px 12px; border-top: 1px solid var(--border,#cdc7c2); }',
    '.cm-ft textarea { box-sizing: border-box; width: 100%; min-height: 36px; max-height: 120px; resize: vertical; padding: 8px 10px; font: 13px/18px var(--font-family,inherit); border: 1px solid var(--border,#cdc7c2); border-radius: 6px; }',
    '.cm-ft textarea:focus { outline: none; border-color: var(--action,#476bc3); box-shadow: var(--focus-ring,0 0 0 2px #476bc3); }',
    '.cm-row { display: flex; align-items: center; justify-content: space-between; margin-top: 8px; }',
    '.cm-hint { font-size: 11px; color: var(--text-tertiary,#544e4a); }',
    '.cm-post { all: unset; box-sizing: border-box; cursor: pointer; padding: 6px 16px; border-radius: 6px; background: var(--action,#476bc3); color: #fff; font-size: 13px; font-weight: 700; }',
    '.cm-post:hover { background: var(--action-active,#20337d); } .cm-post[disabled] { opacity: .45; cursor: default; }',
    '.cm-hd { flex-wrap: wrap; }',
    '.cm-ref { flex-basis: 100%; font-size: 12px; line-height: 16px; color: var(--text-tertiary,#544e4a); }',
    '.cm-ref b { color: var(--text-primary,#262321); font-weight: 600; }',
    '.cm-pin { margin: 12px 12px 0; border-radius: 8px; background: var(--surface-info,#e8effa); overflow: hidden; }',
    '.cm-pin-h { padding: 6px 12px; background: #d6e1f5; font-size: 13px; font-weight: 700; }',
    '.cm-pin-b { padding: 8px 12px 10px; font-size: 14px; line-height: 20px; } .cm-pin-b b { display: block; }',
    '.cm-sec { padding: 12px 12px 0; font-size: 14px; font-weight: 700; }',
    '.cm-note { all: unset; box-sizing: border-box; cursor: pointer; padding: 5px 12px; border: 1px solid var(--border,#cdc7c2); border-radius: 14px; background: #f3f1ef; font-size: 12px; font-weight: 600; }',
    '.cm-note[aria-pressed="true"] { background: var(--surface-info,#e8effa); border-color: var(--action,#476bc3); color: var(--action-active,#20337d); }',
    '.cm-note:focus-visible { outline: 2px solid var(--action,#476bc3); outline-offset: 2px; }',
    '.cm-tag { display: inline-block; margin-left: 6px; font-size: 11px; font-weight: 600; color: var(--action-active,#20337d); }',
    '.cm-ft { position: relative; }',
    '.cm-tw { position: relative; } .cm-tw textarea { box-sizing: border-box; width: 100%; min-height: 36px; max-height: 120px; resize: vertical; padding: 8px 10px; font: 13px/18px var(--font-family,inherit); border: 1px solid var(--border,#cdc7c2); border-radius: 6px; }',
    '.cm-tw textarea:focus { outline: none; border-color: var(--action,#476bc3); box-shadow: var(--focus-ring,0 0 0 2px #476bc3); }',
    '.cm-tw .cm-mn { left: 0; }',
    '.cm-reps { margin-left: 42px; border-left: 2px solid var(--border,#e3dfda); padding-left: 10px; } .cm-reps .cm-item { padding: 8px 0; } .cm-reps .cm-av { width: 26px; height: 26px; font-size: 10px; }',
    '.cm-grp + .cm-grp { border-top: 1px solid var(--border,#e3dfda); } .cm-grp .cm-item + .cm-item { border-top: 0; }',
    '.cm-acts { display: flex; flex-wrap: wrap; gap: 4px 14px; margin-top: 4px; }',
    '.cm-lk { all: unset; box-sizing: border-box; cursor: pointer; font-size: 12px; font-weight: 600; color: var(--link,#324fa5); } .cm-lk:hover { text-decoration: underline; } .cm-lk-b { color: var(--action,#476bc3); }',
    '.cm-lk:focus-visible { outline: 2px solid var(--action,#476bc3); outline-offset: 2px; border-radius: 2px; }',
    '.cm-mn { position: absolute; left: 12px; bottom: 100%; margin-bottom: -4px; min-width: 260px; background: #fff; border: 1px solid var(--border,#cdc7c2); border-radius: 6px; box-shadow: var(--elevation-8,0 8px 16px rgba(38,35,33,.16)); padding: 4px 0; z-index: 2; }',
    '.cm-mn[hidden] { display: none; }',
    '.cm-mn div { display: flex; gap: 8px; align-items: center; padding: 6px 10px; font-size: 13px; cursor: pointer; }',
    '.cm-mn div small { color: var(--text-tertiary,#544e4a); font-size: 11px; }',
    '.cm-mn div.on, .cm-mn div:hover { background: var(--surface-info,#e8effa); }',
    '@media print { .cm-pill, .cm-pop { display: none !important; } [class*="cm-"]::after { display: none !important; } }'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  /* Waypoint styling (tokens from figma_tokens.css / rs_close_panel.css): popover white, radius 8, Elevation 8; text 14/21 Circular;
     input 2px #938c85 radius 8, placeholder #726c66; primary button #476bc3 / hover #324fa5 / active #20337d, radius 8; secondary 2px #324fa5, hover #e8effa;
     disabled #cdc7c2 / #b2aba5; close = 24px circle #e3dfda with #b2aba5 stroke; dividers #e3dfda; info banner #e8effa; focus ring 1px white + 3px #476bc3. */
  var wpcss = [
    '.cm-pop, .cm-pill { font-family: var(--font-family,"Circular20","Circular Std",system-ui,sans-serif); color: #262321; }',
    '.cm-pop { border: 1px solid #e3dfda; border-radius: 8px; box-shadow: 0 8px 16px rgba(38,35,33,.16), 0 0 8px rgba(38,35,33,.06); font-size: 14px; line-height: 21px; }',
    '.cm-pop::before { border-color: #e3dfda; }',
    '.cm-pop *:focus-visible, .cm-pill button:focus-visible { outline: none !important; box-shadow: 0 0 0 1px #fff, 0 0 0 3px #476bc3 !important; }',
    '.cm-hd { padding: 16px 16px 12px; gap: 8px 12px; border-bottom: 2px solid #e3dfda; align-items: center; }',
    '.cm-chip { padding: 2px 12px; border-radius: 12px; background: #f2f0ed; color: #393533; font-size: 12px; line-height: 18px; font-weight: 700; max-width: 260px; }',
    '.cm-hd { justify-content: flex-start; } .cm-chip { margin-right: auto; }',
    '.cm-hd > button { height: 32px; padding: 0 14px; border: 2px solid #324fa5; border-radius: 8px; background: #fff; color: #324fa5; font-size: 14px; line-height: 17px; font-weight: 700; display: inline-flex; align-items: center; }',
    '.cm-hd > button:hover { background: #e8effa; } .cm-hd > button:active { background: #476bc3; color: #fff; }',
    '.cm-hd > button.cm-x { width: 24px; height: 24px; min-width: 0; padding: 0; justify-content: center; border: 1px solid #b2aba5; border-radius: 50%; background: #e3dfda; color: #262321; font-size: 14px; }',
    '.cm-hd > button.cm-x:hover { background: #cdc7c2; }',
    '.cm-hd > button.cm-go { width: 32px; padding: 0; justify-content: center; }',
    '.cm-ref { padding: 8px 12px; border-radius: 8px; background: #f7f6f4; font-size: 12px; line-height: 18px; color: #544e4a; }',
    '.cm-pin { margin: 16px 16px 0; background: #e8effa; border: 1px solid #d8e5f9; border-radius: 8px; }',
    '.cm-pin-h { background: transparent; padding: 10px 12px 0; color: #20337d; font-size: 12px; line-height: 18px; font-weight: 700; text-transform: none; }',
    '.cm-pin-b { padding: 4px 12px 12px; font-size: 14px; line-height: 21px; } .cm-pin-b b { font-weight: 700; }',
    '.cm-sec { padding: 16px 16px 4px; font-size: 14px; line-height: 21px; font-weight: 700; color: #262321; }',
    '.cm-list { padding: 4px 16px; }',
    '.cm-item + .cm-item, .cm-grp + .cm-grp { border-top-color: #e3dfda; }',
    '.cm-av { background: #393533; border: 1px solid #fff; }',
    '.cm-meta { font-size: 12px; line-height: 18px; } .cm-meta b { font-size: 14px; line-height: 21px; font-weight: 700; } .cm-meta span { color: #726c66; }',
    '.cm-txt { font-size: 14px; line-height: 21px; } .cm-txt .cm-at { color: #324fa5; font-weight: 500; }',
    '.cm-tag { padding: 0 8px; margin-left: 8px; border-radius: 10px; background: #e8effa; color: #20337d; font-size: 11px; line-height: 18px; font-weight: 700; }',
    '.cm-lk { color: #324fa5; font-size: 12px; line-height: 18px; font-weight: 500; } .cm-lk-b { font-weight: 700; }',
    '.cm-reps { border-left-color: #e3dfda; }',
    '.cm-ft { padding: 12px 16px 16px; border-top: 2px solid #e3dfda; }',
    '.cm-tw textarea, .cm-ft textarea { border: 2px solid #938c85; border-radius: 8px; padding: 8px 12px; font-size: 14px; line-height: 21px; color: #262321; min-height: 40px; background: #fff; }',
    '.cm-tw textarea::placeholder { color: #726c66; }',
    '.cm-tw textarea:focus { border-color: #938c85; box-shadow: 0 0 0 1px #fff, 0 0 0 3px #476bc3; }',
    '.cm-note[disabled] { border-color: #b2aba5; color: #938c85; background: #fff; cursor: default; }',
    '.cm-note { padding: 0 16px; height: 32px; display: inline-flex; align-items: center; border: 2px solid #324fa5; border-radius: 8px; background: #fff; color: #324fa5; font-size: 14px; font-weight: 700; }',
    '.cm-note:hover { background: #e8effa; } .cm-note[aria-pressed="true"] { background: #e8effa; border-color: #324fa5; color: #20337d; }',
    '.cm-post { min-width: 96px; height: 40px; display: inline-flex; align-items: center; justify-content: center; border-radius: 8px; background: #476bc3; color: #fff; font-size: 14px; font-weight: 700; box-sizing: border-box; }',
    '.cm-post:hover { background: #324fa5; } .cm-post:active { background: #20337d; }',
    '.cm-post[disabled] { background: #cdc7c2; color: #726c66; box-shadow: inset 0 0 0 1px #b2aba5; opacity: 1; }',
    '.cm-mn { border: 1px solid #e3dfda; border-radius: 8px; box-shadow: 0 8px 16px rgba(38,35,33,.16), 0 0 8px rgba(38,35,33,.06); padding: 4px; }',
    '.cm-mn div { border-radius: 4px; font-size: 14px; line-height: 21px; } .cm-mn div.on, .cm-mn div:hover { background: #e8effa; }',
    '.cm-mn div .cm-av { width: 24px; height: 24px; font-size: 10px; }',
    '.cm-pill { height: 32px; border: 1px solid #e3dfda; border-radius: 16px; box-shadow: 0 2px 4px rgba(38,35,33,.16), 0 0 2px rgba(38,35,33,.08); font-size: 14px; }',
    '.cm-pill button { height: 32px; font-weight: 700; } .cm-pill .cm-add { border-left: 1px solid #e3dfda; color: #324fa5; font-size: 18px; }',
    '.cm-pill button:hover { background: #e8effa; color: #20337d; }',
    '.cm-hd { flex-wrap: wrap; }',
    '.cm-toast { position: fixed; z-index: 1400; left: 50%; bottom: 32px; transform: translateX(-50%); padding: 10px 20px; border-radius: 8px; background: #262321; color: #fff; font: 700 14px/21px var(--font-family,system-ui,sans-serif); box-shadow: 0 8px 16px rgba(38,35,33,.16); }'
  ].join('\n');
  wpcss += '\n.wp-grid th.wp-cc, .wp-grid td.wp-cc, .epm-table .td-comment-col, .epm-table th.th-comment-col, .sc-col-btn, .kpi-comment-btn, .chart-comment-btn { display: none !important; }';
  var st2 = document.createElement('style'); st2.textContent = wpcss; document.head.appendChild(st2);


  /* ---------- cell identity ---------- */
  var CONTACTS = [
    { name: 'Jordan Lee', role: 'FP&A Lead' }, { name: 'Maya Chen', role: 'Sr. Financial Analyst, RS FP&A' },
    { name: 'Marcus Vance', role: 'RS BU CFO' }, { name: 'Sarah Jenkins', role: 'Revenue Operations Lead' },
    { name: 'Derek Osman', role: 'Director of Retirement Ops' }];
  var VAL = /\d/;
  var CARD_SEL = '.kpis .kpi, #headline-kpis .kpi, #headline-kpis-new .kpi, .m-card', CHART_SEL = '.charts-row .epm-box, #nas-ret-chart';
  function eligible(td) {
    if (!td || td.tagName !== 'TD' || !td.closest('table.wp-grid')) return false;
    var tr = td.parentNode;
    if (!tr.matches('tbody tr') || td.cellIndex === 1 || td.classList.contains('wp-cc')) return false;
    if (td.cellIndex === 0) return !!rowLabel(tr) && !tr.classList.contains('xk-sect');
    return VAL.test(td.textContent);
  }
  function cardLabel(h) {
    if (h.matches(CHART_SEL)) { var hd = h.querySelector('.epm-box-hdr span'); return ((hd ? hd.textContent : 'Chart').trim()) + ' (Chart)'; }
    var l = h.querySelector('.kpi-label, .m-label'); return ((l ? l.textContent : 'KPI').replace(/\s+/g, ' ').trim()) + ' (KPI)';
  }
  function isHost(h) { return !!h && (h.tagName === 'TD' ? eligible(h) : (h.matches && (h.matches(CARD_SEL) || h.matches(CHART_SEL)))); }
  function hostOf(node) {
    if (!node || !node.closest) return null;
    var h = node.closest('td'); if (h) return eligible(h) ? h : null;
    h = node.closest(CHART_SEL) || node.closest(CARD_SEL); return h && isHost(h) ? h : null;
  }
  function info(h) {
    if (h.tagName === 'TD') {
      var tr = h.parentNode, lab = rowLabel(tr), id = tr.getAttribute('data-id') || lab, lead = h.cellIndex === 0, col = lead ? 'Line item' : colLabel(h);
      return { rowL: lab, colL: col, prefix: lead ? '' : '[' + col + '] ', path: pathOf(tr), val: lead ? '' : h.textContent.replace(/\s+/g, ' ').trim(), lab: lab,
               key: PAGE + '|' + tableId(h.closest('table')) + '|' + id + '|' + (lead ? 'L' : h.cellIndex - 2) };
    }
    var label = cardLabel(h), name = label.replace(/ \((KPI|Chart)\)$/, ''), v = h.querySelector('.kpi-val, .m-val');
    return { rowL: name, colL: h.matches(CHART_SEL) ? 'Chart' : 'KPI', prefix: '', path: [name], val: v ? v.textContent.replace(/\s+/g, ' ').trim() : '', lab: label, key: PAGE + '|card|' + label };
  }
  function tableId(tbl) { return tbl.id || ('t' + Array.prototype.indexOf.call(document.querySelectorAll('table.wp-grid'), tbl)); }
  function rowLabel(tr) { var l = tr.querySelector('.wp-lab'); return ((l || tr.cells[0]).textContent || '').replace(/\s+/g, ' ').replace(/^[−+]/, '').trim(); }
  function colLabel(td) {
    var tbl = td.closest('table'), leaf = tbl.querySelector('thead tr.wp-col-row'), i = td.cellIndex - 2;
    var th = leaf && leaf.cells[i]; if (!th) return 'Column ' + (td.cellIndex + 1);
    var m = /(?:^|\s)g([1-5])(?:\s|$)/.exec(th.className), g = m && tbl.querySelector('th.wp-grp[data-grp="' + m[1] + '"] .wp-gt-t');
    var t = th.textContent.replace(/\s+/g, ' ').trim();
    return (g ? g.textContent.trim() + ' ' : '') + t;
  }
  function pathOf(tr) {
    var tbl = tr.closest('table'), out = [], n = 0;
    while (tr && n++ < 8) { out.unshift(rowLabel(tr)); var p = tr.getAttribute('data-parent'); tr = p ? tbl.querySelector('tr[data-id="' + p + '"]') : null; }
    return out;
  }
  function pageTitle() { var h = document.querySelector('.app-subbar h1, .subbar-l h1, h1'); return (h ? h.textContent : document.title).replace(/\s+/g, ' ').trim(); }
  function keyOf(h) { return info(h).key; }
  function open(list) { return (list || []).filter(function (c) { return !c.resolved; }); }

  /* ---------- markers ---------- */
  function mark() {
    Array.prototype.forEach.call(document.querySelectorAll('table.wp-grid tbody td, ' + CARD_SEL + ', ' + CHART_SEL), function (td) {
      if (td.tagName !== 'TD') td.classList.add('cm-card');
      var list = store[keyOf(td)], has = !!(list && list.length) && isHost(td);
      td.classList.toggle('cm-has', has);
      td.classList.toggle('cm-done', has && !open(list).length);
    });
  }

  /* ---------- seed a few demo comments, once ---------- */
  function seed() {
    var tbl = document.querySelector('table.wp-grid'); if (!tbl || localStorage.getItem(SEEDED)) return;
    var tds = Array.prototype.filter.call(tbl.querySelectorAll('tbody tr.xr:not(.xk-sect) td'), eligible), pick = [tds[3], tds[9]];
    if (!pick[0]) return;
    var lines = [
      [{ n: 'Marcus Vance', r: 'RS BU CFO', t: 'Significant miss vs plan this month. What is driving it?', ago: '2 hours ago' },
       { n: 'Jordan Lee', r: 'FP&A Lead', t: '@Maya Chen can you confirm the timing of the close entry for this line?', ago: '45 mins ago' }],
      [{ n: 'Maya Chen', r: 'Sr. Financial Analyst, RS FP&A', t: 'Accrual timing shift. Expected to normalize next month.', ago: 'Yesterday' }]
    ];
    pick.forEach(function (td, i) {
      if (!td) return;
      store[keyOf(td)] = lines[i].map(function (l, j) { return { id: Date.now() + i * 10 + j, name: l.n, role: l.r, text: l.t, ts: l.ago, resolved: false }; });
    });
    save(); try { localStorage.setItem(SEEDED, '1'); } catch (e) {}
  }

  /* ---------- pill ---------- */
  var pill = document.createElement('div'); pill.className = 'cm-pill'; pill.hidden = true; pill.setAttribute('role', 'toolbar'); pill.setAttribute('aria-label', 'Cell comments');
  var cntBtn = document.createElement('button'); cntBtn.type = 'button';
  var addBtn = document.createElement('button'); addBtn.type = 'button'; addBtn.className = 'cm-add'; addBtn.textContent = '+'; addBtn.title = 'Add a comment'; addBtn.setAttribute('aria-label', 'Add a comment');
  pill.appendChild(cntBtn); pill.appendChild(addBtn); document.body.appendChild(pill);
  var BUBBLE = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 2.5h11v8h-6.2L4 13.5v-3H2.5z"/></svg>';
  var cur = null, pinned = false, hideT = null;

  function showPill(td, pin) {
    clearTimeout(hideT);
    if (cur && cur !== td) cur.classList.remove('cm-hov');
    cur = td; pinned = pinned || !!pin; td.classList.add('cm-hov');
    var n = open(store[keyOf(td)]).length;
    cntBtn.innerHTML = BUBBLE + '<span>' + n + '</span>';
    cntBtn.setAttribute('aria-label', n + (n === 1 ? ' open comment' : ' open comments') + ', view');
    pill.hidden = false;
    var r = td.getBoundingClientRect(), w = pill.offsetWidth;
    pill.style.left = Math.max(8, Math.min(r.right - w, innerWidth - w - 8)) + 'px';
    pill.style.top = Math.max(4, r.top - 28) + 'px';
  }
  function hidePill(force) {
    clearTimeout(hideT);
    hideT = setTimeout(function () {
      if (!force && (pinned || pop.contains(document.activeElement) || !pop.hidden)) return;
      pill.hidden = true; if (cur) cur.classList.remove('cm-hov'); cur = null; pinned = false;
    }, force ? 0 : 260);
  }

  /* ---------- popover ---------- */
  var pop = document.createElement('div'); pop.className = 'cm-pop'; pop.hidden = true; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Cell comments'); document.body.appendChild(pop);
  var placed = false, popCell = null, noteOn = false, pubEntries = {};
  function initials(n) { return n.split(/\s+/).map(function (p) { return p[0]; }).join('').slice(0, 2).toUpperCase(); }
  function rich(el, text) {
    text.split(/(@[A-Z][a-z]+(?: [A-Z][a-z]+)?)/).forEach(function (p) {
      if (/^@[A-Z]/.test(p)) { var s = document.createElement('span'); s.className = 'cm-at'; s.textContent = p; el.appendChild(s); } else el.appendChild(document.createTextNode(p));
    });
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  /* ---- close-commentary link: a comment is "in close" while its panel entry still exists ---- */
  function inClose(c) { var e = pubEntries[c.id]; return !!(e && window.pubHasEntry && window.pubHasEntry(e)); }
  function closeText(td, c) { return info(td).prefix + c.text; }
  function sendToClose(td, c) {
    if (!window.pubAddThread) { alert('The Close Commentary panel is not available on this page.'); return false; }
    var lab = info(td).lab, e = null;
    try { e = window.pubAddThread(inClose(c) ? pubEntries[c.id] : null, lab, closeText(td, c), info(td).colL); } catch (x) { if (window.console) console.error(x); alert('Could not add to Close Commentary: ' + x.message); return false; }
    if (!e) { alert('Close Commentary is locked (approved), so this comment stays on the cell only.'); return false; }
    pubEntries[c.id] = e; toast('Added to Close Commentary'); try { if (window.rsUpdateBadges) window.rsUpdateBadges(); } catch (x) {}
    return true;
  }
  function toast(t) { var x = el('div', 'cm-toast', t); x.setAttribute('role', 'status'); document.body.appendChild(x); setTimeout(function () { x.remove(); }, 2200); }
  function pullFromClose(c) { var e = pubEntries[c.id]; if (e && window.pubRemoveEntry) { if (window.pubRemoveEntry(e) === false) { alert('Close Commentary is locked (approved).'); return false; } } delete pubEntries[c.id]; try { if (window.rsUpdateBadges) window.rsUpdateBadges(); } catch (x) {} return true; }
  function who() { return (window.getDefaultCommenter && window.getDefaultCommenter()) || { name: 'Jordan Lee', role: 'FP&A Lead' }; }
  function nowStr() { return new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }); }

  /* @mention list for any textarea (wrapped in .cm-tw) */
  function mention(ta, onChange) {
    var mn = el('div', 'cm-mn'); mn.hidden = true; mn.setAttribute('role', 'listbox'); ta.parentNode.insertBefore(mn, ta);
    var mi = 0, mm = [];
    function close() { mn.hidden = true; mm = []; }
    function pick(c) { var v = ta.value, p = ta.selectionStart, b = v.slice(0, p).replace(/@[A-Za-z ]*$/, '@' + c.name + ' '); ta.value = b + v.slice(p); ta.setSelectionRange(b.length, b.length); close(); ta.focus(); if (onChange) onChange(); }
    function show() {
      var m = /@([A-Za-z]*(?: [A-Za-z]*)?)$/.exec(ta.value.slice(0, ta.selectionStart)); if (!m) return close();
      var q = m[1].toLowerCase(); mm = CONTACTS.filter(function (c) { return c.name.toLowerCase().indexOf(q) !== -1; }); if (!mm.length) return close();
      mi = 0; mn.textContent = '';
      mm.forEach(function (c, i) { var d = el('div', i ? '' : 'on'); d.setAttribute('role', 'option'); d.appendChild(el('div', 'cm-av', initials(c.name))); d.appendChild(el('span', null, c.name)); d.appendChild(el('small', null, c.role));
        d.addEventListener('mousedown', function (e) { e.preventDefault(); pick(c); }); mn.appendChild(d); });
      mn.hidden = false;
    }
    function move(n) { mi = (mi + n + mm.length) % mm.length; Array.prototype.forEach.call(mn.children, function (d, i) { d.classList.toggle('on', i === mi); }); }
    ta.addEventListener('input', function () { show(); if (onChange) onChange(); });
    ta.addEventListener('blur', function () { setTimeout(close, 120); });
    ta.addEventListener('keydown', function (e) {
      if (mn.hidden || !mm.length) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); } else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); e.stopImmediatePropagation(); pick(mm[mi]); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
    }, true);
  }
  /* a textarea with Enter = submit, Esc = cancel, @mention; returns {wrap, ta} */
  function composer(placeholder, onSubmit, onCancel, onChange) {
    var wrap = el('div', 'cm-tw'), ta = el('textarea'); ta.placeholder = placeholder; ta.setAttribute('aria-label', placeholder.replace('…', ''));
    wrap.appendChild(ta); mention(ta, onChange);
    ta.addEventListener('keydown', function (e) {
      if (e.defaultPrevented) return;
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); onSubmit(); }
      else if (e.key === 'Escape' && onCancel) { e.preventDefault(); e.stopPropagation(); onCancel(); }
    });
    return { wrap: wrap, ta: ta };
  }
  var editing = null, replying = null;   // ids

  function renderPop() {
    var td = popCell, k = keyOf(td), list = store[k] || [];
    var keepScroll = (pop.querySelector('.cm-list') || {}).scrollTop || 0;
    pop.textContent = '';
    function count() { var n = list.length; list.forEach(function (c) { n += (c.replies || []).length; }); return n; }
    function removeFrom(arr, c) { arr.splice(arr.indexOf(c), 1); }
    function done() { save(); mark(); renderPop(); refreshPill(); }

    /* header */
    var hd = el('div', 'cm-hd'), I = info(td), chip = el('span', 'cm-chip', I.rowL + ' · ' + I.colL); chip.title = chip.textContent;
    hd.appendChild(chip);
    var anyOpen = open(list).length > 0;
    if (list.length) {
      var rs = el('button', null, anyOpen ? '✓ Resolve' : 'Reopen'); rs.type = 'button';
      rs.addEventListener('click', function () { list.forEach(function (c) { c.resolved = anyOpen; }); done(); });
      hd.appendChild(rs);
    }
    var ref = el('div', 'cm-ref'), path = I.path;
    ref.appendChild(el('b', null, pageTitle())); ref.appendChild(document.createTextNode(' › ' + path.join(' › ') + (I.colL === 'Line item' ? '' : ' › ' + I.colL) + (I.val ? ' = ' + I.val : '')));
    var ex = el('button', null, '⤢'); ex.type = 'button'; ex.title = 'Show cell'; ex.setAttribute('aria-label', 'Scroll to the referenced cell');
    ex.addEventListener('click', function () { td.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
    ex.className = 'cm-go'; ex.textContent = '\u2922';
    var xb = el('button', 'cm-x', '\u00D7'); xb.type = 'button'; xb.title = 'Close'; xb.setAttribute('aria-label', 'Close comments'); xb.addEventListener('click', function () { closePop(true); });
    hd.appendChild(xb); hd.appendChild(ref); pop.appendChild(hd);

    /* pinned close commentary */
    var pins = list.filter(inClose);
    if (pins.length) {
      var pn = el('div', 'cm-pin'); pn.appendChild(el('div', 'cm-pin-h', '📌 Close Commentary'));
      var pc = pins[pins.length - 1], pb = el('div', 'cm-pin-b'); pb.appendChild(el('b', null, pc.name + (pc.role ? ' (' + pc.role + ')' : ''))); pb.appendChild(document.createTextNode(pc.text));
      pn.appendChild(pb); pop.appendChild(pn);
    }

    /* thread */
    pop.appendChild(el('div', 'cm-sec', 'Team Discussion (' + count() + ')'));
    var ul = el('div', 'cm-list');
    if (!list.length) ul.appendChild(el('div', 'cm-empty', 'No comments on this cell yet.'));

    function item(c, arr, isReply) {
      var it = el('div', 'cm-item' + (c.resolved ? ' cm-res' : '') + (isReply ? ' cm-reply' : '')), b = el('div', 'cm-body'), m = el('div', 'cm-meta');
      it.appendChild(el('div', 'cm-av', initials(c.name)));
      var nm = el('b', null, c.name + (c.role ? ' (' + c.role + ')' : '')); if (inClose(c)) nm.appendChild(el('span', 'cm-tag', 'In Close Commentary')); m.appendChild(nm);
      m.appendChild(el('span', null, c.ts + (c.edited ? ' · edited' : ''))); b.appendChild(m);
      if (editing === c.id) {
        var ed = composer('Edit comment…', save1, cancel1, null); ed.ta.value = c.text; b.appendChild(ed.wrap);
        var br = el('div', 'cm-acts'); var sv = el('button', 'cm-lk cm-lk-b', 'Save'), cn = el('button', 'cm-lk', 'Cancel'); sv.type = cn.type = 'button';
        function save1() { var v = ed.ta.value.trim(); if (!v) return; if (v !== c.text) { c.text = v.slice(0, 2000); c.edited = true; if (inClose(c)) sendToClose(td, c); } editing = null; done(); }
        function cancel1() { editing = null; renderPop(); }
        sv.addEventListener('click', save1); cn.addEventListener('click', cancel1); br.appendChild(sv); br.appendChild(cn); b.appendChild(br);
        setTimeout(function () { ed.ta.focus(); ed.ta.setSelectionRange(ed.ta.value.length, ed.ta.value.length); }, 0);
      } else {
        var tx = el('div', 'cm-txt'); rich(tx, c.text); b.appendChild(tx);
        var ac = el('div', 'cm-acts');
        function lk(label, fn, title) { var x = el('button', 'cm-lk', label); x.type = 'button'; if (title) x.title = title; x.addEventListener('click', fn); ac.appendChild(x); return x; }
        if (!isReply) lk('Reply', function () { replying = c.id; editing = null; renderPop(); });
        lk('Edit', function () { editing = c.id; replying = null; renderPop(); });
        lk('Delete', function () {
          var extra = (c.replies && c.replies.length) ? ' and its ' + c.replies.length + ' repl' + (c.replies.length > 1 ? 'ies' : 'y') : '';
          if (!confirm('Delete this comment' + extra + '?')) return;
          if (inClose(c) && !pullFromClose(c)) return;
          (c.replies || []).forEach(function (r) { if (inClose(r)) pullFromClose(r); });
          removeFrom(arr, c); done();
        });
        if (inClose(c)) lk('In close ✓ · Remove', function () { if (pullFromClose(c)) done(); }, 'Remove this comment from the Close Commentary panel');
        // else lk('Add to close', function () { if (sendToClose(td, c)) done(); }, 'Add this comment to the Close Commentary panel');
        b.appendChild(ac);
      }
      it.appendChild(b); return it;
    }
    list.forEach(function (c) {
      var grp = el('div', 'cm-grp'); grp.appendChild(item(c, list, false));
      var reps = el('div', 'cm-reps');
      (c.replies || []).forEach(function (r) { reps.appendChild(item(r, c.replies, true)); });
      if (replying === c.id) {
        var rw = el('div', 'cm-item cm-reply'), rb = el('div', 'cm-body');
        var rc = composer('Reply to ' + c.name + '… use @ to mention', send, cancelR, null); rb.appendChild(rc.wrap);
        var ra = el('div', 'cm-acts'), sb = el('button', 'cm-lk cm-lk-b', 'Reply'), cb = el('button', 'cm-lk', 'Cancel'); sb.type = cb.type = 'button';
        function send() { var v = rc.ta.value.trim(); if (!v) return; var w = who(); (c.replies = c.replies || []).push({ id: Date.now() + Math.floor(Math.random() * 1000), name: w.name, role: w.role, text: v.slice(0, 2000), ts: nowStr() }); c.ref = c.ref || (info(td).rowL + ' \u00B7 ' + info(td).colL); replying = null; done(); }
        function cancelR() { replying = null; renderPop(); }
        sb.addEventListener('click', send); cb.addEventListener('click', cancelR); ra.appendChild(sb); ra.appendChild(cb); rb.appendChild(ra);
        rw.appendChild(el('div', 'cm-av', initials(who().name))); rw.appendChild(rb); reps.appendChild(rw);
        setTimeout(function () { rc.ta.focus(); }, 0);
      }
      if (reps.children.length) grp.appendChild(reps);
      ul.appendChild(grp);
    });
    pop.appendChild(ul); ul.scrollTop = keepScroll;

    /* new comment */
    var ft = el('div', 'cm-ft');
    var post = el('button', 'cm-post', 'Post'); post.type = 'button'; post.disabled = true;
    // var note;
    var cp = composer('New comment… use @ to mention', function () { doPost(false); }, null, function () { post.disabled = !cp.ta.value.trim(); }); ft.appendChild(cp.wrap);
    var row = el('div', 'cm-row');
    // note = el('button', 'cm-note', 'Add to Close Commentary'); note.type = 'button'; note.disabled = true;
    // note.title = 'Post this comment and add it to the Close Commentary panel';
    // note.addEventListener('click', function () { doPost(true); });
    function doPost(toClose) {
      var t = cp.ta.value.trim(); if (!t) return; var w = who();
      var c = { id: Date.now() + Math.floor(Math.random() * 1000), name: w.name, role: w.role, text: t.slice(0, 2000), ts: nowStr(), resolved: false, replies: [], ref: info(td).rowL + ' \u00B7 ' + info(td).colL };
      (store[k] = store[k] || []).push(c);
      if (toClose === true) sendToClose(td, c);
      done();
      var l = pop.querySelector('.cm-list'); if (l) l.scrollTop = l.scrollHeight;
      var n = pop.querySelector('.cm-ft textarea'); if (n) n.focus();
    }
    post.addEventListener('click', function () { doPost(false); });
    /* row.appendChild(note); */ row.appendChild(post); ft.appendChild(row); pop.appendChild(ft);
    if (!placed) place();
  }
  /* The popover is placed once, when it opens, and then stays exactly there (re-renders, scrolling and posting never move it).
     It sits under the cell, right-aligned to it, kept clear of the Close Commentary panel; if there is not room below it is lifted just enough to fit. */
  function place() {
    if (!popCell || pop.hidden) return;
    var r = popCell.getBoundingClientRect(), GAP = 12, M = 8, w = Math.min(540, innerWidth - 2 * M);
    var pp = document.getElementById('pub-panel'), rim = (pp && !pp.hidden) ? pp.getBoundingClientRect().left - M : innerWidth - M;
    pop.style.width = w + 'px'; pop.style.maxHeight = ''; pop.style.left = '0px'; pop.style.top = '0px';
    var nat = pop.offsetHeight, need = Math.min(nat, innerHeight - 2 * M);
    var below = innerHeight - r.bottom - GAP - M, above = r.top - GAP - M;
    var mode = 'below';
    if (below >= Math.min(need, 380)) mode = 'below';
    else if (above >= Math.min(need, 380)) mode = 'above';
    else if (r.left - GAP - M >= w) mode = 'left';
    else if (rim - r.right - GAP >= w) mode = 'right';
    else mode = below >= above ? 'below' : 'above';
    var left, top, cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    pop.classList.remove('cm-up', 'cm-side-l', 'cm-side-r', 'cm-noarrow');
    if (mode === 'below' || mode === 'above') {
      var room = mode === 'below' ? below : above, hh = Math.min(nat, room);
      pop.style.maxHeight = Math.max(160, room) + 'px';
      hh = Math.min(pop.offsetHeight, Math.max(160, room));
      left = Math.max(M, Math.min(cx - w / 2, rim - w));
      top = mode === 'below' ? r.bottom + GAP : r.top - GAP - hh;
      if (mode === 'above') pop.classList.add('cm-up');
      pop.style.setProperty('--cm-arrow-x', Math.max(14, Math.min(w - 30, cx - left - 6)) + 'px');
    } else {
      pop.style.maxHeight = (innerHeight - 2 * M) + 'px';
      var h2 = Math.min(pop.offsetHeight, innerHeight - 2 * M);
      top = Math.max(M, Math.min(cy - h2 / 2, innerHeight - h2 - M));
      left = mode === 'left' ? r.left - GAP - w : r.right + GAP;
      pop.classList.add(mode === 'left' ? 'cm-side-l' : 'cm-side-r');
      pop.style.setProperty('--cm-arrow-y', Math.max(14, Math.min(h2 - 30, cy - top - 6)) + 'px');
    }
    pop.style.left = Math.round(left) + 'px'; pop.style.top = Math.round(top) + 'px';
    placed = true;
  }
  function openPop(td) {
    try { var rk = keyOf(td), ids = mentions().filter(function (x) { return x.key === rk; }).map(function (x) { return x.id; }); DEMO.forEach(function (d) { if (d.key === rk) ids.push(d.id); }); if (ids.length) { markRead(ids); if (window.cmNotifRefresh) window.cmNotifRefresh(); } } catch (e) {}
    popCell = td; placed = false; noteOn = false; editing = null; replying = null; pop.hidden = false; renderPop(); pill.hidden = true; pinned = true;
    var ta = pop.querySelector('textarea'); if (ta) ta.focus();
  }
  function closePop(refocus) {
    if (pop.hidden) return; pop.hidden = true; var c = popCell; popCell = null; pinned = false;
    if (cur) cur.classList.remove('cm-hov'); cur = null;
    if (refocus && c && c.focus) try { c.focus(); } catch (e) {}
  }
  function refreshPill() { if (cur && !pill.hidden) showPill(cur, pinned); }

  /* ---------- events (delegated, so rebuilt tables keep working) ---------- */
  function inCorner(td, e) { var r = td.getBoundingClientRect(); return e.clientX >= r.right - 22 && e.clientY <= r.top + 22; }
  document.addEventListener('mousemove', function (e) {
    if (!pop.hidden) return;
    var td = hostOf(e.target);
    if (td) {
      if (cur && cur !== td && !pinned) { cur.classList.remove('cm-hov', 'cm-corner'); }
      if (cur !== td) { td.classList.add('cm-hov'); cur = td; if (!pinned) pill.hidden = true; }
      var c = inCorner(td, e); td.classList.toggle('cm-corner', c);
      if (c) showPill(td, false);
      else if (!pinned) hidePill(false);
    } else if (!(e.target.closest && e.target.closest('.cm-pill')) && cur && !pinned) {
      cur.classList.remove('cm-corner'); hidePill(false);
      if (!pill.hidden) return; cur.classList.remove('cm-hov');
    }
  });
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (pill.contains(t)) return;
    if (pop.contains(t)) return;
    var td = hostOf(t);
    if (td && inCorner(td, e)) { e.preventDefault(); e.stopPropagation(); pinned = !(pinned && cur === td); showPill(td, true); if (!pinned) hidePill(true); return; }
    closePop(false); pinned = false; hidePill(true);
  }, true);
  cntBtn.addEventListener('click', function () { if (cur) openPop(cur); });
  addBtn.addEventListener('click', function () { if (cur) openPop(cur); });
  pill.addEventListener('mouseenter', function () { clearTimeout(hideT); });
  pill.addEventListener('mouseleave', function () { hidePill(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!pop.hidden) closePop(true); else { pinned = false; hidePill(true); } } });
  window.addEventListener('resize', function () { placed = false; place(); if (!pill.hidden && cur) showPill(cur, pinned); });
  window.addEventListener('scroll', function (e) { if (pop.contains(e.target)) return; if (!pill.hidden && cur) showPill(cur, pinned); }, true);

  /* re-mark after the page rebuilds or sorts a table */
  var mt = null;
  function later() { clearTimeout(mt); mt = setTimeout(mark, 80); }
  if (window.MutationObserver) new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) if (ms[i].type === 'childList' && !pill.contains(ms[i].target) && !pop.contains(ms[i].target)) { later(); return; }
  }).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('cfo:periods', later);


  /* ---------- notifications: comments (and replies) that tag the signed-in user with @Name ---------- */
  var READ = 'polaris.cellcomments.read.v1', PEND = 'polaris.cm.open.v1';
  function readMap() { try { return JSON.parse(localStorage.getItem(READ)) || {}; } catch (e) { return {}; } }
  function markRead(ids) { var m = readMap(); ids.forEach(function (i) { m[i] = 1; }); try { localStorage.setItem(READ, JSON.stringify(m)); } catch (e) {} }
  function mentions() {
    var me = who().name, tag = '@' + me, rd = readMap(), out = [];
    Object.keys(store).forEach(function (k) {
      (store[k] || []).forEach(function (c) {
        [c].concat(c.replies || []).forEach(function (m) {
          if (!c.demo && m.name !== me && m.text && m.text.indexOf(tag) !== -1 && !c.resolved) out.push({ id: m.id, key: k, m: m, thread: c, unread: !rd[m.id] });
        });
      });
    });
    out.sort(function (a, b) { return b.m.id - a.m.id; });
    DEMO.forEach(function (d) {
      out.push({ id: d.id, key: d.file + '|demo|' + d.id, demo: d, m: { id: d.id, name: d.name, role: d.role, text: '@' + me + ' ' + d.txt, ts: d.ts }, thread: { ref: d.ref || DREF[d.id] || '' }, unread: !rd[d.id] });
    });
    return out;
  }
  var DREF = { 1790000000003: 'Total revenue \u00B7 Month Actual', 1790000000002: 'Field expense \u00B7 Month Plan', 1790000000001: 'Processing revenue \u00B7 Month Var $' };
  function keyParts(k) { var p = k.split('|'); if (p[1] === 'demo') return { file: p[0], where: '' }; if (p[1] === 'card') return { file: p[0], where: p.slice(2).join(' ').replace(/ \((KPI|Chart)\)$/, '') }; var col = p[3] === 'L' ? 'Line item' : null; return { file: p[0], where: p[2].replace(/^[a-z]+-l-[a-z]+-\d+$/, p[2]), col: col }; }
  /* Three fixed demo mentions, always listed. Each points at a cell on a specific page; when that page is open the thread is created on the cell. */
  var DEMO = [
    { id: 1790000000003, file: 'index.html', idx: 6, name: 'Marcus Vance', role: 'RS BU CFO', ts: '1 hour ago', txt: 'this variance looks larger than the close note says. Can you review before we publish?' },
    { id: 1790000000002, file: 'Rs_Dashboord_3_v3.html', idx: 14, name: 'Sarah Jenkins', role: 'Revenue Operations Lead', ts: 'Yesterday', txt: 'flagging a volume timing item here. Worth adding to the close commentary?' },
    { id: 1790000000001, file: 'revenue_analysis_RS_2.html', idx: 20, name: 'Maya Chen', role: 'Sr. Financial Analyst, RS FP&A', ts: '2 days ago', txt: 'can you confirm the accrual timing on this line before the 6pm cut-off?' }
  ];
  function demoCell(d) {
    var tbl = document.querySelector('table.wp-grid'); if (!tbl) return null;
    var tds = Array.prototype.filter.call(tbl.querySelectorAll('tbody tr.xr:not(.xk-sect):not(.xh) td'), function (x) { return eligible(x) && x.offsetParent !== null && x.getClientRects().length; });
    return tds[d.idx] || tds[tds.length - 1] || null;
  }
  function seedMentions() {
    // drop the earlier ad-hoc seeded mentions so exactly the three demo items remain
    var changed = false;
    Object.keys(store).forEach(function (k) {
      var l = store[k], n = l.filter(function (c) { return !/^@[A-Z][a-z]+ [A-Z][a-z]+ (this variance looks larger than the close note|flagging a volume timing item)/.test(c.text || ''); });
      if (n.length !== l.length) { changed = true; if (n.length) store[k] = n; else delete store[k]; }
    });
    var me = who().name;
    DEMO.forEach(function (d) {
      if (d.file !== PAGE) return;
      var td = demoCell(d); if (!td) return;
      var I = info(td), k = keyOf(td); d.key = k; d.ref = I.rowL + ' · ' + I.colL;
      var l = store[k] = store[k] || [];
      if (!l.some(function (c) { return c.demoId === d.id; })) { l.push({ id: d.id, demoId: d.id, demo: true, name: d.name, role: d.role, text: '@' + me + ' ' + d.txt, ts: d.ts, resolved: false, replies: [], ref: d.ref }); changed = true; }
    });
    if (changed) save();
  }
  var nBtn, nBug, nPanel, nWrap, nHide = 0;
  function renderNotif() {
    if (!nBtn) return;
    var list = mentions(), un = list.filter(function (x) { return x.unread; }).length;
    nBug.textContent = un > 9 ? '9+' : String(un); nBug.hidden = !un;
    nBtn.setAttribute('aria-label', 'Notifications, ' + un + ' unread mention' + (un === 1 ? '' : 's'));
    nPanel.textContent = '';
    var hd = el('div', 'nt-hd'); hd.appendChild(el('b', null, 'Notifications')); hd.appendChild(el('span', null, un ? un + ' unread' : 'All caught up'));
    if (un) { var ma = el('button', 'nt-mark', 'Mark all read'); ma.type = 'button'; ma.addEventListener('click', function (e) { e.stopPropagation(); markRead(list.map(function (x) { return x.id; })); renderNotif(); }); hd.appendChild(ma); }
    nPanel.appendChild(hd);
    if (!list.length) { nPanel.appendChild(el('div', 'nt-empty', 'No one has tagged you in a comment yet.')); return; }
    var ul = el('ul', 'nt-list');
    list.slice(0, 8).forEach(function (x) {
      var p = keyParts(x.key), li = el('li', 'nt-it' + (x.unread ? ' nt-un' : '')), a = el('a', 'nt-a'); a.href = p.file; a.setAttribute('data-pf-skip', '1');
      var top = el('div', 'nt-top'); top.appendChild(el('span', 'nt-av', initials(x.m.name))); top.appendChild(el('span', 'nt-who', x.m.name + ' mentioned you')); top.appendChild(el('span', 'nt-ts', x.m.ts || ''));
      a.appendChild(top);
      a.appendChild(el('div', 'nt-ref', (x.thread.ref || p.where || '') + ' · ' + (p.file === PAGE ? 'this page' : p.file.replace(/_2?\.html$|\.html$/, '').replace(/_/g, ' '))));
      a.appendChild(el('div', 'nt-tx', x.m.text.replace(/@[A-Z][a-z]+ [A-Z][a-z]+/g, function (t) { return t; })));
      var go = el('span', 'nt-go', 'View in context ›'); a.appendChild(go);
      a.addEventListener('click', function (e) {
        e.preventDefault(); markRead(list.filter(function (y) { return y.key === x.key; }).map(function (y) { return y.id; }));
        try { sessionStorage.setItem(PEND, x.key); } catch (er) {}
        if (p.file === PAGE) { renderNotif(); hideN(true); goTo(x.key); } else { var href = p.file; location.href = href; }
      });
      li.appendChild(a); ul.appendChild(li);
    });
    nPanel.appendChild(ul);
  }
  function placeN() { var r = nBtn.getBoundingClientRect(), w = Math.min(380, innerWidth * 0.92); nPanel.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.right - w + 40)) + 'px'; nPanel.style.top = (r.bottom + 8) + 'px'; }
  function showN() { clearTimeout(nHide); nPanel.hidden = false; placeN(); nBtn.setAttribute('aria-expanded', 'true'); }
  function hideN(now) { clearTimeout(nHide); var f = function () { nPanel.hidden = true; nBtn.setAttribute('aria-expanded', 'false'); }; if (now) f(); else nHide = setTimeout(f, 220); }
  function goTo(key, tries) {
    tries = tries || 0;
    var hosts = document.querySelectorAll('table.wp-grid tbody td, ' + CARD_SEL + ', ' + CHART_SEL), t = null, dm = /\|demo\|(\d+)$/.exec(key);
    if (dm) {
      DEMO.forEach(function (d) { if (String(d.id) === dm[1] && d.file === PAGE) {
        var sk = null; Object.keys(store).forEach(function (k) { if ((store[k] || []).some(function (c) { return c.demoId === d.id; })) sk = k; });
        if (sk) Array.prototype.forEach.call(hosts, function (h) { if (!t && isHost(h) && keyOf(h) === sk && h.getClientRects().length) t = h; });
        if (!t) t = demoCell(d);
      } });
    }
    else Array.prototype.forEach.call(hosts, function (h) { if (!t && isHost(h) && keyOf(h) === key) t = h; });
    if (!t) { if (tries < 25) setTimeout(function () { goTo(key, tries + 1); }, 200); return; }
    try { sessionStorage.removeItem(PEND); } catch (e) {}
    var tr = t.parentNode, id = tr && tr.getAttribute && tr.getAttribute('data-parent'), tbl = t.closest('table'); // open collapsed parents
    while (id && tbl) { var pr = tbl.querySelector('tr[data-id="' + id + '"]'); if (!pr) break; var xb = pr.querySelector('.wp-xt[aria-expanded="false"]'); if (xb) xb.click(); id = pr.getAttribute('data-parent'); }
    reveal(t);
    setTimeout(function () { reveal(t); openPop(t); t.classList.add('nt-flash'); setTimeout(function () { t.classList.remove('nt-flash'); }, 2600); }, 250);
  }
  /* Scroll (page and any scrolling container) so the cell sits just under the sticky headers with room beneath it for the whole popover. */
  function scroller(n) { for (n = n.parentNode; n && n !== document.body && n.nodeType === 1; n = n.parentNode) { var o = getComputedStyle(n); if (/(auto|scroll)/.test(o.overflowY) && n.scrollHeight > n.clientHeight + 2) return n; } return null; }
  function reveal(t) {
    try { t.scrollIntoView({ block: 'center', inline: 'center' }); } catch (e) {}
    var want = Math.max(120, Math.min(150, innerHeight - 560 - t.offsetHeight)), r = t.getBoundingClientRect(), dy = r.top - want;
    var sc = scroller(t);
    if (sc) { sc.scrollTop += dy; r = t.getBoundingClientRect(); dy = r.top - want; }
    if (Math.abs(dy) > 1) window.scrollBy(0, dy);
    var pp = document.getElementById('pub-panel'); // keep clear of the Close Commentary panel on the right
    r = t.getBoundingClientRect();
    var lim = (pp && !pp.hidden) ? pp.getBoundingClientRect().left : innerWidth;
    if (r.right > lim - 16) { var dx = r.right - lim + 16; if (sc) sc.scrollLeft += dx; else window.scrollBy(dx, 0); }
  }
  function notifInit() {
    seedMentions();
    var host = document.querySelector('header.chrome .chrome-r');
    if (host && !document.getElementById('cmNotif')) {
      var st = document.createElement('style');
      st.textContent = '#cmNotif{position:relative;display:inline-flex;align-items:center}' +
        '#cmNotif .nt-btn{all:unset;box-sizing:border-box;position:relative;display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:50%;color:var(--text-inverse,#fff);cursor:pointer}' +
        '#cmNotif .nt-btn:hover,#cmNotif .nt-btn[aria-expanded="true"]{background:rgba(255,255,255,.16)}' +
        '#cmNotif .nt-btn:focus-visible{outline:2px solid #fff;outline-offset:2px}' +
        '#cmNotif .nt-bug{position:absolute;top:-2px;right:-3px;min-width:17px;height:17px;padding:0 4px;box-sizing:border-box;border-radius:9px;background:#da7f00;color:#fff;font:700 11px/17px var(--font-family,inherit);text-align:center;box-shadow:0 0 0 2px #262321}' +
        '#cmNotif .nt-bug[hidden],.nt-panel[hidden]{display:none}' +
        '.nt-panel{position:fixed;top:0;left:0;width:380px;max-width:92vw;background:#fff;color:#262321;border:1px solid var(--border,#e3dfda);border-radius:8px;box-shadow:var(--elevation-8,0 8px 16px rgba(38,35,33,.16));z-index:2147483000;font:400 13px/1.4 var(--font-family,inherit);text-align:left}' +
        '.nt-panel::before{content:"";position:absolute;top:-14px;left:0;right:0;height:14px}' +
        '.nt-panel .nt-hd{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--border,#e3dfda)}.nt-panel .nt-hd b{font-size:14px}.nt-panel .nt-hd span{color:#6b645f;font-size:12px;margin-right:auto}' +
        '.nt-panel .nt-mark{all:unset;cursor:pointer;color:var(--link,#324fa5);font-size:12px;font-weight:600}.nt-panel .nt-mark:hover{text-decoration:underline}' +
        '.nt-panel .nt-list{list-style:none;margin:0;padding:0;max-height:360px;overflow:auto}' +
        '.nt-panel .nt-a{display:block;padding:10px 14px;color:inherit;text-decoration:none;border-bottom:1px solid #f1eeeb;cursor:pointer;position:relative}' +
        '.nt-panel .nt-a:hover{background:var(--surface-info,#e8effa)}.nt-panel .nt-a:focus-visible{outline:2px solid #476bc3;outline-offset:-2px}' +
        '.nt-panel .nt-un .nt-a{padding-left:24px}.nt-panel .nt-un .nt-a::before{content:"";position:absolute;left:10px;top:17px;width:8px;height:8px;border-radius:50%;background:#476bc3}' +
        '.nt-panel .nt-top{display:flex;align-items:center;gap:8px}.nt-panel .nt-av{width:22px;height:22px;border-radius:50%;background:#d6dff2;color:#20337d;font-size:10px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex:none}' +
        '.nt-panel .nt-who{font-weight:600;flex:1;min-width:0}.nt-panel .nt-ts{color:#6b645f;font-size:11px;white-space:nowrap}' +
        '.nt-panel .nt-ref{margin:3px 0 0 30px;font-size:11px;color:#6b645f;text-transform:capitalize}' +
        '.nt-panel .nt-tx{margin:3px 0 0 30px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
        '.nt-panel .nt-go{display:inline-block;margin:4px 0 0 30px;font-size:12px;font-weight:600;color:var(--link,#324fa5)}.nt-panel .nt-a:hover .nt-go{text-decoration:underline}' +
        '.nt-panel .nt-empty{padding:18px 14px;color:#6b645f}' +
        '.nt-flash{outline:2px solid #476bc3;outline-offset:-2px;transition:outline-color .3s}';
      document.head.appendChild(st);
      nWrap = el('div'); nWrap.id = 'cmNotif';
      nBtn = el('button', 'nt-btn'); nBtn.type = 'button'; nBtn.setAttribute('aria-haspopup', 'true'); nBtn.setAttribute('aria-expanded', 'false'); nBtn.title = 'Notifications: comments you are tagged in';
      nBtn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.2 3.6c-.4.3-.8.1-.8-.4V16h-.5A1.5 1.5 0 0 1 4 14.5z"/><path d="M8 8.5h8M8 12h5"/></svg>';
      nBug = el('span', 'nt-bug'); nBug.hidden = true; nBug.setAttribute('aria-hidden', 'true'); nBtn.appendChild(nBug);
      nPanel = el('div', 'nt-panel'); nPanel.hidden = true; nPanel.setAttribute('role', 'region'); nPanel.setAttribute('aria-label', 'Mentions');
      nWrap.appendChild(nBtn); document.body.appendChild(nPanel);
      var u = host.querySelector('.ctx-help') || host.querySelector('.chrome-user'); host.insertBefore(nWrap, u || host.querySelector('.avatar'));
      nWrap.addEventListener('mouseenter', showN); nWrap.addEventListener('mouseleave', function () { hideN(false); });
      nPanel.addEventListener('mouseenter', function () { clearTimeout(nHide); }); nPanel.addEventListener('mouseleave', function () { hideN(false); });
      window.addEventListener('resize', function () { if (!nPanel.hidden) placeN(); });
      nBtn.addEventListener('focus', showN);
      nBtn.addEventListener('click', function () { if (nPanel.hidden) showN(); else hideN(true); });
      nWrap.addEventListener('focusout', function (e) { if (!nWrap.contains(e.relatedTarget) && !nPanel.contains(e.relatedTarget)) hideN(false); });
      nPanel.addEventListener('focusout', function (e) { if (!nWrap.contains(e.relatedTarget) && !nPanel.contains(e.relatedTarget)) hideN(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !nPanel.hidden) { hideN(true); nBtn.focus(); } });
      document.addEventListener('click', function (e) { if (!nWrap.contains(e.target) && !nPanel.contains(e.target)) hideN(true); });
      window.addEventListener('storage', function (e) { if (e.key === KEY || e.key === READ) { try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (x) {} renderNotif(); mark(); } });
    }
    window.cmNotifRefresh = renderNotif; renderNotif();
    var pend = null; try { pend = sessionStorage.getItem(PEND); } catch (e) {}
    if (pend && pend.split('|')[0] === PAGE) goTo(pend);
  }

  window.cellCommentsRefresh = mark;
  function start() { seed(); mark(); notifInit(); }
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();

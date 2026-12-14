/* Forecast version toggle: WF (Working Forecast) / PF (Published Forecast). Default WF.
   Sits in the blue sub-header immediately right of the Fiscal Period button (the period toggle, if present, follows it).
   The choice is kept for the browser session, set on <html data-forecast="WF|PF">, exposed as window.polarisForecast,
   and announced with a "polaris:forecastchange" event on document (detail: { version: 'WF' | 'PF' }) so page components can swap data.
   Also relabels every "Fcst" column header to Working / Published and nudges the Forecast figures (and the Fcst-vs-Plan variances next to them) slightly when PF is chosen,
   so the switch is visible in the prototype (illustrative only; originals are kept in data-fc0 and restored on WF). Load with defer so it runs after the period toggle is built. */
(function () {
  'use strict';
  var fy = document.querySelector('.app-subbar .fy-btn');
  if (!fy || document.getElementById('forecastVersion')) return;
  /* Working / Published forecast toggle is for the CFO pages only; RS and NAS pages do not show it */
  var buAttr = document.body.getAttribute('data-pf-bu');
  if (buAttr === 'RS' || buAttr === 'NAS') return;

  var KEY = 'polaris.forecast', V = [['WF', 'Working Forecast', window.POLARIS_WF_SHORT ? 'Working' : 'Working Forecast'], ['PF', 'Forecast', 'Forecast']]; /* [value, tooltip, button label] */
  var cur = 'WF';
  try { var qf = /[?&]fv=(WF|PF)\b/.exec(location.search); if (qf) sessionStorage.setItem(KEY, qf[1]); } catch (e) {}
  try { var s = sessionStorage.getItem(KEY); if (s === 'WF' || s === 'PF') cur = s; } catch (e) {}

  var seg = document.createElement('div');
  seg.className = 'wp-seg'; seg.id = 'forecastVersion';
  seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Forecast version');
  seg.style.marginLeft = '12px';

  var btns = V.map(function (v) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('data-v', v[0]); b.textContent = v[2];
    b.title = v[1]; b.setAttribute('aria-label', v[1]);
    b.addEventListener('click', function () { set(v[0], true); });
    seg.appendChild(b);
    return b;
  });

  function set(v, announce) {
    cur = v;
    btns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-v') === v ? 'true' : 'false'); });
    document.documentElement.setAttribute('data-forecast', v);
    window.polarisForecast = v;
    try { sessionStorage.setItem(KEY, v); } catch (e) {}
    applyAll();
    if (announce) document.dispatchEvent(new CustomEvent('polaris:forecastchange', { detail: { version: v } }));
  }


  /* ---- relabel Fcst headers + illustrative data shift ---- */
  var busy = false, timer = 0;
  function num(t) {
    var m = /^\s*([+\-−]?)\s*(\()?\s*([\d,]+(?:\.\d+)?)\s*\)?\s*$/.exec(t || '');
    if (!m) return null;
    var v = parseFloat(m[3].replace(/,/g, '')), neg = !!m[2] || m[1] === '-' || m[1] === '−';
    return { v: neg ? -v : v, dec: (m[3].split('.')[1] || '').length, plus: m[1] === '+', paren: !!m[2] };
  }
  function fmt(v, dec, like) {
    var a = Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    if (v < 0) return like && like.paren ? '(' + a + ')' : (like && like.plus ? '−' + a : '-' + a);
    return (like && like.plus ? '+' : '') + a;
  }
  function pctNum(t) { var m = /^\s*([+\-−]?)([\d.]+)%\s*$/.exec(t || ''); return m ? { v: (m[1] === '-' || m[1] === '−' ? -1 : 1) * parseFloat(m[2]), plus: m[1] === '+' } : null; }
  function txt(td) { return td.firstChild && td.firstChild.nodeType === 3 ? td.firstChild.nodeValue : (td.children.length ? null : td.textContent); }
  function put(td, v) { if (td.firstChild && td.firstChild.nodeType === 3) td.firstChild.nodeValue = v; else if (!td.children.length) td.textContent = v; }
  function orig(td) {
    if (!td.hasAttribute('data-fc0')) { var t = txt(td); if (t == null) return null; td.setAttribute('data-fc0', t); td.setAttribute('data-fc0c', td.className); }
    return td.getAttribute('data-fc0');
  }
  function restore(td) {
    if (td.hasAttribute('data-fc0')) { put(td, td.getAttribute('data-fc0')); var keep = ['cx', 'cv', 'cv-fc', 'cf', 'cf-stub'].filter(function (k) { return td.classList.contains(k); }); td.className = td.getAttribute('data-fc0c').replace(/(^|\s)(cx|cv|cv-fc)(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim(); keep.forEach(function (k) { td.classList.add(k); }); }
    if (td.hasAttribute('data-fc0p')) { td.setAttribute('data-vpct', td.getAttribute('data-fc0p')); }
  }
  function factor(r, c) { var h = Math.sin((r + 1) * 12.9898 + (c + 1) * 78.233) * 43758.5453; h -= Math.floor(h); return 1 + 0.004 + 0.012 * h; }

  function setLabel(th, label) {
    var host = th.querySelector('.wp-sort') || th, n = null;
    for (var c = host.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && c.nodeValue.trim()) { n = c; break; }
    if (n) n.nodeValue = label; else host.insertBefore(document.createTextNode(label), host.firstChild);
    if (host !== th) host.setAttribute('aria-label', 'Sort by ' + label);
  }
  function table(tbl) {
    if (tbl.hasAttribute('data-static')) return;
    var leaf = tbl.querySelector('thead tr.wp-col-row'); if (!leaf) return;
    var ths = Array.prototype.slice.call(leaf.children), PF = cur === 'PF';
    var label = PF ? 'Fcst' : 'Working Fcst', vs = PF ? 'PF' : 'WF';
    var fcols = [];
    ths.forEach(function (th, i) {
      var t = (th.textContent || '').trim();
      if (th.hasAttribute('data-fc') || /^Fcst$/i.test(t)) {
        th.setAttribute('data-fc', '1');
        if ((th.textContent || '').trim() !== label) setLabel(th, label);
        fcols.push(i);
      } else if (/^Var (\$|%) vs (FC|WF|PF)$|^Var (Forecast|FC|Working Fcst|Wrk Fcst)$/.test(t)) {
        var nl = PF ? 'Var FC' : 'Var Wrk Fcst';
        if (t !== nl) setLabel(th, nl);
      }
    });
    if (!fcols.length) return;
    var rows = tbl.tBodies[0] ? Array.prototype.slice.call(tbl.tBodies[0].rows) : [];
    fcols.forEach(function (fi) {
      var g = (/\bg([1-5])\b/.exec(ths[fi].className) || [])[1];
      var plan = -1, vd = -1, vp = -1;
      ths.forEach(function (th, i) {
        if (!g || !new RegExp('\\bg' + g + '\\b').test(th.className)) return;
        var t = th.textContent.trim(), ti = th.getAttribute('title') || '';
        if (/\bgp\b/.test(th.className)) plan = i;
        if (/Fcst less Plan/i.test(ti) && /\bgv\b|vs Plan|\$/.test(th.className + t)) { if (/%/.test(t) || /\bgz\b/.test(th.className) || /, %/.test(ti)) vp = i; else vd = i; }
      });
      if (g === '1') { vd = -1; vp = -1; }
      rows.forEach(function (tr, ri) {
        var cells = tr.cells, F = cells[fi + 2]; if (!F || F.classList.contains('wp-cc')) return;
        var fo = orig(F); if (fo == null) return;
        restore(F);
        var D = vd >= 0 ? cells[vd + 2] : null, Pc = vp >= 0 ? cells[vp + 2] : null;
        if (D) { orig(D); restore(D); } if (Pc) { orig(Pc); restore(Pc); }
        if (!PF) return;
        var n = num(fo); if (!n || n.v === 0) return;
        var nv = n.v * factor(ri, fi);
        put(F, fmt(nv, n.dec, n));
        if (D) {
          var pv = plan >= 0 && cells[plan + 2] ? num(cells[plan + 2].getAttribute('data-fc0') || txt(cells[plan + 2])) : (F.hasAttribute('data-plan') ? num(F.getAttribute('data-plan')) : null);
          var d0 = num(D.getAttribute('data-fc0'));
          if (pv && d0 && d0.v !== 0 && n.v !== pv.v) {
            var k = (d0.v > 0) === (n.v > pv.v) ? 1 : -1, d1 = k * (nv - pv.v);
            put(D, fmt(d1, d0.dec, d0));
            if ((d1 > 0) !== (d0.v > 0)) D.className = D.className.replace(/\b(fav|unf)\b/, function (m) { return m === 'fav' ? 'unf' : 'fav'; });
            var scale = d1 / d0.v;
            if (Pc) {
              var p0 = pctNum(Pc.getAttribute('data-fc0'));
              if (p0) { put(Pc, (p0.v * scale < 0 ? '−' : (p0.plus ? '+' : '')) + Math.abs(p0.v * scale).toFixed(1) + '%'); if ((d1 > 0) !== (d0.v > 0)) Pc.className = Pc.className.replace(/\b(fav|unf)\b/, function (m) { return m === 'fav' ? 'unf' : 'fav'; }); }
            }
            var vpc = D.getAttribute('data-vpct'), pc = pctNum(vpc);
            if (pc) { if (!D.hasAttribute('data-fc0p')) D.setAttribute('data-fc0p', vpc); D.setAttribute('data-vpct', (pc.v * scale < 0 ? '−' : (pc.plus ? '+' : '')) + Math.abs(pc.v * scale).toFixed(1) + '%'); }
          }
        }
      });
    });
  }
  function applyAll() {
    busy = true;
    try { Array.prototype.forEach.call(document.querySelectorAll('table.wp-grid'), table); } catch (e) {}
    setTimeout(function () { busy = false; }, 0);
  }
  if (window.MutationObserver) new MutationObserver(function () {
    if (busy) return; clearTimeout(timer); timer = setTimeout(applyAll, 120);
  }).observe(document.body, { childList: true, subtree: true });

  fy.insertAdjacentElement('afterend', seg);
  set(cur, false);
})();

/* Landing-page chart trio (Bookings, Revenue, Expense) shared by Executive, RS and NAS.
   12 fiscal months Jul-Jun (Actual = coral bars, Forecast = cyan bars, Plan = purple line),
   then a divider and three full-year bars: FY25A, FY26A, FY27F. Values are $M and illustrative
   placeholders sized to each view until the real feed is connected. */
(function () {
  var CORAL = '#f4617f', CYAN = '#2ba3cc', PURPLE = '#7967ae';
  var MONTHS = ['Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr','May','Jun'];
  /* Hand-set monthly indices (x base) per view and chart so the nine charts read differently.
     Each entry: [actual/forecast index x12, plan index x12, FY25A ratio, FY26A ratio to FY27F] */
  var BASE = {
    exec: { bookings: 131, revenue: 5190, expense: 4060 },
    rs:   { bookings: 13.0, revenue: 84.5, expense: 54.8 },
    nas:  { bookings: 13.6, revenue: 106.5, expense: 82.0 }
  };
  var SER = {
    exec: {
      bookings: [[0.93,1.04,0.97,0.90,1.02,1.12,1.18,0.95,0.99,1.08,1.14,1.22],[0.95,0.98,1.00,0.96,1.03,1.08,1.12,1.00,1.02,1.06,1.10,1.15],0.86,0.93],
      revenue:  [[0.975,0.99,1.0,0.985,1.005,1.01,1.0,1.03,1.04,1.035,1.05,1.06],[0.965,0.975,0.985,0.99,0.995,1.0,1.005,1.015,1.025,1.035,1.045,1.055],0.915,0.955],
      expense:  [[1.02,1.00,0.99,1.01,1.00,1.03,1.04,0.98,0.99,1.00,1.01,1.02],[1.00,1.00,1.00,1.00,1.01,1.01,1.01,1.00,1.00,1.00,1.01,1.01],0.90,0.95]
    },
    rs: {
      bookings: [[1.15,0.88,0.80,1.05,0.92,1.10,0.84,0.98,1.12,1.04,0.90,1.06],[1.02,0.98,1.00,1.03,0.99,1.05,0.96,1.00,1.06,1.02,0.97,1.03],0.81,0.90],
      revenue:  [[0.99,1.00,1.02,1.01,1.03,1.04,1.04,1.06,1.06,1.07,1.08,1.09],[0.97,0.99,1.00,1.02,1.03,1.04,1.05,1.05,1.06,1.07,1.08,1.08],0.88,0.94],
      expense:  [[0.95,0.97,0.98,1.00,1.02,1.01,1.03,1.02,1.04,1.03,1.04,1.06],[0.99,1.00,1.00,1.01,1.01,1.02,1.02,1.03,1.03,1.04,1.04,1.05],0.89,0.95]
    },
    nas: {
      bookings: [[0.86,0.90,0.93,1.14,1.02,0.86,0.80,0.92,1.10,1.18,1.12,1.05],[0.94,0.97,1.02,1.08,1.04,0.92,0.88,0.96,1.05,1.10,1.08,1.02],0.92,0.97],
      revenue:  [[0.97,0.98,0.97,0.99,1.00,1.03,1.08,1.12,1.10,1.02,0.98,0.97],[1.00,1.00,1.00,1.00,1.01,1.03,1.06,1.09,1.08,1.03,1.00,0.99],0.94,0.98],
      expense:  [[1.04,1.03,1.05,1.02,1.03,1.05,1.07,1.04,1.02,1.00,0.99,0.98],[1.00,1.00,1.00,1.01,1.02,1.03,1.05,1.03,1.01,1.00,1.00,0.99],0.93,0.97]
    }
  };
  var DEF = {
    bookings: { t: 'Bookings', plan: 'Plan' },
    revenue:  { t: 'Revenue', plan: 'Plan' },
    expense:  { t: 'Expense', plan: 'Plan' }
  };
  function fmt(v) { return v >= 100 ? Math.round(v).toLocaleString('en-US') : v.toFixed(1); }
  function build(bu, kind) {
    var b = BASE[bu][kind], sr = SER[bu][kind];
    var m = sr[0].map(function (x) { return b * x; }), plan = sr[1].map(function (x) { return b * x; });
    var fy27 = m.reduce(function (a, c) { return a + c; }, 0), fyplan = plan.reduce(function (a, c) { return a + c; }, 0);
    return { m: m, plan: plan, fy: [fy27 * sr[2], fy27 * sr[3], fy27], fyplan: fyplan };
  }
  function chart(bu, kind) {
    var d = build(bu, kind), W = 460, H = 232, L = 34, R = 454, top = 22, bot = 190;
    var all = d.m.concat(d.plan), lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
    var pad = (hi - lo) * 0.35 || hi * 0.1; var mn = lo - pad * 1.6, mx = hi + pad * 0.8;
    function y(v) { return bot - (v - mn) / (mx - mn) * (bot - top); }
    var fyMax = d.fy[2] * 1.12;
    function yf(v) { return bot - v / fyMax * (bot - top); }
    var pitch = 24, bw = 16, x0 = L + 6, s = '';
    function attr(t) { return String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/&lt;b&gt;/g, '<b>').replace(/&lt;\/b&gt;/g, '</b>').replace(/&lt;br&gt;/g, '<br>'); }
    var ticks = 4, ti;
    for (ti = 0; ti <= ticks; ti++) {
      var tv = mn + (mx - mn) * ti / ticks, ty = y(tv);
      s += '<line x1="' + L + '" x2="' + (L + 12 * pitch + 6) + '" y1="' + ty.toFixed(1) + '" y2="' + ty.toFixed(1) + '" stroke="#e3dfda"/>' +
           '<text x="' + (L - 4) + '" y="' + (ty + 3).toFixed(1) + '" text-anchor="end" font-size="8" fill="#726c66">' + fmt(tv) + '</text>';
    }
    var line = [];
    d.m.forEach(function (v, k) {
      var cx = x0 + k * pitch + bw / 2, c = k < 3 ? CORAL : CYAN, yy = y(v);
      s += '<g class="pc-col" data-tip="' + attr('<b>' + MONTHS[k] + (k < 3 ? ' actual ' : ' forecast ') + fmt(v) + '</b><br>plan ' + fmt(d.plan[k]) + ' ($M)') + '">' +
           '<rect class="pc-hit" x="' + (cx - pitch / 2) + '" y="' + top + '" width="' + pitch + '" height="' + (bot - top) + '" fill="transparent"/>' +
           '<rect class="pc-bar" x="' + (cx - bw / 2) + '" y="' + yy.toFixed(1) + '" width="' + bw + '" height="' + (bot - yy).toFixed(1) + '" fill="' + c + '"/>' +
           '<text x="' + cx + '" y="' + (yy + 10).toFixed(1) + '" text-anchor="middle" font-size="7.5" font-weight="700" fill="#000" pointer-events="none">' + fmt(v) + '</text></g>' +
           '<text x="' + cx + '" y="' + (bot + 12) + '" text-anchor="middle" font-size="9" fill="#726c66">' + MONTHS[k] + '</text>';
      line.push(cx.toFixed(1) + ',' + y(d.plan[k]).toFixed(1));
    });
    s += '<polyline points="' + line.join(' ') + '" fill="none" stroke="' + PURPLE + '" stroke-width="2"/>';
    line.forEach(function (p) { var q = p.split(','); s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="2.4" fill="' + PURPLE + '"/>'; });
    var sepx = x0 + 12 * pitch + 2;
    s += '<line x1="' + sepx + '" x2="' + sepx + '" y1="' + (top - 8) + '" y2="' + (bot + 18) + '" stroke="#cdc7c2" stroke-dasharray="3 3"/>';
    var fl = ['FY25A', 'FY26A', 'FY27F'], fx0 = sepx + 8, fp = 30;
    d.fy.forEach(function (v, k) {
      var cx = fx0 + k * fp + 11, yy = yf(v), c = k < 2 ? CORAL : CYAN;
      s += '<g class="pc-col" data-tip="' + attr('<b>' + fl[k] + ' ' + fmt(v) + ' ($M)</b>' + (k === 2 ? '<br>FY plan ' + fmt(d.fyplan) : '')) + '">' +
           '<rect class="pc-hit" x="' + (cx - 14) + '" y="' + top + '" width="28" height="' + (bot - top) + '" fill="transparent"/>' +
           '<rect class="pc-bar" x="' + (cx - 11) + '" y="' + yy.toFixed(1) + '" width="22" height="' + (bot - yy).toFixed(1) + '" fill="' + c + '"/>' +
           '<text x="' + cx + '" y="' + (yy - 3).toFixed(1) + '" text-anchor="middle" font-size="8" font-weight="700" fill="#000" pointer-events="none">$' + fmt(v) + '</text></g>' +
           '<text x="' + cx + '" y="' + (bot + 12) + '" text-anchor="middle" font-size="9" fill="#726c66">' + fl[k] + '</text>';
    });
    s += '<line x1="' + L + '" x2="' + R + '" y1="' + bot + '" y2="' + bot + '" stroke="#cdc7c2"/>';
    var def = DEF[kind], fyv = d.fy[2], dv = fyv - d.fyplan, pct = dv / d.fyplan * 100;
    var good = kind === 'expense' ? dv <= 0 : dv >= 0;
    var ytdA = d.m[0] + d.m[1] + d.m[2], ytdP = d.plan[0] + d.plan[1] + d.plan[2], yd = ytdA - ytdP;
    var sg = function (v) { return (v >= 0 ? '+' : '−') + fmt(Math.abs(v)); };
    var head = '<text x="' + L + '" y="12" font-size="10" font-weight="700" fill="#262321">YTD ' + (yd >= 0 ? '▲' : '▼') + ' ' + sg(yd) + ' (' + (yd >= 0 ? '+' : '−') + Math.abs(yd / ytdP * 100).toFixed(1) + '%)</text>' +
               '<text x="' + R + '" y="12" text-anchor="end" font-size="10" font-weight="700" fill="#262321">FY27F ' + fmt(fyv) + ' vs Plan ' + fmt(d.fyplan) + ' (' + (dv >= 0 ? '+' : '−') + Math.abs(pct).toFixed(1) + '%)</text>';
    var label = def.t + ' vs plan, July to June fiscal 2027 with FY25 actual, FY26 actual and FY27 forecast';
    return '<div class="epm-box"><div class="epm-box-hdr light"><span>' + def.t + ' vs Plan <span class="t-sub">· Full Year</span></span></div>' +
      '<div class="epm-box-body"><div class="chart-sub">$M · FY27 monthly · FY25A / FY26A / FY27F full year (right)</div>' +
      '<div class="chart-legend"><span><i style="background:' + CORAL + '"></i> Actual</span><span><i style="background:' + CYAN + '"></i> Forecast</span><span><i style="background:' + PURPLE + '"></i> Plan</span></div>' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="group" aria-label="' + label + '">' + head + s + '</svg></div></div>';
  }
  window.PolarisCharts = {
    html: function (bu) { return chart(bu, 'bookings') + chart(bu, 'revenue') + chart(bu, 'expense'); },
    mount: function (bu, el) { if (typeof el === 'string') el = document.getElementById(el); if (el) el.innerHTML = this.html(bu); }
  };
})();

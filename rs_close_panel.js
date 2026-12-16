/* Close Commentary + Polaris Assistant panel and the comment icons (KPI cards, charts, table rows) for the RS pages.
   Extracted from Rs_Dashboord_3_v3.html so every RS page behaves the same. Load at the end of <body>, before polaris_header.js,
   with rs_close_panel.css in <head>. The panel and the row-comment dialog are injected here, so pages need no panel markup.
   Contract: tables with class wp-grid get a comment column (.wp-cc cells); KPI cards are #headline-kpis .kpi or .m-card;
   chart boxes are .charts-row .epm-box. Pages that rebuild a table call window.rsUpdateBadges(). */
(function () {
  /* Business unit: pages set window.RS_PANEL_BU = 'NAS' before this script; anything else is RS. NAS content below is dummy text. */
  var BU = window.RS_PANEL_BU === 'NAS' ? 'NAS' : 'RS';
  var BU_FULL = BU === 'NAS' ? 'National Account Services (NAS)' : 'Retirement Services (RS)';
  var NAS_TEXT = {
    banner: { t: 'Revenue ahead of plan, expense on track', b: 'Illustrative NAS summary. Revenue is above plan on <b>payroll processing</b> and <b>HCM administration</b>. Expense is close to plan, with the largest variance in <b>field expense</b>. Replace this text with the NAS close narrative.' },
    insights: [
      'Revenue is **$3.6M (3.4%) above plan**, led by recurring service revenue (**+$3.0M**), with Retention 40 bps ahead of plan.',
      'NOI is **$3.1M (14.3%) above plan**: the revenue gain outweighs **$1.3M** of higher field expense.',
      'Sales are **$0.5M (3.3%) above plan**, and the client base is **300** ahead of plan at 61.5K.'
    ],
    questions: [
      { cat: 'Revenue', q: 'What drove NAS September revenue vs plan?', a: 'Illustrative answer. NAS revenue is above plan, driven mainly by payroll processing and HCM administration. Figures on this page are sample data.' },
      { cat: 'Expense', q: 'What are the key NAS expense variances this month?', a: 'Illustrative answer. Field expense is the largest variance to plan; other expense lines are close to plan. Figures on this page are sample data.' },
      { cat: 'Sales', q: 'How did NAS sales perform vs plan?', a: 'Illustrative answer. Sales are ahead of plan on the Direct and Partner channels. Figures on this page are sample data.' },
      { cat: 'Forecast', q: 'What is the NAS full-year outlook?', a: 'Illustrative answer. The full-year forecast is in line with plan. Figures on this page are sample data.' },
      { cat: 'Close Process', q: 'What is the NAS close status?', a: 'Illustrative answer. Close items are on schedule; open items are listed in the Close Commentary. Figures on this page are sample data.' }
    ]
  };
  window.RS_PANEL_CFG = { BU: BU, BU_FULL: BU_FULL, NAS_TEXT: NAS_TEXT };
})();
(function () {
  'use strict';
  var BU = window.RS_PANEL_CFG.BU, BU_FULL = window.RS_PANEL_CFG.BU_FULL, NAS_TEXT = window.RS_PANEL_CFG.NAS_TEXT;
  var shell = document.querySelector('.shell');
  if (!shell || document.getElementById('pub-panel')) return;
  shell.insertAdjacentHTML('beforeend', "  <!-- Published commentary panel: squeezes the main content from the right -->\n  <aside class=\"pub-panel\" id=\"pub-panel\" aria-label=\"September Close commentary\" hidden>\n    <div class=\"pub-top\">\n    <div class=\"pub-hdr\">\n      <span class=\"pub-title-wrap\">\n        <span class=\"pub-title\" id=\"pub-title\">September Close Commentary</span>\n      </span>\n      <span class=\"pub-hdr-btns\">\n        <button type=\"button\" class=\"pub-expand pub-min\" id=\"pub-min-top\" data-min=\"false\" aria-label=\"Minimise Close Commentary\" title=\"Minimise\">\n          <svg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 8h10\"/></svg>\n        </button>\n        <button type=\"button\" class=\"pub-expand\" id=\"pub-expand-top\" aria-expanded=\"false\" aria-label=\"Expand Close Commentary\" title=\"Expand\">\n          <svg class=\"ic-expand\" viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9.5 2H14v4.5M6.5 14H2V9.5M14 2L9 7M2 14l5-5\"/></svg>\n          <svg class=\"ic-collapse\" viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 6.5H9.5V2M2 9.5h4.5V14M9.5 6.5L14 2M6.5 9.5L2 14\"/></svg>\n        </button>\n      </span>\n    </div>\n\n    <div class=\"pub-tools\"><button type=\"button\" class=\"rc-link\" id=\"pub-add-link\">Add section</button><button type=\"button\" class=\"rc-link\" id=\"pub-add-comment\">Add comment</button><span class=\"pub-tools-end\"><button type=\"button\" class=\"rc-btn pub-sm\" id=\"pub-view\" title=\"Open a printable HTML version of the close commentary in a new window\">View</button><button type=\"button\" class=\"rc-btn pub-sm\" id=\"pub-approve\" aria-pressed=\"false\" title=\"Approve and lock the close commentary\">Approve</button></span></div>\n    <div class=\"pub-approved-note\" id=\"pub-approved-note\" role=\"status\" hidden></div>\n    <div class=\"pub-add-form\" id=\"pub-add-form\" hidden>\n      <input type=\"text\" class=\"pub-add-input\" id=\"pub-add-input\" aria-label=\"Section name\" maxlength=\"120\" autocomplete=\"off\">\n      <button type=\"button\" class=\"rc-btn rc-primary pub-save\" id=\"pub-add-save\">Save</button>\n    </div>\n    <ul class=\"pub-list\" id=\"pub-list\"></ul>\n    </div>\n    <!-- Polaris Assistant: inline below the commentary, sized to the suggested questions -->\n    <section class=\"pub-assist\" aria-label=\"Polaris Assistant\">\n      <div class=\"pub-assist-hdr\">\n        <svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M7.5 1.5a.5.5 0 0 1 .5.5v1.2a4.5 4.5 0 0 1 3.8 3.8h1.2a.5.5 0 0 1 0 1h-1.2A4.5 4.5 0 0 1 8 11.8v1.2a.5.5 0 0 1-1 0v-1.2A4.5 4.5 0 0 1 3.2 8H2a.5.5 0 0 1 0-1h1.2A4.5 4.5 0 0 1 7 3.2V2a.5.5 0 0 1 .5-.5z\"/></svg>\n        <span>Polaris Assistant</span>\n        <button type=\"button\" class=\"pub-expand pub-min pub-expand-end\" id=\"pub-min-assist\" data-min=\"false\" aria-label=\"Minimise Polaris Assistant\" title=\"Minimise\">\n          <svg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 8h10\"/></svg>\n        </button>\n        <button type=\"button\" class=\"pub-expand\" id=\"pub-expand-assist\" aria-expanded=\"false\" aria-label=\"Expand Polaris Assistant\" title=\"Expand\">\n          <svg class=\"ic-expand\" viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9.5 2H14v4.5M6.5 14H2V9.5M14 2L9 7M2 14l5-5\"/></svg>\n          <svg class=\"ic-collapse\" viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 6.5H9.5V2M2 9.5h4.5V14M9.5 6.5L14 2M6.5 9.5L2 14\"/></svg>\n        </button>\n      </div>\n  <div class=\"pub-assist-pane\" id=\"pane-ai\">\n    <!-- Chat feed — scrolls as conversation grows -->\n    <div id=\"ai-feed\">\n\n      <!-- Seed prompts (replaced by follow-ups after first Q) -->\n      <div id=\"ai-seed-label\" class=\"ai-section-label\">Suggested questions</div>\n      <div id=\"ai-prompts\"></div>\n      <button type=\"button\" id=\"ai-show-more\">Show more questions ▾</button>\n\n      <!-- Conversation turns appended here by JS -->\n      <div id=\"ai-convo\"></div>\n\n    </div>\n\n    <!-- Pinned ask-input footer -->\n    <div class=\"ai-footer\">\n      <div class=\"ai-ask-row\">\n        <textarea id=\"ai-free-input\" class=\"ask-input\" placeholder=\"Ask a question about September close…\"></textarea>\n        <button type=\"button\" id=\"ai-free-submit\">Ask →</button>\n      </div>\n    </div>\n  </div>\n    </section>\n  </aside>\n");
  document.body.insertAdjacentHTML('beforeend', "<!-- Row Commentary In-Page Modal Dialog -->\n<div id=\"sc-modal-backdrop\" class=\"sc-modal-backdrop\" hidden>\n  <div class=\"sc-modal-card\" id=\"sc-comment-modal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"sc-modal-title\">\n    <div class=\"sc-modal-hdr\">\n      <div class=\"sc-modal-hdr-l\">\n        <div class=\"sc-modal-title\" id=\"sc-modal-title\">Row Commentary</div>\n        <div class=\"sc-modal-subtitle\">Line Item: <b id=\"sc-modal-target-label\"></b></div>\n      </div>\n      <button type=\"button\" class=\"sc-modal-close\" id=\"sc-modal-close-btn\" aria-label=\"Close dialog\">\n        <svg viewBox=\"0 0 14 14\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3 3l8 8M11 3l-8 8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></svg>\n      </button>\n    </div>\n\n    <div class=\"sc-modal-body\">\n      <!-- Composer section -->\n      <div class=\"sc-modal-composer\">\n        <textarea id=\"sc-modal-textarea\" class=\"sc-cmt-text\" placeholder=\"Add commentary. Type @ to tag a colleague.\" aria-label=\"Row commentary text\"></textarea>\n      </div>\n\n      <!-- Thread list section -->\n      <div class=\"sc-modal-thread-section\">\n        <div class=\"sc-modal-thread-hdr\">\n          <span class=\"sc-modal-thread-title\">Comments &amp; Discussion</span>\n          <span class=\"sc-modal-thread-count\" id=\"sc-modal-thread-count\">0 comments</span>\n        </div>\n        <div class=\"sc-cmt-list\" id=\"sc-modal-cmt-list\"></div>\n      </div>\n    </div>\n\n    <!-- Footer: Secondary (Cancel) + Primary (Save) per Waypoint Modal -->\n    <div class=\"sc-modal-footer\">\n      <button type=\"button\" class=\"btn-sm\" id=\"sc-modal-cancel-btn\">Cancel</button>\n      <button type=\"button\" class=\"btn-sm btn-save-reply\" id=\"sc-modal-save-btn\">Save commentary</button>\n    </div>\n  </div>\n</div>\n\n<!-- Mention dropdown menu -->\n<div id=\"at-mention-menu\" role=\"listbox\" aria-label=\"Mention a colleague\">\n  <div class=\"at-mention-header\">Mention a colleague</div>\n</div>\n\n");
})();

/* ── Default commenter, from the signed-in role set by polaris_header.js (sessionStorage 'polaris.role.v1') ──
   cfo (also the header default when unset) → Marcus Vance (RS BU CFO); rs → Jordan Lee (FP&A Lead). No NAS FP&A Lead contact exists, so nas also uses Jordan Lee. */
window.getDefaultCommenter = function () {
  var role = null;
  try { role = JSON.parse(sessionStorage.getItem('polaris.role.v1')); } catch (e) { /* storage unavailable */ }
  return (role === 'rs' || role === 'nas') ? { name: 'Jordan Lee', role: 'FP&A Lead' } : { name: 'Marcus Vance', role: 'RS BU CFO' };
};


(function () {
  'use strict';
  var BU = window.RS_PANEL_CFG.BU, BU_FULL = window.RS_PANEL_CFG.BU_FULL, NAS_TEXT = window.RS_PANEL_CFG.NAS_TEXT;

  var CONTACTS = [
    { name: 'Jordan Lee',    role: 'FP&A Lead',                      initials: 'JL', color: 'var(--action)' },
    { name: 'Maya Chen',     role: 'Sr. Financial Analyst, RS FP&A', initials: 'MC', color: 'var(--success)' },
    { name: 'Marcus Vance',  role: 'RS BU CFO',                      initials: 'MV', color: 'var(--appbar)' },
    { name: 'Sarah Jenkins', role: 'Revenue Operations Lead',        initials: 'SJ', color: 'var(--chart-purple)' },
    { name: 'Derek Osman',   role: 'Director of Retirement Ops',     initials: 'DO', color: 'var(--danger)' }
  ];

  var NAMES = CONTACTS.map(function (c) { return c.name; });
  var tagRe = new RegExp('(@(?:' + NAMES.join('|') + '))', 'g');

  // cards that take a comment icon: the RS headline KPIs and the metric cards on Transaction Detail
  var KPI_SEL = '#headline-kpis .kpi, .m-card', KPI_LABEL = '.kpi-label, .m-label';

  function getPersona(name) {
    return CONTACTS.filter(function (c) { return c.name === name; })[0] || CONTACTS[0];
  }

  function nowTimeStr() {
    return new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  }

  function mkEl(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  }

  function createAvatar(p, isSm) {
    var a = mkEl('span', 'sc-av' + (isSm ? ' sm' : ''), p.initials);
    a.style.backgroundColor = p.color;
    a.title = p.name + ' · ' + p.role;
    a.setAttribute('aria-hidden', 'true');
    return a;
  }

  // Comment text: @mentions become tags; **bold**, ~~italic~~ and __underline__ markers (from the text style widget) become <strong> / <em> / <u>
  function renderFormattedText(container, text) {
    container.innerHTML = '';
    var on = { '**': false, '~~': false, '__': false };
    String(text).split(/(\*\*|~~|__)/).forEach(function (seg) {
      if (Object.prototype.hasOwnProperty.call(on, seg)) { on[seg] = !on[seg]; return; }
      if (!seg) return;
      seg.split(tagRe).forEach(function (part) {
        if (!part) return;
        var node;
        if (part.charAt(0) === '@' && NAMES.indexOf(part.slice(1)) !== -1) {
          node = document.createElement('span');
          node.className = 'sc-tag';
          node.textContent = part;
        } else {
          node = document.createTextNode(part);
        }
        [['__', 'u'], ['~~', 'em'], ['**', 'strong']].forEach(function (m) {
          if (!on[m[0]]) return;
          var w = document.createElement(m[1]);
          w.appendChild(node);
          node = w;
        });
        container.appendChild(node);
      });
    });
  }

  /* ────────── Mentions Auto-Complete Dropdown ────────── */
  var mentionMenu = document.getElementById('at-mention-menu');
  var activeMentionTA = null;
  var atStartPos = -1;
  var atNode = null; // rich-text boxes: the text node holding the "@" being typed
  var activeMentionIdx = -1;

  function setMentionActive(idx) {
    var items = mentionMenu.querySelectorAll('.at-mention-item');
    items.forEach(function (el) { el.classList.remove('active'); });
    if (idx >= 0 && idx < items.length) {
      items[idx].classList.add('active');
      activeMentionIdx = idx;
    }
  }

  // caret position inside a rich-text box: the text node and offset, or null when the caret is not in a text node of that box
  function ceCaret(el) {
    var s = window.getSelection();
    if (!s || !s.rangeCount || !el.contains(s.anchorNode) || s.anchorNode.nodeType !== 3) return null;
    return { node: s.anchorNode, off: s.anchorOffset };
  }

  function selectMentionContact(name) {
    if (!activeMentionTA || atStartPos < 0) return;
    if (activeMentionTA.isContentEditable) {
      if (!atNode || !atNode.parentNode) { closeMentionMenu(); return; }
      var sel = window.getSelection(), box = activeMentionTA;
      var off = sel.anchorNode === atNode ? sel.anchorOffset : atNode.nodeValue.length;
      var nv = atNode.nodeValue;
      atNode.nodeValue = nv.substring(0, atStartPos) + '@' + name + ' ' + nv.substring(off);
      var np = atStartPos + name.length + 2, rg = document.createRange();
      rg.setStart(atNode, np); rg.collapse(true);
      sel.removeAllRanges(); sel.addRange(rg);
      box.focus();
      box.dispatchEvent(new Event('input'));
      closeMentionMenu();
      return;
    }
    var before = activeMentionTA.value.substring(0, atStartPos);
    var after = activeMentionTA.value.substring(activeMentionTA.selectionStart);
    activeMentionTA.value = before + '@' + name + ' ' + after;
    var pos = (before + '@' + name + ' ').length;
    activeMentionTA.setSelectionRange(pos, pos);
    activeMentionTA.focus();
    closeMentionMenu();
  }

  function buildMentionItems(filter) {
    var header = mentionMenu.querySelector('.at-mention-header');
    mentionMenu.innerHTML = '';
    mentionMenu.appendChild(header);

    var filtered = CONTACTS.filter(function (c) {
      return !filter || c.name.toLowerCase().indexOf(filter.toLowerCase()) !== -1;
    });

    if (!filtered.length) { closeMentionMenu(); return; }

    filtered.forEach(function (c, i) {
      var item = document.createElement('div');
      item.className = 'at-mention-item';
      item.setAttribute('role', 'option');
      item.dataset.name = c.name;
      item.dataset.idx = i;
      item.innerHTML =
        '<div class="at-mention-avatar" style="background:' + c.color + '">' + c.initials + '</div>' +
        '<div><div class="at-mention-name">' + c.name + '</div><div class="at-mention-role">' + c.role + '</div></div>';
      item.addEventListener('mousedown', function (e) {
        e.preventDefault();
        selectMentionContact(c.name);
      });
      mentionMenu.appendChild(item);
    });
    activeMentionIdx = -1;
  }

  function openMentionMenu(ta, query) {
    buildMentionItems(query);
    activeMentionTA = ta;
    var rect = ta.getBoundingClientRect();
    var lineH = parseInt(getComputedStyle(ta).lineHeight, 10) || 18;
    var top, left = rect.left + 8;
    if (ta.isContentEditable) {            // rich-text box: sit under the caret
      var cs = window.getSelection(), cr = cs && cs.rangeCount ? cs.getRangeAt(0).getBoundingClientRect() : null;
      top = (cr && cr.height ? cr.bottom : rect.top + lineH) + 4;
      if (cr && cr.height) left = Math.max(left, cr.left);
    } else {
      var textBefore = ta.value.substring(0, ta.selectionStart);
      var lines = textBefore.split('\n').length;
      top = rect.top + Math.min(lines * lineH, rect.height - lineH) + lineH + 4;
    }
    var menuH = 220;
    if (top + menuH > window.innerHeight - 8) top = rect.top - menuH - 4;

    mentionMenu.style.top = top + 'px';
    mentionMenu.style.left = left + 'px';
    mentionMenu.classList.add('open');
  }

  function closeMentionMenu() {
    mentionMenu.classList.remove('open');
    activeMentionTA = null;
    atStartPos = -1;
    activeMentionIdx = -1;
  }

  function wireMention(ta) {
    if (!ta || ta.dataset.mentionWired) return;
    ta.dataset.mentionWired = '1';

    ta.addEventListener('input', function () {
      var chunk, caret;
      if (ta.isContentEditable) {          // rich-text box: look at the text node under the caret
        var cc = ceCaret(ta);
        if (!cc) { closeMentionMenu(); return; }
        caret = cc.off; chunk = cc.node.nodeValue.substring(0, caret); atNode = cc.node;
      } else {
        caret = ta.selectionStart; chunk = ta.value.substring(0, caret);
      }
      var match = chunk.match(/@(\w*)$/);
      if (match) {
        atStartPos = caret - match[0].length;
        openMentionMenu(ta, match[1]);
      } else {
        closeMentionMenu();
      }
    });

    ta.addEventListener('keydown', function (e) {
      if (!mentionMenu.classList.contains('open')) return;
      var items = mentionMenu.querySelectorAll('.at-mention-item');
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setMentionActive(Math.min(activeMentionIdx + 1, items.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setMentionActive(Math.max(activeMentionIdx - 1, 0));
      } else if (e.key === 'Enter' || e.key === 'Tab') {
        if (activeMentionIdx >= 0 && items[activeMentionIdx]) {
          e.preventDefault();
          selectMentionContact(items[activeMentionIdx].dataset.name);
        }
      } else if (e.key === 'Escape') {
        closeMentionMenu();
      }
    });

    ta.addEventListener('blur', function () {
      setTimeout(function () { if (!mentionMenu.matches(':hover')) closeMentionMenu(); }, 160);
    });
  }

  /* ────────── Comments Data Store & Seed Items ────────── */
  var seqId = 2;
  var commentsStore = [
    {
      id: 1,
      rowLabel: 'Revenue (Total ADP Revenue, includes client funds interest)',
      p: 'Jordan Lee',
      text: 'September close finished at $85.3M (+$3.66M / +4.5% vs plan). Outperformance driven by hard dollar revenue upside and higher asset valuation fees. @Marcus Vance please review.',
      ts: 'Sep 23, 10:14 AM',
      replies: [
        { p: 'Marcus Vance', text: 'Looks solid. Asset fee upside is holding up well into Q2.', ts: 'Sep 23, 11:02 AM' }
      ],
      replying: false,
      added: false,
      resolved: false,
      resolvedBy: null,
      resolvedAt: null
    },
    {
      id: 2,
      rowLabel: 'Net new business',
      p: 'Sarah Jenkins',
      text: 'Net new business delivered $3.12M vs $2.47M plan (+26.7%). Strongest start conversion rate across direct channels this fiscal year. @Maya Chen',
      ts: 'Sep 23, 09:30 AM',
      replies: [],
      replying: false,
      added: false,
      resolved: false,
      resolvedBy: null,
      resolvedAt: null
    }
  ];

  /* ────────── Helper: Clean Row Label ────────── */
  function extractRowLabel(row) {
    if (row.dataset.scLabel) return row.dataset.scLabel;
    var c0 = row.cells[0];
    if (!c0) return 'Row';
    var clone = c0.cloneNode(true);
    var removeSel = clone.querySelectorAll('.exp-toggle, .xt, .xt-sp, .wp-xt, .wp-sp, .sc-badge, .draft-tag');
    Array.prototype.forEach.call(removeSel, function (el) { el.remove(); });
    var clean = clone.textContent.trim().replace(/\s+/g, ' ');
    row.dataset.scLabel = clean;
    return clean;
  }

  /* ────────── RS Temp Discuss: table comment icon opens a small layer with two choices ──────────
     Pages that set window.RS_PANEL_DISCUSS = true give the comment icon of a wp-grid row a small layer:
       "Close comment" -> a draft comment in the Close Commentary panel (as on the other pages)
       "Discussion"    -> the row thread dialog: add a comment, tag people with @, reply, add the thread to the close
     The icon count is the saved close comments on the line plus the discussion comments and replies not yet added to the close. */
  var DISC = !!window.RS_PANEL_DISCUSS;
  // window.RS_PANEL_DISCUSS_DIRECT (RS dashboard summary table): the comment icon opens the Discussion straight below the table (no layer), with a data picker,
  // Bold / Italic / Underline text boxes, Edit / Delete on comments and replies, and Add to close on the thread and on each reply.
  var DIRECT = DISC && !!window.RS_PANEL_DISCUSS_DIRECT;
  var discRich = null; // { box, bar }: rich-text box and style bar, set up in initRowCommentary
  function discAdded(c) { return !!(c.closeEntry && window.pubHasEntry && window.pubHasEntry(c.closeEntry)); }
  function discCount(label) {
    return commentsStore.reduce(function (n, c) {
      if (c.rowLabel !== label) return n;
      var open = c.replies.filter(function (r, i) { // replies not yet in the close (neither with the thread nor on their own)
        return !(r.closeEntry && window.pubHasEntry && window.pubHasEntry(r.closeEntry)) && !(discAdded(c) && i < (c.closedReplies || 0));
      }).length;
      return n + (discAdded(c) ? 0 : 1) + open; // an added thread is already counted as a close comment
    }, 0);
  }
  function discText(c) { // thread as one close comment: the comment, then each reply on its own line
    return c.text + c.replies.map(function (r) { return '\n\u2014 ' + r.p + ': ' + r.text; }).join('');
  }
  // Edit form for a comment or reply (DIRECT mode): rich-text box with the style bar, @ tagging, Save / Cancel
  function discEditForm(obj) {
    var wrap = mkEl('div', 'sc-edit-form');
    var box = discRich.box('Edit text', '');
    box.classList.add('sc-cmt-text');
    box.value = obj.text;
    wireMention(box);
    wrap.appendChild(discRich.bar(box));
    wrap.appendChild(box);
    var acts = mkEl('div', 'sc-modal-composer-actions');
    var cx = mkEl('button', 'btn-sm btn-ghost', 'Cancel'); cx.type = 'button';
    cx.addEventListener('click', function () { obj.editing = false; renderModalList(); });
    var sv = mkEl('button', 'btn-sm btn-save-reply', 'Save changes'); sv.type = 'button';
    sv.addEventListener('click', function () {
      var v = box.value.trim();
      if (!v) { box.focus(); return; }
      obj.text = v; obj.edited = true; obj.editing = false;
      renderModalList(); updateRowBadges();
    });
    acts.appendChild(cx); acts.appendChild(sv);
    wrap.appendChild(acts);
    setTimeout(function () { if (!box.isConnected) return; box.focus(); var s = window.getSelection(), rg = document.createRange(); rg.selectNodeContents(box); rg.collapse(false); s.removeAllRanges(); s.addRange(rg); }, 40);
    return wrap;
  }
  var rowPop = null;
  function closeRowChoice(refocus) {
    if (!rowPop) return;
    var b = rowPop._btn;
    rowPop.parentNode.removeChild(rowPop);
    rowPop = null;
    if (refocus && b) b.focus();
  }
  function openRowChoice(btn, row, label) {
    var again = rowPop && rowPop._btn === btn;
    closeRowChoice();
    if (again) return; // the icon toggles the layer
    var pop = mkEl('div', 'sc-pop');
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Comment options for ' + label);
    var hd = mkEl('div', 'sc-pop-hdr');
    var ttl = mkEl('span', 'sc-pop-title', label);
    ttl.title = label;
    hd.appendChild(ttl);
    var x = mkEl('button', 'sc-pop-x', '\u00D7');
    x.type = 'button';
    x.title = 'Close';
    x.setAttribute('aria-label', 'Close comment options');
    x.addEventListener('click', function () { closeRowChoice(true); });
    hd.appendChild(x);
    pop.appendChild(hd);
    var bt = mkEl('div', 'sc-pop-btns');
    var b1 = mkEl('button', 'rc-btn rc-primary', 'Close comment');
    b1.type = 'button';
    b1.addEventListener('click', function () { closeRowChoice(); window.pubAddRowDraft(label); });
    var b2 = mkEl('button', 'rc-btn', 'Discussion');
    b2.type = 'button';
    b2.addEventListener('click', function () { closeRowChoice(); openModalForTarget(row, label); });
    bt.appendChild(b1);
    bt.appendChild(b2);
    pop.appendChild(bt);
    pop._btn = btn;
    document.body.appendChild(pop);
    rowPop = pop;
    var r = btn.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
    var left = r.right + 8;
    if (left + w > window.innerWidth - 8) left = Math.max(8, r.left - w - 8);
    pop.style.left = left + 'px';
    pop.style.top = Math.max(8, Math.min(r.top - 8, window.innerHeight - h - 8)) + 'px';
    b1.focus();
  }
  if (DISC) {
    document.addEventListener('mousedown', function (e) { if (rowPop && !rowPop.contains(e.target) && !rowPop._btn.contains(e.target)) closeRowChoice(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && rowPop) closeRowChoice(true); });
    window.addEventListener('resize', function () { closeRowChoice(); });
    window.addEventListener('scroll', function (e) { if (rowPop && !rowPop.contains(e.target)) closeRowChoice(); }, true);
  }


  /* ────────── Row Badges & Comment Column Update ────────── */
  var COMMENT_ICON_SVG = '<svg class="cm-outline" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 2.5h11v8h-6.2L4 13.5v-3H2.5z"/></svg>';
  var COMMENT_ICON_FILLED_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 2.5h11v8h-6.2L4 13.5v-3H2.5z"/></svg>';

  function updateTableBadges() {
    var tables = document.querySelectorAll('table.epm-table, table.wp-grid');
    tables.forEach(function (table) {
      if (!table.tBodies || !table.tBodies.length) return;
      var rows = table.tBodies[0].rows;
      Array.prototype.forEach.call(rows, function (r) {
        if (!r.cells.length) return;
        var label = extractRowLabel(r);
        var isRc = table.classList.contains('wp-grid'); // wp-grid tables (the Waypoint style) add their comments to the Close Commentary panel
        var count = isRc ? (window.pubRowCount ? window.pubRowCount(label) : 0) : commentsStore.filter(function (c) { return c.rowLabel === label; }).length; // plus the comments saved from the table icon into the close commentary
        if (isRc && DISC) count += discCount(label); // RS Temp Discuss: close comments plus discussion comments and replies

        var commentCell = r.querySelector('.td-comment-col, .wp-cc');
        if (commentCell) {
          var colBtn = commentCell.querySelector('.sc-col-btn');
          if (!colBtn) {
            colBtn = document.createElement('button');
            colBtn.type = 'button';
            colBtn.className = 'sc-col-btn';
            commentCell.appendChild(colBtn);
            colBtn.addEventListener('click', function (e) {
              e.stopPropagation();
              e.preventDefault();
              if (isRc && DIRECT) { if (inlineHost && currentModalRow === r) closeModal(); else openModalForTarget(r, label); return; } // the icon toggles the Discussion
              if (isRc && DISC) { openRowChoice(colBtn, r, label); return; }
              if (isRc) { window.pubAddRowDraft(label); return; }
              openModalForTarget(r, label);
            });
          }
          if (count > 0) {
            colBtn.className = 'sc-col-btn has-comments';
            colBtn.innerHTML = COMMENT_ICON_FILLED_SVG + '<span class="sc-col-count">' + count + '</span>';
            colBtn.title = count + (count === 1 ? ' comment' : ' comments') + ' · Click to add another';
            colBtn.setAttribute('aria-label', count + (count === 1 ? ' comment' : ' comments') + ' on ' + label);
          } else {
            colBtn.className = 'sc-col-btn';
            colBtn.innerHTML = COMMENT_ICON_SVG;
            colBtn.title = 'Add comment on ' + label;
            colBtn.setAttribute('aria-label', 'Add comment on ' + label);
          }
        }
      });
    });
  }

  function updateKPIBadges() {
    var kpis = document.querySelectorAll(KPI_SEL);
    kpis.forEach(function (kpi) {
      var labelEl = kpi.querySelector(KPI_LABEL);
      var labelText = (labelEl ? labelEl.textContent.trim() : 'KPI') + ' (KPI)';
      kpi.dataset.scLabel = labelText;
      var count = window.pubRowCount ? window.pubRowCount(labelText) : 0; // drafts saved in the close commentary
      if (DIRECT) count += discCount(labelText); // RS dashboard: plus discussion comments and replies

      var btn = kpi.querySelector('.kpi-comment-btn');
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sc-col-btn kpi-comment-btn';
        kpi.appendChild(btn);
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          e.preventDefault();
          if (DIRECT) { if (inlineHost && currentModalRow === kpi) closeModal(); else openModalForTarget(kpi, kpi.dataset.scLabel); return; } // the icon toggles the Discussion
          window.pubAddKpiDraft(kpi);
        });
      }
      if (count > 0) {
        btn.className = 'sc-col-btn kpi-comment-btn has-comments';
        btn.innerHTML = COMMENT_ICON_FILLED_SVG + '<span class="sc-col-count">' + count + '</span>';
        btn.title = count + (count === 1 ? ' comment' : ' comments') + ' · Click to add another';
        btn.setAttribute('aria-label', count + (count === 1 ? ' comment' : ' comments') + ' on ' + labelText);
      } else {
        btn.className = 'sc-col-btn kpi-comment-btn';
        btn.innerHTML = COMMENT_ICON_SVG;
        btn.title = 'Add comment on ' + labelText;
        btn.setAttribute('aria-label', 'Add comment on ' + labelText);
      }
    });
  }

  function updateChartBadges() {
    var chartBoxes = document.querySelectorAll('.charts-row .epm-box');
    chartBoxes.forEach(function (box) {
      var hdr = box.querySelector('.epm-box-hdr');
      if (!hdr) return;
      var titleSpan = hdr.querySelector('span');
      var chartTitle = (titleSpan ? titleSpan.textContent.trim() : 'Chart') + ' (Chart)';
      box.dataset.scLabel = chartTitle;
      var count = window.pubRowCount ? window.pubRowCount(chartTitle) : 0; // drafts saved in the close commentary
      if (DIRECT) count += discCount(chartTitle); // RS dashboard: plus discussion comments and replies

      var btn = hdr.querySelector('.chart-comment-btn');
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sc-col-btn chart-comment-btn';
        hdr.appendChild(btn);
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          e.preventDefault();
          if (DIRECT) { if (inlineHost && currentModalRow === box) closeModal(); else openModalForTarget(box, box.dataset.scLabel); return; } // the icon toggles the Discussion
          window.pubAddChartDraft(box);
        });
      }
      if (count > 0) {
        btn.className = 'sc-col-btn chart-comment-btn has-comments';
        btn.innerHTML = COMMENT_ICON_FILLED_SVG + '<span class="sc-col-count">' + count + '</span>';
        btn.title = count + (count === 1 ? ' comment' : ' comments') + ' · Click to add another';
        btn.setAttribute('aria-label', count + (count === 1 ? ' comment' : ' comments') + ' on ' + chartTitle);
      } else {
        btn.className = 'sc-col-btn chart-comment-btn';
        btn.innerHTML = COMMENT_ICON_SVG;
        btn.title = 'Add comment on ' + chartTitle;
        btn.setAttribute('aria-label', 'Add comment on ' + chartTitle);
      }
    });
  }

  /* The old comment icons (comment column, KPI cards, chart headers) are retired: comments now start from the corner triangle in cell_comments.js.
     This only removes any icon left from an earlier render; the cell-comment script refreshes its own markers. */
  function updateRowBadges() {
    Array.prototype.forEach.call(document.querySelectorAll('.sc-col-btn'), function (b) { b.remove(); });
    if (window.cellCommentsRefresh) window.cellCommentsRefresh();
  }


  /* ────────── Modal Dialog Setup ────────── */
  var modalBackdrop = document.getElementById('sc-modal-backdrop');
  var modalCloseBtn = document.getElementById('sc-modal-close-btn');
  var modalCancelBtn = document.getElementById('sc-modal-cancel-btn');
  var modalSaveBtn = document.getElementById('sc-modal-save-btn');
  var modalTargetLabel = document.getElementById('sc-modal-target-label');
  var modalPersona = function () { return window.getDefaultCommenter().name; };
  var modalTextarea = document.getElementById('sc-modal-textarea');
  var modalList = document.getElementById('sc-modal-cmt-list');
  var modalCountEl = document.getElementById('sc-modal-thread-count');

  var currentModalRow = null;
  var currentModalLabel = '';
  var modalCard = document.getElementById('sc-comment-modal');
  var inlineHost = null; // RS Temp Discuss: the Discussion opens inside the table's card, below the table, instead of in the modal

  wireMention(modalTextarea);

  function discOpen() { return DISC ? !!inlineHost : !modalBackdrop.hidden; }
  function placeInline(row) {
    var card = row.closest ? (row.closest('.headline-kpi-bar') || row.closest('.wp-card')) : null; // KPI cards: below the KPI strip; tables: below the table
    if (!card && row.closest && row.closest('.charts-row')) card = row.closest('.charts-row').parentNode; // charts: directly below the chart row
    if (!card) { var t = row.closest('table'); card = t && t.parentNode; }
    if (!inlineHost) { inlineHost = mkEl('div', 'sc-inline-host'); }
    card.appendChild(inlineHost);       // last child of the card = directly below the table
    inlineHost.appendChild(modalCard);
    modalCard.classList.add('sc-inline');
    modalCard.setAttribute('aria-modal', 'false');
    modalCard.setAttribute('role', 'region');
  }

  // DIRECT mode: "Discuss" drop-down in the header lists every line of the table, so the data being discussed can be changed
  var discPicker = null;
  function fillPicker(row, label) {
    var sub = modalCard.querySelector('.sc-modal-subtitle');
    if (!discPicker) {
      discPicker = mkEl('select', 'sc-disc-pick');
      discPicker.setAttribute('aria-label', 'Select the data to discuss');
      discPicker.addEventListener('change', function () {
        var o = discPicker.options[discPicker.selectedIndex];
        if (currentModalRow && currentModalRow.removeAttribute) currentModalRow.removeAttribute('data-sc-open');
        currentModalRow = o._row; o._row.setAttribute('data-sc-open', '');
        currentModalLabel = o.value; modalTargetLabel.textContent = o.value;
        renderModalList();
      });
      modalTargetLabel.style.display = 'none';
      if (sub.firstChild && sub.firstChild.nodeType === 3) sub.firstChild.nodeValue = 'Discuss: ';
      sub.appendChild(discPicker);
    }
    discPicker.innerHTML = '';
    var seen = {}, isKpi = !row.closest('table');
    var items = isKpi ? Array.prototype.slice.call(document.querySelectorAll(row.closest('.charts-row') ? '.charts-row .epm-box' : KPI_SEL)) : Array.prototype.slice.call((row.closest('table').tBodies[0] || { rows: [] }).rows);
    items.forEach(function (r) {
      var l = isKpi ? (r.dataset.scLabel || '') : (r.cells.length ? extractRowLabel(r) : '');
      if (!l || seen[l]) return;
      seen[l] = true;
      var lvl = /\bxl(\d)\b/.exec(r.className), o = document.createElement('option');
      o.value = l; o._row = r;
      o.textContent = new Array((lvl ? +lvl[1] : 0) + 1).join('\u00A0\u00A0\u00A0') + l;
      if (l === label) o.selected = true;
      discPicker.appendChild(o);
    });
  }

  function openModalForTarget(target, label) {
    if (currentModalRow && currentModalRow.removeAttribute) currentModalRow.removeAttribute('data-sc-open');
    currentModalRow = target;
    if (target.setAttribute) target.setAttribute('data-sc-open', '');
    currentModalLabel = label || (target.dataset && target.dataset.scLabel ? target.dataset.scLabel : 'Item');
    modalTargetLabel.textContent = currentModalLabel;
    if (DIRECT && target.closest && (target.closest('table') || target.closest('.headline-kpi-bar') || target.closest('.charts-row'))) fillPicker(target, currentModalLabel);
    modalTextarea.value = '';
    renderModalList();
    if (DISC && target.closest) {
      placeInline(target);
      setTimeout(function () {
        modalCard.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        modalTextarea.focus({ preventScroll: true });
      }, 30);
      return;
    }
    modalBackdrop.hidden = false;
    setTimeout(function () { modalTextarea.focus(); }, 60);
  }

  function openModalForRow(r) {
    openModalForTarget(r, extractRowLabel(r));
  }

  function closeModal() {
    if (currentModalRow && currentModalRow.removeAttribute) currentModalRow.removeAttribute('data-sc-open');
    if (DISC && inlineHost) {          // put the component back where the modal lives; the layer under the table goes away
      modalCard.classList.remove('sc-inline');
      modalCard.setAttribute('aria-modal', 'true');
      modalCard.setAttribute('role', 'dialog');
      modalBackdrop.appendChild(modalCard);
      if (inlineHost.parentNode) inlineHost.parentNode.removeChild(inlineHost);
      inlineHost = null;
    }
    modalBackdrop.hidden = true;
    currentModalRow = null;
    currentModalLabel = '';
    closeMentionMenu();
  }

  modalCloseBtn.addEventListener('click', closeModal);
  modalCancelBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', function (e) {
    if (e.target === modalBackdrop) closeModal();
  });
  var escOverlay = false; // Esc closes the row layer or the @ menu first, and only then the discussion
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') escOverlay = !!rowPop || mentionMenu.classList.contains('open'); }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && discOpen() && !escOverlay) closeModal();
  });

  /* ────────── Add to Commentary Drawer ────────── */
  function updateCommentaryBadge() {
    var drawerList = document.getElementById('commentary-list-drawer');
    var badge = document.querySelector('.drawer-tab[data-tab="commentary"] .commentary-badge');
    if (drawerList && badge) {
      badge.textContent = drawerList.querySelectorAll('.commentary-item').length;
    }
  }

  function sendToCommentary(c) {
    var drawerList = document.getElementById('commentary-list-drawer');
    if (!drawerList) return;

    var p = getPersona(c.p);
    var item = document.createElement('div');
    item.className = 'commentary-item';

    var delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'commentary-del-btn';
    delBtn.setAttribute('aria-label', 'Delete commentary');
    delBtn.setAttribute('title', 'Delete commentary');
    delBtn.innerHTML = '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor"><path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/><path fill-rule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/></svg>';
    delBtn.addEventListener('click', function () {
      item.remove();
      updateCommentaryBadge();
    });

    var topEl = document.createElement('div');
    topEl.className = 'commentary-item-top';
    topEl.innerHTML = '<span class="insight-pill user"><svg viewBox="0 0 16 16" width="11" height="11" fill="currentColor" style="vertical-align:-1px;margin-right:2px;"><path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z"/></svg> Row Commentary</span>';

    var titleEl = document.createElement('div');
    titleEl.className = 'commentary-item-title';
    titleEl.textContent = 'P&L Line Commentary · ' + c.rowLabel;

    var textEl = document.createElement('div');
    textEl.className = 'commentary-item-text';
    var fullText = c.text;
    if (c.replies && c.replies.length) {
      fullText += '\n\nReplies:\n' + c.replies.map(function (r) { return '— ' + r.p + ': ' + r.text; }).join('\n');
    }
    textEl.textContent = fullText;

    var metaEl = document.createElement('div');
    metaEl.className = 'commentary-item-meta';
    metaEl.innerHTML = 'Added by <b>' + p.name + ' (' + p.role + ')</b> · ' + c.ts;

    [delBtn, topEl, titleEl, textEl, metaEl].forEach(function (n) { item.appendChild(n); });
    drawerList.insertBefore(item, drawerList.firstChild);

    c.added = true;
    renderModalList();
    updateCommentaryBadge();

    if (window.openDrawer) {
      window.openDrawer('commentary');
    }
  }
  var sendToInsights = sendToCommentary;

  /* ────────── Render Comments in Modal ────────── */
  function renderModalList() {
    while (modalList.firstChild) modalList.removeChild(modalList.firstChild);

    var matching = commentsStore.filter(function (c) { return c.rowLabel === currentModalLabel; });
    var count = matching.length;
    modalCountEl.textContent = count + (count === 1 ? ' comment' : ' comments');

    if (count === 0) {
      var empty = mkEl('div', 'pa-muted', 'No comments on this line item yet. Be the first to add one above.');
      empty.style.padding = '12px 4px';
      modalList.appendChild(empty);
      return;
    }

    var viewingPersona = getPersona(modalPersona());
    var isViewerFpaLead = viewingPersona.role && viewingPersona.role.indexOf('FP&A Lead') !== -1;

    matching.forEach(function (c) {
      var p = getPersona(c.p);
      var item = mkEl('div', 'sc-cmt-item' + (c.resolved ? ' is-resolved' : ''));

      var canResolveOrReopen = (viewingPersona.name === c.p) || isViewerFpaLead;

      // Head
      var head = mkEl('div', 'sc-cmt-head');
      head.appendChild(createAvatar(p));
      var who = mkEl('div', 'sc-cmt-who');
      who.appendChild(mkEl('b', null, p.name));
      who.appendChild(mkEl('span', 'sc-role', p.role));
      head.appendChild(who);

      var chip = mkEl('span', 'sc-chip', c.rowLabel);
      chip.title = c.rowLabel;
      head.appendChild(chip);

      if (c.resolved) {
        var resBadge = mkEl('span', 'sc-status-badge resolved', '✓ Resolved');
        resBadge.title = 'This thread has been resolved';
        head.appendChild(resBadge);
      }

      head.appendChild(mkEl('span', 'sc-ts', c.ts + (c.edited ? ' \u00B7 edited' : '')));

      var delBtn = mkEl('button', 'sc-link sc-del', 'Delete');
      delBtn.type = 'button';
      delBtn.setAttribute('aria-label', 'Delete comment thread');
      delBtn.title = 'Delete comment thread';
      delBtn.style.marginLeft = '8px';
      delBtn.addEventListener('click', function () {
        var idx = commentsStore.indexOf(c);
        if (idx !== -1) {
          commentsStore.splice(idx, 1);
          renderModalList();
          updateRowBadges();
        }
      });
      head.appendChild(delBtn);
      item.appendChild(head);

      // Body
      if (DIRECT && c.editing) { item.appendChild(discEditForm(c)); }
      else {
        var body = mkEl('div', 'sc-cmt-body');
        renderFormattedText(body, c.text);
        item.appendChild(body);
      }

      // Resolution meta
      if (c.resolved && c.resolvedBy) {
        var resMeta = mkEl('div', 'sc-status-meta', 'Thread marked resolved by ' + c.resolvedBy + (c.resolvedAt ? ' · ' + c.resolvedAt : ''));
        item.appendChild(resMeta);
      }

      // Actions
      var acts = mkEl('div', 'sc-cmt-acts');
      var replyLabel = '↩ Reply' + (c.replies.length ? ' (' + c.replies.length + ')' : '');
      var replyBtn = mkEl('button', 'sc-link', replyLabel);
      replyBtn.type = 'button';
      replyBtn.addEventListener('click', function () {
        c.replying = !c.replying;
        renderModalList();
      });
      acts.appendChild(replyBtn);

      if (DIRECT) {
        var edBtn = mkEl('button', 'sc-link', 'Edit');
        edBtn.type = 'button';
        edBtn.title = 'Edit this comment';
        edBtn.setAttribute('aria-label', 'Edit comment');
        edBtn.addEventListener('click', function () { c.editing = true; renderModalList(); });
        acts.appendChild(edBtn);
      }

      // RS Temp Discuss: put the whole thread (comment + replies) into the Close Commentary list, or refresh it there after new replies
      // if (DISC) {
        // var inClose = discAdded(c), locked = window.pubIsLocked && window.pubIsLocked();
        // var addBtn = mkEl('button', 'sc-link', inClose ? '\u2713 Update in close' : '+ Add to close');
        // addBtn.type = 'button';
        // addBtn.disabled = !!locked;
        // addBtn.title = locked ? 'The close commentary is approved and locked' : inClose ? 'Refresh this thread in the Close Commentary list' : 'Add this thread to the Close Commentary list';
        // addBtn.addEventListener('click', function () {
          // var entry = window.pubAddThread(c.closeEntry, c.rowLabel, discText(c));
          // if (!entry) return;
          // c.closeEntry = entry;
          // c.closedReplies = c.replies.length;
          // c.added = true;
          // renderModalList();
          // updateRowBadges();
        // });
        // acts.appendChild(addBtn);
      // }

      // Resolve / Reopen controls
      if (c.resolved) {
        if (canResolveOrReopen) {
          var reopenBtn = mkEl('button', 'sc-link sc-btn-reopen', 'Reopen thread');
          reopenBtn.type = 'button';
          reopenBtn.title = 'Reopen this thread (author or FP&A Lead only)';
          reopenBtn.addEventListener('click', function () {
            c.resolved = false;
            c.resolvedBy = null;
            c.resolvedAt = null;
            renderModalList();
          });
          acts.appendChild(reopenBtn);
        }
      } else {
        if (canResolveOrReopen) {
          var resolveBtn = mkEl('button', 'sc-link sc-btn-resolve', '✓ Mark as resolved');
          resolveBtn.type = 'button';
          resolveBtn.title = 'Mark thread resolved (author or FP&A Lead only)';
          resolveBtn.addEventListener('click', function () {
            c.resolved = true;
            c.resolvedBy = viewingPersona.name + ' (' + viewingPersona.role + ')';
            c.resolvedAt = nowTimeStr();
            renderModalList();
          });
          acts.appendChild(resolveBtn);
        }
      }

      item.appendChild(acts);

      // Nested Replies
      if (c.replies && c.replies.length) {
        var repliesWrap = mkEl('div', 'sc-replies');
        c.replies.forEach(function (r) {
          var rp = getPersona(r.p);
          var repEl = mkEl('div', 'sc-reply');
          repEl.appendChild(createAvatar(rp, true));
          var rMain = mkEl('div', 'sc-reply-main');
          var rMeta = mkEl('div', 'sc-reply-meta');
          rMeta.appendChild(mkEl('b', null, rp.name));
          var rRole = mkEl('span', 'sc-role', ' · ' + rp.role);
          rRole.style.fontSize = '10.5px';
          rMeta.appendChild(rRole);
          rMeta.appendChild(document.createTextNode(' \u00B7 ' + r.ts + (r.edited ? ' \u00B7 edited' : '')));

          var rBody = mkEl('div', 'sc-cmt-body');
          renderFormattedText(rBody, r.text);

          var rActsRow = mkEl('div', 'sc-reply-acts');
          var rReplyBtn = mkEl('button', 'sc-link', '↩ Reply');
          rReplyBtn.type = 'button';
          rReplyBtn.title = 'Reply to ' + rp.name;
          rReplyBtn.addEventListener('click', function () {
            c.replying = true;
            c.replyPrefill = '@' + rp.name + ' ';
            renderModalList();
          });
          rActsRow.appendChild(rReplyBtn);

          if (DIRECT) {
            var rEdBtn = mkEl('button', 'sc-link', 'Edit');
            rEdBtn.type = 'button';
            rEdBtn.title = 'Edit this reply';
            rEdBtn.setAttribute('aria-label', 'Edit reply from ' + rp.name);
            rEdBtn.addEventListener('click', function () { r.editing = true; renderModalList(); });
            rActsRow.appendChild(rEdBtn);

            // any single reply can go to the Close Commentary on its own (a reply already inside the added thread shows as included)
            // var rInThread = discAdded(c) && c.replies.indexOf(r) < (c.closedReplies || 0);
            // var rIn = !!(r.closeEntry && window.pubHasEntry && window.pubHasEntry(r.closeEntry)), rLocked = window.pubIsLocked && window.pubIsLocked();
            // var rAdd = mkEl('button', 'sc-link', rInThread ? '\u2713 In close' : rIn ? '\u2713 Update in close' : '+ Add to close');
            // rAdd.type = 'button';
            // rAdd.disabled = rInThread || !!rLocked;
            // rAdd.title = rInThread ? 'Included with the thread in the Close Commentary list' : rLocked ? 'The close commentary is approved and locked' : rIn ? 'Refresh this reply in the Close Commentary list' : 'Add this reply to the Close Commentary list';
            // rAdd.addEventListener('click', function () {
              // var en = window.pubAddThread(r.closeEntry, c.rowLabel, rp.name + ': ' + r.text);
              // if (!en) return;
              // r.closeEntry = en;
              // renderModalList(); updateRowBadges();
            // });
            // rActsRow.appendChild(rAdd);
          }

          var rDelBtn = mkEl('button', 'sc-link sc-del', 'Delete');
          rDelBtn.type = 'button';
          rDelBtn.title = 'Delete reply';
          rDelBtn.setAttribute('aria-label', 'Delete reply from ' + rp.name);
          rDelBtn.addEventListener('click', function () {
            var rIdx = c.replies.indexOf(r);
            if (rIdx !== -1) {
              c.replies.splice(rIdx, 1);
              renderModalList();
              updateRowBadges();
            }
          });
          rActsRow.appendChild(rDelBtn);

          rMain.appendChild(rMeta);
          rMain.appendChild((DIRECT && r.editing) ? discEditForm(r) : rBody);
          rMain.appendChild(rActsRow);
          repEl.appendChild(rMain);
          repliesWrap.appendChild(repEl);
        });
        item.appendChild(repliesWrap);
      }

      // Inline Reply Form
      if (c.replying) {
        var form = mkEl('div', 'sc-reply-form');
        var rTA;
        if (DIRECT && discRich) { rTA = discRich.box('Reply', 'Add a reply. Type @ to tag a colleague.'); rTA.classList.add('sc-cmt-text', 'sc-reply-ta'); }
        else { rTA = mkEl('textarea', 'sc-cmt-text sc-reply-ta'); rTA.placeholder = 'Add a reply. Type @ to tag a colleague.'; }
        if (c.replyPrefill) {
          rTA.value = c.replyPrefill;
        }
        wireMention(rTA);
        if (DIRECT && discRich) form.appendChild(discRich.bar(rTA));
        form.appendChild(rTA);

        var rActs = mkEl('div', 'sc-modal-composer-actions');
        var rCancel = mkEl('button', 'btn-sm btn-ghost', 'Cancel');
        rCancel.type = 'button';
        rCancel.addEventListener('click', function () {
          c.replying = false;
          c.replyPrefill = '';
          renderModalList();
        });

        var rPost = mkEl('button', 'btn-sm btn-save-reply', 'Post reply');
        rPost.type = 'button';
        rPost.addEventListener('click', function () {
          var val = rTA.value.trim();
          if (!val) { rTA.focus(); return; }
          var activeP = getPersona(modalPersona());
          c.replies.push({ p: activeP.name, text: val, ts: nowTimeStr() });
          c.replying = false;
          c.replyPrefill = '';
          c.added = false;
          renderModalList();
          updateRowBadges();
        });

        rActs.appendChild(rCancel);
        rActs.appendChild(rPost);
        form.appendChild(rActs);
        item.appendChild(form);

        setTimeout(function () {
          if (!rTA.isConnected) return;
          rTA.focus();
          if (rTA.value) {
            if (rTA.setSelectionRange) rTA.setSelectionRange(rTA.value.length, rTA.value.length);
            else { var rs = window.getSelection(), rr = document.createRange(); rr.selectNodeContents(rTA); rr.collapse(false); rs.removeAllRanges(); rs.addRange(rr); }
          }
        }, 40);
      }

      modalList.appendChild(item);
    });
  }

  // Save new comment
  modalSaveBtn.addEventListener('click', function () {
    var txt = modalTextarea.value.trim();
    if (!txt || !currentModalLabel) { modalTextarea.focus(); return; }
    var activeP = getPersona(modalPersona());

    commentsStore.push({
      id: ++seqId,
      rowLabel: currentModalLabel,
      p: activeP.name,
      text: txt,
      ts: nowTimeStr(),
      replies: [],
      replying: false,
      added: false,
      resolved: false,
      resolvedBy: null,
      resolvedAt: null
    });

    modalTextarea.value = '';
    renderModalList();
    updateRowBadges();
  });

  /* ────────── Close Commentary panel: KPI / chart comment icons add a draft comment here ────────── */
  (function initRowCommentary() {
    // charts on the page: title and subtitle come from the chart header, the snapshot is a copy of the chart's SVG
    var charts = Array.prototype.map.call(document.querySelectorAll('.charts-row .epm-box'), function (box) {
      var t = box.querySelector('.epm-box-hdr span'), s = box.querySelector('.chart-sub');
      return { box: box, title: t ? t.textContent.trim().replace(/\s+/g, ' ') : 'Chart', sub: s ? s.textContent.trim() : '', svg: box.querySelector('svg') };
    }).filter(function (c) { return c.svg; });
    var zoom = null;

    function snap(c) { return c.svg.outerHTML; }

    // headline KPI cards: title is the card label, subtitle is the visible variance line
    var kpis = Array.prototype.map.call(document.querySelectorAll(KPI_SEL), function (box) {
      var t = box.querySelector(KPI_LABEL);
      return { box: box, title: t ? t.textContent.trim() : 'KPI', subOf: function () {
        var vis = Array.prototype.filter.call(box.querySelectorAll('.kpi-var, .m-sub'), function (e) { return getComputedStyle(e).display !== 'none'; })[0];
        return vis ? vis.textContent.trim().replace(/\s+/g, ' ') : '';
      } };
    });

    // data of a KPI card as currently shown (value, variance line, Plan / YoY rows) as plain text lines; hidden variants (Plan / Actual / value toggles) are skipped
    function kpiData(k) {
      var out = [];
      Array.prototype.forEach.call(k.box.querySelectorAll('.kpi-val, .m-val, .kpi-var, .m-sub, .kpi-row, .kpi-sec'), function (e) {
        if (getComputedStyle(e).display === 'none') return;
        var vis = function (sel) { return Array.prototype.filter.call(e.querySelectorAll(sel), function (x) { return getComputedStyle(x).display !== 'none'; }); };
        var t;
        if (e.matches('.kpi-row, .kpi-sec')) {
          var sp = e.firstElementChild, v = e.matches('.kpi-sec') ? e.querySelector('.kpi-sec-v') : e.querySelector('b');
          t = (sp ? sp.textContent.trim() : '') + (v ? ': ' + v.textContent.replace(/\s+/g, ' ').trim() : '');
        } else if (e.matches('.kpi-val')) {
          t = (vis('span')[0] || e).textContent.trim();
        } else {
          t = e.textContent.replace(/\s+/g, ' ').trim();
        }
        if (t) out.push(t);
      });
      return out;
    }

    // Publish side panel: simple bulleted list of the comments published with the Publish link; deleting a bullet unpublishes it
    var pubPanel = document.getElementById('pub-panel'), pubList = document.getElementById('pub-list');

    function pubRef(c) {
      if (c.kind === 'chart' || c.kind === 'kpi') return c.chartTitle;
      if (c.kind === 'ai' && !c.rowLabel) return 'AI Insight';
      return c.rowLabel + (c.period ? ' · ' + c.period : '');
    }

    // Ordered list shown in the panel: user-added sections ({section:true,text,editing}) interleaved with published comments
    var pubSeq = [];
    var pubApproved = null; // { by, role, ts } while the close commentary is approved (locked); null = unapproved
    var pubDrag = null;
    var pubAddLink = document.getElementById('pub-add-link'), pubAddForm = document.getElementById('pub-add-form');
    var pubAddInput = document.getElementById('pub-add-input'), pubAddSave = document.getElementById('pub-add-save');

    function syncPubSeq() {
    }

    // Smart themes: a new comment is filed under the theme section that matches its line / chart / KPI (or its text); the section is created when missing
    var PUB_EXP_RE = /\bnoi\b|margin|ebit|profit|operating income|expense|cost|headcount|fte|salar|opex|field|vendor|travel/;
    var PUB_THEMES = BU === 'NAS' ? [
      ['Sales & Clients', /sales|bookings|pipeline|new business|win rate|client/],
      ['Field NOI & Expense', PUB_EXP_RE],
      ['Payroll & HCM Revenue', /revenue|retention|payroll|hcm|benefits|recurring|setup|billing|growth/]
    ] : [
      ['Sales & Bookings', /sales|bookings|pipeline|new business|win rate/],
      ['NOI & Field Expense', PUB_EXP_RE],
      ['Revenue & Retention', /revenue|retention|aum|asset|fee|client funds|billing|growth/]
    ];
    function pubTheme(s) {
      s = String(s || '').toLowerCase();
      for (var i = 0; i < PUB_THEMES.length; i++) if (PUB_THEMES[i][1].test(s)) return PUB_THEMES[i][0];
      return 'Other';
    }
    // Time-period groups (Month / QTD / YTD): expandable rows at the top level of the list; theme sections and comments sit under them.
    // {pgroup:'M'|'Q'|'Y', section:true, text, collapsed}. A comment from a table cell goes to the period of its column; everything else starts in Month.
    var PUB_PER_KEYS = ['M', 'Q', 'Y'], PUB_MON3 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    function pubPerDefault(k) {
      if (k !== 'M') return k === 'Q' ? 'QTD' : 'YTD';
      var st = window.PolarisHeader && window.PolarisHeader.getState && window.PolarisHeader.getState();
      var m = st && /^\d{4}-(\d{2})$/.test(st.per) ? PUB_MON3[+st.per.slice(5, 7) - 1] : 'Sep';
      return 'Month (' + m + ')';
    }
    function pubPerOf(label, text, per) {
      if (per && /^[MQY]$/.test(per)) return per;
      var s = String(per || '') + ' ' + (/^\[([^\]]+)\]/.exec(String(text || '')) || ['', ''])[1];
      if (/(^|\s)(QTD|Q[1-4]\b|quarter)/i.test(s)) return 'Q';
      if (/(^|\s)(YTD|FY|ROY|full year|year to date)/i.test(s)) return 'Y';
      return 'M';
    }
    function pubGroup(k) { for (var i = 0; i < pubSeq.length; i++) if (pubSeq[i].pgroup === k) return i; return -1; }
    function pubGroupEnd(gi) { var i = gi + 1; while (i < pubSeq.length && !pubSeq[i].pgroup) i++; return i; }
    function pubGroupOf(entry) { var g = null; for (var i = 0; i < pubSeq.length; i++) { if (pubSeq[i].pgroup) g = pubSeq[i].pgroup; if (pubSeq[i] === entry) return g; } return null; }
    function pubEnsureGroups() {
      PUB_PER_KEYS.forEach(function (k, n) {
        if (pubGroup(k) !== -1) return;
        var g = { section: true, pgroup: k, text: pubPerDefault(k), collapsed: false, editing: false };
        var nx = -1; for (var j = n + 1; j < PUB_PER_KEYS.length && nx === -1; j++) nx = pubGroup(PUB_PER_KEYS[j]);
        if (nx === -1) pubSeq.push(g); else pubSeq.splice(nx, 0, g);
      });
      if (pubSeq.length && !pubSeq[0].pgroup) { var loose = []; while (pubSeq.length && !pubSeq[0].pgroup) loose.push(pubSeq.shift()); var e = pubGroupEnd(0); Array.prototype.splice.apply(pubSeq, [e, 0].concat(loose)); }
    }
    function pubPlace(entry, label, text, per) {
      pubEnsureGroups();
      var gi = pubGroup(pubPerOf(label, text, per)), end = pubGroupEnd(gi), i, at = -1;
      pubSeq[gi].collapsed = false; // open the period the comment lands in
      if (!label && !text) { pubSeq.splice(end, 0, entry); return; } // a free comment with nothing to match goes to the end of its period
      var theme = pubTheme(label) !== 'Other' ? pubTheme(label) : pubTheme(text);
      for (i = gi + 1; i < end; i++) if (pubSeq[i].section && pubPlain(pubSeq[i].text).trim().toLowerCase() === theme.toLowerCase()) { at = i; break; }
      if (at === -1) { pubSeq.splice(end, 0, { section: true, text: theme, editing: false }, entry); return; }
      for (i = at + 1; i < end && !pubSeq[i].section; i++) {}
      pubSeq.splice(i, 0, entry);
    }
    function pubRenamePeriods() { // follow the header month until a title has been edited by hand
      pubSeq.forEach(function (g) { if (g.pgroup && !g.edited && !g.pubEditing) g.text = pubPerDefault(g.pgroup); });
    }

    function pubMove(from, to, after) {
      var i = pubSeq.indexOf(from);
      if (i === -1 || from === to) return;
      pubSeq.splice(i, 1);
      var j = pubSeq.indexOf(to);
      pubSeq.splice(after ? j + 1 : j, 0, from);
      renderPub();
    }

    function wirePubDrag(li, entry) {
      if (entry.pgroup) { // a period row is not moved; dropping on it puts the item first in that period
        li.addEventListener('dragover', function (e) { if (!pubDrag || pubDrag.pgroup) return; e.preventDefault(); li.classList.add('pub-drop-after'); });
        li.addEventListener('dragleave', function () { li.classList.remove('pub-drop-after'); });
        li.addEventListener('drop', function (e) { if (!pubDrag) return; e.preventDefault(); pubMove(pubDrag, entry, true); });
        return;
      }
      li.draggable = true;
      li.addEventListener('dragstart', function (e) {
        pubDrag = entry;
        li.classList.add('pub-dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', '');
      });
      li.addEventListener('dragend', function () {
        pubDrag = null;
        li.classList.remove('pub-dragging');
        Array.prototype.forEach.call(pubList.querySelectorAll('.pub-drop-before, .pub-drop-after'), function (n) { n.classList.remove('pub-drop-before', 'pub-drop-after'); });
      });
      li.addEventListener('dragover', function (e) {
        if (!pubDrag || pubDrag === entry) return;
        e.preventDefault();
        var r = li.getBoundingClientRect(), after = e.clientY > r.top + r.height / 2;
        li.classList.toggle('pub-drop-after', after);
        li.classList.toggle('pub-drop-before', !after);
      });
      li.addEventListener('dragleave', function () { li.classList.remove('pub-drop-before', 'pub-drop-after'); });
      li.addEventListener('drop', function (e) {
        if (!pubDrag) return;
        e.preventDefault();
        var r = li.getBoundingClientRect();
        pubMove(pubDrag, entry, e.clientY > r.top + r.height / 2);
      });
    }

    // Thumbnail of the chart the comment is about (snapshot taken when it was added to the close; opens the enlarged view). A KPI comment shows the card's data as text, no thumbnail.
    function pubThumb(c) {
      var t;
      if (c.kind === 'chart') {
        t = mkEl('button', 'rc-thumb pub-thumb');
        t.type = 'button';
        t.title = 'Enlarge chart snapshot';
        t.setAttribute('aria-label', 'Enlarge snapshot of ' + c.chartTitle);
        t.innerHTML = c.svg; // snapshot of this page's own chart markup
        t.addEventListener('click', function () { openZoom(c); });
      } else {
        t = mkEl('div', 'pub-thumb pub-kpidata');
        (c.data || []).forEach(function (line, i) { t.appendChild(mkEl('div', i === 0 ? 'pub-kpidata-v' : '', line)); });
      }
      return t;
    }

    // Badge for each non-section entry: AI Insight, AI-Edited Insight (AI text changed by a person) or User Insight
    function pubBadgeInfo(c) {
      var ai = c.note ? c.src === 'ai' : c.kind === 'ai';
      return { cls: ai ? (c.edited ? 'ai-edited' : 'ai') : 'user', label: ai ? (c.edited ? 'AI-Edited Insight' : 'AI Insight') : 'User Insight' };
    }

    function renderPub() {
      if (!pubList) return;
      while (pubList.firstChild) pubList.removeChild(pubList.firstChild);
      syncPubSeq();
      updateRowBadges(); // the row comment counts in the table follow what is saved in this list
      pubEnsureGroups();
      pubRenamePeriods();
      var perCount = {}, perNow = null, perOpen = true;
      pubSeq.forEach(function (c) { if (c.pgroup) perNow = c.pgroup; else if (!c.section && perNow) perCount[perNow] = (perCount[perNow] || 0) + 1; });
      pubSeq.forEach(function (c) {
        if (c.pgroup) perOpen = !c.collapsed;
        var li = mkEl('li', c.pgroup ? 'pub-item pub-section pub-period' : c.section ? 'pub-item pub-section' : 'pub-item');
        if (!c.pgroup && !perOpen && !c.pubEditing) li.hidden = true; // inside a collapsed period (kept in the DOM so print / PDF can still show it)
        var row = mkEl('div', 'pub-item-row');
        var body = mkEl('div', 'pub-item-body');
        var acts = [];
        var custom = c.section || c.note, kindWord = c.pgroup ? 'period title' : c.section ? 'section' : 'comment';
        if (c.pgroup) {
          var n = perCount[c.pgroup] || 0, car = mkEl('button', 'pub-caret');
          car.type = 'button';
          car.setAttribute('aria-expanded', c.collapsed ? 'false' : 'true');
          car.setAttribute('aria-label', (c.collapsed ? 'Expand ' : 'Collapse ') + pubPlain(c.text) + ' commentary');
          car.title = c.collapsed ? 'Expand' : 'Collapse';
          car.innerHTML = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
          car.addEventListener('click', function () { c.collapsed = !c.collapsed; renderPub(); });
          row.appendChild(car);
          if (!c.pubEditing) body.appendChild(mkEl('span', 'pub-period-n', n === 1 ? '1 comment' : n + ' comments'));
          if (!pubApproved && !c.pubEditing) {
            var addP = mkEl('button', 'pub-act pub-period-add', '+');
            addP.type = 'button';
            addP.title = 'Add comment to ' + pubPlain(c.text);
            addP.setAttribute('aria-label', 'Add comment to ' + pubPlain(c.text));
            addP.addEventListener('click', function () { pubOpenDraft(undefined, undefined, c.pgroup); });
            acts.push(addP);
          }
        }
        if (!c.section && (!c.note || c.rowLabel)) body.appendChild(mkEl('span', 'pub-item-ref', pubRef(c) + ': '));
        {
          if (c.pubEditing) {
            // full-width field with Save / Cancel underneath: rich-text box with a Bold / Italic / Underline toolbar for comments, plain input for section names
            li.classList.add('pub-editing');
            var rich = !c.section, inp, getVal, toolbar = null;
            if (rich) {
              inp = mkEl('div', 'pub-add-input pub-edit-field pub-editor');
              inp.contentEditable = 'true';
              inp.setAttribute('role', 'textbox');
              inp.setAttribute('aria-multiline', 'true');
              if (c.draft) inp.setAttribute('data-placeholder', c.rowLabel ? 'Write a comment on this line' : 'Write a comment');
              inp.appendChild(pubRichNodes(c.text));
              getVal = function () { return pubSerialize(inp).trim(); };
              toolbar = mkEl('div', 'pub-fmt-bar');
              toolbar.setAttribute('role', 'toolbar');
              toolbar.setAttribute('aria-label', 'Text style');
              var fmtBtns = [];
              [['bold', 'B', 'Bold', 'pub-fmt-b'], ['italic', 'I', 'Italic', 'pub-fmt-i'], ['underline', 'U', 'Underline', 'pub-fmt-u']].forEach(function (f) {
                var fb = mkEl('button', 'pub-fmt ' + f[3], f[1]);
                fb.type = 'button';
                fb.title = f[2];
                fb.setAttribute('aria-label', f[2]);
                fb.setAttribute('aria-pressed', 'false');
                fb.addEventListener('mousedown', function (e) { e.preventDefault(); }); // keep the text selection
                fb.addEventListener('click', function () { inp.focus(); document.execCommand(f[0], false, null); syncFmt(); });
                fmtBtns.push([f[0], fb]);
                toolbar.appendChild(fb);
              });
              var syncFmt = function () { fmtBtns.forEach(function (x) { x[1].setAttribute('aria-pressed', document.queryCommandState(x[0]) ? 'true' : 'false'); }); };
              ['keyup', 'mouseup', 'focus'].forEach(function (ev) { inp.addEventListener(ev, syncFmt); });
              inp.addEventListener('paste', function (e) { // paste as plain text so no outside styles come in
                e.preventDefault();
                document.execCommand('insertText', false, (e.clipboardData || window.clipboardData).getData('text'));
              });
            } else {
              inp = mkEl('input', 'pub-add-input pub-edit-field');
              inp.type = 'text';
              inp.maxLength = 120;
              inp.value = c.text;
              getVal = function () { return inp.value.trim(); };
            }
            inp.setAttribute('aria-label', 'Edit ' + kindWord + ' text');
            var saveEdit = function () {
              var v = getVal();
              if (!pubPlain(v).trim()) { inp.focus(); return; }
              if (v !== c.text) { c.text = v; c.edited = true; if (!c.section && !c.note) c.editedTs = nowTimeStr(); }
              c.pubEditing = false; c.draft = false; renderPub();
            };
            var cancelEdit = function () {
              c.pubEditing = false;
              if (c.draft) pubSeq.splice(pubSeq.indexOf(c), 1); // an unsaved draft is discarded
              renderPub();
            };
            inp.addEventListener('keydown', function (e) {
              if (e.key === 'Escape') cancelEdit();
              else if (e.key === 'Enter' && (c.section || e.metaKey || e.ctrlKey)) { e.preventDefault(); saveEdit(); }
            });
            var sv = mkEl('button', 'rc-btn rc-primary pub-save', 'Save');
            sv.type = 'button';
            sv.addEventListener('click', saveEdit);
            var cx = mkEl('button', 'rc-btn pub-save', 'Cancel');
            cx.type = 'button';
            cx.addEventListener('click', cancelEdit);
            var btnRow = mkEl('div', 'pub-edit-btns');
            btnRow.appendChild(sv);
            btnRow.appendChild(cx);
            if (toolbar) body.appendChild(toolbar);
            body.appendChild(inp);
            body.appendChild(btnRow);
            setTimeout(function () {
              inp.focus();
              if (rich) { var rg = document.createRange(); rg.selectNodeContents(inp); rg.collapse(false); var sl = window.getSelection(); sl.removeAllRanges(); sl.addRange(rg); }
              else inp.select();
            }, 0);
          } else {
            body.appendChild(pubRichText(c.text));
            var ed = mkEl('button', 'pub-act pub-edit-ic');
            ed.type = 'button';
            ed.title = 'Edit ' + kindWord;
            ed.innerHTML = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.5 2.5l3 3L5.5 13.5l-3.5.5.5-3.5z"/><path d="M9 4l3 3"/></svg>';
            ed.setAttribute('aria-label', 'Edit ' + kindWord + ' ' + pubPlain(c.text));
            ed.addEventListener('click', function () { c.pubEditing = true; renderPub(); });
            if (!pubApproved) acts.push(ed); // approved = locked: no Edit
          }
        }
        if (c.kind === 'chart' || c.kind === 'kpi') body.appendChild(pubThumb(c));
        var del = mkEl('button', 'pub-del', '\u00D7');
        if (c.pubEditing || pubApproved || c.pgroup) del.hidden = true; // period rows cannot be deleted
        del.type = 'button';
        del.title = custom ? 'Delete ' + kindWord : 'Remove from published commentary';
        del.setAttribute('aria-label', custom ? 'Delete ' + kindWord + ' ' + c.text : 'Remove published commentary on ' + pubRef(c));
        del.addEventListener('click', function () {
          pubSeq.splice(pubSeq.indexOf(c), 1); renderPub();
        });
        row.appendChild(body);
        acts.forEach(function (a) { row.appendChild(a); });
        row.appendChild(del);
        li.appendChild(row);
        if (!c.pubEditing && !pubApproved) wirePubDrag(li, c);
        pubList.appendChild(li);
        if (c.pgroup && !c.collapsed && !perCount[c.pgroup]) pubList.appendChild(mkEl('li', 'pub-empty pub-period-empty', 'No ' + pubPlain(c.text) + ' commentary yet.'));
      });
    }

    // Comment text keeps its styles as markers: **bold**, ~~italic~~, __underline__ (a marker switches the style on / off, so styles can overlap)
    var PUB_TOK = /(\*\*|~~|__)/, PUB_TAG = { B: '**', STRONG: '**', I: '~~', EM: '~~', U: '__' };
    function pubPlain(text) { return String(text).replace(/\*\*|~~|__/g, ''); }
    // Marker text -> DOM nodes (text nodes wrapped in <strong> / <em> / <u>), no innerHTML
    function pubRichNodes(text) {
      var frag = document.createDocumentFragment(), on = { '**': false, '~~': false, '__': false };
      String(text).split(PUB_TOK).forEach(function (part) {
        if (Object.prototype.hasOwnProperty.call(on, part)) { on[part] = !on[part]; return; }
        if (!part) return;
        var node = document.createTextNode(part), w;
        if (on['__']) { w = mkEl('u'); w.appendChild(node); node = w; }
        if (on['~~']) { w = mkEl('em'); w.appendChild(node); node = w; }
        if (on['**']) { w = mkEl('strong'); w.appendChild(node); node = w; }
        frag.appendChild(node);
      });
      return frag;
    }
    function pubRichText(text) {
      var span = mkEl('span', 'pub-item-text');
      span.appendChild(pubRichNodes(text));
      return span;
    }
    // Element content -> marker text (bold, italic and underline; line breaks kept; typed markers are dropped so they cannot clash)
    function pubSerialize(root) {
      var out = '', cnt = { '**': 0, '~~': 0, '__': 0 };
      function walk(n) {
        if (n.nodeType === 3) { out += pubPlain(n.nodeValue); return; }
        if (n.nodeType !== 1) return;
        var tag = n.tagName, t = PUB_TAG[tag];
        if (tag === 'BR') { out += '\n'; return; }
        if (/^(DIV|P)$/.test(tag) && out && out.slice(-1) !== '\n') out += '\n';
        if (t && cnt[t]++ === 0) out += t;
        Array.prototype.forEach.call(n.childNodes, walk);
        if (t && --cnt[t] === 0) out += t;
      }
      Array.prototype.forEach.call(root.childNodes, walk);
      return out.replace(/\n+$/, '');
    }
    // Featured insight element -> marker text (keeps bold, italic, underline)
    function pubMarks(el) { return pubSerialize(el); }

    // Small text style widget (Bold / Italic / Underline). apply(cmd) performs the style, state(cmd) says whether the caret is inside it.
    function fmtBar(apply, state) {
      var bar = mkEl('div', 'pub-fmt-bar'), btns = [];
      bar.setAttribute('role', 'toolbar');
      bar.setAttribute('aria-label', 'Text style');
      [['bold', 'B', 'Bold', 'pub-fmt-b'], ['italic', 'I', 'Italic', 'pub-fmt-i'], ['underline', 'U', 'Underline', 'pub-fmt-u']].forEach(function (f) {
        var fb = mkEl('button', 'pub-fmt ' + f[3], f[1]);
        fb.type = 'button';
        fb.title = f[2];
        fb.setAttribute('aria-label', f[2]);
        fb.setAttribute('aria-pressed', 'false');
        fb.addEventListener('mousedown', function (e) { e.preventDefault(); }); // keep the text selection
        fb.addEventListener('click', function () { apply(f[0]); bar.sync(); });
        btns.push([f[0], fb]);
        bar.appendChild(fb);
      });
      bar.sync = function () { btns.forEach(function (x) { x[1].setAttribute('aria-pressed', state(x[0]) ? 'true' : 'false'); }); };
      return bar;
    }

    // Discussion text boxes are rich-text boxes: styles show as you type, and the text is stored with ** ~~ __ markers.
    // richify() gives the box a plain-text style "value" (get / set) so the existing code that reads and clears .value keeps working.
    function richify(el) {
      el.contentEditable = 'true';
      el.setAttribute('role', 'textbox');
      el.setAttribute('aria-multiline', 'true');
      el.classList.add('rc-rich');
      Object.defineProperty(el, 'value', {
        get: function () { return pubSerialize(el); },
        set: function (v) { while (el.firstChild) el.removeChild(el.firstChild); if (v) el.appendChild(pubRichNodes(v)); }
      });
      el.addEventListener('input', function () { if (!el.textContent) while (el.firstChild) el.removeChild(el.firstChild); }); // keep the placeholder working
      el.addEventListener('paste', function (e) {                // paste as plain text so no outside styles come in
        e.preventDefault();
        document.execCommand('insertText', false, (e.clipboardData || window.clipboardData).getData('text'));
      });
      return el;
    }
    function richBox(label, placeholder) {
      var el = mkEl('div', 'rc-input');
      el.setAttribute('aria-label', label);
      if (placeholder) el.setAttribute('data-placeholder', placeholder);
      return richify(el);
    }
    function caretEnd(el) {
      el.focus();
      var rg = document.createRange(); rg.selectNodeContents(el); rg.collapse(false);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(rg);
    }
    function taBar(ta) {
      var bar = fmtBar(function (cmd) { ta.focus(); document.execCommand(cmd, false, null); }, function (cmd) {
        try { var s = window.getSelection(); return !!(s && s.rangeCount && ta.contains(s.anchorNode) && document.queryCommandState(cmd)); } catch (e) { return false; }
      });
      ['keyup', 'mouseup', 'focus', 'input'].forEach(function (ev) { ta.addEventListener(ev, bar.sync); });
      return bar;
    }

    if (DIRECT) {
      discRich = { box: richBox, bar: taBar };
      var oldTA = modalTextarea, newTA = richBox('Row commentary text', oldTA.getAttribute('placeholder'));
      newTA.id = oldTA.id; newTA.classList.add('sc-cmt-text');
      oldTA.parentNode.insertBefore(taBar(newTA), oldTA);
      oldTA.parentNode.replaceChild(newTA, oldTA);
      modalTextarea = newTA;
      wireMention(newTA);
    }

    // Featured insight (assistant banner): editable in place, and publishable as a comment in the Close Commentary list
    (function () {
      var titleEl = document.querySelector('#ai-intro .ai-banner-title'), bodyEl = document.querySelector('#ai-intro .ai-banner-body');
      var editBtn = document.getElementById('ai-ins-edit'), pubBtn = document.getElementById('ai-ins-pub');
      var actions = document.getElementById('ai-ins-actions');
      if (!titleEl || !bodyEl || !editBtn || !pubBtn) return;
      var pubEntry = null, saved = null, wrap = null, bar = null, insightEdited = false;
      function syncBar() { if (bar) bar.sync(); }

      function insightText() { return titleEl.textContent.trim() + ': ' + pubMarks(bodyEl).replace(/\s+/g, ' ').trim(); }
      function syncPubBtn() { pubBtn.textContent = pubEntry && pubSeq.indexOf(pubEntry) !== -1 ? 'Update in close' : 'Add to close'; }

      function endEdit(keep) {
        if (!keep) { titleEl.innerHTML = saved.t; bodyEl.innerHTML = saved.b; }
        titleEl.removeAttribute('contenteditable'); bodyEl.removeAttribute('contenteditable');
        titleEl.classList.remove('ai-ins-editing'); bodyEl.classList.remove('ai-ins-editing');
        wrap.parentNode.removeChild(wrap); wrap = null;
        if (bar) { bar.parentNode.removeChild(bar); bar = null; document.removeEventListener('selectionchange', syncBar); }
        actions.hidden = false;
      }
      function inBody() { var s = window.getSelection(); return !!(s && s.rangeCount && bodyEl.contains(s.anchorNode)); }

      editBtn.addEventListener('click', function () {
        saved = { t: titleEl.innerHTML, b: bodyEl.innerHTML };
        [titleEl, bodyEl].forEach(function (el) { el.setAttribute('contenteditable', 'true'); el.classList.add('ai-ins-editing'); });
        actions.hidden = true;
        // Bold / Italic / Underline for the insight text (the title stays plain)
        bar = fmtBar(function (cmd) { if (!inBody()) { bodyEl.focus(); return; } document.execCommand(cmd, false, null); },
                     function (cmd) { try { return inBody() && document.queryCommandState(cmd); } catch (e) { return false; } });
        titleEl.parentNode.insertBefore(bar, titleEl);
        document.addEventListener('selectionchange', syncBar);
        wrap = mkEl('div', 'ai-ins-form');
        var btns = mkEl('div', 'ai-ins-form-btns');
        var sv = mkEl('button', 'rc-btn rc-primary pub-save', 'Save'); sv.type = 'button';
        var cx = mkEl('button', 'rc-btn pub-save', 'Cancel'); cx.type = 'button';
        sv.addEventListener('click', function () {
          if (!bodyEl.textContent.trim() || !titleEl.textContent.trim()) { bodyEl.focus(); return; }
          var changed = titleEl.innerHTML !== saved.t || bodyEl.innerHTML !== saved.b;
          endEdit(true);
          if (changed) insightEdited = true;
          if (!pubApproved && pubEntry && pubSeq.indexOf(pubEntry) !== -1) { pubEntry.text = insightText(); pubEntry.edited = insightEdited; renderPub(); }
        });
        cx.addEventListener('click', function () { endEdit(false); });
        btns.appendChild(sv); btns.appendChild(cx); wrap.appendChild(btns);
        actions.parentNode.appendChild(wrap);
        bodyEl.focus();
      });

      pubBtn.addEventListener('click', function () {
        if (pubApproved) { pubBtn.textContent = 'Close is approved'; setTimeout(syncPubBtn, 2000); return; }
        var txt = insightText();
        if (pubEntry && pubSeq.indexOf(pubEntry) !== -1) { pubEntry.text = txt; pubEntry.editing = false; }
        else { pubEntry = { note: true, src: 'ai', text: txt, editing: false }; pubPlace(pubEntry, '', '', 'M'); }
        pubEntry.edited = insightEdited;
        renderPub();
      });

      var origRender = renderPub;
      renderPub = function () { origRender(); syncPubBtn(); };
      syncPubBtn();
    })();

    // "Add section" uses the small name field; "Add comment" opens the same inline rich-text draft (with the Bold / Italic / Underline toolbar) as the table comment icon
    // Make sure whatever was just added / opened in the Close Commentary list is on screen: restore the list if it was minimised or covered by the expanded assistant,
    // then scroll the list (not the page) until the element is fully in view. Measured after the editor's own focus step so the two scrolls do not fight.
    function pubShowList() {
      if (pubPanel.classList.contains('pub-min-top')) pubToggleMin('pub-min-top');
      if (pubPanel.classList.contains('pub-max-assist')) pubToggleMax('pub-max-assist');
    }
    function pubRevealEl(el, flash) {
      pubShowList();
      setTimeout(function () {
        var box = pubList.parentNode;
        if (!el || !box.contains(el)) return;
        var er = el.getBoundingClientRect(), br = box.getBoundingClientRect(), top = null;
        if (er.top < br.top + 8 || er.height > br.height - 16) top = box.scrollTop + (er.top - br.top) - 12;
        else if (er.bottom > br.bottom - 8) top = box.scrollTop + (er.bottom - br.bottom) + 12;
        if (top !== null) box.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        if (flash) {
          el.classList.add('rc-flash');
          setTimeout(function () { el.classList.remove('rc-flash'); }, 1800);
        }
      }, 30);
    }
    function pubReveal(entry, flash) { pubRevealEl(pubList.querySelectorAll('.pub-item')[pubSeq.indexOf(entry)], flash); }
    function pubAddOpen(open) {
      pubAddForm.hidden = !open;
      if (open) {
        pubShowList();
        pubAddInput.value = '';
        pubAddInput.focus();
        pubRevealEl(pubAddForm);
      }
    }
    function pubAddCommit() {
      var v = pubAddInput.value.trim();
      if (!v) { pubAddInput.focus(); return; }
      var sec = { section: true, text: v, editing: false };
      pubEnsureGroups();
      var mg = pubGroup('M'); pubSeq[mg].collapsed = false;
      pubSeq.splice(pubGroupEnd(mg), 0, sec); // a new section starts in the Month period (drag it to another period)
      pubAddOpen(false);
      renderPub();
      pubReveal(sec);
    }
    pubAddLink.addEventListener('click', function () { pubAddOpen(pubAddForm.hidden); });
    document.getElementById('pub-add-comment').addEventListener('click', function () { pubAddOpen(false); pubOpenDraft(); });
    pubAddSave.addEventListener('click', pubAddCommit);
    pubAddInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') pubAddCommit();
      else if (e.key === 'Escape') pubAddOpen(false);
    });

    // panel title follows the fiscal period chosen in the header (polaris_header.js state.per = 'YYYY-MM')
    var PUB_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var pubTitleEl = document.getElementById('pub-title');
    function setPubTitle(t) {
      pubTitleEl.textContent = t;
      pubPanel.setAttribute('aria-label', t);
    }
    var PUB_TITLE_BU = window.RS_PANEL_TITLE_BU || BU; // pages can override the label in the panel title (the CFO dashboard shows "Consolidated")
    setPubTitle('September ' + PUB_TITLE_BU + ' Close Commentary');
    function updatePubTitle(st) {
      var s = st || (window.PolarisHeader && window.PolarisHeader.getState());
      var m = s && /^\d{4}-(\d{2})$/.test(s.per) ? PUB_MONTHS[+s.per.slice(5, 7) - 1] : null;
      if (!m) return;
      setPubTitle(m + ' ' + PUB_TITLE_BU + ' Close Commentary');
    }
    document.addEventListener('polaris:contextchange', function (e) { updatePubTitle(e.detail); if (!pubPanel.hidden) renderPub(); });
    window.addEventListener('load', function () { updatePubTitle(); });

    // keep the fixed panel flush under the header, which scrolls off with the page
    function posPub() { pubPanel.style.top = Math.max(0, document.querySelector('.chrome').getBoundingClientRect().bottom) + 'px'; }
    window.addEventListener('scroll', posPub, { passive: true });
    window.addEventListener('resize', posPub);

    // On by default (a page can set window.RS_PANEL_CLOSABLE = false): a close icon in the panel header folds the whole panel into one floating AI button at the bottom right;
    // selecting that button slides the panel back in from the right.
    var pubFab = null, pubClose = null, pubAnim = null;
    var PUB_KEY = 'polaris.closepanel.open'; /* panel open / closed is remembered from page to page (session) */
    function setPub(open, animate) {
      try { sessionStorage.setItem(PUB_KEY, open ? '1' : '0'); } catch (e) {}
      if (pubAnim) { clearTimeout(pubAnim); pubAnim = null; pubPanel.classList.remove('pub-in', 'pub-out'); }
      var motion = animate && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      if (!open && animate && motion && !pubPanel.hidden) { // slide out, then hide
        pubPanel.classList.add('pub-out');
        document.body.classList.remove('pub-open');
        pubAnim = setTimeout(function () { pubPanel.hidden = true; pubPanel.classList.remove('pub-out'); pubAnim = null; }, 280);
      } else {
        pubPanel.hidden = !open;
        document.body.classList.toggle('pub-open', open);
        if (open) { renderPub(); posPub(); if (motion) { pubPanel.classList.add('pub-in'); pubAnim = setTimeout(function () { pubPanel.classList.remove('pub-in'); pubAnim = null; }, 280); } }
      }
      if (pubFab) pubFab.hidden = open;
    }
    if (window.RS_PANEL_CLOSABLE !== false) {
      pubClose = document.createElement('button');
      pubClose.type = 'button'; pubClose.className = 'pub-expand'; pubClose.id = 'pub-close';
      pubClose.setAttribute('aria-label', 'Close commentary panel'); pubClose.title = 'Close';
      pubClose.innerHTML = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>';
      pubPanel.querySelector('.pub-hdr-btns').appendChild(pubClose);
      pubFab = document.createElement('button');
      pubFab.type = 'button'; pubFab.className = 'pub-fab'; pubFab.id = 'pub-fab'; pubFab.hidden = true;
      pubFab.setAttribute('aria-label', 'Open Polaris Close Assistant'); pubFab.title = 'Polaris Close Assistant';
      pubFab.innerHTML = '<svg viewBox="0 0 16 16" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M7.5 1.5a.5.5 0 0 1 .5.5v1.2a4.5 4.5 0 0 1 3.8 3.8h1.2a.5.5 0 0 1 0 1h-1.2A4.5 4.5 0 0 1 8 11.8v1.2a.5.5 0 0 1-1 0v-1.2A4.5 4.5 0 0 1 3.2 8H2a.5.5 0 0 1 0-1h1.2A4.5 4.5 0 0 1 7 3.2V2a.5.5 0 0 1 .5-.5z"/></svg><span>Polaris Close Assistant</span>';
      document.body.appendChild(pubFab);
      pubClose.addEventListener('click', function () { setPub(false, true); pubFab.focus(); });
      pubFab.addEventListener('click', function () { setPub(true, true); pubClose.focus(); });
    }
    window.showPubPanel = function () { if (pubPanel.classList.contains('pub-max-top')) pubToggleMax('pub-max-top'); if (pubPanel.classList.contains('pub-min-top')) pubToggleMin('pub-min-top'); setPub(true); };
    // Expand / minimise: one section fills the panel, the other collapses to its header
    function pubToggleMax(cls) {
      var on = !pubPanel.classList.contains(cls);
      pubPanel.classList.remove('pub-max-top', 'pub-max-assist');
      pubPanel.classList.remove('pub-min-top', 'pub-min-assist');
      if (on) pubPanel.classList.add(cls);
      [['pub-max-top', 'pub-expand-top', 'Close Commentary'], ['pub-max-assist', 'pub-expand-assist', 'Polaris Assistant']].forEach(function (x) {
        var b = document.getElementById(x[1]), open = pubPanel.classList.contains(x[0]);
        b.setAttribute('aria-expanded', open ? 'true' : 'false');
        b.setAttribute('aria-label', (open ? 'Minimise ' : 'Expand ') + x[2]);
        b.title = open ? 'Minimise' : 'Expand';
      });
      pubSyncMin();
    }
    // Minimise: collapses just that section to its header; select again to restore it
    function pubSyncMin() {
      [['pub-min-top', 'pub-min-top', 'Close Commentary'], ['pub-min-assist', 'pub-min-assist', 'Polaris Assistant']].forEach(function (x) {
        var b = document.getElementById(x[1]), on = pubPanel.classList.contains(x[0]);
        b.setAttribute('data-min', on ? 'true' : 'false');
        b.setAttribute('aria-label', (on ? 'Restore ' : 'Minimise ') + x[2]);
        b.title = on ? 'Restore' : 'Minimise';
      });
    }
    function pubToggleMin(cls) {
      var on = !pubPanel.classList.contains(cls);
      ['pub-max-top', 'pub-max-assist'].forEach(function (m) { if (pubPanel.classList.contains(m)) pubToggleMax(m); }); // leave expanded view first
      pubPanel.classList.toggle(cls, on);
      pubSyncMin();
    }
    document.getElementById('pub-min-top').addEventListener('click', function () { pubToggleMin('pub-min-top'); });
    document.getElementById('pub-min-assist').addEventListener('click', function () { pubToggleMin('pub-min-assist'); });
    document.getElementById('pub-expand-top').addEventListener('click', function () { pubToggleMax('pub-max-top'); });
    document.getElementById('pub-expand-assist').addEventListener('click', function () { pubToggleMax('pub-max-assist'); });
    // Used by the Polaris Assistant "Add to close" link: appends a comment to the Close Commentary list and scrolls to it
    window.pubIsLocked = function () { return !!pubApproved; };
    window.pubAddNote = function (text) {
      if (pubApproved) return;
      pubShowList();
      var entry = { note: true, src: 'ai', text: text, editing: false };
      pubPlace(entry, '', pubPlain(text));
      setPub(true);
      pubReveal(entry, true);
    };

    // RS Temp Discuss: a discussion thread (comment + replies) added to the close. Returns the list entry (an existing one is updated in place), or null when locked.
    window.pubHasEntry = function (entry) { return pubSeq.indexOf(entry) !== -1; };
    window.pubRemoveEntry = function (entry) { if (pubApproved) return false; var i = pubSeq.indexOf(entry); if (i !== -1) { pubSeq.splice(i, 1); renderPub(); } return true; };
    window.pubAddThread = function (entry, label, text, per) {
      if (pubApproved) return null;
      pubShowList();
      setPub(true);
      if (entry && pubSeq.indexOf(entry) !== -1) { entry.text = text; entry.edited = true; }
      else { entry = { note: true, src: 'user', draft: false, rowLabel: label, text: text, editing: false }; pubPlace(entry, label, text, per); }
      renderPub();
      pubReveal(entry, true);
      return entry;
    };

    // The comment icon on a table row: opens a draft comment for that row in the Close Commentary list.
    // Once saved it counts on the row's comment icon; removing it from the list removes the count.
    function pubOpenDraft(label, extra, per) {
      pubShowList();
      setPub(true);
      if (pubApproved) return; // approved = locked
      var pk = pubPerOf(label, '', per); // Month unless a period is given (period row "+" or a table column)
      var entry = pubSeq.filter(function (e) { return e.draft && e.rowLabel === label && pubGroupOf(e) === pk; })[0];
      if (!entry) { entry = { note: true, src: 'user', draft: true, rowLabel: label, text: '', pubEditing: true }; for (var k in extra) entry[k] = extra[k]; pubPlace(entry, label, "", pk); }
      else { var eg = pubGroup(pk); if (eg !== -1) pubSeq[eg].collapsed = false; }
      renderPub();
      pubReveal(entry);
    }
    window.pubAddRowDraft = function (label, per) { pubOpenDraft(label, undefined, per); };
    // The comment icon on a KPI card or a chart header: same draft; a chart shows a snapshot under it, a KPI card shows its data as text.
    window.pubAddKpiDraft = function (box) {
      var k = kpis.filter(function (x) { return x.box === box; })[0];
      if (k) pubOpenDraft(box.dataset.scLabel || k.title + ' (KPI)', { kind: 'kpi', chartTitle: k.title, chartSub: k.subOf(), data: kpiData(k), ts: nowTimeStr() });
    };
    window.pubAddChartDraft = function (box) {
      var c = charts.filter(function (x) { return x.box === box; })[0];
      if (c) pubOpenDraft(box.dataset.scLabel || c.title + ' (Chart)', { kind: 'chart', chartTitle: c.title, chartSub: c.sub, svg: snap(c), ts: nowTimeStr() });
    };
    window.pubRowCount = function (label) {
      return pubSeq.filter(function (e) { return e.rowLabel === label && e.draft !== undefined && !e.draft && e.text; }).length;
    };

    // ── Approve (lock) and View (printable HTML in a new window) ──
    var pubApproveBtn = document.getElementById('pub-approve'), pubViewBtn = document.getElementById('pub-view'), pubApprNote = document.getElementById('pub-approved-note');
    function pubLockUI() {
      var on = !!pubApproved, past = on && pubApproved.past;
      pubApproveBtn.textContent = past ? 'Approved' : on ? 'Unapprove' : 'Approve';
      pubApproveBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      pubApproveBtn.title = past ? 'Previous fiscal periods are closed and cannot be changed' : on ? 'Unlock the close commentary so it can be edited' : 'Approve and lock the close commentary';
      pubApproveBtn.disabled = !!past;
      pubAddLink.disabled = on;
      document.getElementById('pub-add-comment').disabled = on;
      pubApprNote.hidden = !on;
      pubApprNote.textContent = !on ? '' : past ? 'Approved by ' + pubApproved.by + ' · ' + pubApproved.ts + '. Locked: previous fiscal periods cannot be edited.' : 'Approved by ' + pubApproved.by + ' · ' + pubApproved.ts + '. Locked: select Unapprove to make changes.';
      pubPanel.classList.toggle('pub-locked', on);
    }
    // Every fiscal period before the latest closed one (polaris_header.js) is approved and read-only; the latest period keeps the user's own Approve / Unapprove.
    var pubInPast = false, pubSavedApproval = null, pubPerKey = '';
    function pubApplyPeriod(st) {
      var s = st || (window.PolarisHeader && window.PolarisHeader.getState()), ph = window.PolarisHeader;
      if (!s || !ph || !ph.latest || !/^\d{4}-\d{2}$/.test(s.per)) return;
      var past = s.per < ph.latest();
      if (s.per === pubPerKey) return;
      pubPerKey = s.per;
      if (!past && !pubInPast) return;
      if (past) {
        if (!pubInPast) pubSavedApproval = pubApproved;
        pubAddOpen(false);
        pubSeq.forEach(function (c) { c.pubEditing = false; });
        pubSeq = pubSeq.filter(function (c) { return !c.draft; }); // unsaved drafts are dropped when the period locks
        pubApproved = { by: 'Finance Close', ts: PUB_MONTHS[+s.per.slice(5, 7) - 1] + ' ' + s.per.slice(0, 4) + ' close is final', past: true };
      } else {
        pubApproved = pubSavedApproval;
        pubSavedApproval = null;
      }
      pubInPast = past;
      pubLockUI();
      renderPub();
    }
    document.addEventListener('polaris:contextchange', function (e) { pubApplyPeriod(e.detail); });
    window.addEventListener('load', function () { pubApplyPeriod(); });
    pubApproveBtn.addEventListener('click', function () {
      if (pubApproved && pubApproved.past) return;
      if (!pubApproved) {
        pubAddOpen(false);
        pubSeq.forEach(function (c) { c.pubEditing = false; });                    // close any open edit before locking
        var who = window.getDefaultCommenter();
        pubApproved = { by: who.name, role: who.role, ts: nowTimeStr() };
      } else {
        pubApproved = null;
      }
      pubLockUI();
      renderPub();
    });

    function pubHtml(text) { var d = document.createElement('div'); d.appendChild(pubRichNodes(text)); return d.innerHTML; } // escapes text, keeps bold / italic / underline
    function pubEsc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
    function pubBuildView() {
      syncPubSeq();
      var title = pubTitleEl.textContent, now = new Date().toLocaleString([], { year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' });
      var n = pubSeq.filter(function (c) { return !c.section; }).length;
      var h = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>' + pubEsc(title) + '</title><style>' +
        '*{box-sizing:border-box}' +
        ':root{--text-primary:#262321;--text-secondary:#393533;--text-tertiary:#544e4a;--text-muted:#726c66;--text-quaternary:#938c85;--text-inverse:#fff;--surface:#fff;--surface-alt:#f7f6f4;--surface-accent:#f2f0ed;--surface-info:#e8effa;--border:#e3dfda;--border-strong:#cdc7c2;--action:#476bc3;--link:#324fa5;--success:#2f5b22;--success-bg:#c2f2c3;--danger:#9c2514;--danger-bg:#fce8e6;--chart-purple:#7967ae;--chart-purple-light:#8f7dc5;--chart-cyan:#2ba0c9;--chart-orange:#da7f00;--chart-amber:#db9431;--chart-coral:#f25d71;--chart-green:#529c42}' +
        'body{margin:0;background:#f7f6f4;color:#393533;font:14px/1.6 "Circular Std","CircularStd","Circular","Avenir Next","IBM Plex Sans",-apple-system,"Segoe UI",system-ui,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
        '.bar{position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 24px;background:#121c4e;color:#fff}' +
        '.bar button{font:inherit;font-size:14px;font-weight:500;padding:7px 16px;border:0;border-radius:3px;cursor:pointer;background:#fff;color:#121c4e;margin-left:8px}' +
        '.bar button.alt{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.6)}' +
        '.page{max-width:820px;margin:24px auto;padding:40px 48px;background:#fff;border:1px solid #e3dfda}' +
        '.eyebrow{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#9c2514}' +
        'h1{margin:4px 0 6px;font-size:24px;line-height:1.2;color:#121c4e}' +
        '.sub{margin:0;color:#544e4a;font-size:14px}' +
        '.status{display:inline-block;margin-top:10px;font-size:12px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;padding:2px 9px;border-radius:12px;background:#f7f6f4;color:#544e4a;border:1px solid #e3dfda}' +
        '.status.ok{background:#c2f2c3;color:#214017;border-color:#c2f2c3}' +
        'h2{margin:28px 0 4px;font-size:16px;font-weight:700;color:#121c4e;border-bottom:2px solid #e3dfda;padding-bottom:6px}' +
        'h2.per{margin-top:32px;font-size:18px;border-bottom-color:#121c4e}' +
        'h3{margin:18px 0 2px;font-size:14px;font-weight:700;color:#393533}' +
        '.item{margin:14px 0;padding-bottom:14px;border-bottom:1px solid #e3dfda;break-inside:avoid}' +
        '.tag{display:inline-block;font-size:12px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;padding:2px 9px;border-radius:12px;background:#c2f2c3;color:#214017}' +
        '.tag.ai{background:#e8effa;color:#324fa5}.tag.ai-edited{background:#e8effa;color:#324fa5;border:1px solid #324fa5}' +
        '.item p{margin:6px 0 0;white-space:pre-wrap}.ref{font-weight:700;color:#121c4e}' +
        '.meta{margin-top:4px;font-size:12px;color:#544e4a}' +
        '.snap{margin-top:10px}.snap svg{display:block;width:100%;max-width:420px;height:auto;padding:6px;border:1px solid #e3dfda;border-radius:8px}' +
        '.kpidata{margin-top:8px;font-size:13px;line-height:1.5;color:#544e4a}.kpidata .v{font-size:20px;font-weight:700;color:#262321}' +
        '.empty{padding:24px;text-align:center;color:#544e4a;background:#f7f6f4}' +
        '.foot{margin-top:28px;padding-top:10px;border-top:1px solid #e3dfda;font-size:12px;color:#544e4a}' +
        '@page{margin:16mm}@media print{body{background:#fff}.bar{display:none}.page{margin:0;padding:0;border:0;max-width:none}}' +
        '</style></head><body>' +
        '<div class="bar"><span>Review copy · <b>Print / Save as PDF</b> opens the print dialog</span><div><button type="button" id="dl">Print / Save as PDF</button><button type="button" class="alt" id="cl">Close</button></div></div>' +
        '<div class="page"><div class="eyebrow">Project Polaris · ' + BU + ' BU · Close Commentary</div><h1>' + pubEsc(title) + '</h1><p class="sub">' + BU_FULL + ' · Generated ' + pubEsc(now) + '</p>' +
        (pubApproved ? '<span class="status ok">Approved by ' + pubEsc(pubApproved.by) + ' · ' + pubEsc(pubApproved.ts) + '</span>' : '<span class="status">Draft · not approved</span>');
      if (!n) h += '<div class="empty" style="margin-top:24px">No close commentary has been added yet.</div>';
      var vCount = {}, vNow = null;
      pubSeq.forEach(function (c) { if (c.pgroup) vNow = c.pgroup; else if (!c.section) vCount[vNow] = (vCount[vNow] || 0) + 1; });
      var vSkip = false;
      pubSeq.forEach(function (c) {
        if (c.pgroup) { vSkip = !vCount[c.pgroup]; if (!vSkip) h += '<h2 class="per">' + pubHtml(c.text) + '</h2>'; return; } // periods with no comments are left out
        if (vSkip) return;
        if (c.section) { h += '<h3>' + pubHtml(c.text) + '</h3>'; return; }
        var b = pubBadgeInfo(c), ref = (!c.note || c.kind) ? '<span class="ref">' + pubEsc(pubRef(c)) + ':</span> ' : '';
        var snap = c.kind === 'chart' ? '<div class="snap">' + c.svg + '</div>' : (c.kind === 'kpi' ? '<div class="kpidata">' + (c.data || []).map(function (l, i) { return '<div' + (i ? '' : ' class="v"') + '>' + pubEsc(l) + '</div>'; }).join('') + '</div>' : ''); // snapshots are this page's own markup
        h += '<div class="item"><p>' + ref + pubHtml(c.text) + '</p>' + snap +
          (!c.note && c.p ? '<div class="meta">' + pubEsc(c.p) + pubEsc(c.role || '') + ' · ' + pubEsc(c.ts || '') + '</div>' : '') + '</div>';
      });
      h += '<div class="foot">' + n + (n === 1 ? ' comment' : ' comments') + ' · Illustrative figures · Project Polaris close assistant</div></div></body></html>';
      return h;
    }
    pubViewBtn.addEventListener('click', function () {
      var w = window.open('', '_blank');
      if (!w) { window.alert('The review window was blocked. Please allow pop-ups for this page and try again.'); return; }
      w.document.open();
      w.document.write(pubBuildView());
      w.document.close();
      var dl = w.document.getElementById('dl'), cl = w.document.getElementById('cl');
      if (dl) dl.addEventListener('click', function () { w.focus(); w.print(); });
      if (cl) cl.addEventListener('click', function () { w.close(); });
    });

    function openZoom(c) {
      if (!zoom) {
        zoom = mkEl('div', 'rc-zoom');
        zoom.hidden = true;
        zoom.setAttribute('role', 'dialog');
        zoom.setAttribute('aria-modal', 'true');
        zoom.innerHTML = '<div class="rc-zoom-card"><div class="rc-zoom-hdr"><span></span><button type="button" class="rc-btn">Close</button></div><div class="rc-zoom-svg"></div></div>';
        document.body.appendChild(zoom);
        zoom.addEventListener('click', function (e) { if (e.target === zoom || e.target.closest('.rc-btn')) zoom.hidden = true; });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !zoom.hidden) zoom.hidden = true; });
      }
      zoom.querySelector('.rc-zoom-hdr span').textContent = c.chartTitle + (c.chartSub ? ' · ' + c.chartSub : '') + ' · snapshot ' + c.ts;
      zoom.querySelector('.rc-zoom-svg').innerHTML = c.svg;
      zoom.hidden = false;
      zoom.querySelector('.rc-btn').focus();
    }


    // short AI insights are in the close commentary on load (this BU's figures from the Headline KPIs and charts), one under each of the BU's theme sections
    (BU === 'NAS' ? [NAS_TEXT.insights[2], NAS_TEXT.insights[1], NAS_TEXT.insights[0]] : [
      'Sales are **$1.6M (14.5%) above plan**, the biggest percentage beat among the headline KPIs.',
      'NOI is **$2.2M (7.8%) above plan**: the revenue gain outweighs $1.3M of higher field expense.',
      'Revenue is **$3.7M (4.5%) above plan**, with Retention 40 bps ahead of plan.'
    ]).forEach(function (t, i) {
      if (!i) pubSeq.push({ section: true, pgroup: 'M', text: pubPerDefault('M'), collapsed: false, editing: false });
      pubSeq.push({ section: true, text: PUB_THEMES[i][0], editing: false });
      pubSeq.push({ note: true, src: 'ai', text: t, editing: false });
    });
    pubSeq.push({ section: true, pgroup: 'Q', text: pubPerDefault('Q'), collapsed: true, editing: false });
    pubSeq.push({ section: true, pgroup: 'Y', text: pubPerDefault('Y'), collapsed: true, editing: false });

    var pubStart = true; try { var sp = sessionStorage.getItem(PUB_KEY); if (sp !== null) pubStart = sp === '1'; } catch (e) {} // open by default on first load; after that the open / closed state is remembered page to page
    setPub(pubStart);
  })();

  // Initialize on page load
  updateRowBadges();
  window.rsUpdateBadges = updateRowBadges; // tables rebuilt by a page (e.g. Sales Analysis) call this to refresh their comment icons
})();

/* ── Polaris AI Assistant — 30 golden questions ── */
(function () {
  var BU = window.RS_PANEL_CFG.BU, BU_FULL = window.RS_PANEL_CFG.BU_FULL, NAS_TEXT = window.RS_PANEL_CFG.NAS_TEXT;
  var QUESTIONS = [
    // Revenue & Sales
    { cat: 'Revenue', q: 'What drove September revenue of $120.0M to beat plan by $4.0M?',
      a: 'September revenue reached $120.0M, exceeding plan by $4.0M (+3.4%). The two primary drivers were Retirement asset market appreciation (+$2.2M) driven by equity index gains of ~4.1% in the period, and Direct channel new sales volume (+$0.6M) from mid-market wins in the Northeast region. Participant account growth contributed the remaining +$1.2M through higher per-account fees.' },
    { cat: 'Revenue', q: 'How does September revenue compare to prior year?',
      a: 'September revenue of $120.0M is +5.3% above prior year ($114.0M). Processing revenue grew +4.8% YoY, reflecting participant base expansion and price escalators applied in Q1. Non-processing revenue grew +7.2% YoY, boosted by asset-linked fee income on elevated market valuations. The YoY improvement is broadly ahead of the +3–4% trend seen in July and August.' },
    { cat: 'Revenue', q: 'What is the YTD revenue position vs plan?',
      a: 'YTD revenue through September is $350.0M, which is +$8.0M / +2.3% above the full nine-month plan of $342.0M. The outperformance has been consistent: July was +$1.8M, August was +$2.2M, and September added +$4.0M. Asset-linked revenue is the largest single driver of cumulative upside, contributing approximately $5.1M of the $8.0M YTD beat.' },
    { cat: 'Revenue', q: 'What are the risks to revenue in Q4?',
      a: 'Three risks to Q4 revenue have been identified. First, market reversion risk: ~$2.2M of September upside is asset-valuation-linked; a 3–5% equity pullback could reverse this. Second, retention pressure: two mid-market clients (combined ARR ~$1.4M) are in re-pricing discussions. Third, implementation timing: three new sales wins expected to go live in Q4 carry a combined revenue contribution of $0.9M contingent on on-time activation.' },
    { cat: 'Revenue', q: 'Break down revenue by processing vs non-processing.',
      a: 'September processing revenue was $104.0M (+$2.8M vs plan, +$2.9M vs PY), driven by participant volume and per-account fee rates. Non-processing revenue was $16.0M (+$1.2M vs plan, +$1.1M vs PY), primarily composed of asset management fees ($9.4M), project fees ($4.2M), and other ancillary income ($2.4M). Non-processing as a share of total revenue was 13.3%, up from 12.7% in September PY.' },

    // NOI & Margin
    { cat: 'NOI & Margin', q: 'Why did NOI of $28.0M beat plan by $3.5M, and how much is timing?',
      a: 'NOI of $28.0M exceeded plan by $3.5M for three reasons: (1) Revenue upside of +$4.0M flowed through at approximately 70% contribution margin, adding ~$2.8M. (2) Delivery & Mailings expense was favorable by +$1.8M due to the One Paper Benefit mailing shift to December. (3) These gains were partially offset by field expense overruns of ($1.0M) related to travel re-investment and a technology license catch-up accrual of ($0.3M).' },
    { cat: 'NOI & Margin', q: 'What is driving the NOI margin expansion?',
      a: 'NOI margin of 23.3% is +1.8 pp above plan (21.5%) and +1.5 pp above prior year (21.8%). The expansion reflects operating leverage on a largely fixed cost base: revenue grew +3.4% vs plan while total controllable costs grew only +0.8% vs plan. The Delivery & Mailings timing benefit also contributed approximately +0.6 pp of margin benefit that is expected to reverse partially in Q4 when the deferred mailings are sent.' },
    { cat: 'NOI & Margin', q: 'How does the contribution margin compare to plan?',
      a: 'Implied contribution margin on the September revenue upside was approximately 70%, consistent with the structural margin on incremental processing revenue. This is above the average blended NOI margin of 23.3% because the incremental revenue had minimal associated variable cost. The contribution margin on non-processing revenue upside was lower at approximately 45%, reflecting asset management fee-sharing arrangements.' },

    // Retention & Client
    { cat: 'Retention', q: 'What is the retention rate and how does it compare?',
      a: 'September retention was 92.4%, which is +0.4 pp above plan (92.0%) and +0.2 pp above prior year (92.2%). Retention performance was strongest in the large-market segment (94.1%) and weakest in the micro-market segment (89.3%). The +0.4 pp favorable variance vs plan was primarily driven by lower-than-expected mid-market losses — actual mid-market losses came in at $9.8M vs a plan of $10.6M.' },
    { cat: 'Retention', q: 'Are there any client retention risks flagged for Q4?',
      a: 'The retention risk pipeline for Q4 contains 7 active accounts with a combined ARR of approximately $4.2M. Two accounts (ARR $1.4M combined) are in active re-pricing negotiations. Three accounts (ARR $1.9M) are flagged as dissatisfied following a service delivery issue in August that has since been remediated. The remaining two accounts (ARR $0.9M) are in competitive bid situations. The retention team has assigned dedicated coverage to all seven.' },
    { cat: 'Retention', q: 'How do participant account trends look?',
      a: 'Average participant accounts for September were 61,500, up +1.2% vs plan (60,760) and +3.8% vs prior year (59,240). Net participant growth was +1,840 accounts in the month. Starts of +3,200 were driven by two large mid-market wins onboarded in August. Terminations of (1,360) were below plan of (1,600), reflecting lower-than-expected mid-year plan terminations.' },

    // Sales & Pipeline
    { cat: 'Sales', q: 'How did sales perform vs plan and prior year?',
      a: 'September sales of $18.6M exceeded plan by +$0.6M (+3.3%) and were +6.3% above prior year ($17.5M). Direct channel sales were the primary driver at $14.2M (+$0.9M vs plan). Broker/advisor channel was below plan at $4.4M (−$0.3M vs plan) due to two delayed deal closings now expected to book in October. The pipeline entering October is healthy at $24.1M with 68% probability-weighted coverage of the Q4 plan.' },
    { cat: 'Sales', q: 'What is the composition of new sales starts?',
      a: 'September starts totalled $15.2M, comprised of: large-market ($6.8M, 45%), mid-market ($5.4M, 35%), and micro-market ($3.0M, 20%). Large-market starts included one national account at $2.4M. Mid-market starts were broadly distributed across 14 accounts averaging $0.4M each. The average time-to-implementation for September starts was 47 days, which is 3 days better than the Q3 average.' },
    { cat: 'Sales', q: 'What is the bad debt situation and outlook?',
      a: 'Bad debt expense for September was $0.8M, which is ($0.2M) unfavorable vs plan and represents a 25.4% increase year-over-year. The elevation is concentrated in two micro-market accounts with a combined balance of $0.6M that have been referred to the credit resolution team. The credit risk team has initiated a broader Q4 review of the micro-market portfolio. The remaining $0.2M is general portfolio ageing. No large-market or mid-market accounts have outstanding balances over 90 days.' },

    // Expense & Cost
    { cat: 'Expense', q: 'What are the key expense variances this month?',
      a: 'Total field expense was $92.0M, which is ($1.0M) unfavorable vs plan. Key variances: Delivery & Mailings was +$1.8M favorable (timing shift); T&E was ($0.9M) unfavorable (re-investment of revenue upside, executive approval in place); Technology licenses were ($0.3M) unfavorable (catch-up accrual for Q2 under-accrual); Compensation was ($1.6M) unfavorable (overtime and contractor usage to support August service issue remediation).' },
    { cat: 'Expense', q: 'When does the $2.6M Delivery & Mailings deferral land, and what is the Q4 impact?',
      a: 'The $1.8M favorable variance in Delivery & Mailings reflects two timing items: (1) $2.6M of One Paper Benefit mailings originally scheduled for September have been moved to December due to content finalisation delays. (2) This was partially offset by ($0.8M) of higher participant volume-driven mailing costs. The $2.6M deferred cost is expected to land in December and has been flagged in the Q4 forecast. Net annual impact is zero — this is a period timing item only.' },
    { cat: 'Expense', q: 'How is headcount tracking vs plan?',
      a: 'September ending FTEs were 954, which is (46) below plan of 1,000. The shortfall is split between open requisitions (31 FTEs behind hiring plan, primarily in technology and operations roles) and earlier-than-planned attrition (15 FTEs). The compensation line is ($1.6M) unfavorable despite the FTE shortfall because of elevated overtime and contractor usage to cover the service delivery gap from August. The FTE gap is expected to close to approximately (20) by year-end based on current offer pipeline.' },
    { cat: 'Expense', q: 'What is driving the T&E overrun?',
      a: 'T&E of $3.2M was ($0.9M) unfavorable vs plan. The overrun was sanctioned by the BU CFO as a deliberate re-investment of revenue upside. Approximately $0.5M relates to a September leadership off-site that was rescheduled from Q2, and $0.4M reflects increased client engagement activity tied to the retention risk accounts. The T&E run rate is expected to normalise in Q4; no structural change to the T&E budget has been requested.' },

    // KPIs & Scorecard
    { cat: 'KPIs', q: 'Summarise the September KPI scorecard.',
      a: 'September KPI summary: Revenue $120.0M (+$4.0M vs plan ✓), NOI $28.0M (+$3.5M vs plan ✓), NOI Margin 23.3% (+1.8 pp vs plan ✓), Sales $18.6M (+$0.6M vs plan ✓), Retention 92.4% (+0.4 pp vs plan ✓), Participants 61,500 (+740 vs plan ✓), FTEs 954 (−46 vs plan ✗), Bad Debt $0.8M (−$0.2M vs plan ✗). 6 of 8 primary KPIs are green. FTEs and bad debt are the two amber items.' },
    { cat: 'KPIs', q: 'How does the September scorecard compare to August?',
      a: 'Compared to August, September shows improvement in: Revenue (+$1.2M better month-over-month beat), NOI margin (+0.4 pp vs plan improvement), and Retention (+0.1 pp). The FTE gap widened by (8) FTEs month-over-month due to two additional early departures. Bad debt was flat month-over-month in dollar terms but worsened as a variance to plan as plan eased in August. Overall the scorecard improved from 5/8 green in August to 6/8 green in September.' },

    // Forecast & Outlook
    { cat: 'Forecast', q: 'What is the full-year revenue outlook?',
      a: 'Based on September actuals and current pipeline visibility, the full-year revenue outlook is approximately $468M–$472M, compared to the full-year plan of $462M. This represents +$6M–$10M of upside vs plan. The range reflects uncertainty around: Q4 asset valuations ($2–4M sensitivity), two pending large-market wins ($2.1M combined, 75% probability-weighted), and the timing of three Q4 implementations ($0.9M at risk if delayed into Q1).' },
    { cat: 'Forecast', q: 'What are the key assumptions in the Q4 forecast?',
      a: 'The Q4 forecast assumes: (1) equity markets flat to September close levels (no asset reversion), (2) retention of 91.8% — slightly below September actual due to the two at-risk accounts, (3) Delivery & Mailings catch-up of $2.6M in December as deferred from September, (4) T&E normalises to plan run rate, (5) FTE gap closes to (20) by year-end with associated compensation savings of approximately $0.8M. Net Q4 NOI is forecast at $26.5M–$27.5M.' },
    { cat: 'Forecast', q: 'Is the full-year NOI plan achievable?',
      a: 'The full-year NOI plan of $104.0M appears achievable and potentially beatable by $3M–$6M based on current trajectory. YTD NOI through September is $78.2M, requiring $25.8M in Q4 to achieve plan. The Q4 forecast of $26.5M–$27.5M places the year above plan. Risks to the downside include the Delivery & Mailings catch-up ($2.6M), market reversion ($1–2M sensitivity), and FTE gap closing costs ($0.8M). The base case is that the year finishes approximately $3–4M above plan.' },

    // Close Process
    { cat: 'Close Process', q: 'What is the close day status and any open items?',
      a: 'This is close Day 4 of the September close cycle. As of this review, 94% of journal entries are posted and approved. Open items include: (1) Asset management fee true-up pending custodian confirmation (~$0.3M, expected Day 5), (2) Two intercompany eliminations under review with Corporate Accounting (immaterial), (3) FTE count validation for two acquired entities pending HR confirmation. The estimated close completion is Day 6, one day ahead of the 7-day target.' },
    { cat: 'Close Process', q: 'Are there any material restatement or adjustment risks?',
      a: 'No material restatement risks have been identified for September. The asset management fee true-up of approximately $0.3M is within normal estimation tolerance and does not represent a prior-period error. The intercompany items under review are expected to net to zero. The controller has confirmed that no items currently in review are expected to exceed the $0.5M materiality threshold for disclosure.' },
    { cat: 'Close Process', q: 'What commentary has been approved for executive distribution?',
      a: 'As of close Day 4, two of the four AI-drafted commentary items have been reviewed and approved by the FP&A Lead: (1) Retirement Services Revenue & Market Valuation Gains — approved by Jordan Lee, (2) Delivery & Mailing Expense Timing Shift — approved by Maya Chen. Two items remain in draft: Operating Leverage & NOI Margin (pending Marcus Vance review) and Direct Channel Sales & Bad Debt (flagged for additional context on the credit review).' },

    // Benchmarks & Comparisons
    { cat: 'Benchmarks', q: 'How does RS performance compare to NAS this month?',
      a: 'RS September performance vs NAS: Revenue — RS +3.4% vs plan, NAS +2.6% vs plan (RS outperforming). NOI margin — RS 23.3%, NAS 35.6% (NAS structurally higher due to lower delivery cost base). Sales — RS +3.3% vs plan, NAS +1.8% vs plan (RS outperforming). Retention — RS 92.4%, NAS 91.6% (RS stronger). FTE gap — RS (46), NAS (12) (NAS closer to plan). Overall RS has a stronger revenue and retention result; NAS has a structurally superior margin profile.' },
    { cat: 'Benchmarks', q: 'How does September performance compare to the Q3 average?',
      a: 'September beat Q3 averages across most KPIs. Revenue beat of +$4.0M vs plan compares to a Q3 monthly average beat of +$2.7M (Jul +$1.8M, Aug +$2.2M, Sep +$4.0M) — September is the strongest month of the quarter. NOI margin of 23.3% compares to Q3 average of 22.1%. The September improvement is partly driven by the one-time Delivery & Mailings timing benefit; underlying margin improvement is estimated at approximately +0.8 pp after excluding the timing item.' },

    // Risk & Escalation
    { cat: 'Risk', q: 'What items should be escalated to the CFO?',
      a: 'Three items warrant CFO visibility for the September close: (1) Bad debt elevation — $0.8M actual vs $0.6M plan; micro-market credit review initiated but outcome uncertain. (2) FTE gap widening — (46) vs plan; contractor and OT costs are offsetting compensation savings and creating a structural cost risk in Q4. (3) Delivery & Mailings deferral — $2.6M will land in Q4; ensure Q4 forecast reflects this and it does not create a surprise. No items require immediate escalation beyond standard review cadence.' },
    { cat: 'Risk', q: 'What are the top 3 risks to the Q4 close?',
      a: 'Top 3 Q4 close risks: (1) Market reversion — asset-linked revenue has a $2–4M sensitivity to a 5% equity market move; no hedge is in place. (2) Retention — seven at-risk accounts with $4.2M ARR; two in active negotiation could resolve unfavorably before year-end. (3) Delivery & Mailings catch-up — $2.6M of deferred September cost is confirmed for December; combined with seasonally higher Q4 mailing volumes, total December mailing cost could reach $4.8M vs a plan of $2.8M.' }
  ];

  var SEED_IDX = [0, 5, 15]; /* three suggested questions: revenue, NOI, expense timing */
  if (BU === 'NAS') { QUESTIONS = NAS_TEXT.questions; SEED_IDX = [0, 1, 2]; }
  var promptsEl   = document.getElementById('ai-prompts');
  var showMoreBtn = document.getElementById('ai-show-more');
  var seedLabel   = document.getElementById('ai-seed-label');
  var convoEl     = document.getElementById('ai-convo');
  var feedEl      = document.getElementById('ai-feed');
  var freeInput   = document.getElementById('ai-free-input');
  var freeSubmit  = document.getElementById('ai-free-submit');

  var lastAskedIdx = -1;

  /* ── Prompt button builder ── */
  function makePromptBtn(item, small) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ai-prompt-btn';
    btn.textContent = item.q;
    btn.addEventListener('click',     function() { askQuestion(item.q, item.a, QUESTIONS.indexOf(item)); });
    return btn;
  }

  /* ── Seed prompts (shown before first question) ── */
  function renderSeedPrompts() {
    promptsEl.innerHTML = '';
    SEED_IDX.forEach(function(i) { promptsEl.appendChild(makePromptBtn(QUESTIONS[i], false)); });
    showMoreBtn.style.display = 'none';
  }

  /* ── Scroll feed to bottom ── */
  function scrollToBottom() {
    feedEl.scrollTop = feedEl.scrollHeight;
  }

  /* ── Paragraph helpers ── */
  function parseParagraphs(a) {
    return a
      .replace(/\((\d+)\)\s/g, '\n($1) ')
      .split(/\n+/)
      .map(function(s) { return s.trim(); })
      .filter(Boolean);
  }
  // Bold-preserving copy for the Close panel: applyBold() HTML -> text with **bold** markers (nested bold collapses to one pair)
  function boldMarks(text) {
    var depth = 0;
    return applyBold(text).replace(/<(\/?)strong>/g, function(m, close) {
      if (!close) return depth++ === 0 ? '**' : '';
      return --depth === 0 ? '**' : '';
    });
  }
  function applyBold(text) {
    text = text.replace(/([+\-]?\(?\$[\d.,]+[MmKkBb]?\)?|[+\-]?\d[\d.,]*\s?(?:%|pp))/g, '<strong>$1</strong>');
    text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    return text;
  }

  /* ── Pick 3 follow-up questions ── */
  function pickFollowUps(usedIdx) {
    var used = new Set ? new Set([usedIdx]) : { _d: [usedIdx], has: function(x) { return this._d.indexOf(x) !== -1; }, add: function(x) { this._d.push(x); } };
    var picks = [];
    var cats = [];
    QUESTIONS.forEach(function(q) { if (cats.indexOf(q.cat) === -1) cats.push(q.cat); });
    cats.forEach(function(cat) {
      if (picks.length >= 3) return;
      for (var i = 0; i < QUESTIONS.length; i++) {
        if (!used.has(i) && QUESTIONS[i].cat === cat) {
          picks.push(i); used.add(i); break;
        }
      }
    });
    for (var i = 0; i < QUESTIONS.length && picks.length < 3; i++) {
      if (!used.has(i)) { picks.push(i); used.add(i); }
    }
    return picks.slice(0, 3).map(function(i) { return QUESTIONS[i]; });
  }

  /* ── Main: ask a question ── */
  function askQuestion(q, a, qIdx, meta) {
    if (seedLabel) { seedLabel.style.display = 'none'; }
    promptsEl.style.display = 'none';
    showMoreBtn.style.display = 'none';
    lastAskedIdx = qIdx >= 0 ? qIdx : lastAskedIdx;

    // 1. User bubble
    var turn = document.createElement('div');
    turn.className = 'ai-turn';
    turn.style.cssText = 'display:flex;flex-direction:column;gap:8px;';
    var bubble = document.createElement('div');
    bubble.className = 'ai-user-bubble';
    bubble.textContent = q;
    turn.appendChild(bubble);
    convoEl.appendChild(turn);
    scrollToBottom();

    // 2. AI answer block (with thinking dots initially)
    var answerBlock = document.createElement('div');
    answerBlock.className = 'ai-answer-block ai-turn';
    var metaRow = document.createElement('div');
    metaRow.className = 'ai-answer-meta';
    metaRow.textContent = 'Polaris Assistant';
    answerBlock.appendChild(metaRow);
    var bodyEl = document.createElement('div');
    bodyEl.className = 'ai-answer-body';

    var thinking = document.createElement('div');
    thinking.className = 'ai-thinking';
    thinking.innerHTML = '<span></span><span></span><span></span>';
    bodyEl.appendChild(thinking);
    answerBlock.appendChild(bodyEl);
    convoEl.appendChild(answerBlock);
    scrollToBottom();

    // 3. After thinking, render full formatted response
    setTimeout(function() {
      bodyEl.removeChild(thinking);

      var paragraphs = parseParagraphs(a);
      paragraphs.forEach(function(text) {
        var p = document.createElement('p');
        p.innerHTML = applyBold(text);
        bodyEl.appendChild(p);
      });
      bodyEl.style.opacity = '0';
      bodyEl.style.transition = 'opacity .25s';
      requestAnimationFrame(function() { requestAnimationFrame(function() { bodyEl.style.opacity = '1'; }); });

      // Action row (v3: any insight can be added to the Row Commentary panel with an AI Insight badge)
      var actions = document.createElement('div');
      actions.className = 'ai-answer-actions';
      actions.innerHTML =
        // '<button type="button" class="rc-link btn-add-rc">Add to close</button>' +
        '<button type="button" class="rc-link btn-copy-answer">Copy</button>';
      actions.querySelector('.btn-copy-answer').addEventListener('click', function() {
        if (navigator.clipboard) navigator.clipboard.writeText(a);
        this.textContent = 'Copied ✓';
        var self = this; setTimeout(function() { self.textContent = 'Copy'; }, 2000);
      });
      // actions.querySelector('.btn-add-rc').addEventListener('click', function() {
      //   if (this.disabled || !window.pubAddNote) return;
      //   if (window.pubIsLocked && window.pubIsLocked()) { // approved close is locked
      //     var lk = this; lk.textContent = 'Close is approved and locked';
      //     setTimeout(function() { lk.textContent = 'Add to close'; }, 2500);
      //     return;
      //   }
      //   window.pubAddNote(parseParagraphs(a).map(boldMarks).join('\n'));
      //   this.textContent = 'Added to close ✓';
      //   this.disabled = true;
      // });
      answerBlock.appendChild(actions);
      scrollToBottom();
      setTimeout(function() { showFollowUps(actions); }, 300);
    }, 1200);

    function showFollowUps(actionsEl) {
      var followDiv = document.createElement('div');
      followDiv.className = 'ai-follow-ups';
      var lbl = document.createElement('div');
      lbl.className = 'ai-follow-label';
      lbl.textContent = 'You might also ask';
      followDiv.appendChild(lbl);
      var followItems = pickFollowUps(lastAskedIdx);
      followItems.forEach(function(item) {
        followDiv.appendChild(makePromptBtn(item, true));
      });
      convoEl.appendChild(followDiv);
      // Keep the answer's action row (Add to close) in view rather than scrolling past it
      var fr = feedEl.getBoundingClientRect(), ar = actionsEl.getBoundingClientRect();
      feedEl.scrollTop += Math.max(0, ar.bottom + 8 - fr.bottom);
      if (ar.top < fr.top) feedEl.scrollTop += ar.top - fr.top - 8;
    }
  }

  /* ── Free-text handler ── */
  function handleFreeQ(q) {
    q = q.trim();
    if (!q) return;
    var lower = q.toLowerCase();
    var best = null, bestScore = 0, bestIdx = -1;
    QUESTIONS.forEach(function(item, i) {
      var words = lower.split(/\s+/);
      var score = 0;
      words.forEach(function(w) { if (w.length > 3 && item.q.toLowerCase().indexOf(w) !== -1) score++; });
      if (score > bestScore) { bestScore = score; best = item; bestIdx = i; }
    });
    if (best && bestScore > 0) {
      askQuestion(best.q, best.a, bestIdx);
    } else {
      askQuestion(q, BU === 'NAS' ? 'Illustrative answer. Please choose one of the suggested questions. Figures on this page are sample data.' : 'Based on the September close data for RS, the closest available insight relates to the overall revenue outperformance of $4.0M vs plan and NOI of $28.0M (+14.3% vs plan). Retention of 92.4% is +0.4 pp above plan. For more specific analysis please select from the suggested questions.', -1);
    }
    freeInput.value = '';
  }

  freeSubmit.addEventListener('click', function() { handleFreeQ(freeInput.value); });
  freeInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleFreeQ(freeInput.value); }
  });

  // Expose askPolaris for variance explain and external callers
  window.askPolaris = function(q, a, qIdx, meta) {
    if (window.showPubPanel) window.showPubPanel(); // the assistant lives in the Close Commentary panel
    askQuestion(q, a, qIdx >= 0 ? qIdx : -1, meta);
  };

  renderSeedPrompts();
})();


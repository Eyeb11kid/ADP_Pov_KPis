/* Polaris personas — profile dropdown + commentary permission rules.
   Personas: FP&A Analyst (default) · FP&A Lead · CFO Approver · Non Financial – View Approved.
   API: PolarisPersona.get(), .set(id), .can('draft'|'edit'|'approve'|'viewDraft'). Event: 'polaris:personachange'. */
(function () {
  'use strict';
  var KEY = 'polaris.persona.v1';
  var P = [
    { id: 'analyst', label: 'FP&A Analyst', name: 'Maya Chen', ini: 'MC', desc: 'Review, draft and edit commentary. Cannot approve.', draft: 1, edit: 1, approve: 0, viewDraft: 1 },
    { id: 'lead', label: 'FP&A Lead', name: 'Jordan Lee', ini: 'JL', desc: 'Review, draft, edit and approve commentary.', draft: 1, edit: 1, approve: 1, viewDraft: 1 },
    { id: 'approver', label: 'CFO Approver', name: 'Priya Nair', ini: 'PN', desc: 'Review and approve commentary. Cannot draft or edit.', draft: 0, edit: 0, approve: 1, viewDraft: 1 },
    { id: 'viewer', label: 'Non Financial – View Approved', name: 'Alex Morgan', ini: 'AM', desc: 'View approved commentary only. Cannot draft, edit or approve.', draft: 0, edit: 0, approve: 0, viewDraft: 0 }
  ];
  function find(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return P[0]; }
  var cur = P[0];
  try { cur = find(sessionStorage.getItem(KEY)); } catch (e) {}

  var css = document.createElement('style');
  css.textContent =
    '.chrome-user{cursor:pointer;background:none;border:0;font:inherit;color:inherit;padding:0 2px;display:inline-flex;align-items:center;gap:4px}' +
    '.chrome-user .pp-caret{font-size:9px;opacity:.8}.chrome .avatar{cursor:pointer}' +
    '.pp-menu{position:fixed;z-index:10050;width:300px;background:#fff;color:#1b1f23;border:1px solid #cfd6de;border-radius:6px;box-shadow:0 8px 24px rgba(0,0,0,.2);padding:6px 0;font:13px/1.35 inherit}' +
    '.pp-menu[hidden]{display:none}.pp-hd{padding:6px 14px 8px;font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#5b6773;border-bottom:1px solid #e6eaef}' +
    '.pp-it{display:flex;gap:10px;width:100%;text-align:left;background:none;border:0;padding:9px 14px;cursor:pointer;font:inherit;color:inherit}' +
    '.pp-it:hover,.pp-it:focus{background:#eef3f9;outline:none}.pp-it[aria-checked=true]{background:#e6f0fb}' +
    '.pp-av{flex:0 0 28px;height:28px;border-radius:50%;background:#0f3f73;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center}' +
    '.pp-t{font-weight:700}.pp-d{font-size:12px;color:#5b6773}.pp-ck{margin-left:auto;color:#0f3f73;font-weight:700}' +
    /* permission rules */
    'html.pp-nodraft #pub-add-link,html.pp-nodraft #pub-add-comment,html.pp-nodraft #ai-ins-pub,html.pp-nodraft .btn-add-rc,html.pp-nodraft .pub-edit-ic,html.pp-nodraft .pub-del{display:none !important}' +
    'html.pp-noapprove #pub-approve{display:none !important}' +
    'html.pp-nodraft .sc-pop .rc-primary,html.pp-nodraft .pp-noclose{display:none !important}' +
    'html.pp-viewer .pub-tools,html.pp-viewer #pub-view{display:none !important}' +
    'html.pp-viewer #pub-panel:not(.pub-locked) #pub-list{display:none !important}' +
    'html.pp-viewer #pub-panel:not(.pub-locked) .pub-body::before,html.pp-viewer #pub-panel:not(.pub-locked) #pub-list+*::before{content:none}' +
    '.pp-empty{display:none;padding:16px;font-size:13px;color:#5b6773}html.pp-viewer #pub-panel:not(.pub-locked) .pp-empty{display:block}';
  document.head.appendChild(css);

  function apply() {
    var r = document.documentElement.classList;
    r.toggle('pp-nodraft', !cur.draft); r.toggle('pp-noapprove', !cur.approve); r.toggle('pp-viewer', !cur.viewDraft);
    var u = document.querySelector('.chrome-user'), a = document.querySelector('.chrome .avatar');
    if (u) { u.innerHTML = ''; u.appendChild(document.createTextNode(cur.label)); var c = document.createElement('span'); c.className = 'pp-caret'; c.textContent = '▾'; c.setAttribute('aria-hidden', 'true'); u.appendChild(c); }
    if (a) { a.textContent = cur.ini; a.title = cur.label; }
    var list = document.getElementById('pub-list');
    if (list && !document.getElementById('pp-empty')) {
      var e = document.createElement('p'); e.id = 'pp-empty'; e.className = 'pp-empty';
      e.textContent = 'Commentary for this close has not been approved yet. Approved commentary will appear here.';
      list.parentNode.insertBefore(e, list);
    }
    hideAddToClose();
    window.getDefaultCommenter = function () { return { name: cur.name, role: cur.label }; };
  }
  // Personas that cannot draft may still use Discussion, but never push anything into the Close Commentary panel
  var RX = /^\s*(\+\s*)?(✓\s*)?(add to close|update in close|in close)/i;
  function hideAddToClose(root) {
    var bs = (root || document).querySelectorAll('button');
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i];
      if (RX.test(b.textContent || '')) b.classList.toggle('pp-noclose', !cur.draft);
    }
  }
  var mo = new MutationObserver(function () { if (!cur.draft) { mo.disconnect(); hideAddToClose(); mo.observe(document.body, { childList: true, subtree: true, characterData: true }); } });
  function guard() {
    ['pubAddRowDraft', 'pubAddKpiDraft', 'pubAddChartDraft', 'pubAddNote'].forEach(function (n) {
      var fn = window[n];
      if (typeof fn !== 'function' || fn.__pp) return;
      var w = function () { if (!cur.draft) return null; return fn.apply(this, arguments); };
      w.__pp = 1; window[n] = w;
    });
  }
  function set(id) {
    cur = find(id);
    try { sessionStorage.setItem(KEY, cur.id); } catch (e) {}
    apply();
    document.dispatchEvent(new CustomEvent('polaris:personachange', { detail: cur }));
  }

  var menu;
  function close() { if (menu) menu.hidden = true; }
  function open(anchor) {
    if (!menu) {
      menu = document.createElement('div'); menu.className = 'pp-menu'; menu.setAttribute('role', 'menu'); menu.hidden = true;
      document.body.appendChild(menu);
    }
    menu.innerHTML = '<div class="pp-hd">Switch persona</div>';
    P.forEach(function (p) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'pp-it'; b.setAttribute('role', 'menuitemradio');
      b.setAttribute('aria-checked', p.id === cur.id ? 'true' : 'false');
      b.innerHTML = '<span class="pp-av"></span><span><div class="pp-t"></div><div class="pp-d"></div></span><span class="pp-ck"></span>';
      b.querySelector('.pp-av').textContent = p.ini; b.querySelector('.pp-t').textContent = p.label;
      b.querySelector('.pp-d').textContent = p.desc; b.querySelector('.pp-ck').textContent = p.id === cur.id ? '✓' : '';
      b.addEventListener('click', function () { set(p.id); close(); });
      menu.appendChild(b);
    });
    var r = anchor.getBoundingClientRect();
    menu.hidden = false;
    menu.style.top = (r.bottom + 6) + 'px';
    menu.style.left = Math.max(8, Math.min(window.innerWidth - 308, r.right - 300)) + 'px';
    var f = menu.querySelector('[aria-checked=true]'); if (f) f.focus();
  }
  function init() {
    apply();
    var u = document.querySelector('.chrome-user'), a = document.querySelector('.chrome .avatar');
    [u, a].forEach(function (el) {
      if (!el) return;
      el.setAttribute('role', 'button'); el.tabIndex = 0; el.setAttribute('aria-haspopup', 'menu');
      el.addEventListener('click', function (ev) { ev.stopPropagation(); if (menu && !menu.hidden) close(); else open(u || el); });
      el.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); el.click(); } });
    });
    document.addEventListener('click', function (ev) { if (menu && !menu.contains(ev.target)) close(); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') close(); });
    // block drag-reorder of commentary when the persona cannot edit
    document.addEventListener('dragstart', function (ev) { if (!cur.edit && ev.target.closest && ev.target.closest('#pub-list')) ev.preventDefault(); }, true);
    // late-built panels (close panel is injected by script): re-apply once everything has loaded
    window.addEventListener('load', function () { guard(); apply(); });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  window.PolarisPersona = { get: function () { return cur; }, set: set, list: P,
    can: function (a) { return !!cur[a]; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

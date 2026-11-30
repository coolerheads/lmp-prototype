/* Fanball LMP prototype: league settings entry points for the commissioner.
   - A gear in every league header: League Settings, Commissioner Tools, Customize League Look (members get League Rules).
   - A "Customize League" button on the Home league hero (commissioner only).
   - The League Look panel: header, badge, division banners and trophy art, with a Premium upsell on Free leagues. */
(function () {
  'use strict';
  var A = { hero: '/a/d94e1fab1d0f899e309c6dd0d9f391f0.webp', badge: '/a/el-badge.webp', badgeSm: '/a/el-badge-sm.webp',
    barb: '/a/div-barb.webp', glad: '/a/div-glad.webp', trophy: '/a/el-trophy.webp' };
  var GEAR = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>';
  var O = { who: 'commish', tier: 'premium' };
  function isComm() { return O.who !== 'member'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ---------- gear menu ----------
  var menu = null;
  function closeMenu() { if (menu) { menu.remove(); menu = null; } }
  function openMenu(btn) {
    closeMenu();
    var items = isComm()
      ? [['/settings', 'League Settings', 'Scoring, rosters, waivers, trades, schedule'],
         ['/commish', 'Commissioner Tools', 'Approvals, dues, lineup fixes'],
         ['#look', 'Customize League Look', O.tier === 'premium' ? 'Header, badge, division banners, trophy' : 'Premium: header, badge, division banners'],
         ['/settings?sec=members', 'Members & Invites', 'Owners, co-commissioners, open spots']]
      : [['/settings', 'League Rules', 'Scoring, rosters, waivers and trades (view only)'],
         ['/settings?sec=money', 'Dues & Payouts', 'LeagueSafe dues and prize structure']];
    menu = document.createElement('div'); menu.className = 'lk-menu';
    menu.innerHTML = '<div class="lk-mh">' + (isComm() ? 'Commissioner' : 'The Empire League') + '</div>' + items.map(function (i) {
      return '<a href="' + i[0] + '" class="lk-mi"' + (i[0] === '#look' ? ' data-look="1"' : '') + '><b>' + esc(i[1]) + (i[0] === '#look' && O.tier !== 'premium' ? ' <em>Premium</em>' : '') + '</b><span>' + esc(i[2]) + '</span></a>';
    }).join('');
    document.body.appendChild(menu);
    var r = btn.getBoundingClientRect();
    menu.style.top = (r.bottom + 6) + 'px'; menu.style.left = Math.max(8, Math.min(r.right - menu.offsetWidth, window.innerWidth - menu.offsetWidth - 8)) + 'px';
    var lk = menu.querySelector('[data-look]'); if (lk) lk.onclick = function (e) { e.preventDefault(); closeMenu(); openLook(); };
  }
  document.addEventListener('click', function (e) {
    var g = e.target.closest && e.target.closest('.rs-gear');
    if (g) { e.preventDefault(); e.stopPropagation(); if (menu) closeMenu(); else openMenu(g); return; }
    var h = e.target.closest && e.target.closest('.rs-lkbtn');
    if (h) { e.preventDefault(); e.stopPropagation(); openLook(); return; }
    if (menu && !menu.contains(e.target)) closeMenu();
  }, true);
  window.addEventListener('scroll', closeMenu, { passive: true });

  // ---------- League Look panel ----------
  var PIECES = [
    ['hero', 'League Header', 'Top of Home for every member. Wide, 3 : 1.', A.hero, 'wide'],
    ['badge', 'League Badge', 'Next to the league name everywhere, with a simplified shield for small sizes.', A.badge, 'sq'],
    ['div', 'Division Banners', 'Above each division in Standings. Barbarians and Gladiators.', A.barb, 'ban', A.glad],
    ['trophy', 'Championship Trophy', 'The Playoffs champion card and the Wall of Champions.', A.trophy, 'wide']
  ];
  function openLook() {
    var prem = O.tier === 'premium', w = document.createElement('div');
    w.className = 'wz lk'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'Customize League Look');
    w.innerHTML = '<div class="wz-card"><div class="wz-top"><div><small>Commissioner · The Empire League</small><b>League Look</b></div><button type="button" class="wz-x" aria-label="Close">✕</button></div>' +
      '<div class="wz-body">' +
      (prem ? '<p class="wz-sub">Your league kit shows for every member. Replace any piece, or turn one off to fall back to the standard look.</p>'
            : '<div class="lk-up"><div><b>Give the league its own look</b><span>Premium leagues get a custom header, league badge, division banners and championship trophy, made with the same guided builder as team kits. Free leagues use the standard look.</span></div><button type="button" class="wz-btn lk-try">See It in Premium</button></div>') +
      '<div class="lk-grid">' + PIECES.map(function (p) {
        var img = '<span class="lk-img ' + p[4] + '" style="background-image: url(' + p[3] + ')"></span>' + (p[5] ? '<span class="lk-img ' + p[4] + '" style="background-image: url(' + p[5] + ')"></span>' : '');
        return '<div class="lk-p' + (prem ? '' : ' off') + '"><div class="lk-pi">' + img + (prem ? '' : '<span class="lk-lock">Premium</span>') + '</div><div class="lk-pt"><b>' + esc(p[1]) + '</b><span>' + esc(p[2]) + '</span></div>' +
          (prem ? '<div class="lk-pa"><span class="lk-on">✓ In use</span><button type="button" class="wz-btn ghost lk-rep" data-p="' + p[0] + '">Replace</button></div>' : '') + '</div>';
      }).join('') + '</div>' +
      '<div class="lk-more"><a href="/settings">League Settings</a> covers rules, scoring, rosters, waivers, trades and the schedule.</div>' +
      '</div><div class="wz-foot"><span></span><button type="button" class="wz-btn lk-done">Done</button></div></div>';
    document.body.appendChild(w);
    function close() { w.remove(); }
    w.querySelector('.wz-x').onclick = close; w.querySelector('.lk-done').onclick = close;
    w.addEventListener('click', function (e) { if (e.target === w) close(); });
    var t = w.querySelector('.lk-try');
    if (t) t.onclick = function () { try { var g = JSON.parse(localStorage.getItem('lmp_global') || '{}'); g.tier = 'premium'; g.mixed = false; localStorage.setItem('lmp_global', JSON.stringify(g)); } catch (e) {} location.reload(); };
    w.querySelectorAll('.lk-rep').forEach(function (b) { b.onclick = function () { b.textContent = 'Opens the builder'; b.disabled = true; }; });
  }

  // ---------- per-render hook (called from rt.js) ----------
  window.LMPLK = {
    decorate: function (root, o) {
      O = o || O;
      var bell = root.querySelector('header button[aria-label="Notifications"]');
      if (bell && !(bell.previousElementSibling && bell.previousElementSibling.classList.contains('rs-gear'))) {
        var g = document.createElement('button'); g.type = 'button'; g.className = 'rs-gear';
        g.setAttribute('aria-label', isComm() ? 'League settings' : 'League rules'); g.title = isComm() ? 'League settings' : 'League rules';
        g.innerHTML = GEAR; bell.parentNode.insertBefore(g, bell);
      }
      var hero = root.querySelector('.rsh');
      if (hero && isComm() && !hero.querySelector('.rs-lkbtn')) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'rs-lkbtn' + (O.tier === 'premium' ? '' : ' up');
        b.innerHTML = GEAR.replace(/width="19" height="19"/, 'width="15" height="15"') + '<span>' + (O.tier === 'premium' ? 'Customize League' : 'Customize League Look') + '</span>';
        hero.appendChild(b);
      }
    }
  };
})();

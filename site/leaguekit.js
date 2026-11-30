/* Fanball LMP prototype: league settings entry points for the commissioner.
   - A gear in every league header: League Settings, Commissioner Tools, Customize League Look (members get League Rules).
   - A "Customize League" button on the Home league hero (commissioner only).
   - The League Look panel: header, badge, division banners and trophy art, with a Premium upsell on Free leagues. */
(function () {
  'use strict';
  var A = { hero: '/a/d94e1fab1d0f899e309c6dd0d9f391f0.webp', badge: '/a/el-badge.webp', badgeSm: '/a/el-badge-sm.webp',
    barb: '/a/div-barb.webp', glad: '/a/div-glad.webp', trophy: '/a/el-trophy.webp' };
  var GEAR = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>';
  var PRICE = '$15.00', TEAMS = 12, PER = '$1.25', MORE = '$2.00', MOREN = 3;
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
         ['#look', 'Customize League Look', O.tier === 'premium' ? 'Header, badge, division banners, trophy' : 'Header, badge, division banners, trophy · ' + PRICE],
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
            : '<div class="lk-up"><div><b>Give the league its own look <span class="lk-price">' + PRICE + ' one-time</span></b><span>A custom header, league badge, division banners and championship trophy, made in a few minutes with a guided builder. Pay it yourself or split it across the league’s LeagueSafe dues (' + PER + ' a team).</span></div><button type="button" class="wz-btn lk-build">Build Our League Look</button></div>') +
      '<div class="lk-grid">' + PIECES.map(function (p) {
        var img = '<span class="lk-img ' + p[4] + '" style="background-image: url(' + p[3] + ')"></span>' + (p[5] ? '<span class="lk-img ' + p[4] + '" style="background-image: url(' + p[5] + ')"></span>' : '');
        return '<div class="lk-p' + (prem ? '' : ' off') + '"><div class="lk-pi">' + img + (prem ? '' : '<span class="lk-lock">Premium</span>') + '</div><div class="lk-pt"><b>' + esc(p[1]) + '</b><span>' + esc(p[2]) + '</span></div>' +
          (prem ? '<div class="lk-pa"><span class="lk-on">✓ In use</span><button type="button" class="wz-btn ghost lk-rep" data-p="' + p[0] + '">Redo</button></div>' : '') + '</div>';
      }).join('') + '</div>' +
      (prem ? '<div class="lk-more"><button type="button" class="wz-link lk-rebuild">Start over with a new theme</button> · redos and a full rebuild are included</div>' : '') +
      '<div class="lk-more"><a href="/settings">League Settings</a> covers rules, scoring, rosters, waivers, trades and the schedule.</div>' +
      '</div><div class="wz-foot"><span></span><button type="button" class="wz-btn lk-done">Done</button></div></div>';
    document.body.appendChild(w);
    function close() { w.remove(); }
    w.querySelector('.wz-x').onclick = close; w.querySelector('.lk-done').onclick = close;
    w.addEventListener('click', function (e) { if (e.target === w) close(); });
    var bb = w.querySelector('.lk-build'); if (bb) bb.onclick = function () { close(); B.open(0); };
    var rb = w.querySelector('.lk-rebuild'); if (rb) rb.onclick = function () { close(); B.open(0, true); };
    w.querySelectorAll('.lk-rep').forEach(function (b) { b.onclick = function () { close(); B.open({ hero: 6, badge: 7, div: 8, trophy: 8 }[b.dataset.p], true); }; });
  }

  // ---------- League kit builder (mock; same flow and limits as the team kit wizard) ----------
  var THEMES = [
    ['history', 'A time in history', 'e.g. ancient Rome, Vikings, the Wild West'],
    ['place', 'Where the league started', 'e.g. a dorm, a hometown bar, a lake cabin'],
    ['screen', 'A movie or TV show', 'e.g. Gladiator, Game of Thrones, Friday Night Lights'],
    ['joke', 'An inside joke', 'the story everyone in the league knows'],
    ['prestige', 'Prestige and tradition', 'e.g. a country club, a royal court, a hall of fame'],
    ['original', 'Something original', 'an idea of your own']
  ];
  var STYLES = ['Gold and stone', 'Cinematic scene', 'Heraldic crest', 'Vintage', 'Art deco', 'Retro patch', 'Neon', 'Minimal', 'Gritty / grunge', 'Comic book', 'Watercolor', 'Woodcut / engraving', 'Stained glass', 'Graffiti / street art', 'Pixel art', 'Photo-real'];
  var COLORS = ['#C9A24A', '#8B1A1A', '#111111', '#C0C4CC', '#1F4FA8', '#0B5D3B', '#5B2A86', '#E36414', '#F2C230', '#FFFFFF'];
  var STEPS = ['League', 'Theme', 'Story', 'Divisions & Trophy', 'Style', 'Brief', 'Header', 'Badge', 'Banners & Trophy', 'Unlock'];
  var S = {
    name: 'The Empire League', short: 'EL', theme: 'history', themeWhat: 'Ancient Rome: gladiators, emperors and the Colosseum',
    story: 'Twelve friends who have played together since 2016 and treat it like a war. Every draft is a battle, every trade is a betrayal, and the champion rules the empire for a year. We want it to feel epic and a little over the top.',
    divs: ['Barbarians', 'Gladiators'], trophy: 'The Emperor’s Cup', styles: ['Gold and stone', 'Cinematic scene'], colors: ['#C9A24A', '#8B1A1A', '#111111'], bg: 'dark',
    styleNote: '', brief: null, briefEdited: false, step: 0, heroes: [], hero: null, heroRedo: 2, badges: [], badge: null, badgeRedo: 1, fb: null, fbText: '', extra: 0, busy: false, pay: 'me', paid: false, edit: false
  };
  function themeLabel() { var t = THEMES.filter(function (x) { return x[0] === S.theme; })[0]; return t ? t[1] : ''; }
  function styleLine() { return S.styles.join(', ').toLowerCase() + (S.styleNote.trim() ? ' (' + S.styleNote.trim().replace(/\.$/, '') + ')' : '') + '; colors ' + S.colors.join(', ') + '; ' + (S.bg === 'dark' ? 'dark, dramatic background' : 'bright, light background'); }
  function buildBrief() {
    var src = S.theme === 'screen' ? 'Inspired by the mood of ' + (S.themeWhat || 'a movie or show') + ': original artwork only, no actors’ likenesses, studio characters, logos or titles.' : 'Theme: ' + themeLabel().toLowerCase() + (S.themeWhat ? ' (' + S.themeWhat + ')' : '') + '.';
    return '“' + S.name + '” (' + S.short + '), a ' + TEAMS + '-team fantasy football league. ' + src + '\n\n' + S.story + '\n\nDivisions: ' + S.divs.join(' and ') + '. Championship trophy: ' + S.trophy + '.\n\nStyle: ' + styleLine() + '. No NFL logos, no real players.';
  }
  function prompts() {
    var b = (S.brief || buildBrief()).replace(/\n+/g, ' '), nm = '"' + S.name + '"', sl = 'Style: ' + styleLine() + '.';
    return [
      ['League header (3:1)', 'Wide 3:1 cinematic header for a fantasy football league called ' + nm + '.\nLeague story: ' + b + '\nCenter the league name as a bold title lockup. Fill the scene left and right with the theme. Keep the bottom 22% darker and low in detail, with no text, for buttons and stats.\n' + sl],
      ['League badge (square)', 'Using the attached header, create the league crest on its own: square, transparent background, centered, about 10% padding. Same lettering and colors; include "' + S.short + '". Must still read at 32 pixels: bold shapes, thick outlines.'],
      ['Small shield (square)', 'Simplify the attached crest for 20–28 pixel use: keep only the shield shape and the letters "' + S.short + '", flat colors, no fine detail or text beyond the letters.'],
      ['Division banner: ' + S.divs[0] + ' (5:1)', 'Wide 5:1 banner art for the "' + S.divs[0] + '" division. Put the subject in the right 45%; the left 55% is a plain dark background that fades to solid, for the division name in white. No text in the image. ' + sl],
      ['Division banner: ' + S.divs[1] + ' (5:1)', 'Same layout and style as the first banner, for the "' + S.divs[1] + '" division, with its own subject in the right 45%. No text.'],
      ['Championship trophy (16:9)', 'Wide 16:9 scene of the league’s championship trophy, "' + S.trophy + '", on a pedestal in a hall that fits the theme. Trophy in the right half; the left 45% stays dark and quiet for the champion’s name. No text. ' + sl]
    ];
  }
  function chip(label, on, attrs) { return '<button type="button" class="wz-chip' + (on ? ' on' : '') + '" ' + attrs + '>' + esc(label) + '</button>'; }
  function spinner(t) { return '<div class="wz-spin"><i></i><span>' + esc(t) + '</span><small>Mock: in the real product this calls the image service.</small></div>'; }
  function kitBox(label, inner, redo) { return '<div class="wz-k"><div class="wz-kh"><b>' + esc(label) + '</b>' + (redo ? '<button type="button" class="wz-link" data-a="redo-k">Redo</button>' : '') + '</div>' + inner + '</div>'; }
  function body() {
    var st = S.step;
    if (st === 0) return '<h3>Start with the league</h3><p class="wz-sub">The name every member sees, and the short version for small badges.</p>' +
      '<label class="wz-f"><span>League name</span><input data-k="name" value="' + esc(S.name) + '" maxlength="40"></label>' +
      '<label class="wz-f"><span>Short name <em>2–3 characters, for the badge and small spots</em></span><input data-k="short" value="' + esc(S.short) + '" maxlength="3" style="width:120px;text-transform:uppercase"></label>' +
      '<div class="wz-note">The league look is set by the commissioner and shows for all ' + TEAMS + ' members. Each team’s own kit stays theirs.</div>';
    if (st === 1) return '<h3>What’s the league’s theme?</h3><p class="wz-sub">Pick the closest one.</p>' +
      '<div class="wz-cats">' + THEMES.map(function (c) { return '<button type="button" class="wz-cat' + (S.theme === c[0] ? ' on' : '') + '" data-theme="' + c[0] + '"><b>' + esc(c[1]) + '</b><span>' + esc(c[2]) + '</span></button>'; }).join('') + '</div>' +
      '<label class="wz-f"><span>Which one, specifically?</span><input data-k="themeWhat" value="' + esc(S.themeWhat) + '"></label>';
    if (st === 2) return '<h3>Tell us about the league in up to three sentences</h3><p class="wz-sub">How it started, what it feels like, anything you want worked in.</p>' +
      '<textarea data-k="story" rows="5" maxlength="600">' + esc(S.story) + '</textarea>';
    if (st === 3) return '<h3>Name the divisions and the trophy</h3><p class="wz-sub">Each division gets its own banner in Standings. The trophy shows on the Playoffs champion card and the Wall of Champions.</p>' +
      S.divs.map(function (d, i) { return '<label class="wz-f"><span>Division ' + (i + 1) + '</span><input data-div="' + i + '" value="' + esc(d) + '" maxlength="24"></label>'; }).join('') +
      '<label class="wz-f"><span>Championship trophy</span><input data-k="trophy" value="' + esc(S.trophy) + '" maxlength="40"></label>' +
      '<div class="wz-sub" style="margin:0">' + S.divs.length + ' divisions, from League Settings.</div>';
    if (st === 4) return '<h3>Pick a style</h3><p class="wz-sub">One or two looks (or describe your own), then two or three colors.</p>' +
      '<div class="wz-chips">' + STYLES.map(function (x) { return chip(x, S.styles.indexOf(x) >= 0, 'data-style="' + esc(x) + '"'); }).join('') + '</div>' +
      '<label class="wz-f" style="margin-top:4px"><span>Or describe it in your own words <em>optional</em></span><textarea data-k="styleNote" rows="2" maxlength="300" placeholder="e.g. Like an old movie poster: hand-painted, worn edges, dramatic lighting">' + esc(S.styleNote) + '</textarea></label>' +
      '<div class="wz-lab">Colors</div><div class="wz-sw">' + COLORS.map(function (c) { return '<button type="button" class="wz-c' + (S.colors.indexOf(c) >= 0 ? ' on' : '') + '" data-color="' + c + '" style="background:' + c + '" aria-label="' + c + '"></button>'; }).join('') + '</div>' +
      '<div class="wz-lab">Background</div><div class="wz-chips">' + chip('Dark', S.bg === 'dark', 'data-bg="dark"') + chip('Light', S.bg === 'light', 'data-bg="light"') + '</div>';
    if (st === 5) { if (!S.briefEdited) S.brief = buildBrief();
      return '<h3>Here’s the brief</h3><p class="wz-sub">What the artist AI works from. Edit anything that isn’t right.</p><textarea data-k="brief" rows="9">' + esc(S.brief) + '</textarea>' +
        '<div class="wz-note">Six images come out of this: the header first, then the badge and small shield drawn from it, then the two division banners and the trophy.</div>'; }
    if (st === 6) return '<h3>Choose the header</h3><p class="wz-sub">Two takes per round. Every version stays here, so you can go back to an earlier one.</p>' +
      (S.busy ? spinner(S.heroes.length ? 'Painting two new versions…' : 'Painting two headers…') : '') +
      KR.optionsHTML(S.heroes, S.hero, 'hero', function (o) { return '<span class="wz-img v' + o.v + '" style="background-image:url(' + A.hero + ')"></span>'; }, 'h2') +
      (S.busy ? '' : KR.retryHTML({ kind: 'hero', open: S.fb === 'hero', text: S.fbText, left: S.heroRedo, more: MORE, moreN: MOREN }));
    if (st === 7) return '<h3>Your league badge</h3><p class="wz-sub">Drawn from the header. The full crest at normal sizes, a simplified shield where it’s tiny.</p>' +
      (S.busy ? spinner('Drawing the crest and the small shield…') : '') +
      KR.optionsHTML(S.badges, S.badge, 'badge', function (o) { return '<span class="lk-bd"><span class="wz-img bd v' + o.v + '" style="background-image:url(' + A.badge + ')"></span><span class="lk-sm"><span><i style="background-image:url(' + A.badgeSm + ')"></i>28 px</span><span><i class="s20" style="background-image:url(' + A.badgeSm + ')"></i>20 px</span></span></span>'; }, 'b2') +
      (S.busy ? '' : KR.retryHTML({ kind: 'badge', open: S.fb === 'badge', text: S.fbText, left: S.badgeRedo, more: MORE, moreN: MOREN }));
    if (st === 8) return '<h3>Division banners and trophy</h3><p class="wz-sub">How they’ll look in Standings and the Playoffs. Redo any piece once.</p>' +
      (S.busy ? spinner('Building division banners and the trophy hall…') : '<div class="wz-kit lk-kit">' +
        kitBox(S.divs[0] + ' banner', '<span class="lk-ban" style="background-image:url(' + A.barb + ')"><b>' + esc(S.divs[0]) + '</b></span>', 1) +
        kitBox(S.divs[1] + ' banner', '<span class="lk-ban" style="background-image:url(' + A.glad + ')"><b>' + esc(S.divs[1]) + '</b></span>', 1) +
        kitBox(S.trophy, '<span class="wz-img bk" style="background-image:url(' + A.trophy + ');background-position:right center"></span>', 1) + '</div>');
    if (st === 9) {
      if (S.edit) return '<h3>Ready to apply</h3><p class="wz-sub">Your changes replace the current league look for every member. Redos are included with your league kit.</p>' + summary() + total() + promptsBlock();
      return '<h3>Unlock the league look</h3><p class="wz-sub">One-time ' + PRICE + ' for The Empire League. You only pay now, when you apply it; closing the builder before this costs nothing.</p>' + summary() + total() +
        '<div class="wz-lab">Who pays?</div><div class="lk-payopts">' +
        '<button type="button" class="wz-opt lk-pay' + (S.pay === 'me' ? ' on' : '') + '" data-pay="me"><b>I’ll cover it</b><span>' + money(amt()) + ' to your card on file</span></button>' +
        '<button type="button" class="wz-opt lk-pay' + (S.pay === 'dues' ? ' on' : '') + '" data-pay="dues"><b>Split it in league dues</b><span>' + money(amt() / TEAMS) + ' a team, added to next season’s LeagueSafe dues</span></button></div>' + promptsBlock();
    }
    return '';
  }
  function amt() { return (S.edit ? 0 : 15) + S.extra * 2; }
  function money(n) { return '$' + n.toFixed(2); }
  function total() {
    if (!S.extra) return '';
    return '<div class="lk-tot">' + (S.edit ? '' : '<span>League look</span><b>' + PRICE + '</b>') + '<span>' + S.extra * MOREN + ' extra tries</span><b>' + money(S.extra * 2) + '</b><span>Total</span><b>' + money(amt()) + '</b></div>';
  }
  function summary() {
    return '<div class="lk-sum"><span class="wz-img" style="background-image:url(' + A.hero + ')"></span><div><b>' + esc(S.name) + '</b><span>Header · badge and small shield · ' + esc(S.divs.join(' and ')) + ' banners · ' + esc(S.trophy) + '</span></div></div>';
  }
  function promptsBlock() {
    if (!S.paid) return '<div class="wz-pro"><b>Rather make your own?</b> Get the exact prompts and layout rules, generate as many versions as you like in your own AI tool, and upload the ones you love. <button type="button" class="wz-btn ghost" data-a="paid">Show the prompts</button></div>';
    return '<div class="wz-prompts"><div class="wz-kh"><b>The prompts</b><span>Upload your own versions any time from League Look.</span></div>' + prompts().map(function (p) {
      return '<details><summary>' + esc(p[0]) + '</summary><pre>' + esc(p[1]) + '</pre><button type="button" class="wz-link" data-copy="' + esc(p[1]) + '">Copy</button></details>';
    }).join('') + '</div>';
  }
  var B = (function () {
    var el = null;
    function render() {
      var st = S.step, last = st === STEPS.length - 1;
      var canNext = !S.busy && (st !== 6 || S.hero != null) && (st !== 7 || S.badge != null) && (st !== 0 || (S.name.trim() && S.short.trim().length >= 2));
      var cta = last ? (S.edit ? (S.extra ? 'Pay ' + money(amt()) + ' & Apply' : 'Apply to the League') : (S.pay === 'dues' ? 'Add to Dues & Apply' : 'Pay ' + money(amt()) + ' & Apply')) : st === 5 ? 'Create the Header' : 'Next';
      el.innerHTML = '<div class="wz-card" role="dialog" aria-modal="true" aria-label="Build the league look">' +
        '<div class="wz-top"><div><small>Commissioner · League Look builder</small><b>' + esc(STEPS[st]) + '</b></div><button type="button" class="wz-x" data-a="close" aria-label="Close">✕</button></div>' +
        '<div class="wz-steps">' + STEPS.map(function (n, i) { return '<span class="' + (i < st ? 'done' : i === st ? 'on' : '') + '" title="' + esc(n) + '">' + (i + 1) + '</span>'; }).join('') + '</div>' +
        '<div class="wz-body">' + body() + '</div>' +
        '<div class="wz-foot">' + (st ? '<button type="button" class="wz-btn ghost" data-a="back">Back</button>' : '<span></span>') +
        '<button type="button" class="wz-btn' + (canNext ? '' : ' off') + (last && !S.edit ? ' lk-paybtn' : '') + '" data-a="' + (last ? 'done' : 'next') + '">' + cta + '</button></div></div>';
    }
    function gen(ms) { S.busy = true; render(); setTimeout(function () { S.busy = false; render(); }, ms); }
    function go(d) {
      S.step = Math.max(0, Math.min(STEPS.length - 1, S.step + d)); render();
      S.fb = null;
      if (d > 0 && S.step === 6 && !S.heroes.length) { S.hero = KR.addRound(S.heroes, 2); S.hero = null; gen(1700); }
      else if (d > 0 && S.step === 7 && !S.badges.length) { S.badge = KR.addRound(S.badges, 1); gen(1300); }
      else if (d > 0 && S.step === 8) gen(1300);
      el.querySelector('.wz-body').scrollTop = 0;
    }
    function close() { el.hidden = true; document.body.style.overflow = ''; }
    function wire() {
      el.addEventListener('input', function (e) {
        var t = e.target, k = t.dataset.k;
        if (t.dataset.div != null) { S.divs[+t.dataset.div] = t.value; S.briefEdited = false; return; }
        if (t.dataset.fb) { S.fbText = t.value; var go = el.querySelector('[data-a="fb-go"]'); if (go) go.classList.toggle('off', !t.value.trim()); return; }
        if (!k) return;
        S[k] = k === 'short' ? t.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 3) : t.value;
        if (k === 'short') t.value = S[k];
        if (k === 'brief') S.briefEdited = true; else S.briefEdited = false;
      });
      el.addEventListener('click', function (e) {
        var t = e.target.closest('button, [data-a]'); if (!t) { if (e.target === el) close(); return; }
        var d = t.dataset;
        if (d.a === 'close') return close();
        if (d.a === 'back') return go(-1);
        if (d.a === 'next') { if (!t.classList.contains('off')) go(1); return; }
        if (d.a === 'done') {
          close();
          if (!S.edit) { try { var g = JSON.parse(localStorage.getItem('lmp_global') || '{}'); g.tier = 'premium'; g.mixed = false; localStorage.setItem('lmp_global', JSON.stringify(g)); } catch (x) {} }
          flash(S.edit ? 'League look updated for every member (mock)' : (S.pay === 'dues' ? 'League look unlocked. ' + money(amt() / TEAMS) + ' a team added to next season’s dues (mock)' : 'League look unlocked for ' + money(amt()) + ' (mock)'));
          if (!S.edit) setTimeout(function () { location.reload(); }, 1200);
          return;
        }
        if (d.a === 'fb-open') { S.fb = d.kind; S.fbText = ''; render(); var ta = el.querySelector('[data-fb]'); if (ta) ta.focus(); return; }
        if (d.a === 'fb-cancel') { S.fb = null; return render(); }
        if (d.a === 'fb-go') { if (!S.fbText.trim()) return; var k = d.kind, note = S.fbText.trim(); S.fb = null;
          if (k === 'hero') { S.heroRedo--; S.hero = KR.addRound(S.heroes, 2, note); } else { S.badgeRedo--; S.badge = KR.addRound(S.badges, 1, note); }
          gen(1500); el.querySelector('.wz-body').scrollTop = 0; return; }
        if (d.a === 'more') { S.extra++; if (d.kind === 'hero') S.heroRedo += MOREN; else S.badgeRedo += MOREN; S.fb = d.kind; S.fbText = ''; return render(); }
        if (d.a === 'to-brief') { S.step = 5; S.fb = null; return render(); }
        if (d.hint) { S.fbText = (S.fbText.trim() ? S.fbText.trim().replace(/[.]?$/, '. ') : '') + d.hint + '.'; render(); var tb = el.querySelector('[data-fb]'); if (tb) { tb.focus(); tb.selectionStart = tb.value.length; } return; }
        if (d.pick) { var pp = d.pick.split(':'); S[pp[0]] = +pp[1]; return render(); }
        if (d.a === 'redo-k') { t.textContent = 'Redone'; t.disabled = true; return; }
        if (d.a === 'paid') { S.paid = true; return render(); }
        if (d.copy) { try { navigator.clipboard.writeText(d.copy); t.textContent = 'Copied'; } catch (x) {} return; }
        if (d.theme) { S.theme = d.theme; S.briefEdited = false; return render(); }
        if (d.style) { var i = S.styles.indexOf(d.style); if (i >= 0) S.styles.splice(i, 1); else if (S.styles.length < 2) S.styles.push(d.style); else { S.styles.shift(); S.styles.push(d.style); } S.briefEdited = false; return render(); }
        if (d.color) { var j = S.colors.indexOf(d.color); if (j >= 0) S.colors.splice(j, 1); else if (S.colors.length < 3) S.colors.push(d.color); S.briefEdited = false; return render(); }
        if (d.bg) { S.bg = d.bg; S.briefEdited = false; return render(); }
        if (d.pay) { S.pay = d.pay; return render(); }
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && el && !el.hidden) close(); });
    }
    return {
      open: function (step, edit) {
        if (!el) { el = document.createElement('div'); el.className = 'wz lkb nvx'; document.body.appendChild(el); wire(); }
        S.edit = !!edit; S.step = step || 0; S.heroes = []; S.badges = []; S.hero = null; S.badge = null; S.heroRedo = 2; S.badgeRedo = 1; S.fb = null; S.extra = 0; S.busy = false;
        if (S.step > 6) { KR.addRound(S.heroes, 2); S.hero = 0; }
        if (S.step === 6) KR.addRound(S.heroes, 2);
        if (S.step === 7) S.badge = KR.addRound(S.badges, 1);
        el.hidden = false; document.body.style.overflow = 'hidden'; render();
        if (S.step >= 6) gen(1300);
      }
    };
  })();
  function flash(m) { var f = document.createElement('div'); f.className = 'dc-flash'; f.textContent = m; document.body.appendChild(f); setTimeout(function () { f.remove(); }, 2800); }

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

/* Fanball LMP prototype: league settings entry points for the commissioner.
   - A gear in every league header: League Settings, Commissioner Tools, Customize League Look (members get League Rules).
   - A "Customize League" button on the Home league hero (commissioner only).
   - The League Look panel: header, badge, division banners and trophy art, with a Premium upsell on Free leagues. */
(function () {
  'use strict';
  var A = { hero: '/a/d94e1fab1d0f899e309c6dd0d9f391f0.webp', badge: '/a/el-badge.webp', badgeSm: '/a/el-badge-sm.webp',
    barb: '/a/div-barb.webp', glad: '/a/div-glad.webp', trophy: '/a/el-trophy.webp' };
  var GEAR = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>';
  var PRICE = '$15.00', TEAMS = 12, PER = '$1.25';
  var O = { who: 'commish', look: 'on' };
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
         ['#look', 'Customize League Look', O.look !== 'off' ? 'Header, badge, division banners, trophy' : 'Header, badge, division banners, trophy · ' + PRICE],
         ['/settings?sec=members', 'Members & Invites', 'Owners, co-commissioners, open spots']]
      : [['/settings', 'League Rules', 'Scoring, rosters, waivers and trades (view only)'],
         ['/settings?sec=money', 'Dues & Payouts', 'LeagueSafe dues and prize structure']];
    menu = document.createElement('div'); menu.className = 'lk-menu';
    menu.innerHTML = '<div class="lk-mh">' + (isComm() ? 'Commissioner' : 'The Empire League') + '</div>' + items.map(function (i) {
      return '<a href="' + i[0] + '" class="lk-mi"' + (i[0] === '#look' ? ' data-look="1"' : '') + '><b>' + esc(i[1]) + (i[0] === '#look' && O.look === 'off' ? ' <em>Premium</em>' : '') + '</b><span>' + esc(i[2]) + '</span></a>';
    }).join('');
    document.body.appendChild(menu);
    var r = btn.getBoundingClientRect();
    menu.style.top = (r.bottom + 6) + 'px'; menu.style.left = Math.max(8, Math.min(r.right - menu.offsetWidth, window.innerWidth - menu.offsetWidth - 8)) + 'px';
    var lk = menu.querySelector('[data-look]'); if (lk) lk.onclick = function (e) { e.preventDefault(); closeMenu(); openLook(); };
  }
  document.addEventListener('click', function (e) {
    var g = e.target.closest && e.target.closest('.rs-gear');
    if (g) { e.preventDefault(); e.stopPropagation(); if (menu) closeMenu(); else openMenu(g); return; }
    var tl = e.target.closest && e.target.closest('.rs-tlink');
    if (tl) { e.preventDefault(); e.stopPropagation(); location.href = tl.dataset.team === 'syndicate' ? '/franchise' : '/franchise?team=' + tl.dataset.team; return; }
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
    var prem = O.look !== 'off', w = document.createElement('div');
    w.className = 'wz lk'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'Customize League Look');
    w.innerHTML = '<div class="wz-card"><div class="wz-top"><div><small>Commissioner · The Empire League</small><b>League Look</b></div><button type="button" class="wz-x" aria-label="Close">✕</button></div>' +
      '<div class="wz-body">' +
      (prem ? '<p class="wz-sub">Your league kit shows for every member. Replace any piece, or turn one off to fall back to the standard look.</p>'
            : '<div class="lk-up"><div><b>Give the league its own look <span class="lk-price">' + PRICE + ' one-time</span></b><span>A custom header, league badge, division banners and championship trophy, made in a few minutes with a guided builder. Try the header free; pay only when you love it. Paid by card, separate from LeagueSafe.</span></div><button type="button" class="wz-btn lk-build">Build Our League Look</button></div>') +
      '<div class="lk-grid">' + PIECES.map(function (p) {
        var img = '<span class="lk-img ' + p[4] + '" style="background-image: url(' + p[3] + ')"></span>' + (p[5] ? '<span class="lk-img ' + p[4] + '" style="background-image: url(' + p[5] + ')"></span>' : '');
        return '<div class="lk-p' + (prem ? '' : ' off') + '"><div class="lk-pi">' + img + (prem ? '' : '<span class="lk-lock">Premium</span>') + '</div><div class="lk-pt"><b>' + esc(p[1]) + '</b><span>' + esc(p[2]) + '</span></div>' +
          (prem ? '<div class="lk-pa"><span class="lk-on">✓ In use</span><button type="button" class="wz-btn ghost lk-rep" data-p="' + p[0] + '">Redo</button></div>' : '') + '</div>';
      }).join('') + '</div>' +
      '<div class="lk-own"><div><b>Made your own?</b><span>Upload finished images from your own AI tool or designer. We check them automatically; anything flagged gets a quick human review.</span></div><button type="button" class="wz-btn ghost lk-upl">Upload Your Own</button></div>' +
      (prem ? '<div class="lk-more"><button type="button" class="wz-link lk-rebuild">Start over with a new theme</button> · redos and a full rebuild are included</div>' : '') +
      '<div class="lk-more"><a href="/settings">League Settings</a> covers rules, scoring, rosters, waivers, trades and the schedule.</div>' +
      '</div><div class="wz-foot"><span></span><button type="button" class="wz-btn lk-done">Done</button></div></div>';
    document.body.appendChild(w);
    function close() { w.remove(); }
    w.querySelector('.wz-x').onclick = close; w.querySelector('.lk-done').onclick = close;
    w.addEventListener('click', function (e) { if (e.target === w) close(); });
    var bb = w.querySelector('.lk-build'); if (bb) bb.onclick = function () { close(); B.open(0); };
    w.querySelector('.lk-upl').onclick = function () { close(); openUpload(); };
    var rb = w.querySelector('.lk-rebuild'); if (rb) rb.onclick = function () { close(); B.open(0, true); };
    w.querySelectorAll('.lk-rep').forEach(function (b) { b.onclick = function () { close(); B.open({ hero: HDR, badge: BDG, div: BAN, trophy: BAN }[b.dataset.p], true); }; });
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
  var STEPS = ['League', 'Theme', 'Story', 'Divisions & Trophy', 'Style', 'Brief', 'Header', 'Unlock', 'Badge', 'Banners & Trophy', 'Apply'];
  var HDR = 6, UNL = 7, BDG = 8, BAN = 9, FIN = 10, FREE_REDOS = 2, PAID_REDOS = 5;
  var S = {
    name: 'The Empire League', short: 'EL', theme: 'history', themeWhat: 'Ancient Rome: gladiators, emperors and the Colosseum',
    story: 'Twelve friends who have played together since 2016 and treat it like a war. Every draft is a battle, every trade is a betrayal, and the champion rules the empire for a year. We want it to feel epic and a little over the top.',
    divs: ['Barbarians', 'Gladiators'], trophy: 'The Emperor’s Cup', styles: ['Gold and stone', 'Cinematic scene'], colors: ['#C9A24A', '#8B1A1A', '#111111'], bg: 'dark',
    styleNote: '', refs: [], brief: null, briefEdited: false, step: 0, fb: null, fbText: '', exp: false, busy: false, paidNow: false, refine: false, diy: false, receipt: '', pay: 'me', paid: false, edit: false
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
  function spinner(t) { return '<div class="wz-spin"><i></i><span>' + esc(t) + '</span><small>Mock: in the real product this calls the image service (draft quality).</small></div>'; }
  // generated versions per piece; included redos per piece
  var KINDS = ['hero', 'badge', 'div0', 'div1', 'trophy'], REDOS = { hero: FREE_REDOS, badge: 1, div0: 1, div1: 1, trophy: 1 };
  function resetGen() { S.v = {}; S.sel = {}; S.left = {}; KINDS.forEach(function (k) { S.v[k] = []; S.sel[k] = null; S.left[k] = REDOS[k]; }); }
  function imgFor(k) {
    if (k === 'hero') return function (o) { return '<span class="wz-img v' + o.v + '" style="background-image:url(' + A.hero + ')"></span>'; };
    if (k === 'badge') return function (o) { return '<span class="lk-bd"><span class="wz-img bd v' + o.v + '" style="background-image:url(' + A.badge + ')"></span><span class="lk-sm"><span><i style="background-image:url(' + A.badgeSm + ')"></i>28 px</span><span><i class="s20" style="background-image:url(' + A.badgeSm + ')"></i>20 px</span></span></span>'; };
    if (k === 'trophy') return function (o) { return '<span class="wz-img bk v' + o.v + '" style="background-image:url(' + A.trophy + ');background-position:right center"></span>'; };
    var i = +k.slice(3); return function (o) { return '<span class="lk-ban v' + o.v + '" style="background-image:url(' + (i ? A.glad : A.barb) + ')"><b>' + esc(S.divs[i]) + '</b></span>'; };
  }
  function heroGate() { return KR.gateHTML({ sel: S.sel.hero, price: PRICE, what: 'the full league look', rest: 'the badge, division banners and trophy', more: PAID_REDOS, noun: 'header' }); }
  function pieceBlock(k, title, cls) {
    if (k === 'hero' && !S.paidNow && S.left.hero < 1 && S.fb !== 'hero') return KR.optionsHTML(S.v[k], S.sel[k], k, imgFor(k), cls) + heroGate();
    return (title ? '<div class="lk-ph">' + esc(title) + '</div>' : '') + KR.optionsHTML(S.v[k], S.sel[k], k, imgFor(k), cls) +
      KR.retryHTML({ kind: k === 'hero' || k === 'badge' ? k : 'piece', open: S.fb === k, text: S.fbText, left: S.left[k] }).replace(/data-kind="piece"/g, 'data-kind="' + k + '"');
  }
  function body() {
    var st = S.step;
    if (S.exp) return (S.receipt ? KR.paidBanner(S.receipt) : '') + KR.exportHTML({ n: prompts().length, file: 'empire-league-look.md', back: 'League Look', pay: S.edit || S.paidNow ? 'Your uploads go live for every member; you’ve already unlocked the league look.' : 'Pay ' + PRICE + ' (or split it in dues) and the look goes live for every member.' });
    if (st === 0) return '<h3>Start with the league</h3><p class="wz-sub">The name every member sees, and the short version for small badges.</p>' +
      '<label class="wz-f"><span>League name</span><input data-k="name" value="' + esc(S.name) + '" maxlength="40"></label>' +
      '<label class="wz-f"><span>Short name <em>2–3 characters, for the badge and small spots</em></span><input data-k="short" value="' + esc(S.short) + '" maxlength="3" style="width:120px;text-transform:uppercase"></label>' +
      '<div class="wz-note">The league look is set by the commissioner and shows for all ' + TEAMS + ' members. Each team’s own kit stays theirs.</div>';
    if (st === 1) return '<h3>What’s the league’s theme?</h3><p class="wz-sub">Pick the closest one.</p>' +
      '<div class="wz-cats">' + THEMES.map(function (c) { return '<button type="button" class="wz-cat' + (S.theme === c[0] ? ' on' : '') + '" data-theme="' + c[0] + '"><b>' + esc(c[1]) + '</b><span>' + esc(c[2]) + '</span></button>'; }).join('') + '</div>' +
      '<label class="wz-f"><span>Which one, specifically?</span><input data-k="themeWhat" value="' + esc(S.themeWhat) + '"></label>';
    if (st === 2) return '<h3>Tell us about the league in up to three sentences</h3><p class="wz-sub">How it started, what it feels like, anything you want worked in.</p>' +
      '<textarea data-k="story" rows="5" maxlength="600">' + esc(S.story) + '</textarea>' + KR.refsHTML(S.refs, 3);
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
        '<div class="wz-note">Six images come out of this: the header first, then the badge and small shield drawn from it, then the two division banners and the trophy.' + (S.refs.length ? ' Your ' + S.refs.length + ' reference image' + (S.refs.length > 1 ? 's go' : ' goes') + ' along for mood and color.' : '') + '</div>'; }
    if (st === HDR) return (S.receipt && !S.edit ? KR.paidBanner(S.receipt) : '') + '<h3>Choose the header</h3><p class="wz-sub">' + (S.edit ? 'Your league look is already unlocked, so these rounds are included: one new version per round, and every version stays here.' : S.paidNow ? 'Keep refining: one new version per round, and every version stays here.' : 'Two takes per round, plus two free rounds of changes. Nothing to pay unless you love it.') + '</p>' + KR.draftNote() +
      (S.busy ? spinner(S.v.hero.length > 2 ? 'Painting two new versions…' : 'Painting two headers…') : pieceBlock('hero', '', 'h2') + KR.exportLink(S.paidNow));
    if (st === UNL) return '<h3>' + (S.diy ? 'Unlock and finish it yourself' : S.refine ? 'Unlock and keep refining' : 'Unlock the full league look') + '</h3><p class="wz-sub">' +
      (S.diy ? 'You get the download right away: your drafts, the brief and every prompt. Upload the finished images in League Look when they’re ready.' : S.refine ? 'You get ' + PAID_REDOS + ' more header rounds right away, then the badge, division banners and trophy, all built to match.' : 'Next we build the badge, small shield, division banners and trophy to match this header, then everything renders in full resolution.') + '</p>' + summary() +
      KR.payHTML({ sel: S.pay, item: 'League Look · The Empire League', price: PRICE, due: PRICE, dueNote: '', scope: 'league', opts: [
        { id: 'me', title: 'Card on file', sub: 'Visa ending 4242 · Change', amt: PRICE, detail: 'Charged now. The receipt is emailed to you and shows in Commissioner Tools → Billing.' },
        { id: 'new', title: 'Another card', sub: 'Visa, Mastercard, Amex, Discover', amt: PRICE, detail: 'Charged now. Upgrades are paid by card, separate from LeagueSafe dues and balances.' }
      ] }) +
      '<div class="kr-incl"><b>Included</b><span>' + (S.refine ? PAID_REDOS + ' more header rounds · ' : '') + (S.diy ? 'drafts, brief and prompts download · upload your own · ' : '') + 'badge and small shield · ' + esc(S.divs.join(' and ')) + ' banners · ' + esc(S.trophy) + ' · a redo on every piece · full-resolution finals · rebuild any time</span></div>';
    if (st === BDG) return (S.receipt ? KR.paidBanner(S.receipt) : '') + '<h3>Your league badge</h3><p class="wz-sub">Drawn from the header. The full crest at normal sizes, a simplified shield where it’s tiny.</p>' + KR.draftNote() +
      (S.busy ? spinner('Drawing the crest and the small shield…') : pieceBlock('badge', '', 'b2') + KR.exportLink(S.paidNow));
    if (st === BAN) return '<h3>Division banners and trophy</h3><p class="wz-sub">How they’ll look in Standings and the Playoffs. One redo for each piece.</p>' + KR.draftNote() +
      (S.busy ? spinner('Building division banners and the trophy hall…') : '<div class="lk-pieces">' + pieceBlock('div0', S.divs[0] + ' banner', 'h1') + pieceBlock('div1', S.divs[1] + ' banner', 'h1') + pieceBlock('trophy', S.trophy, 'h1') + '</div>' + KR.exportLink(S.paidNow));
    if (st === FIN) return '<h3>' + (S.edit ? 'Ready to apply' : 'Your league look is ready') + '</h3><p class="wz-sub">' + (S.edit ? 'Your changes replace the current league look for every member.' : 'Apply it and every member sees it right away.') + ' Final images render in full resolution now.</p>' + summary() + promptsBlock();
    return '';
  }
  function summary() {
    return '<div class="lk-sum"><span class="wz-img v' + (S.v.hero[S.sel.hero] || { v: 0 }).v + '" style="background-image:url(' + A.hero + ')"></span><div><b>' + esc(S.name) + '</b><span>Header · badge and small shield · ' + esc(S.divs.join(' and ')) + ' banners · ' + esc(S.trophy) + '</span></div></div>';
  }
  function promptsBlock() {
    return '<div class="wz-pro"><b>Not quite right?</b> Download your progress and the exact prompts, finish it in your own AI tool, then upload the result from League Look. <button type="button" class="wz-btn ghost" data-a="export">Continue in Your Own AI</button></div>';
  }
  function packText() {
    var pick = function (k) { var o = S.v[k][S.sel[k]]; return o ? 'Option ' + (S.sel[k] + 1) + (o.note ? ' (after: “' + o.note + '”)' : '') : 'not chosen yet'; };
    return '# ' + S.name + ': League Look kit\n\nMade with the Fanball League Look builder. Use these prompts in ChatGPT, Gemini or any image tool, then upload the finished images in League Look → Upload Your Own.\n\n' +
      '## How to use it\n1. Start with the header prompt. Attach your favorite header version (and any reference images) and say “use this as a starting point”.\n2. Once the header is right, attach it to every other prompt so the whole kit matches.\n3. Export PNG at the sizes below. Keep text out of the banner and trophy images; Fanball adds the names.\n\n' +
      '## Your brief\n' + (S.brief || buildBrief()) + '\n\n## Favorites so far\n- Header: ' + pick('hero') + '\n- Badge: ' + pick('badge') + '\n- ' + S.divs[0] + ' banner: ' + pick('div0') + '\n- ' + S.divs[1] + ' banner: ' + pick('div1') + '\n- Trophy: ' + pick('trophy') + '\n' +
      (S.refs.length ? '- Reference images: ' + S.refs.length + ' (attach the same ones again)\n' : '') +
      '\n## Sizes\n- Header: 3000 × 1000 (3:1)\n- Badge: 1024 × 1024, transparent background\n- Small shield: 256 × 256, transparent background\n- Division banners: 2500 × 500 (5:1)\n- Trophy: 1920 × 1080 (16:9)\n\n## Prompts\n' +
      prompts().map(function (p) { return '### ' + p[0] + '\n' + p[1] + '\n'; }).join('\n') +
      '\n## Content rules\nNo NFL or team logos, no real players or celebrities, no characters from movies or TV, no profanity or crude imagery. Uploads are checked automatically, and anything flagged gets a quick human review.\n';
  }
  var B = (function () {
    var el = null;
    function render() {
      var st = S.step, last = st === STEPS.length - 1;
      var canNext = !S.busy && (st !== HDR || S.sel.hero != null) && (st !== BDG || S.sel.badge != null) && (st !== 0 || (S.name.trim() && S.short.trim().length >= 2));
      var cta = last ? 'Apply to the League' : st === 5 ? 'Create the Header' : st === UNL ? ('Pay ' + PRICE + ' & ') + (S.diy ? 'Download' : S.refine ? 'Keep Refining' : 'Continue') : st === HDR && !S.paidNow ? 'Unlock & Continue' : 'Next';
      el.innerHTML = '<div class="wz-card" role="dialog" aria-modal="true" aria-label="Build the league look">' +
        '<div class="wz-top"><div><small>Commissioner · League Look builder</small><b>' + esc(S.exp ? 'Your Own AI' : STEPS[st]) + '</b></div><button type="button" class="wz-x" data-a="close" aria-label="Close">✕</button></div>' +
        '<div class="wz-steps">' + STEPS.map(function (n, i) { return '<span class="' + (i < st ? 'done' : i === st ? 'on' : '') + '" title="' + esc(n) + '">' + (i + 1) + '</span>'; }).join('') + '</div>' +
        '<div class="wz-body">' + body() + '</div>' +
        '<div class="wz-foot">' + (S.exp ? '<button type="button" class="wz-btn ghost" data-a="exp-back">Back to the Builder</button><button type="button" class="wz-btn" data-a="close">Close for Now</button>' :
        (st ? '<button type="button" class="wz-btn ghost" data-a="back">Back</button>' : '<span></span>') +
        '<button type="button" class="wz-btn' + (canNext ? '' : ' off') + (st === UNL || (st === HDR && !S.paidNow) ? ' lk-paybtn' : '') + '" data-a="' + (last ? 'done' : st === UNL ? 'pay' : 'next') + '">' + cta + '</button>') + '</div></div>';
    }
    function gen(ms) { S.busy = true; render(); setTimeout(function () { S.busy = false; render(); }, ms); }
    function first(k, n) { if (!S.v[k].length) { var i = KR.addRound(S.v[k], n); if (k !== 'hero') S.sel[k] = i; return true; } return false; }
    function go(d) {
      S.step = Math.max(0, Math.min(STEPS.length - 1, S.step + d));
      if (S.step === UNL && S.paidNow) S.step += d;
      S.fb = null; render();
      if (d > 0 && S.step === HDR && first('hero', 2)) gen(1700);
      else if (d > 0 && S.step === BDG && first('badge', 1)) gen(1300);
      else if (d > 0 && S.step === BAN) { var a = first('div0', 1), b2 = first('div1', 1), c = first('trophy', 1); if (a || b2 || c) gen(1400); }
      el.querySelector('.wz-body').scrollTop = 0;
    }
    function pay() {
      S.paidNow = true; S.left.hero += PAID_REDOS;
      S.receipt = 'Unlocked. ' + PRICE + (S.pay === 'new' ? ' charged to your new card.' : ' charged to Visa ending 4242.');
      if (S.diy) { S.diy = false; S.step = HDR; S.exp = true; render(); el.querySelector('.wz-body').scrollTop = 0; return; }
      if (S.refine) { S.refine = false; S.step = HDR; S.fb = 'hero'; S.fbText = ''; render(); el.querySelector('.wz-body').scrollTop = 9999; var ta = el.querySelector('[data-fb]'); if (ta) ta.focus(); }
      else { S.step = UNL; go(1); }
    }
    function close() { el.hidden = true; document.body.style.overflow = ''; }
    function wire() {
      el.addEventListener('input', function (e) {
        var t = e.target, k = t.dataset.k;
        if (t.dataset.div != null) { S.divs[+t.dataset.div] = t.value; S.briefEdited = false; return; }
        if (t.dataset.fb) { S.fbText = t.value; var go2 = el.querySelector('[data-a="fb-go"]'); if (go2) go2.classList.toggle('off', !t.value.trim()); return; }
        if (!k) return;
        S[k] = k === 'short' ? t.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 3) : t.value;
        if (k === 'short') t.value = S[k];
        if (k === 'brief') S.briefEdited = true; else S.briefEdited = false;
      });
      el.addEventListener('change', function (e) { if (e.target.dataset.refs) { KR.addRefs(S.refs, e.target.files, 3); render(); } });
      el.addEventListener('paste', function (e) {
        if (S.step !== 2 || S.exp) return;
        var files = [].slice.call((e.clipboardData && e.clipboardData.files) || []);
        if (files.length) { e.preventDefault(); KR.addRefs(S.refs, files, 3); render(); }
      });
      el.addEventListener('dragover', function (e) { if (S.step === 2) e.preventDefault(); });
      el.addEventListener('drop', function (e) { if (S.step !== 2) return; e.preventDefault(); KR.addRefs(S.refs, e.dataTransfer.files, 3); render(); });
      el.addEventListener('click', function (e) {
        var t = e.target.closest('button, [data-a]'); if (!t) { if (e.target === el) close(); return; }
        var d = t.dataset;
        if (d.a === 'close') return close();
        if (d.a === 'back') return go(-1);
        if (d.a === 'next') { if (!t.classList.contains('off')) { if (S.step === HDR) { S.refine = false; S.diy = false; } go(1); } return; }
        if (d.a === 'done') {
          close();
          if (!S.edit) { try { var g = JSON.parse(localStorage.getItem('lmp_global') || '{}'); g.look = 'on'; localStorage.setItem('lmp_global', JSON.stringify(g)); } catch (x) {} }
          flash(S.edit ? 'League look updated for every member (mock)' : 'The Empire League look is live for every member (mock)');
          if (!S.edit) setTimeout(function () { location.reload(); }, 1200);
          return;
        }
        if (d.a === 'pay') return pay();
        if (d.a === 'unlock' || d.a === 'unlock-refine' || d.a === 'unlock-diy') { if (t.classList.contains('off')) return; S.refine = d.a === 'unlock-refine'; S.diy = d.a === 'unlock-diy'; S.step = UNL; S.fb = null; render(); el.querySelector('.wz-body').scrollTop = 0; return; }
        if (d.a === 'export') { S.exp = true; S.fb = null; render(); el.querySelector('.wz-body').scrollTop = 0; return; }
        if (d.a === 'exp-back') { S.exp = false; return render(); }
        if (d.a === 'exp-dl') { KR.download('empire-league-look.md', packText()); t.textContent = 'Downloaded'; return; }
        if (d.a === 'exp-copy') { try { navigator.clipboard.writeText(prompts().map(function (p) { return p[0] + '\n' + p[1]; }).join('\n\n')); t.textContent = 'Copied'; } catch (x) {} return; }
        if (d.a === 'fb-open') { S.fb = d.kind; S.fbText = ''; render(); var ta = el.querySelector('[data-fb]'); if (ta) ta.focus(); return; }
        if (d.a === 'fb-cancel') { S.fb = null; return render(); }
        if (d.a === 'fb-go') { if (!S.fbText.trim()) return; var k = d.kind, note = S.fbText.trim(); S.fb = null;
          S.left[k]--; S.sel[k] = KR.addRound(S.v[k], k === 'hero' && !S.paidNow ? 2 : 1, note);
          gen(1500); return; }
        if (d.a === 'to-brief') { S.step = 5; S.fb = null; return render(); }
        if (d.hint) { S.fbText = (S.fbText.trim() ? S.fbText.trim().replace(/[.]?$/, '. ') : '') + d.hint + '.'; render(); var tb = el.querySelector('[data-fb]'); if (tb) { tb.focus(); tb.selectionStart = tb.value.length; } return; }
        if (d.pick) { var pp = d.pick.split(':'); S.sel[pp[0]] = +pp[1]; return render(); }
        if (d.rx != null) { S.refs.splice(+d.rx, 1); return render(); }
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
        S.edit = !!edit; S.step = step || 0; S.fb = null; S.exp = false; S.busy = false; S.refine = false; S.diy = false; S.receipt = ''; S.pay = 'me'; resetGen();
        S.paidNow = S.edit; if (S.edit) S.left.hero = PAID_REDOS;
        if (S.step > HDR) { KR.addRound(S.v.hero, 2); S.sel.hero = 0; }
        if (S.step > BDG) { KR.addRound(S.v.badge, 1); S.sel.badge = 0; }
        el.hidden = false; document.body.style.overflow = 'hidden';
        if (S.step >= HDR) { S.step--; go(1); } else render();
      }
    };
  })();

  // ---------- Upload Your Own: bring finished art back, automated checks, human review for anything flagged ----------
  var SLOTS = [
    ['hero', 'League Header', '3000 × 1000 (3:1)', 'wide', true],
    ['badge', 'League Badge', '1024 × 1024, transparent', 'sq', true],
    ['shield', 'Small Shield', '256 × 256 · or we make it from the badge', 'sq', false],
    ['div0', 'Barbarians Banner', '2500 × 500 (5:1)', 'ban', true],
    ['div1', 'Gladiators Banner', '2500 × 500 (5:1)', 'ban', true],
    ['trophy', 'Championship Trophy', '1920 × 1080 (16:9)', 'wide', true]
  ];
  var CHECKS = ['Size and shape', 'Unsafe or graphic content', 'Text in the images (profanity)', 'Logos and trademarks'];
  function openUpload() {
    var U = { files: {}, agree: false, stage: 'pick', flagDemo: false, done: 0 }, prem = O.look !== 'off';
    var w = document.createElement('div'); w.className = 'wz lk lku'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'Upload your own league look');
    document.body.appendChild(w);
    function need() { return SLOTS.filter(function (x) { return x[4] && !U.files[x[0]]; }).length; }
    function render() {
      var bodyH, foot;
      if (U.stage === 'pick') {
        bodyH = '<p class="wz-sub">Upload the images you made. Replace one piece or all of them; anything you skip keeps ' + (prem ? 'what’s there now' : 'the standard look') + '.</p>' +
          '<div class="lku-grid">' + SLOTS.map(function (x) {
            var f = U.files[x[0]];
            return '<label class="lku-slot' + (f ? ' has' : '') + '"><input type="file" accept="image/png,image/jpeg,image/webp" data-slot="' + x[0] + '"><span class="lku-prev ' + x[3] + '"' + (f ? ' style="background-image:url(' + f + ')"' : '') + '>' + (f ? '' : '<em>+ Add</em>') + '</span><b>' + esc(x[1]) + (x[4] ? '' : ' <i>optional</i>') + '</b><span>' + esc(x[2]) + '</span></label>';
          }).join('') + '</div>' +
          '<label class="lku-agree"><input type="checkbox" data-agree="1"' + (U.agree ? ' checked' : '') + '> <span>I made these or have the rights to use them, and they follow the <a href="#" onclick="return false">Fanball content rules</a>: no NFL or brand logos, no real players or celebrities, no movie or TV characters, nothing crude or offensive.</span></label>' +
          '<label class="lku-demo"><input type="checkbox" data-flag="1"' + (U.flagDemo ? ' checked' : '') + '> Demo: simulate an image that gets flagged</label>';
        var n = Object.keys(U.files).length;
        foot = '<span class="lku-n">' + n + ' of ' + SLOTS.length + ' added</span><button type="button" class="wz-btn' + (n && U.agree ? '' : ' off') + '" data-a="check">Check My Images</button>';
      } else if (U.stage === 'check') {
        bodyH = '<div class="lku-chk">' + CHECKS.map(function (c, i) {
          var st = i < U.done ? 'ok' : i === U.done ? 'run' : '';
          if (U.flagDemo && i === 3 && i < U.done) st = 'flag';
          return '<div class="lku-c ' + st + '"><i></i><span>' + esc(c) + '</span></div>'; }).join('') + '</div><div class="wz-sub" style="margin-top:12px">Mock: in the real product this runs an image-safety service, reads any text in the images, and looks for logos.</div>';
        foot = '<span></span><button type="button" class="wz-btn off">Checking…</button>';
      } else {
        var flagged = U.flagDemo, names = Object.keys(U.files).map(function (k) { return SLOTS.filter(function (x) { return x[0] === k; })[0][1]; });
        bodyH = flagged
          ? '<div class="lku-res warn"><b>One image needs a quick review</b><span>Our check found what may be a logo in the <b>' + esc(names[0]) + '</b>. A person on our team will look at it, usually within a few hours. We’ll let you know either way; the rest are ready now.</span></div>'
          : '<div class="lku-res ok"><b>All set: your images passed</b><span>' + esc(names.join(', ')) + '.</span></div>';
        if (!prem) bodyH += '<div class="lk-sum2"><b>' + PRICE + ' one-time</b> to turn on the league look for every member. Paid by card at checkout.</div>';
        foot = '<button type="button" class="wz-btn ghost" data-a="again">Change Images</button><button type="button" class="wz-btn' + (prem ? '' : ' lk-paybtn') + '" data-a="apply">' + (prem ? (flagged ? 'Apply the Ones That Passed' : 'Apply to the League') : 'Pay ' + PRICE + ' & Apply') + '</button>';
      }
      w.innerHTML = '<div class="wz-card"><div class="wz-top"><div><small>Commissioner · League Look</small><b>Upload Your Own</b></div><button type="button" class="wz-x" data-a="close" aria-label="Close">✕</button></div>' +
        '<div class="wz-body">' + bodyH + '</div><div class="wz-foot">' + foot + '</div></div>';
    }
    function runChecks() { U.stage = 'check'; U.done = 0; render(); var iv = setInterval(function () { U.done++; render(); if (U.done >= CHECKS.length) { clearInterval(iv); setTimeout(function () { U.stage = 'result'; render(); }, 500); } }, 650); }
    w.addEventListener('change', function (e) {
      var t = e.target;
      if (t.dataset.slot && t.files[0]) { U.files[t.dataset.slot] = URL.createObjectURL(t.files[0]); render(); }
      if (t.dataset.agree) { U.agree = t.checked; render(); }
      if (t.dataset.flag) { U.flagDemo = t.checked; }
    });
    w.addEventListener('click', function (e) {
      if (e.target === w) return w.remove();
      var t = e.target.closest('[data-a]'); if (!t) return;
      var a = t.dataset.a;
      if (a === 'close') return w.remove();
      if (a === 'check') { if (!t.classList.contains('off')) runChecks(); return; }
      if (a === 'again') { U.stage = 'pick'; return render(); }
      if (a === 'apply') { w.remove(); flash(prem ? 'Your images are live for every member (mock)' : 'League look unlocked for ' + PRICE + ' with your own images (mock)'); return; }
    });
    render();
  }
  function flash(m) { var f = document.createElement('div'); f.className = 'dc-flash'; f.textContent = m; document.body.appendChild(f); setTimeout(function () { f.remove(); }, 2800); }

  // ---------- Fanball Pro trial chip (header) + recap popover ----------
  var RECAP = [['Optimizer', 'Set 4 lineups for you', '+11.6 pts'], ['Game Plan', '14 lineup fixes across 6 leagues', '1 tap each'], ['Trade grades', '3 offers graded before you answered', 'saved you a C\u2212 deal'], ['Waiver targets', 'Rashod Bateman, your top add', 'won at $9']];
  var pop = null;
  function closePop() { if (pop) { pop.remove(); pop = null; } }
  function openPop(btn) {
    closePop(); var st = O.pro, ending = st === 'ending';
    pop = document.createElement('div'); pop.className = 'pt-pop' + (ending ? ' end' : '');
    var head = st === 'free' ? '<b>Your Pro trial has ended</b><span>Everything still works. Pro adds the advice and the one-tap fixes back.</span>'
      : st === 'pro' ? '<b>Fanball Pro · Season</b><span>Active in all 6 of your leagues through the end of the 2026 regular season.</span>'
      : '<b>' + (ending ? 'Your Pro trial ends in 2 days' : 'You’re on a Pro trial · 11 days left') + '</b><span>Everything in Pro is on, in all 6 of your leagues. Here’s what it’s done for you so far:</span>';
    pop.innerHTML = '<div class="pt-h">' + head + '</div>' + (st === 'free' ? '' : '<div class="pt-rc">' + RECAP.map(function (r) { return '<div class="pt-r"><span class="promk">PRO</span><span class="pt-rt"><b>' + esc(r[0]) + '</b><small>' + esc(r[1]) + '</small></span><em>' + esc(r[2]) + '</em></div>'; }).join('') + '</div>') +
      (st === 'pro' ? '<a class="pt-lnk" href="/pro">Manage Pro</a>' : '<div class="pt-cta"><a class="wz-btn' + (ending || st === 'free' ? ' lk-paybtn' : '') + '" href="/pro">' + (st === 'free' ? 'Get Pro' : 'Keep Pro') + '</a><span>$7.99 a month or $29.99 a season</span></div>');
    document.body.appendChild(pop);
    var r = btn.getBoundingClientRect();
    pop.style.top = (r.bottom + 8) + 'px'; pop.style.left = Math.max(8, Math.min(r.right - pop.offsetWidth, window.innerWidth - pop.offsetWidth - 8)) + 'px';
  }
  document.addEventListener('click', function (e) {
    var c = e.target.closest && e.target.closest('.pt-chip');
    if (c) { e.preventDefault(); e.stopPropagation(); if (pop) closePop(); else openPop(c); return; }
    if (pop && !pop.contains(e.target)) closePop();
  }, true);
  window.addEventListener('scroll', closePop, { passive: true });

  // trial over: a one-time offer on the next visit (choosing free is one click and isn't asked again)
  function offerSeen() { try { return !!localStorage.getItem('lmp_pro_offer'); } catch (e) { return true; } }
  function showOffer() {
    if (document.querySelector('.po-ovl')) return;
    var ov = document.createElement('div'); ov.className = 'po-ovl';
    ov.innerHTML = '<div class="po" role="dialog" aria-label="Your Fanball Pro trial is over"><div class="po-top"><span class="promk">PRO</span><span class="po-k">YOUR TRIAL IS OVER</span></div>' +
      '<h2>Keep the edge you had for two weeks?</h2><p>Fanball still runs all 6 of your leagues for free. Here’s what Pro did while you had it:</p>' +
      '<div class="pt-rc">' + RECAP.map(function (r) { return '<div class="pt-r"><span class="promk">PRO</span><span class="pt-rt"><b>' + esc(r[0]) + '</b><small>' + esc(r[1]) + '</small></span><em>' + esc(r[2]) + '</em></div>'; }).join('') + '</div>' +
      '<div class="po-pr"><a class="po-p" href="/pro?pplan=month#plans"><b>$7.99</b><span>a month · cancel anytime</span></a><a class="po-p best" href="/pro?pplan=season#plans"><b>$29.99</b><span>a season · Team Kit included</span></a></div>' +
      '<div class="po-b"><a class="wz-btn lk-paybtn" href="/pro#plans">Keep Pro</a><button type="button" class="po-free">Continue Free</button></div>' +
      '<div class="po-fine">Paid by card at Fanball checkout, never from LeagueSafe. You can get Pro anytime from the PRO chip.</div></div>';
    document.body.appendChild(ov);
    function done() { try { localStorage.setItem('lmp_pro_offer', '1'); } catch (e) {} ov.remove(); }
    ov.querySelector('.po-free').onclick = done;
    ov.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { try { localStorage.setItem('lmp_pro_offer', '1'); } catch (e) {} }); });
    ov.addEventListener('click', function (e) { if (e.target === ov) done(); });
  }

  // Pro spots on pages that are otherwise free: labeled, partly blurred, one tap to the Pro page
  function proLocks(root) {
    var free = O.pro === 'free';
    if (location.pathname === '/playoffs') {
      root.querySelectorAll('.pfth span.r').forEach(function (h) { if (!h.querySelector('.pl-pro')) h.insertAdjacentHTML('afterbegin', '<em class="pl-pro">PRO</em>'); });
      var path = root.querySelector('aside.pfpath'), pick = null;
      root.querySelectorAll('section.ctp').forEach(function (sx) { if (!pick && sx.querySelector('.pfpk')) pick = sx; });
      [[path, 'Your path to the playoffs', 'Your odds, what clinches it and who to root for each week.'], [pick, 'Pick the winners', 'Play out the last weeks and watch the odds, seeds and bracket move.']].forEach(function (x) {
        var el = x[0]; if (!el) return;
        el.classList.toggle('pl-locked', free);
        var lk = el.querySelector(':scope > .pl-lk');
        if (free && !lk) el.insertAdjacentHTML('beforeend', '<div class="pl-lk"><span class="promk">PRO</span><b>' + x[1] + '</b><span>' + x[2] + '</span><a class="wz-btn" href="/pro">See Fanball Pro</a></div>');
        if (!free && lk) lk.remove();
      });
      root.classList.toggle('pl-free', free);
    }
  }

  // ---------- per-render hook (called from rt.js) ----------
  // team names that have a franchise page become links to it
  var TLINK = { 'Hurts Locker': 'hurts', 'By the Beard of Zeus': 'kelce', 'Threat Level Midnight': 'airplane', 'The Gridiron Syndicate': 'syndicate', 'Gridiron Syndicate': 'syndicate' };
  function linkTeams(root) {
    var here = ''; try { here = location.pathname === '/franchise' ? (new URLSearchParams(location.search).get('team') || 'syndicate') : ''; } catch (e) {}
    root.querySelectorAll('b, span, a, div, strong, h2, h3, h4, td, p, em, small').forEach(function (el) {
      if (el.children.length || el.classList.contains('rs-tlink')) return;
      var k = TLINK[(el.textContent || '').trim()]; if (!k || k === here) return;
      if (el.closest('button, input, textarea, select, .wz, .lk-menu, .dc-demobar, nav')) return;
      el.classList.add('rs-tlink'); el.setAttribute('data-team', k); el.setAttribute('title', 'Open ' + el.textContent.trim());
    });
  }
  window.LMPLK = {
    decorate: function (root, o) {
      O = o || O;
      if (O.pro === 'free' && location.pathname !== '/pro' && !offerSeen()) setTimeout(showOffer, 400);
      proLocks(root);
      linkTeams(root);
      var bell = root.querySelector('header button[aria-label="Notifications"]');
      if (bell && !(bell.previousElementSibling && bell.previousElementSibling.classList.contains('rs-gear'))) {
        var g = document.createElement('button'); g.type = 'button'; g.className = 'rs-gear';
        g.setAttribute('aria-label', isComm() ? 'League settings' : 'League rules'); g.title = isComm() ? 'League settings' : 'League rules';
        g.innerHTML = GEAR; bell.parentNode.insertBefore(g, bell);
      }
      var srch = root.querySelector('header button[aria-label="Search"]');
      if (srch && !root.querySelector('.pt-chip')) {
        var st = O.pro || 'trial', ch = document.createElement('button'); ch.type = 'button';
        ch.className = 'pt-chip ' + st;
        ch.innerHTML = st === 'pro' ? '<span class="promk">PRO</span>' : st === 'free' ? '<span class="promk">PRO</span>Get Pro' : '<span class="promk">PRO</span>' + (st === 'ending' ? '2 days left' : '11 days');
        ch.title = 'Fanball Pro'; srch.parentNode.insertBefore(ch, srch);
      }
      var hero = root.querySelector('.rsh');
      if (hero && isComm() && !hero.querySelector('.rs-lkbtn')) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'rs-lkbtn' + (O.look !== 'off' ? '' : ' up');
        b.innerHTML = GEAR.replace(/width="19" height="19"/, 'width="15" height="15"') + '<span>' + (O.look !== 'off' ? 'Customize League' : 'Customize League Look') + '</span>';
        hero.appendChild(b);
      }
    }
  };
})();

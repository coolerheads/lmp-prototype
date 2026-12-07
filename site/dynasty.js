/* Fanball LMP prototype: Dynasty Values engine.
   V = sum_{y=0..3} d^y * G * A_y * max(0, P_y - R_pos), P_y = P0 * age-curve growth to age+y.
   Inputs below are illustrative (ages, points per game, availability); the math is the production formula.
   League: The Empire League, 12 teams, superflex PPR. Lineup: QB, 2 RB, 3 WR, TE, FLEX (RB/WR/TE), SUPERFLEX (QB/RB/WR/TE). */
(function () {
  'use strict';
  var G = 17, YEARS = 4, MKT = 0.3, SCALE_EXP = 1.35;
  // [pos, name, nfl, age, ppg, avail, rookie?: [draftRound, careerGames]]
  var R = {
    syndicate: [['QB', 'Jalen Hurts', 'PHI', 28, 21.5, .92], ['RB', 'Bijan Robinson', 'ATL', 24, 20.8, .95], ['RB', 'Jahmyr Gibbs', 'DET', 24, 20.1, .94], ['WR', "Ja'Marr Chase", 'CIN', 26, 21.0, .95], ['WR', 'CeeDee Lamb', 'DAL', 27, 17.6, .93],
      ['RB', 'Jonathan Taylor', 'IND', 27, 17.9, .88], ['RB', 'Saquon Barkley', 'PHI', 29, 17.2, .88], ['WR', 'Tyreek Hill', 'MIA', 32, 12.4, .85], ['QB', 'C.J. Stroud', 'HOU', 25, 16.8, .92], ['QB', 'Dak Prescott', 'DAL', 33, 17.5, .8], ['RB', 'James Cook', 'BUF', 27, 15.9, .92],
      ['WR', 'DK Metcalf', 'SEA', 28, 13.1, .88], ['TE', 'Sam LaPorta', 'DET', 25, 10.9, .88], ['TE', 'Travis Kelce', 'KC', 37, 9.8, .9], ['WR', 'Rashod Bateman', 'BAL', 27, 11.2, .9], ['RB', 'Chase Brown', 'CIN', 26, 14.6, .92]],
    kelce: [['QB', 'Josh Allen', 'BUF', 30, 24.1, .95], ['RB', 'Christian McCaffrey', 'SF', 30, 16.5, .7], ['RB', 'Josh Jacobs', 'GB', 28, 15.8, .9], ['WR', 'Garrett Wilson', 'NYJ', 26, 14.9, .92], ['WR', 'Nico Collins', 'HOU', 27, 15.8, .85],
      ['WR', 'DeVonta Smith', 'PHI', 28, 12.8, .9], ['TE', 'George Kittle', 'SF', 33, 12.6, .82], ['RB', 'Rachaad White', 'TB', 27, 9.1, .9], ['QB', 'Jordan Love', 'GB', 28, 17.4, .88], ['WR', 'Demario Douglas', 'NE', 25, 8.0, .9],
      ['TE', 'Dallas Goedert', 'PHI', 31, 8.9, .82], ['RB', 'Isaac Guerendo', 'SF', 26, 7.5, .85], ['QB', 'Kirk Cousins', 'ATL', 38, 6.0, .8], ['WR', 'Keon Coleman', 'BUF', 23, 8.2, .88]],
    airplane: [['QB', 'Patrick Mahomes', 'KC', 31, 20.2, .95], ['RB', 'Breece Hall', 'NYJ', 25, 14.9, .9], ['RB', "D'Andre Swift", 'CHI', 27, 12.6, .9], ['WR', 'Justin Jefferson', 'MIN', 27, 18.4, .92], ['WR', 'Jaylen Waddle', 'MIA', 28, 11.6, .88],
      ['WR', 'Zay Flowers', 'BAL', 26, 13.4, .92], ['TE', 'Trey McBride', 'ARI', 27, 14.1, .92], ['WR', 'Jordan Addison', 'MIN', 24, 11.8, .9], ['QB', 'Kyler Murray', 'ARI', 29, 17.9, .85], ['QB', 'Drake Maye', 'NE', 24, 19.2, .93],
      ['RB', 'Roschon Johnson', 'CHI', 25, 6.0, .88], ['TE', 'Pat Freiermuth', 'PIT', 28, 6.5, .9], ['WR', 'Ricky Pearsall', 'SF', 26, 8.9, .85], ['RB', 'Trey Benson', 'ARI', 24, 7.1, .88]],
    jj: [['QB', 'Lamar Jackson', 'BAL', 29, 23.2, .92], ['RB', 'Alvin Kamara', 'NO', 31, 13.6, .85], ['RB', 'James Conner', 'ARI', 31, 12.1, .78], ['WR', 'Mike Evans', 'TB', 33, 12.9, .8], ['WR', 'Chris Olave', 'NO', 26, 13.0, .8],
      ['WR', 'DJ Moore', 'CHI', 29, 11.4, .92], ['TE', 'Kyle Pitts', 'ATL', 26, 9.6, .9], ['RB', 'Tony Pollard', 'TEN', 29, 11.2, .92], ['QB', 'Anthony Richardson', 'IND', 24, 12.0, .7], ['RB', 'Tyler Allgeier', 'ATL', 26, 7.9, .92],
      ['WR', 'Josh Downs', 'IND', 25, 11.0, .88], ['TE', 'Hunter Henry', 'NE', 34, 8.2, .88], ['WR', 'Jalen Coker', 'CAR', 25, 7.0, .9]],
    mustards: [['QB', 'Joe Burrow', 'CIN', 30, 22.4, .85], ['QB', 'Matthew Stafford', 'LAR', 39, 19.4, .92], ['RB', 'Derrick Henry', 'BAL', 33, 20.6, .94], ['RB', 'Chuba Hubbard', 'CAR', 27, 14.2, .92], ['RB', 'Aaron Jones', 'MIN', 32, 13.8, .85],
      ['RB', 'Joe Mixon', 'HOU', 30, 13.5, .82], ['WR', 'Amon-Ra St. Brown', 'DET', 27, 19.8, .95], ['WR', 'Davante Adams', 'LAR', 34, 16.4, .92], ['WR', 'Tee Higgins', 'CIN', 27, 14.0, .82], ['WR', 'Courtland Sutton', 'DEN', 31, 13.2, .92],
      ['TE', 'Jonnu Smith', 'PIT', 31, 9.9, .9], ['TE', 'Mike Gesicki', 'CIN', 31, 7.5, .9], ['WR', 'Cooper Kupp', 'SEA', 33, 14.6, .88], ['RB', 'Austin Ekeler', 'WAS', 31, 10.5, .85]],
    hurts: [['QB', 'Baker Mayfield', 'TB', 31, 21.0, .92], ['QB', 'Tua Tagovailoa', 'MIA', 28, 15.9, .8], ['QB', 'Bryce Young', 'CAR', 25, 15.2, .9], ['RB', "De'Von Achane", 'MIA', 25, 18.9, .88], ['RB', 'Travis Etienne', 'JAX', 27, 14.8, .9],
      ['RB', 'Zach Charbonnet', 'SEA', 25, 10.8, .9], ['RB', 'Tyjae Spears', 'TEN', 25, 8.7, .85], ['RB', 'Khalil Herbert', 'CHI', 28, 5.0, .85], ['WR', 'Rome Odunze', 'CHI', 24, 12.6, .92], ['WR', 'Jerry Jeudy', 'CLE', 27, 12.3, .92],
      ['WR', 'Stefon Diggs', 'NE', 33, 12.1, .82], ['WR', 'Jakobi Meyers', 'LV', 30, 12.0, .92], ['WR', 'Adam Thielen', 'CAR', 36, 9.0, .85], ['WR', 'Amari Cooper', 'BUF', 32, 7.2, .85], ['TE', 'Mark Andrews', 'BAL', 31, 10.4, .85], ['TE', 'Dalton Kincaid', 'BUF', 27, 10.1, .85]],
    lamb: [['QB', 'Jayden Daniels', 'WAS', 26, 23.0, .9], ['RB', 'Bucky Irving', 'TB', 24, 15.6, .9], ['RB', 'Omarion Hampton', 'LAC', 23, 14.8, .9, [1, 23]], ['WR', 'Malik Nabers', 'NYG', 23, 18.0, .85], ['WR', 'Brian Thomas Jr.', 'JAX', 24, 13.8, .92],
      ['WR', 'Ladd McConkey', 'LAC', 24, 14.4, .93], ['TE', 'Tucker Kraft', 'GB', 26, 12.0, .92], ['RB', 'Rhamondre Stevenson', 'NE', 28, 10.2, .88], ['QB', 'Caleb Williams', 'CHI', 24, 18.9, .95], ['WR', 'Jauan Jennings', 'SF', 29, 11.5, .88],
      ['RB', 'Kendre Miller', 'NO', 24, 6.0, .8], ['WR', 'Jalin Hyatt', 'NYG', 25, 3.0, .9], ['TE', 'Cole Kmet', 'CHI', 27, 6.1, .92], ['QB', 'Gardner Minshew', 'KC', 30, 6.0, .8]],
    henrys: [['QB', 'Justin Herbert', 'LAC', 28, 19.8, .92], ['RB', 'Ashton Jeanty', 'LV', 22, 17.2, .95, [1, 23]], ['RB', 'Kareem Hunt', 'KC', 31, 9.6, .9], ['WR', 'Rashee Rice', 'KC', 26, 16.2, .8], ['WR', 'Xavier Worthy', 'KC', 23, 12.8, .92],
      ['WR', 'Jameson Williams', 'DET', 25, 14.0, .9], ['TE', 'Evan Engram', 'DEN', 32, 8.6, .8], ['RB', 'Jaylen Warren', 'PIT', 28, 11.4, .92], ['QB', 'Geno Smith', 'LV', 36, 15.0, .88], ['RB', 'Bhayshul Tuten', 'JAX', 23, 9.0, .9, [4, 23]],
      ['WR', 'Quentin Johnston', 'LAC', 25, 11.0, .9], ['TE', 'Jake Ferguson', 'DAL', 27, 9.8, .9], ['RB', 'Audric Estime', 'DEN', 23, 4.5, .9]],
    chubb: [['QB', 'Trevor Lawrence', 'JAX', 27, 17.0, .85], ['RB', 'Kyren Williams', 'LAR', 26, 17.4, .92], ['RB', 'Isiah Pacheco', 'KC', 27, 11.5, .85], ['WR', 'Jaxon Smith-Njigba', 'SEA', 24, 19.4, .95], ['WR', 'Christian Watson', 'GB', 27, 10.2, .75],
      ['WR', 'Calvin Ridley', 'TEN', 32, 10.6, .88], ['TE', 'David Njoku', 'CLE', 30, 10.4, .85], ['RB', 'Nick Chubb', 'HOU', 31, 8.2, .82], ['QB', 'Daniel Jones', 'IND', 29, 16.4, .9], ['QB', 'Joe Flacco', 'CIN', 41, 13.0, .8],
      ['WR', 'Michael Pittman', 'IND', 29, 11.2, .92], ['RB', 'Blake Corum', 'LAR', 25, 7.4, .9], ['TE', 'Luke Musgrave', 'GB', 26, 4.1, .85]],
    purdy: [['QB', 'Brock Purdy', 'SF', 27, 18.4, .8], ['RB', 'David Montgomery', 'DET', 29, 13.2, .88], ['RB', 'Braelon Allen', 'NYJ', 22, 8.5, .9], ['WR', 'Drake London', 'ATL', 25, 17.0, .92], ['WR', 'Marvin Harrison Jr.', 'ARI', 24, 14.2, .92],
      ['WR', 'Joshua Palmer', 'BUF', 27, 8.6, .88], ['TE', 'Brock Bowers', 'LV', 23, 15.8, .92], ['WR', 'Mike Williams', 'PIT', 32, 8.4, .88], ['QB', 'Justin Fields', 'NYJ', 27, 17.2, .88], ['WR', 'Jayden Reed', 'GB', 26, 11.4, .9],
      ['RB', 'Zamir White', 'LV', 27, 7.4, .88], ['RB', 'Jaleel McLaughlin', 'DEN', 26, 4.6, .9], ['QB', 'Derek Carr', 'NO', 35, 5.0, .6]],
    puka: [['QB', 'Sam Darnold', 'SEA', 29, 18.6, .95], ['RB', 'Kenneth Walker III', 'SEA', 26, 14.6, .82], ['RB', 'Najee Harris', 'LAC', 28, 12.8, .92], ['WR', 'Puka Nacua', 'LAR', 25, 20.6, .9], ['WR', 'Keenan Allen', 'LAC', 34, 12.6, .88],
      ['WR', 'Terry McLaurin', 'WAS', 31, 13.6, .92], ['TE', 'T.J. Hockenson', 'MIN', 29, 10.6, .85], ['RB', 'Tyrone Tracy Jr.', 'NYG', 27, 12.0, .9], ['QB', 'Aaron Rodgers', 'PIT', 43, 15.4, .85], ['WR', 'Jalen Tolbert', 'DAL', 28, 8.6, .9],
      ['WR', 'Darius Slayton', 'NYG', 30, 7.0, .9], ['RB', 'Antonio Gibson', 'NE', 28, 6.2, .9], ['TE', 'Zach Ertz', 'WAS', 36, 8.5, .9]],
    goff: [['QB', 'Michael Penix Jr.', 'ATL', 26, 16.6, .9], ['RB', 'TreVeyon Henderson', 'NE', 24, 13.4, .92, [2, 23]], ['RB', 'RJ Harvey', 'DEN', 25, 11.0, .9, [2, 23]], ['WR', 'Tetairoa McMillan', 'CAR', 23, 14.0, .92, [1, 23]], ['WR', 'Emeka Egbuka', 'TB', 24, 14.6, .92, [1, 23]],
      ['WR', 'Travis Hunter', 'JAX', 23, 11.2, .9, [1, 23]], ['TE', 'Colston Loveland', 'CHI', 22, 9.8, .9, [1, 23]], ['QB', 'J.J. McCarthy', 'MIN', 23, 15.0, .85], ['RB', 'Will Shipley', 'PHI', 24, 6.2, .9], ['WR', 'Jermaine Burton', 'CIN', 25, 5.0, .85],
      ['TE', 'Brenton Strange', 'JAX', 25, 7.6, .9], ['TE', "Ja'Tavion Sanders", 'CAR', 23, 5.8, .9], ['RB', 'MarShawn Lloyd', 'GB', 25, 4.0, .75],
      ['QB', 'Bo Nix', 'DEN', 26, 19.6, .95], ['WR', 'Michael Wilson', 'ARI', 26, 9.4, .9], ['RB', 'Jonathon Brooks', 'CAR', 23, 8.0, .8], ['RB', 'Javonte Williams', 'DAL', 26, 13.1, .9], ['TE', 'Ben Sinnott', 'WAS', 24, 4.8, .9]]
  };
  var KEYS = ['syndicate', 'kelce', 'airplane', 'jj', 'mustards', 'hurts', 'lamb', 'henrys', 'chubb', 'purdy', 'puka', 'goff'];
  var NAMES = { syndicate: ['The Gridiron Syndicate', 'SYN'], kelce: ['By the Beard of Zeus', 'ZEU'], airplane: ['Threat Level Midnight', 'TLM'], jj: ['Kind of a Big Deal', 'KBD'], mustards: ['To Infinity & Bijan', 'BIJ'], hurts: ['Hurts Locker', 'HRT'],
    lamb: ['CMC Hammer', 'CMC'], henrys: ['Stroud 9', 'STR'], chubb: ['Feats of Strength', 'FOS'], purdy: ['Los Pollos Hermanos', 'LPH'], puka: ['Sex Panthers', 'SXP'], goff: ['You Underestimate My Bowers', 'YUB'] };
  var REC = { syndicate: '5-1', kelce: '4-2', airplane: '1-5', jj: '3-3', mustards: '5-1', hurts: '2-4', lamb: '5-1', henrys: '4-2', chubb: '3-3', purdy: '1-5', puka: '2-4', goff: '1-5' }; // through Week 6, from Standings
  // picks moved by trade: id -> current owner
  var MOVED = { '2027 R2 hurts': 'syndicate', '2028 R3 syndicate': 'kelce', '2027 R1 mustards': 'goff', '2027 R2 mustards': 'goff', '2028 R1 mustards': 'goff', '2028 R2 mustards': 'purdy', '2028 R2 lamb': 'airplane', '2027 R3 kelce': 'henrys' };
  // league-market adjustment (Fanball trades + startup ADP); 1 = market agrees with the model
  var MARKET = { 'Malik Nabers': 1.12, 'Brock Bowers': 1.1, 'Ashton Jeanty': 1.12, 'Drake Maye': 1.1, 'Travis Hunter': 1.15, 'Christian McCaffrey': 0.85, 'Aaron Rodgers': 0.6, 'Joe Flacco': 0.6, 'Geno Smith': 0.8, 'Travis Kelce': 0.8, 'Puka Nacua': 1.06, 'Jayden Daniels': 1.06 };

  // age curve: expected yearly change in production at a given age, by position (from historical year-over-year change)
  function growth(pos, age) {
    if (pos === 'RB') return age <= 22 ? .1 : age <= 23 ? .07 : age <= 24 ? .03 : age <= 25 ? 0 : age <= 26 ? -.05 : age <= 27 ? -.1 : age <= 28 ? -.15 : age <= 29 ? -.2 : -.25;
    if (pos === 'WR') return age <= 22 ? .12 : age <= 23 ? .1 : age <= 24 ? .07 : age <= 25 ? .04 : age <= 26 ? .01 : age <= 27 ? -.02 : age <= 28 ? -.05 : age <= 29 ? -.09 : age <= 30 ? -.13 : age <= 32 ? -.18 : -.24;
    if (pos === 'TE') return age <= 23 ? .12 : age <= 24 ? .09 : age <= 25 ? .07 : age <= 26 ? .03 : age <= 28 ? 0 : age <= 29 ? -.04 : age <= 30 ? -.07 : age <= 32 ? -.11 : -.18;
    if (pos === 'QB') return age <= 23 ? .09 : age <= 24 ? .07 : age <= 26 ? .04 : age <= 32 ? 0 : age <= 33 ? -.03 : age <= 34 ? -.06 : age <= 35 ? -.09 : age <= 37 ? -.13 : -.2;
    return 0;
  }
  function curveLbl(pos, age) { var g = growth(pos, age); return g >= .03 ? ['Rising', 'up'] : g > -.03 ? ['Prime', 'flat'] : g > -.12 ? ['Declining', 'dn'] : ['Steep decline', 'dn2']; }
  // rookie prior from NFL draft capital (points per game a typical pick in that round reaches)
  var CAPITAL = { 1: 13.5, 2: 10.5, 3: 8.0, 4: 6.0 };
  // starters per team at each position in a 12-team superflex PPR league with this lineup (QB, 2RB, 3WR, TE, FLEX, SF)
  var STARTERS = { QB: 1.9, RB: 2.5, WR: 3.4, TE: 1.2 };

  function players() {
    var out = [];
    KEYS.forEach(function (k) { R[k].forEach(function (r) { out.push({ pos: r[0], name: r[1], nfl: r[2], age: r[3], ppg: r[4], av: r[5], rk: r[6] || null, team: k }); }); });
    return out;
  }
  function p0(p) {
    if (!p.rk) return p.ppg;
    var w = Math.min(1, p.rk[1] / 34); // own production takes over as games accumulate
    return w * p.ppg + (1 - w) * CAPITAL[p.rk[0]];
  }
  function replacement(all) {
    var R = {};
    ['QB', 'RB', 'WR', 'TE'].forEach(function (pos) {
      var list = all.filter(function (p) { return p.pos === pos; }).map(p0).sort(function (a, b) { return b - a; });
      var n = Math.round(STARTERS[pos] * 12 * 1.15); // a little deeper than the starters: waivers and taxi squads hold playable depth
      R[pos] = list[Math.min(n, list.length - 1)] || 0;
    });
    return R;
  }
  // smooth max(0, x): a backup just under replacement keeps a little value (injury cover, upside)
  function soft(x) { var k = 1.2; return x > 8 ? x : k * Math.log(1 + Math.exp(x / k)); }
  function pickSlotValue(round, slot) { // share of the top player's value a pick in this slot is worth at draft time
    var top = { 1: .55, 2: .17, 3: .07, 4: .025 }[round], bot = { 1: .2, 2: .09, 3: .035, 4: .012 }[round];
    return top + (bot - top) * (slot - 1) / 11;
  }

  function compute(opts) {
    opts = opts || {};
    var d = opts.d == null ? .75 : opts.d;
    var all = players(), Rp = replacement(all);
    // optional trade: move assets between teams
    var moves = opts.moves || {};
    all.forEach(function (p) { if (moves[p.name]) p.team = moves[p.name]; });
    all.forEach(function (p) {
      var base = p0(p), age = p.age, y = [], ppgY = [], f = 1;
      for (var i = 0; i < YEARS; i++) {
        if (i > 0) f *= 1 + growth(p.pos, age + i - 1);
        var a = p.av * (i === 0 ? 1 : Math.max(.6, 1 - .015 * i * (age > 29 ? 2 : 1)));
        ppgY.push(base * f);
        y.push(Math.pow(d, i) * G * a * soft(base * f - Rp[p.pos]));
      }
      p.yr = y; p.ppgY = ppgY; p.raw = y.reduce(function (s, v) { return s + v; }, 0);
      p.share0 = p.raw ? y[0] / p.raw : 1;
    });
    var maxModel = Math.max.apply(null, all.map(function (p) { return p.raw; })) || 1;
    all.forEach(function (p) { var m = MARKET[p.name] || 1; p.mix = p.raw * (1 - MKT) + p.raw * m * MKT; });
    var maxRaw = Math.max.apply(null, all.map(function (p) { return p.mix; })) || 1;
    function disp(raw) { return Math.round(10000 * Math.pow(Math.max(0, raw) / maxRaw, SCALE_EXP)); }
    all.forEach(function (p) { p.v = disp(p.mix); p.curve = curveLbl(p.pos, p.age); });
    // teams
    var T = {};
    KEYS.forEach(function (k) { T[k] = { key: k, name: NAMES[k][0], abbr: NAMES[k][1], rec: REC[k], players: all.filter(function (p) { return p.team === k; }).sort(function (a, b) { return b.v - a.v; }), picks: [] }; });
    function lineup(list) { // best this-season lineup: QB, 2 RB, 3 WR, TE, FLEX, SF by year-0 value
      var used = {}, by = function (pos) { return list.filter(function (p) { return !used[p.name] && pos.indexOf(p.pos) > -1; }).sort(function (a, b) { return b.yr[0] - a.yr[0]; }); };
      var st = [];
      [['QB'], ['RB'], ['RB'], ['WR'], ['WR'], ['WR'], ['TE'], ['RB', 'WR', 'TE'], ['QB', 'RB', 'WR', 'TE']].forEach(function (slot) { var c = by(slot)[0]; if (c) { used[c.name] = 1; st.push(c); } });
      return st;
    }
    KEYS.forEach(function (k) {
      var t = T[k], st = lineup(t.players), sn = {};
      st.forEach(function (p) { sn[p.name] = 1; p.starter = true; });
      t.now = Math.round(st.reduce(function (s, p) { return s + p.v * p.share0; }, 0));
      var bench = t.players.filter(function (p) { return !sn[p.name]; }), fut = 0;
      t.players.forEach(function (p) { if (sn[p.name]) fut += p.v * (1 - p.share0); });
      bench.forEach(function (p, i) { p.starter = false; p.bw = Math.pow(.85, i + 1); fut += p.v * (1 - p.share0) * p.bw; });
      t.futPlayers = Math.round(fut);
    });
    // projected 2027 draft order: lowest win-now value picks first
    // projected finish = wins so far + expected wins over the last 7 weeks from win-now strength
    var nMin = Math.min.apply(null, KEYS.map(function (k) { return T[k].now; })), nMax = Math.max.apply(null, KEYS.map(function (k) { return T[k].now; }));
    KEYS.forEach(function (k) { var t = T[k]; t.projW = +t.rec.split('-')[0] + 8 * (.25 + .5 * (t.now - nMin) / ((nMax - nMin) || 1)); });
    var order = KEYS.slice().sort(function (a, b) { return T[a].projW - T[b].projW; });
    var slotOf = {}; order.forEach(function (k, i) { slotOf[k] = i + 1; });
    KEYS.forEach(function (o) { [2027, 2028].forEach(function (yr) { for (var r = 1; r <= 4; r++) {
      var id = yr + ' R' + r + ' ' + o, own = moves[id] || MOVED[id] || o;
      var slot = yr === 2027 ? slotOf[o] : 6.5, rawP = pickSlotValue(r, slot) * maxModel * Math.pow(d, yr === 2027 ? 1 : 2);
      var lbl = yr === 2027 ? yr + ' ' + r + '.' + (slot < 10 ? '0' : '') + slot : yr + ' Round ' + r;
      T[own].picks.push({ id: id, yr: yr, r: r, orig: o, slot: slot, name: yr + ' ' + ['', '1st', '2nd', '3rd', '4th'][r] + (o !== own ? ' (' + NAMES[o][1] + ')' : ''), proj: yr === 2027 ? 'Projects ' + lbl.split(' ')[1] : 'Avg slot', v: disp(rawP) });
    } }); });
    KEYS.forEach(function (k) {
      var t = T[k]; t.picks.sort(function (a, b) { return b.v - a.v; });
      t.pickV = t.picks.reduce(function (s, p) { return s + p.v; }, 0);
      t.future = t.futPlayers + t.pickV; t.total = t.now + t.future;
    });
    var ranked = KEYS.slice().sort(function (a, b) { return T[b].total - T[a].total; });
    ranked.forEach(function (k, i) { T[k].rank = i + 1; });
    var med = function (f) { var v = KEYS.map(function (k) { return T[k][f]; }).sort(function (a, b) { return a - b; }); return (v[5] + v[6]) / 2; };
    var mNow = med('now'), mFut = med('future');
    KEYS.forEach(function (k) { var t = T[k], hn = t.now >= mNow, hf = t.future >= mFut;
      t.quad = hn && hf ? ['Contender', 'q-con'] : hn ? ['Win now', 'q-now'] : hf ? ['Rebuilding', 'q-reb'] : ['Retool', 'q-ret']; });
    // position grades: league rank of each group's value (QB top 2, RB top 3, WR top 4, TE top 1)
    var NG = { QB: 2, RB: 3, WR: 4, TE: 1 };
    Object.keys(NG).forEach(function (pos) {
      var gv = {}; KEYS.forEach(function (k) { gv[k] = T[k].players.filter(function (p) { return p.pos === pos; }).slice(0, NG[pos]).reduce(function (s, p) { return s + p.v; }, 0); });
      KEYS.slice().sort(function (a, b) { return gv[b] - gv[a]; }).forEach(function (k, i) { T[k].grades = T[k].grades || {}; T[k].grades[pos] = { rk: i + 1, g: i < 2 ? 'A' : i < 5 ? 'B' : i < 8 ? 'C' : i < 10 ? 'D' : 'F' }; });
    });
    return { d: d, teams: T, keys: KEYS, ranked: ranked, repl: Rp, medNow: mNow, medFut: mFut, players: all };
  }
  // weekly team value, Weeks 1-7 (illustrative history; Week 7 = today's value). Trades mark the week value moved.
  var EVENTS = { mustards: [4, 'Sent 2027 and 2028 1sts to YUB for Derrick Henry and Davante Adams'], goff: [4, 'Got BIJ’s 2027 and 2028 1sts'], syndicate: [5, 'Got HRT’s 2027 2nd'], hurts: [5, 'Sent 2027 2nd to SYN'], airplane: [3, 'Got CMC’s 2028 2nd'] };
  var DRIFT = { syndicate: -.05, kelce: .07, airplane: .1, jj: .09, mustards: .1, hurts: .08, lamb: -.08, henrys: -.04, chubb: .01, purdy: .03, puka: .02, goff: -.12 };
  function history(res) {
    var H = {};
    res.keys.forEach(function (k, ki) {
      var now = res.teams[k].total, ev = EVENTS[k], s = [];
      for (var w = 1; w <= 7; w++) {
        var back = (7 - w) / 6, noise = Math.sin(ki * 3.1 + w * 1.7) * .012;
        var v = now * (1 + DRIFT[k] * back + noise * (w < 7 ? 1 : 0));
        if (ev && w < ev[0]) v *= (k === 'goff' || k === 'syndicate' || k === 'airplane') ? .93 : 1.06;
        s.push(Math.round(v));
      }
      H[k] = { s: s, ev: ev || null };
    });
    return H;
  }
  function trend(h) { var s = h.s, ch = (s[6] - s[3]) / s[3]; return ch > .03 ? ['up', 'Rising', '+' + (ch * 100).toFixed(1) + '% over 3 weeks'] : ch < -.03 ? ['dn', 'Falling', (ch * 100).toFixed(1) + '% over 3 weeks'] : ['fl', 'Steady', (ch >= 0 ? '+' : '') + (ch * 100).toFixed(1) + '% over 3 weeks']; }
  // a team's roster for other pages: [pos, name, nfl], QB-RB-WR-TE, best first
  function roster(k) { var O = { QB: 0, RB: 1, WR: 2, TE: 3 }; return R[k].slice().sort(function (a, b) { return (O[a[0]] - O[b[0]]) || (b[4] - a[4]); }).map(function (r) { return [r[0], r[1], r[2]]; }); }
  window.LMPDV = { trend: trend, roster: roster, rec: REC, moved: MOVED, compute: compute, history: history, keys: KEYS, names: NAMES, growth: growth };
})();

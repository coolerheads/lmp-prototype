/* Fanball LMP prototype: shared pieces for the image builders (team kit wizard and League Look builder).
   Every generation round is kept, so an earlier option can still be picked; a redo asks what to change;
   when the included tries run out there are clear next steps instead of a dead end. */
(function () {
  'use strict';
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var HINTS = {
    hero: ['Darker and moodier', 'Brighter, more color', 'Less busy', 'Make the name bigger', 'Different colors', 'More of the theme', 'Less cartoonish', 'More fun'],
    badge: ['Simpler shape', 'Bolder letters', 'Different colors', 'More like the header', 'Less detail', 'Add a border']
  };
  // Mock: each new version gets a different look by cycling filter variants.
  function addRound(list, n, note, src) {
    var r = list.length ? list[list.length - 1].round + 1 : 1, base = list.length;
    for (var i = 0; i < n; i++) list.push({ round: r, v: (base + i) % 6, note: note || '', src: src ? src(base + i) : null });
    return list.length - n; // index of the first new option
  }
  function optionsHTML(list, sel, kind, img, cls) {
    if (!list.length) return '';
    var rounds = {}, order = [];
    list.forEach(function (o, i) { if (!rounds[o.round]) { rounds[o.round] = []; order.push(o.round); } rounds[o.round].push(i); });
    return order.reverse().map(function (r, k) {
      var first = list[rounds[r][0]];
      var lab = r === 1 ? 'Round 1 · from your brief' : 'Round ' + r + (first.note ? ' · “' + esc(first.note.length > 90 ? first.note.slice(0, 88) + '…' : first.note) + '”' : '');
      return '<div class="kr-round' + (k ? ' old' : '') + '"><div class="kr-lab">' + lab + (k === 0 && order.length > 1 ? '<em>Newest</em>' : '') + '</div><div class="wz-opts ' + cls + '">' +
        rounds[r].map(function (i, j) { return '<button type="button" class="wz-opt' + (sel === i ? ' on' : '') + '" data-pick="' + kind + ':' + i + '">' + img(list[i], i) + '<span>' + (sel === i ? '✓ ' : '') + 'Option ' + (i + 1) + '</span></button>'; }).join('') +
        '</div></div>';
    }).join('');
  }
  function retryHTML(o) {
    // o: { kind, open, text, left, more: 'price', moreN, noun }
    if (o.open) return '<div class="kr-fb"><b>What should change?</b><span>Two or three sentences. Be specific: what to keep, what to lose, what to add.</span>' +
      '<textarea data-fb="' + o.kind + '" rows="3" maxlength="400" placeholder="e.g. Keep the colosseum, but make it night with torches. The name should be bigger and less ornate.">' + esc(o.text) + '</textarea>' +
      '<div class="wz-chips">' + HINTS[o.kind].map(function (h) { return '<button type="button" class="wz-chip" data-hint="' + esc(h) + '">+ ' + esc(h) + '</button>'; }).join('') + '</div>' +
      '<div class="kr-fbb"><button type="button" class="wz-btn ghost" data-a="fb-cancel">Cancel</button><button type="button" class="wz-btn' + (o.text.trim() ? '' : ' off') + '" data-a="fb-go" data-kind="' + o.kind + '">Make New Versions</button></div>' +
      '<div class="kr-left">' + o.left + ' tr' + (o.left === 1 ? 'y' : 'ies') + ' left. Earlier versions stay here, so you can always go back to one.</div></div>';
    if (o.left > 0) return '<button type="button" class="wz-link" data-a="fb-open" data-kind="' + o.kind + '">None of these: tell us what to change (' + o.left + ' tr' + (o.left === 1 ? 'y' : 'ies') + ' left)</button>';
    return '<div class="kr-out"><b>That’s all the included tries.</b><span>You can still pick any version above. If none of them is right:</span><div class="kr-outb">' +
      '<button type="button" class="wz-btn ghost" data-a="more" data-kind="' + o.kind + '">' + o.moreN + ' More Tries · ' + o.more + '</button>' +
      '<button type="button" class="wz-btn ghost" data-a="to-brief">Change the Brief</button></div>' +
      '<span class="kr-fine">More tries are added at checkout and you only pay if you apply the kit. You can also get the prompts on the last step and make your own.</span></div>';
  }
  window.KR = { esc: esc, addRound: addRound, optionsHTML: optionsHTML, retryHTML: retryHTML };
})();

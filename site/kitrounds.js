/* Fanball LMP prototype: shared pieces for the image builders (team kit wizard and League Look builder).
   Every generation round is kept, so an earlier option can still be picked; a redo asks what to change;
   when the included tries run out there are clear next steps instead of a dead end. */
(function () {
  'use strict';
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var HINTS = {
    hero: ['Darker and moodier', 'Brighter, more color', 'Less busy', 'Make the name bigger', 'Different colors', 'More of the theme', 'Less cartoonish', 'More fun'],
    badge: ['Simpler shape', 'Bolder letters', 'Different colors', 'More like the header', 'Less detail', 'Add a border'],
    piece: ['Darker', 'Brighter', 'Less busy', 'Different subject', 'Closer to the header', 'More of the theme']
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
    return '<div class="kr-out"><b>That’s all the included tries.</b><span>You can still pick any version above. If none of them is right, keep going in your own AI tool, then upload the result.</span><div class="kr-outb">' +
      '<button type="button" class="wz-btn" data-a="export">Continue in Your Own AI</button>' +
      '<button type="button" class="wz-btn ghost" data-a="to-brief">Change the Brief</button></div></div>';
  }
  function exportLink(paid) {
    if (!paid) return '';
    return '<div class="kr-exp">Want to keep tweaking on your own? <button type="button" class="wz-link" data-a="export">Download your progress and prompts</button> to use with your own AI, then upload what you make.</div>';
  }
  function draftNote() { return '<div class="kr-draft">Draft previews. Your final kit renders in full resolution when you apply it.</div>'; }
  function download(name, text) {
    try { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/markdown' })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); } catch (e) {}
  }
  // Export panel shown inside a builder: what's in the pack, download + copy, and how to come back
  function exportHTML(o) {
    return '<h3>Continue in your own AI</h3><p class="wz-sub">Take everything so far to ChatGPT, Gemini or any image tool, keep going until it’s right, then upload the finished images.</p>' +
      '<div class="kr-pack"><b>What’s in the download</b><ul><li>Your brief, exactly as written</li><li>' + o.n + ' ready-to-paste prompts with the exact sizes and layout rules for each spot</li><li>Your favorite versions so far, to attach as references</li><li>A short how-to for ChatGPT and Gemini</li></ul>' +
      '<div class="kr-packb"><button type="button" class="wz-btn" data-a="exp-dl">Download ' + esc(o.file) + '</button><button type="button" class="wz-btn ghost" data-a="exp-copy">Copy All Prompts</button></div></div>' +
      '<div class="kr-steps"><b>When you’re happy with it</b><ol><li>Come back to <b>' + esc(o.back) + '</b> and choose <b>Upload Your Own</b>.</li><li>We check each image for size, unsafe content, text and logos. Most pass in seconds; anything flagged gets a quick human review.</li><li>' + esc(o.pay) + '</li></ol></div>';
  }
  // Reference images: paste, drop or browse, up to max
  function refsHTML(refs, max) {
    return '<div class="kr-refs"><label class="wz-drop kr-drop" tabindex="0"><input type="file" accept="image/*" multiple data-refs="1"><span><b>Add up to ' + max + ' reference images</b> <em>optional</em><br>Paste (Ctrl/⌘+V), drop, or <u>browse</u>. Used for mood and color only, never copied.</span></label>' +
      (refs.length ? '<div class="wz-refs">' + refs.map(function (r, i) { return '<span class="wz-ref" style="background-image:url(' + r + ')"><button type="button" class="kr-rx" data-rx="' + i + '" aria-label="Remove">✕</button></span>'; }).join('') + '</div>' : '') + '</div>';
  }
  function addRefs(refs, files, max) { [].slice.call(files || []).filter(function (f) { return /^image\//.test(f.type); }).slice(0, max - refs.length).forEach(function (f) { refs.push(URL.createObjectURL(f)); }); }
  // after the free header rounds: pay to continue with the pick, or pay to keep refining with more rounds
  function gateHTML(o) {
    var n = o.sel != null ? 'Option ' + (o.sel + 1) : null;
    return '<div class="kr-gate"><b>That’s your two free rounds.</b>' +
      '<div class="kr-gopt"><div><b>Got a winner?</b><span>' + (n ? n + ' is selected. ' : 'Pick your favorite above, then ') + 'Unlock ' + esc(o.what) + ' for ' + esc(o.price) + ' and we’ll build ' + esc(o.rest) + ' to match.</span></div><button type="button" class="wz-btn lk-paybtn' + (n ? '' : ' off') + '" data-a="unlock">Unlock & Continue</button></div>' +
      '<div class="kr-gopt"><div><b>Getting close, not quite there?</b><span>Unlock now and get ' + o.more + ' more rounds on the ' + esc(o.noun) + ', free. Tell us what to change each time.</span></div><button type="button" class="wz-btn ghost" data-a="unlock-refine">Unlock & Keep Refining</button></div>' +
      '<div class="kr-gopt"><div><b>Rather finish it yourself?</b><span>Unlock and download your drafts, brief and ready-to-paste prompts for ChatGPT, Gemini or any image tool. Upload the finished art when it’s right.</span></div><button type="button" class="wz-btn ghost" data-a="unlock-diy">Unlock & Download</button></div></div>';
  }
  // payment: choose a method, see exactly what happens with it
  function payHTML(o) {
    return '<div class="wz-lab">Pay with</div><div class="kr-pay">' + o.opts.map(function (m) {
      var on = m.id === o.sel;
      return '<button type="button" class="kr-pm' + (on ? ' on' : '') + '" data-pay="' + m.id + '"><i class="kr-radio"></i><span class="kr-pmt"><b>' + esc(m.title) + '</b><span>' + esc(m.sub) + '</span></span><span class="kr-pma">' + esc(m.amt) + '</span></button>' +
        (on && m.detail ? '<div class="kr-pmd">' + m.detail + '</div>' : '');
    }).join('') + '</div>' +
      '<div class="kr-tot"><span>' + esc(o.item) + '</span><b>' + esc(o.price) + '</b><span>Due today' + (o.dueNote ? ' <em>' + esc(o.dueNote) + '</em>' : '') + '</span><b>' + esc(o.due) + '</b></div>' +
      '<div class="kr-fine2">One-time purchase for this ' + esc(o.scope) + '. No subscription. Prototype: nothing is charged.</div>';
  }
  function paidBanner(t) { return '<div class="kr-paid">✓ ' + esc(t) + '</div>'; }
  window.KR = { payHTML: payHTML, paidBanner: paidBanner, gateHTML: gateHTML, exportLink: exportLink, draftNote: draftNote, download: download, exportHTML: exportHTML, refsHTML: refsHTML, addRefs: addRefs, esc: esc, addRound: addRound, optionsHTML: optionsHTML, retryHTML: retryHTML };
})();

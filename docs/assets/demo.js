// The try-it box on the landing pages: a small stand-in for Mislayed, English, Russian and Ukrainian
// only. Each word is read on the other layouts (the keys are the same, the letters differ) and the
// phrase keeps the readings that are real words - the app does it with letter models for 38
// languages and word lists; this has only the word lists (demo-data.js, tools/build-site-demo.py).
// The gesture works here too: hold the key under Esc and turn the wheel in the box - up fixes, down
// undoes; a short press still types the key, as in the app.
(function () {
  var D = window.MislayedDemoData;
  if (!D) return;
  var words = {};
  ['en', 'ru', 'uk'].forEach(function (l) { words[l] = new Set(D.words[l].split(' ')); });

  function keyMap(from, to) {
    var m = {};
    for (var s = 0; s < 2; s++) {
      var a = D.keys[from][s], b = D.keys[to][s];
      for (var i = 0; i < a.length; i++) {
        if (a[i] !== b[i] && !(a[i] in m)) m[a[i]] = b[i];
      }
    }
    return m;
  }
  var maps = {
    'en>ru': keyMap('en', 'ru'), 'en>uk': keyMap('en', 'uk'),
    'ru>en': keyMap('ru', 'en'), 'uk>en': keyMap('uk', 'en'),
    'ru>uk': keyMap('ru', 'uk'), 'uk>ru': keyMap('uk', 'ru')
  };
  var SENTENCE = '.,!?:;"';
  var isLetter = function (c) { return /\p{L}/u.test(c); };

  function norm(w, lang) {
    w = w.toLowerCase().replace(/[’ʼ]/g, "'");
    return lang === 'ru' ? w.replace(/ё/g, 'е') : w;
  }
  function core(w) { return w.replace(/^[^\p{L}']+|[^\p{L}']+$/gu, '').replace(/^'+|'+$/g, ''); }
  function known(w, lang) { var c = core(w); return c.length > 0 && words[lang].has(norm(c, lang)); }

  // One character converted: a key that is punctuation on both layouts keeps what was typed ("?"),
  // unless the typed one is no sentence mark and the converted one is ("/" on the Russian layout is ".").
  function convChar(c, m) {
    if (!(c in m)) return c;
    var t = m[c];
    if (isLetter(t) || isLetter(c)) return t;
    return SENTENCE.indexOf(c) < 0 && SENTENCE.indexOf(t) >= 0 ? t : c;
  }

  // The best conversion of a token: punctuation keys at its edges that are letters on the other layout
  // ("Ghbdtn," - the comma is "б") are tried both ways, and a reading that is a known word wins.
  function convertToken(tok, dir, lang) {
    var m = maps[dir];
    var lead = 0, trail = 0;
    while (lead < tok.length && !isLetter(tok[lead]) && tok[lead] in m && isLetter(m[tok[lead]])) lead++;
    while (trail < tok.length - lead && !isLetter(tok[tok.length - 1 - trail]) && tok[tok.length - 1 - trail] in m &&
           isLetter(m[tok[tok.length - 1 - trail]])) trail++;
    var best = null;
    for (var kl = 0; kl <= lead; kl++) {
      for (var kt = 0; kt <= trail; kt++) {
        var out = '';
        for (var i = 0; i < tok.length; i++) {
          var keepTyped = (i < kl) || (i >= tok.length - kt);
          out += keepTyped ? tok[i] : convChar(tok[i], m);
        }
        var ok = known(out, lang);
        var score = (ok ? 100 : 0) - (kl + kt);
        // with no known reading, edge commas and periods stay punctuation
        if (!ok) score = kl === lead && kt === trail ? 1 : 0;
        if (!best || score > best.score) best = { text: out, known: ok, score: score };
      }
    }
    return best;
  }

  function fix(text) {
    var parts = text.split(/(\s+)/);
    var tokens = [];
    parts.forEach(function (p, i) {
      if (i % 2 === 1 || p === '') return;
      var latin = /[A-Za-z]/.test(p), cyr = /[Ѐ-ӿ]/.test(p);
      tokens.push({ i: i, text: p, latin: latin && !cyr, cyr: cyr && !latin });
    });
    var readings = {};
    ['ru', 'uk'].forEach(function (T) {
      var S = T === 'ru' ? 'uk' : 'ru';
      var score = 0, choice = [];
      tokens.forEach(function (t) {
        var options = [];
        if (t.latin) {
          options.push({ text: t.text, known: known(t.text, 'en'), converted: false });
          var c = convertToken(t.text, 'en>' + T, T);
          options.push({ text: c.text, known: c.known, converted: true, to: 'cyr' });
        } else if (t.cyr) {
          options.push({ text: t.text, known: known(t.text, T), converted: false });
          var sib = convertToken(t.text, S + '>' + T, T);
          if (sib.text !== t.text) options.push({ text: sib.text, known: sib.known, converted: true, to: 'cyr' });
          var en = convertToken(t.text, T + '>en', 'en');
          options.push({ text: en.text, known: en.known, converted: true, to: 'en' });
        } else {
          options.push({ text: t.text, known: false, converted: false });
        }
        var pick = options[0].known ? options[0] : options.filter(function (o) { return o.known; })[0] || null;
        if (pick) score++;
        choice.push({ options: options, pick: pick });
      });
      readings[T] = { score: score, choice: choice };
    });
    var T = readings.uk.score > readings.ru.score ? 'uk' : 'ru';
    var choice = readings[T].choice;
    // Words no list knows follow the rest of the phrase: converted if most known words were.
    var conv = { cyr: 0, en: 0 }, kept = 0;
    choice.forEach(function (c) { if (c.pick) { if (c.pick.converted) conv[c.pick.to]++; else kept++; } });
    var majority = conv.cyr > kept && conv.cyr >= conv.en ? 'cyr' : conv.en > kept ? 'en' : null;
    choice.forEach(function (c, k) {
      var pick = c.pick;
      if (!pick && majority) pick = c.options.filter(function (o) { return o.converted && o.to === majority; })[0];
      parts[tokens[k].i] = pick ? pick.text : tokens[k].text;
    });
    return parts.join('');
  }

  function setup(box) {
    var input = box.querySelector('textarea');
    var button = box.querySelector('[data-fix]');
    var undoButton = box.querySelector('[data-undo]');
    var before = null;
    function doFix() {
      var fixed = fix(input.value);
      if (fixed !== input.value) { before = input.value; input.value = fixed; }
      input.focus();
    }
    function doUndo() {
      if (before !== null) { input.value = before; before = null; }
      input.focus();
    }
    button.addEventListener('click', doFix);
    if (undoButton) undoButton.addEventListener('click', doUndo);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); doFix(); }
    });
    // The gesture: the key under Esc held, the wheel turned. A press with no wheel types the key.
    var held = false, used = false, heldKey = '';
    input.addEventListener('keydown', function (e) {
      if (e.code !== 'Backquote' || e.ctrlKey || e.altKey || e.metaKey) return;
      e.preventDefault();
      if (!held) { held = true; used = false; heldKey = e.key; }
    });
    input.addEventListener('keyup', function (e) {
      if (e.code !== 'Backquote' || !held) return;
      held = false;
      if (!used && heldKey.length === 1) {
        var s = input.selectionStart, end = input.selectionEnd;
        input.value = input.value.slice(0, s) + heldKey + input.value.slice(end);
        input.selectionStart = input.selectionEnd = s + 1;
      }
    });
    input.addEventListener('wheel', function (e) {
      if (!held) return;
      e.preventDefault();
      used = true;
      if (e.deltaY < 0) doFix(); else doUndo();
    }, { passive: false });
  }
  window.MislayedDemoFix = fix;
  document.querySelectorAll('.tryit').forEach(setup);
})();

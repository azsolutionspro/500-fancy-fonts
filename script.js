/* 500+ Fancy Fonts: shared script for index.html and invisible.html
   Part 1 runs only on the fancy fonts page, part 2 only on the invisible character page. */

/* =====================================================================
   PART 1: Fancy font generator (index.html)
   ===================================================================== */
(function () {
  var cp = String.fromCodePoint;
  function chars(s) { return Array.from(s); }

  /* ---------- alphabet builders ---------- */
  function range(U, L, D, ex) {
    ex = ex || {};
    return function (ch) {
      if (ex[ch]) return ex[ch];
      var c = ch.codePointAt(0);
      if (U != null && c >= 65 && c <= 90) return cp(U + c - 65);
      if (L != null && c >= 97 && c <= 122) return cp(L + c - 97);
      if (D != null && c >= 48 && c <= 57) return typeof D === 'function' ? D(c - 48) : cp(D + c - 48);
      return ch;
    };
  }
  function table(upper, lower, digits) {
    var U = chars(upper || ''), L = chars(lower || ''), D = chars(digits || '');
    return function (ch) {
      var c = ch.codePointAt(0);
      if (U.length && c >= 65 && c <= 90) return U[c - 65];
      if (L.length && c >= 97 && c <= 122) return L[c - 97];
      if (D.length && c >= 48 && c <= 57) return D[c - 48];
      return ch;
    };
  }
  function mapAll(fn) { return function (t) { return chars(t).map(fn).join(''); }; }
  function comb(base, mark) {
    return function (t) {
      return chars(base(t)).map(function (c) { return /\s/.test(c) ? c : c + mark; }).join('');
    };
  }
  function alt(fa, fb) {
    return function (t) {
      var i = 0;
      return chars(t).map(function (c) {
        if (!/[A-Za-z0-9]/.test(c)) return c;
        return (i++ % 2 === 0 ? fa : fb)(c);
      }).join('');
    };
  }
  function words(t) { return t.split(/\s+/).filter(Boolean); }

  function UP(f) { return function (t) { return chars(t.toUpperCase()).map(f).join(''); }; }
  function LO(f) { return function (t) { return chars(t.toLowerCase()).map(f).join(''); }; }
  function spaced(f, sep) { return function (t) { return words(t).map(function (w) { return chars(w).map(f).join(sep); }).join('   '); }; }

  var F = {};
  F.bold = range(0x1D400, 0x1D41A, 0x1D7CE);
  F.italic = range(0x1D434, 0x1D44E, null, { h: 'ℎ' });
  F.boldItalic = range(0x1D468, 0x1D482, 0x1D7CE);
  F.script = range(0x1D49C, 0x1D4B6, null, { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ' });
  F.boldScript = range(0x1D4D0, 0x1D4EA, 0x1D7CE);
  F.fraktur = range(0x1D504, 0x1D51E, null, { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' });
  F.boldFraktur = range(0x1D56C, 0x1D586, 0x1D7CE);
  F.dbl = range(0x1D538, 0x1D552, 0x1D7D8, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' });
  F.sans = range(0x1D5A0, 0x1D5BA, 0x1D7E2);
  F.sansBold = range(0x1D5D4, 0x1D5EE, 0x1D7EC);
  F.sansItalic = range(0x1D608, 0x1D622, null);
  F.sansBoldItalic = range(0x1D63C, 0x1D656, 0x1D7EC);
  F.mono = range(0x1D670, 0x1D68A, 0x1D7F6);
  F.circled = range(0x24B6, 0x24D0, function (d) { return d === 0 ? '⓪' : cp(0x2460 + d - 1); });
  F.circledNeg = range(0x1F150, 0x1F150, function (d) { return d === 0 ? '⓿' : cp(0x2776 + d - 1); });
  F.squared = range(0x1F130, 0x1F130, null);
  F.squaredNeg = range(0x1F170, 0x1F170, null);
  F.paren = range(0x1F110, 0x249C, function (d) { return d === 0 ? '0' : cp(0x2474 + d - 1); });
  var wideInner = range(0xFF21, 0xFF41, 0xFF10);
  F.wide = function (ch) { return ch === ' ' ? '\u3000' : wideInner(ch); };
  F.smallCaps = table('', 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ', '');
  F.superT = table('ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾᑫᴿˢᵀᵁⱽᵂˣʸᶻ',
                   'ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖᑫʳˢᵗᵘᵛʷˣʸᶻ',
                   '⁰¹²³⁴⁵⁶⁷⁸⁹');
  F.greek = table('ΛßÇÐЄƑǤĦÌĴҜĿΜЙØΡǪЯŞŦЦѴШЖ¥Ž',
                  'αв¢∂єƒgнιנкℓмησρqяѕтυνωχуz', '');
  var rockSet = 'ᗩᗷᑕᗪᗴᖴᘜᕼᓰᒍᛕᒪᗰᑎᗝᑭᑫᗇᔕ丅ᑌᐱᗯ᙭Ƴᘔ';
  F.rock = table(rockSet, rockSet, '');
  var kanjiSet = '卂乃匚刀乇下厶卄工丁长乚从冂口尸Ɋ尺丂丅凵リ山乂丫乙';
  F.kanji = table(kanjiSet, kanjiSet, '');

  var ud = { a:'ɐ', b:'q', c:'ɔ', d:'p', e:'ǝ', f:'ɟ', g:'ƃ', h:'ɥ', i:'ᴉ', j:'ɾ', k:'ʞ', l:'l', m:'ɯ', n:'u', o:'o', p:'d', q:'b', r:'ɹ', s:'s', t:'ʇ', u:'n', v:'ʌ', w:'ʍ', x:'x', y:'ʎ', z:'z',
             A:'∀', B:'ᗺ', C:'Ɔ', D:'ᗡ', E:'Ǝ', F:'Ⅎ', G:'⅁', H:'H', I:'I', J:'ſ', K:'⋊', L:'⅂', M:'W', N:'N', O:'O', P:'Ԁ', Q:'Ό', R:'ᴚ', S:'S', T:'⊥', U:'∩', V:'Λ', W:'M', X:'X', Y:'⅄', Z:'Z',
             '1':'⇂', '2':'ᄅ', '3':'Ɛ', '4':'ㄣ', '5':'ϛ', '6':'9', '7':'ㄥ', '8':'8', '9':'6', '0':'0', '&':'⅋', '?':'¿', '!':'¡', '.':'˙', ',':"'" };
  function upside(t) { return chars(t).reverse().map(function (c) { return ud[c] || c; }).join(''); }

  var plain = function (t) { return t; };
  var S = { strike: '\u0336', under: '\u0332', dunder: '\u0333', slash: '\u0338', over: '\u0305', tilde: '\u0334', xbelow: '\u0353' };

  function B(name, group, f) { return { n: name, g: group, f: f }; }
  var G_BOLD = 'Bold & Italic', G_CURSIVE = 'Cursive', G_GOTHIC = 'Gothic & Outline', G_BUBBLE = 'Bubble & Box',
      G_SMALL = 'Small & Tiny', G_WIDE = 'Wide & Spaced', G_LINES = 'Lines & Glitch', G_COOL = 'Cool Mix';

  var BASES = [
    B('Bold Script', G_CURSIVE, mapAll(F.boldScript)),
    B('Fraktur', G_GOTHIC, mapAll(F.fraktur)),
    B('Bold Fraktur', G_GOTHIC, mapAll(F.boldFraktur)),
    B('Double-Struck', G_GOTHIC, mapAll(F.dbl)),
    B('Script', G_CURSIVE, mapAll(F.script)),
    B('Bold', G_BOLD, mapAll(F.bold)),
    B('Italic', G_BOLD, mapAll(F.italic)),
    B('Bold Italic', G_BOLD, mapAll(F.boldItalic)),
    B('Sans Bold', G_BOLD, mapAll(F.sansBold)),
    B('Sans', G_BOLD, mapAll(F.sans)),
    B('Sans Italic', G_BOLD, mapAll(F.sansItalic)),
    B('Sans Bold Italic', G_BOLD, mapAll(F.sansBoldItalic)),
    B('Monospace', G_BOLD, mapAll(F.mono)),
    B('Bubble', G_BUBBLE, mapAll(F.circled)),
    B('Dark Bubble', G_BUBBLE, mapAll(F.circledNeg)),
    B('Square', G_BUBBLE, mapAll(F.squared)),
    B('Dark Square', G_BUBBLE, mapAll(F.squaredNeg)),
    B('Parenthesis', G_BUBBLE, mapAll(F.paren)),
    B('Wide', G_WIDE, mapAll(F.wide)),
    B('Small Caps', G_SMALL, mapAll(F.smallCaps)),
    B('Tiny Superscript', G_SMALL, mapAll(F.superT)),
    B('Upside Down', G_SMALL, upside),
    B('Greek Mix', G_COOL, mapAll(F.greek)),
    B('Rock', G_COOL, mapAll(F.rock)),
    B('Kanji', G_COOL, mapAll(F.kanji)),
    B('Strikethrough', G_LINES, comb(plain, S.strike)),
    B('Underline', G_LINES, comb(plain, S.under)),
    B('Double Underline', G_LINES, comb(plain, S.dunder)),
    B('Slash Through', G_LINES, comb(plain, S.slash)),
    B('Overline', G_LINES, comb(plain, S.over)),
    B('Tilde Strike', G_LINES, comb(plain, S.tilde)),
    B('Cross Below', G_LINES, comb(plain, S.xbelow)),
    B('Bold Strike', G_LINES, comb(mapAll(F.bold), S.strike)),
    B('Bold Underline', G_LINES, comb(mapAll(F.bold), S.under)),
    B('Script Underline', G_LINES, comb(mapAll(F.script), S.under)),
    B('Gothic Strike', G_LINES, comb(mapAll(F.fraktur), S.strike)),
    B('Outline Underline', G_LINES, comb(mapAll(F.dbl), S.under)),
    B('Spaced Out', G_WIDE, function (t) { return words(t).map(function (w) { return chars(w).join(' '); }).join('   '); }),
    B('Dotted', G_WIDE, function (t) { return words(t).map(function (w) { return chars(w).join('·'); }).join(' '); }),
    B('Heart Spaced', G_WIDE, function (t) { return words(t).map(function (w) { return chars(w).join('♡'); }).join(' '); }),
    B('Alternating Case', G_COOL, function (t) {
      var i = 0;
      return chars(t).map(function (c) { return /[A-Za-z]/.test(c) ? (i++ % 2 === 0 ? c.toLowerCase() : c.toUpperCase()) : c; }).join('');
    }),
    B('Uppercase', G_COOL, function (t) { return t.toUpperCase(); }),
    B('Reversed', G_COOL, function (t) { return chars(t).reverse().join(''); }),
    B('Bold × Script', G_COOL, alt(F.bold, F.script)),
    B('Gothic × Outline', G_COOL, alt(F.fraktur, F.dbl)),
    B('Sans × Mono', G_COOL, alt(F.sansBold, F.mono)),
    B('Bold Caps', 'Caps & Lowercase', UP(F.bold)),
    B('Bold Script Caps', 'Caps & Lowercase', UP(F.boldScript)),
    B('Script Caps', 'Caps & Lowercase', UP(F.script)),
    B('Fraktur Caps', 'Caps & Lowercase', UP(F.fraktur)),
    B('Double-Struck Caps', 'Caps & Lowercase', UP(F.dbl)),
    B('Sans Bold Caps', 'Caps & Lowercase', UP(F.sansBold)),
    B('Bold Lowercase', 'Caps & Lowercase', LO(F.bold)),
    B('Script Lowercase', 'Caps & Lowercase', LO(F.script)),
    B('Fraktur Lowercase', 'Caps & Lowercase', LO(F.fraktur)),
    B('Double-Struck Lowercase', 'Caps & Lowercase', LO(F.dbl)),
    B('Bold Script × Bold Fraktur', G_COOL, alt(F.boldScript, F.boldFraktur)),
    B('Italic × Bold Italic', G_COOL, alt(F.italic, F.boldItalic)),
    B('Sans × Sans Bold', G_COOL, alt(F.sans, F.sansBold)),
    B('Script × Fraktur', G_COOL, alt(F.script, F.fraktur)),
    B('Mono × Double-Struck', G_COOL, alt(F.mono, F.dbl)),
    B('Bold × Bold Italic', G_COOL, alt(F.bold, F.boldItalic)),
    B('Bold Script Strike', G_LINES, comb(mapAll(F.boldScript), S.strike)),
    B('Fraktur Underline', G_LINES, comb(mapAll(F.fraktur), S.under)),
    B('Double-Struck Strike', G_LINES, comb(mapAll(F.dbl), S.strike)),
    B('Italic Underline', G_LINES, comb(mapAll(F.italic), S.under)),
    B('Sans Bold Underline', G_LINES, comb(mapAll(F.sansBold), S.under)),
    B('Monospace Underline', G_LINES, comb(mapAll(F.mono), S.under)),
    B('Bold Spaced', G_WIDE, spaced(F.bold, ' ')),
    B('Bold Script Spaced', G_WIDE, spaced(F.boldScript, ' ')),
    B('Fraktur Dotted', G_WIDE, spaced(F.fraktur, '·')),
    B('Bubble Spaced', G_WIDE, spaced(F.circled, ' '))
  ];

  /* [without emoji, with emoji] */
  var FRAMES = [
    ['{t}', '{e1} {t} {e2}'],
    ['★ {t} ★', '{e1} {t} {e1}'],
    ['『{t}』', '『{e1}{t}{e2}』'],
    ['꧁{t}꧂', '꧁{e1} {t} {e2}꧂'],
    ['✦ {t} ✦', '{e1}{e2} {t} {e2}{e1}'],
    ['【{t}】', '【{t}】{e1}'],
    ['•°•{t}•°•', '{e1}•°•{t}•°•{e2}'],
    ['♡ {t} ♡', '{e1} {t}'],
    ['✧･ﾟ: *{t}*:･ﾟ✧', '{e1}･ﾟ: *{t}*:･ﾟ{e2}'],
    ['⋆｡°✩ {t} ✩°｡⋆', '{e1}⋆｡ {t} ｡⋆{e2}'],
    ['»{t}«', '{t} {e1}{e2}{e3}'],
    ['▁▂▃ {t} ▃▂▁', '{e1}{e2}{e3} {t}']
  ];

  var EMOJI = {
    'Sparkles': ['✨','🌟','⭐','💫','🌠','⚡','🔆','💥','🎇','🎆','✴️','🪄'],
    'Love': ['❤️','💖','💗','💓','💕','💞','💘','💝','😍','🥰','💌','💋'],
    'Mood': ['😊','😎','😌','🥹','😴','🤔','😤','🥳','😇','🤩','😏','🙃'],
    'Social': ['📱','💬','📸','🔔','👍','🔥','🎥','📣','🤳','🔗','📷','💯'],
    'Gaming': ['🎮','🕹️','👾','🏆','🎯','⚔️','🛡️','💀','👑','🎲','🧩','🏹'],
    'Business': ['💼','📈','🏢','📊','🤝','💡','📌','🗂️','✅','🧭','🥇','📞'],
    'Faces': ['😀','😂','😍','😎','🤗','😜','🥺','😭','😡','🤯','🥶','🤪'],
    'Aesthetic': ['🌸','🤍','🕊️','🌙','🫧','🎀','🪩','🍒','🦋','🌷','💿','🧸'],
    'Nature': ['🌿','🌲','🌻','🍃','🌊','🏔️','🌺','🍀','🌾','🌴','🌈','🍂'],
    'Celebration': ['🎉','🎊','🥳','🎂','🎈','🎁','🍾','🥂','🎆','🪅','🎀','🕯️'],
    'Food': ['🍕','🍔','🍟','🍣','🍩','🍦','🍓','🥑','🍜','🌮','☕','🍫'],
    'Travel': ['✈️','🌍','🗺️','🧳','🏝️','🚗','🚆','⛺','🏔️','🗼','🛶','📍'],
    'Money': ['💰','💵','💸','🤑','💎','🏦','💳','📈','🪙','💲','🧾','🏧'],
    'Study': ['📚','✏️','📝','🎓','🧠','💡','🔬','📖','🖊️','🧮','🏫','⏰'],
    'Animals': ['🐶','🐱','🦁','🐼','🦊','🐯','🐰','🐻','🦄','🐸','🐧','🐨'],
    'Sports': ['⚽','🏀','🏈','⚾','🎾','🏐','🏓','🏸','🥊','🏊','🚴','🏆'],
    'Music': ['🎵','🎶','🎤','🎧','🎸','🥁','🎹','🎷','🎺','🎻','📻','🎼'],
    'Weather': ['☀️','🌤️','⛅','🌧️','⛈️','❄️','🌪️','🌈','💨','🌙','☔','🌫️'],
    'Space': ['🚀','🌌','🪐','🌍','🌙','⭐','🛸','👽','☄️','🔭','🌠','🛰️'],
    'Tech': ['💻','📱','⌨️','🖥️','🤖','🔌','🔋','💾','🖱️','📡','⚙️','🔧'],
    'Fashion': ['👗','👠','👜','🕶️','💄','👑','👒','💍','🧥','👟','💅','🧣'],
    'Hand Signs': ['👍','👎','👌','✌️','🤞','🤟','🤘','👋','🙏','👏','🤝','✊'],
    'Symbols': ['❤️','⭐','✔️','♾️','☮️','☯️','⚜️','♻️','⚠️','➕','❗','🔱']
  };

  /* One output string per (frame, style) pair, frame-major so the first screen shows every font. */
  function render(t, ES) {
    var cache = BASES.map(function (b) { return b.f(t); });
    var out = [];
    FRAMES.forEach(function (fr, fi) {
      BASES.forEach(function (b, bi) {
        var vals = { t: cache[bi] }, tpl;
        if (ES && ES.length) {
          tpl = fr[1];
          var n = (bi * 5 + fi * 7) % ES.length;
          vals.e1 = ES[n];
          vals.e2 = ES[(n + 5) % ES.length];
          vals.e3 = ES[(n + 9) % ES.length];
        } else {
          tpl = fr[0];
        }
        out.push(tpl.replace(/\{(t|e1|e2|e3)\}/g, function (m, k) { return vals[k]; }));
      });
    });
    return out;
  }

  if (typeof module !== 'undefined') { module.exports = { BASES: BASES, FRAMES: FRAMES, EMOJI: EMOJI, render: render }; }
  if (typeof document === 'undefined') { return; }
  /* not the fancy fonts page: stop here */
  if (!document.getElementById('name')) { return; }

  /* ---------- page ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var nameEl = $('name'), emojiEl = $('emoji'), stripEl = $('strip'), gridEl = $('grid'),
      chipsEl = $('chips'), findEl = $('find'), shownEl = $('shown'), toastEl = $('toast');
  var NB = BASES.length, TOTAL = Math.min(500, NB * FRAMES.length);
  var STORE = 'glyphsmith.saved';
  var saved = new Set();
  try { var raw = localStorage.getItem(STORE); if (raw) JSON.parse(raw).forEach(function (k) { saved.add(k); }); } catch (e) {}
  function persist() { try { localStorage.setItem(STORE, JSON.stringify(Array.from(saved))); } catch (e) {} }

  $('h1Count').textContent = TOTAL;

  var cats = Object.keys(EMOJI);
  var opt0 = document.createElement('option'); opt0.value = ''; opt0.textContent = 'No emoji'; emojiEl.appendChild(opt0);
  cats.forEach(function (c) { var o = document.createElement('option'); o.value = c; o.textContent = c; emojiEl.appendChild(o); });
  emojiEl.value = 'Sparkles';

  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 1400);
  }
  function copyFrom(input, btn) {
    var v = input.value;
    function done(ok) {
      toast(ok ? 'Copied to clipboard' : 'Press Ctrl+C to copy');
      if (ok && btn) {
        btn.textContent = 'Copied'; btn.classList.add('done');
        setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('done'); }, 1100);
      }
    }
    function fallback() {
      input.focus(); input.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      done(ok);
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(v).then(function () { done(true); }, fallback);
      } else { fallback(); }
    } catch (e) { fallback(); }
  }

  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.8L12 17.7 6 21l1.3-6.8-5-4.7 6.8-.8z"/></svg>';
  var items = [];
  FRAMES.forEach(function (fr, fi) {
    BASES.forEach(function (b, bi) {
      var idx = fi * NB + bi, key = bi + '-' + fi;
      if (idx >= TOTAL) return;
      var el = document.createElement('article');
      el.className = 'card';
      var meta = document.createElement('div'); meta.className = 'meta';
      var nm = document.createElement('span'); nm.className = 'nm'; nm.textContent = b.n;
      var num = document.createElement('span'); num.className = 'num'; num.textContent = '#' + String(idx + 1).padStart(3, '0');
      var star = document.createElement('button');
      star.type = 'button'; star.className = 'star'; star.innerHTML = STAR;
      star.setAttribute('aria-label', 'Save ' + b.n + ' style ' + (idx + 1));
      star.setAttribute('aria-pressed', saved.has(key) ? 'true' : 'false');
      meta.appendChild(nm); meta.appendChild(num); meta.appendChild(star);
      var row = document.createElement('div'); row.className = 'row';
      var input = document.createElement('input');
      input.type = 'text'; input.readOnly = true; input.className = 'out';
      input.setAttribute('aria-label', b.n + ', style ' + (idx + 1));
      var copy = document.createElement('button');
      copy.type = 'button'; copy.className = 'copy'; copy.textContent = 'Copy';
      row.appendChild(input); row.appendChild(copy);
      el.appendChild(meta); el.appendChild(row);
      var it = { el: el, input: input, key: key, name: b.n, group: b.g };
      items.push(it);
      copy.addEventListener('click', function () { copyFrom(input, copy); });
      input.addEventListener('click', function () { input.select(); copyFrom(input, copy); });
      star.addEventListener('click', function () {
        if (saved.has(key)) saved.delete(key); else saved.add(key);
        star.setAttribute('aria-pressed', saved.has(key) ? 'true' : 'false');
        persist(); updateSavedChip();
        if (group === 'Saved') applyFilter();
      });
    });
  });
  /* cards are added to the page 30 at a time (see applyFilter) */
  var emptyEl = document.createElement('div');
  emptyEl.className = 'empty'; emptyEl.hidden = true;
  gridEl.appendChild(emptyEl);

  /* chips */
  var group = 'All';
  var groupNames = ['All', 'Saved'];
  BASES.forEach(function (b) { if (groupNames.indexOf(b.g) < 0) groupNames.push(b.g); });
  var chipEls = {};
  groupNames.forEach(function (g) {
    var c = document.createElement('button');
    c.type = 'button'; c.className = 'chip'; c.textContent = g;
    c.setAttribute('aria-pressed', g === 'All' ? 'true' : 'false');
    c.addEventListener('click', function () {
      group = (group === g && g !== 'All') ? 'All' : g;
      groupNames.forEach(function (n) { chipEls[n].setAttribute('aria-pressed', n === group ? 'true' : 'false'); });
      applyFilter();
    });
    chipEls[g] = c; chipsEl.appendChild(c);
  });
  function updateSavedChip() { chipEls['Saved'].textContent = 'Saved (' + saved.size + ')'; }
  updateSavedChip();

  /* paging: 30 cards first, then a loader before every next 30 */
  var PAGE = 30;
  var matched = [], shown = 0, loading = false, loadTimer = 0, io = null;

  var loaderEl = document.createElement('div');
  loaderEl.className = 'loader';
  loaderEl.setAttribute('role', 'status');
  loaderEl.innerHTML = '<span class="spin" aria-hidden="true"></span><span>Loading more fonts</span>';
  var sentinel = document.createElement('div');
  sentinel.style.height = '1px';
  gridEl.parentNode.appendChild(loaderEl);
  gridEl.parentNode.appendChild(sentinel);

  function addBatch() {
    var end = Math.min(shown + PAGE, matched.length);
    var f = document.createDocumentFragment();
    for (var i = shown; i < end; i++) f.appendChild(matched[i].el);
    gridEl.insertBefore(f, emptyEl);
    shown = end;
  }
  function updateCount() {
    shownEl.textContent = 'Showing ' + shown + ' of ' + matched.length;
    loaderEl.hidden = sentinel.hidden = shown >= matched.length;
  }
  function loadMore() {
    if (loading || shown >= matched.length) return;
    loading = true;
    loaderEl.classList.add('on');
    loadTimer = setTimeout(function () {
      loading = false;
      loaderEl.classList.remove('on');
      addBatch();
      updateCount();
      if (io) { io.unobserve(sentinel); io.observe(sentinel); }
    }, 1000 + Math.random() * 1000);
  }
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) loadMore();
    });
    io.observe(sentinel);
  }

  function applyFilter() {
    var q = findEl.value.trim().toLowerCase();
    clearTimeout(loadTimer);
    loading = false;
    loaderEl.classList.remove('on');
    Array.prototype.forEach.call(gridEl.querySelectorAll('.card'), function (c) { gridEl.removeChild(c); });
    matched = items.filter(function (it) {
      return (group === 'All' || (group === 'Saved' ? saved.has(it.key) : it.group === group)) &&
             (!q || it.name.toLowerCase().indexOf(q) >= 0 || it.group.toLowerCase().indexOf(q) >= 0);
    });
    shown = 0;
    addBatch();
    if (!io) { while (shown < matched.length) addBatch(); }
    updateCount();
    emptyEl.hidden = matched.length !== 0;
    emptyEl.textContent = group === 'Saved' && !q ? 'No saved styles yet. Tap the star on any style to keep it here.' : 'No styles match that search.';
  }
  findEl.addEventListener('input', applyFilter);

  /* generate */
  function renderStrip(ES) {
    stripEl.textContent = '';
    if (!ES) {
      var s = document.createElement('span'); s.className = 'none'; s.textContent = 'No emojis added to your styles';
      stripEl.appendChild(s); return;
    }
    ES.forEach(function (e) { var s = document.createElement('span'); s.textContent = e; stripEl.appendChild(s); });
  }
  function update() {
    var t = nameEl.value.trim() || 'Your Name';
    var ES = emojiEl.value ? EMOJI[emojiEl.value] : null;
    var out = render(t, ES);
    if ($('game').checked) {
      out = out.map(function (s) { return s.replace(/[ \u3000]/g, '\u3164'); });
    }
    for (var i = 0; i < items.length; i++) items[i].input.value = out[i];
  }
  nameEl.addEventListener('input', update);
  $('game').addEventListener('change', update);
  nameEl.addEventListener('focus', function () { nameEl.select(); });
  emojiEl.addEventListener('change', function () {
    renderStrip(emojiEl.value ? EMOJI[emojiEl.value] : null);
    update();
  });
  var samples = ['Ahmed Awan', 'Bushra', 'Abdul Hadi', 'Rai Star', 'Gyan Gaming', 'Mr Abu BT', 'Nomi', 'Joe Bin'], si = 0;
  $('sample').addEventListener('click', function () {
    nameEl.value = samples[si++ % samples.length];
    update();
  });

  renderStrip(EMOJI[emojiEl.value]);
  update();
  applyFilter();
})();


/* =====================================================================
   PART 2: Invisible character tool (invisible.html)
   ===================================================================== */
(function () {
  /* not the invisible character page: stop here */
  if (!document.getElementById('bigcopy')) { return; }

  var CHARS = [
    ['Hangul Filler', '\u3164', 'Best for PUBG, Free Fire and most games.'],
    ['Braille Pattern Blank', '\u2800', 'Shows as an empty braille cell. Good second choice.'],
    ['Hangul Choseong Filler', '\u115F', 'Works in some games that reject Hangul Filler.'],
    ['Hangul Jungseong Filler', '\u1160', 'Pair it with the Choseong Filler if one alone fails.'],
    ['Halfwidth Hangul Filler', '\uFFA0', 'Narrow version of Hangul Filler.'],
    ['Ideographic Space', '\u3000', 'Wide space. Some games trim it.'],
    ['Em Space', '\u2003', 'Wide space for bios and captions.'],
    ['En Space', '\u2002', 'Medium space for bios and captions.'],
    ['Figure Space', '\u2007', 'Same width as a digit.'],
    ['Thin Space', '\u2009', 'Narrow space.'],
    ['Hair Space', '\u200A', 'Thinnest visible space.'],
    ['No-Break Space', '\u00A0', 'Looks like a normal space but is kept by some apps.'],
    ['Invisible Separator', '\u2063', 'Zero width. Works in some social apps.'],
    ['Zero Width Space', '\u200B', 'Zero width. Often removed by name filters.'],
    ['Zero Width Non-Joiner', '\u200C', 'Zero width. Often removed by name filters.'],
    ['Zero Width Joiner', '\u200D', 'Zero width. Used inside emoji sequences.'],
    ['Word Joiner', '\u2060', 'Zero width. Often removed by name filters.'],
    ['Mongolian Vowel Separator', '\u180E', 'Zero width. Support varies by device.']
  ];
  var $ = function (id) { return document.getElementById(id); };
  function hex(ch) { var h = ch.codePointAt(0).toString(16).toUpperCase(); while (h.length < 4) h = '0' + h; return 'U+' + h; }

  var toastEl = $('toast'), tt;
  function toast(m) { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove('on'); }, 1400); }

  function copyText(v, btn, label) {
    function done(ok) {
      toast(ok ? 'Copied to clipboard' : 'Copy failed, long press and copy');
      if (ok && btn) {
        var old = label || btn.textContent;
        btn.textContent = 'Copied'; btn.classList.add('done');
        setTimeout(function () { btn.textContent = old; btn.classList.remove('done'); }, 1100);
      }
    }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = v; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; ta.style.left = '-9999px';
      document.body.appendChild(ta); ta.focus(); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      done(ok);
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(function () { done(true); }, fallback);
      else fallback();
    } catch (e) { fallback(); }
  }

  /* main copy button */
  $('bigcopy').addEventListener('click', function () { copyText('\u3164', this, 'Copy'); });

  /* generator */
  var kind = $('kind'), count = $('count'), info = $('genInfo');
  CHARS.forEach(function (c, i) {
    var o = document.createElement('option'); o.value = i; o.textContent = c[0] + ' (' + hex(c[1]) + ')'; kind.appendChild(o);
  });
  function made() {
    var n = Math.max(1, Math.min(50, parseInt(count.value, 10) || 1));
    return CHARS[kind.value][1].repeat(n);
  }
  function showInfo() {
    var c = CHARS[kind.value], n = Math.max(1, Math.min(50, parseInt(count.value, 10) || 1));
    info.textContent = c[0] + ' x ' + n + ' (' + hex(c[1]) + '). ' + c[2];
  }
  kind.addEventListener('change', showInfo);
  count.addEventListener('input', showInfo);
  $('genCopy').addEventListener('click', function () { copyText(made(), this, 'Copy blank'); });
  showInfo();

  /* probe */
  var probe = $('probe'), pinfo = $('probeInfo');
  var names = {};
  CHARS.forEach(function (c) { names[c[1]] = c[0]; });
  function inspect() {
    var t = probe.value;
    if (!t) { pinfo.textContent = 'Nothing pasted yet.'; return; }
    var found = {}, total = 0;
    Array.from(t).forEach(function (ch) {
      if (names[ch]) { found[ch] = (found[ch] || 0) + 1; total++; }
    });
    var keys = Object.keys(found);
    if (!keys.length) { pinfo.textContent = 'No known invisible characters found. Length: ' + Array.from(t).length + '.'; return; }
    pinfo.textContent = total + ' hidden: ' + keys.map(function (k) { return names[k] + ' x ' + found[k] + ' (' + hex(k) + ')'; }).join(', ');
  }
  probe.addEventListener('input', inspect);
  $('probeClear').addEventListener('click', function () { probe.value = ''; inspect(); probe.focus(); });

  /* list */
  var list = $('list'), frag = document.createDocumentFragment();
  CHARS.forEach(function (c) {
    var el = document.createElement('article'); el.className = 'card';
    var meta = document.createElement('div'); meta.className = 'meta';
    var nm = document.createElement('span'); nm.className = 'nm'; nm.textContent = c[0];
    var code = document.createElement('span'); code.className = 'code'; code.textContent = hex(c[1]);
    meta.appendChild(nm); meta.appendChild(code);
    var note = document.createElement('p'); note.className = 'note'; note.textContent = c[2];
    var row = document.createElement('div'); row.className = 'row';
    var out = document.createElement('div'); out.className = 'out'; out.textContent = '[' + c[1] + ']';
    out.setAttribute('role', 'button'); out.setAttribute('tabindex', '0');
    out.setAttribute('aria-label', 'Copy ' + c[0]);
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'copy'; btn.textContent = 'Copy';
    function go() { copyText(c[1], btn, 'Copy'); }
    btn.addEventListener('click', go);
    out.addEventListener('click', go);
    out.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    row.appendChild(out); row.appendChild(btn);
    el.appendChild(meta); el.appendChild(note); el.appendChild(row);
    frag.appendChild(el);
  });
  list.appendChild(frag);
})();
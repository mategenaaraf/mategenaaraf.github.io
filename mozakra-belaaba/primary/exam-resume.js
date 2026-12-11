/* ============================================================================
   مذاكرة بلعبة — استكمال «الامتحان المجمّع»
   ملف مشترك واحد بيخدم صفحات الامتحان المجمّع التلاتة:
     /mozakra-belaaba/primary/grade4/exam/index.html
     /mozakra-belaaba/primary/grade5/exam/index.html
     /mozakra-belaaba/primary/grade6/exam/index.html

   بيعمل إيه:
   1) بيحفظ على الجهاز (localStorage) ترتيب الأسئلة + رقم السؤال + الإجابات
      اللي اتقالت + النقاط + العدسات، بعد كل سؤال. مفيش حساب ومفيش سيرفر.
   2) لو التلميذ قفل الصفحة ورجع، بتظهر له بطاقة «فيه امتحان مجمّع ناقص»
      ويقدر يكمّل من نفس السؤال، أو يبدأ من الأول بترتيب جديد.
   3) البداية من الأول بتعمل ترتيب عشوائي جديد (ومختلف عن اللي قبله)،
      وكل الأسئلة موجودة مرة واحدة بالظبط: مفيش تكرار ومفيش سؤال بيضيع.
   4) يقدر يمسح التقدم في أي وقت (من البطاقة، أو «ابدأ من جديد» في الفوتر).

   ملاحظة تقنية: الملف ده محتاج السطر اللي في آخر سكربت الصفحة اللي بيبعت
   window.__MBX — من غيره الملف بيقف لوحده من غير أي أثر على الصفحة.
   ========================================================================== */
(function () {
  'use strict';

  var X = window.__MBX;
  if (!X || !X.D || !X.FN || !X.getG) return;
  if (window.__MBX_STARTED) return;
  window.__MBX_STARTED = 1;

  var D = X.D;
  var FN = X.FN;
  var DIG = X.DIG || function (n) { return String(n); };
  var NQ = D.exam.length;
  var NC = D.cards.length;

  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  /* مفتاح التخزين: لكل صف مفتاحه، لأن الصفحات التلاتة بتشترك في نفس مفتاح اللعبة */
  var KEY = 'mbx-exam-v1:' + (function () {
    var m = String(location.pathname || '').match(/grade([0-9]+)\/exam/i);
    if (m) return 'g' + m[1];
    var s = String(location.pathname || location.href || 'x'), h = 0, i;
    for (i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return 'p' + (h >>> 0);
  })();

  var phase = null;        /* 'q' | 'cards' | null */
  var warnedStore = false;

  /* ---------------------------------------------------------------- تخزين */
  function readRaw() {
    try {
      var r = window.localStorage.getItem(KEY);
      if (!r) return null;
      var o = JSON.parse(r);
      if (!o || o.v !== 1) return null;
      return o;
    } catch (e) { return null; }
  }
  function writeRaw(o) {
    try {
      o.v = 1;
      o.ts = Date.now();
      window.localStorage.setItem(KEY, JSON.stringify(o));
      return true;
    } catch (e) {
      if (!warnedStore) {
        warnedStore = true;
        try { X.toast('المتصفح مش مسموح له يحفظ التقدم على الجهاز ده'); } catch (e2) {}
      }
      return false;
    }
  }
  function clearRaw() {
    try { window.localStorage.removeItem(KEY); } catch (e) {}
  }

  /* ---------------------------------------------------------------- أدوات */
  function isPerm(a, n) {
    if (!a || a.length !== n) return false;
    var seen = {}, i, k;
    for (i = 0; i < n; i++) {
      k = a[i];
      if (typeof k !== 'number' || k !== (k | 0) || k < 0 || k >= n || seen[k]) return false;
      seen[k] = 1;
    }
    return true;
  }
  function hasProgress(st) {
    if (!st) return false;
    if (st.phase === 'cards') return true;
    if ((st.i | 0) > 0) return true;
    var c = st.cur || {};
    return !!(c.tried && c.tried.length);
  }
  function when(ts) {
    try {
      var d = new Date(ts || Date.now()), now = new Date();
      var h = d.getHours(), h12 = h % 12;
      if (h12 === 0) h12 = 12;
      var mi = d.getMinutes();
      var t = DIG(h12 + ':' + (mi < 10 ? '0' + mi : '' + mi)) + ' ' + (h < 12 ? 'ص' : 'م');
      if (d.toDateString() === now.toDateString()) return 'النهاردة ' + t;
      var yd = new Date(now.getTime() - 86400000);
      if (d.toDateString() === yd.toDateString()) return 'امبارح ' + t;
      return DIG(d.getDate()) + ' ' + MONTHS[d.getMonth()] + ' ' + t;
    } catch (e) { return ''; }
  }
  /* ترتيب الأسئلة الحالي كأرقام في D.exam — بيرجّع null لو فيه سؤال مش معروف */
  function orderOf(g) {
    if (!g || !g.q || g.q.length !== NQ) return null;
    var out = [], i, k;
    for (i = 0; i < g.q.length; i++) {
      k = D.exam.indexOf(g.q[i]);
      if (k < 0) return null;
      out.push(k);
    }
    return isPerm(out, NQ) ? out : null;
  }
  function goneOpts(g) {
    var out = [], btns = document.querySelectorAll('.opt'), opts = (g && g.opts) || [], i, t;
    for (i = 0; i < btns.length; i++) {
      if ((' ' + btns[i].className + ' ').indexOf(' gone ') >= 0) {
        t = opts[+btns[i].getAttribute('data-t')];
        if (typeof t === 'string') out.push(t);
      }
    }
    return out;
  }
  /* صورة كاملة للحالة أثناء مرحلة الأسئلة */
  function snapshot(g) {
    var order = orderOf(g);
    if (!order) return null;
    var c = g.cur || {}, i, k, wrong = [], w = g.wrong || [];
    for (i = 0; i < w.length; i++) {
      k = D.exam.indexOf(w[i]);
      if (k >= 0 && wrong.indexOf(k) < 0) wrong.push(k);
    }
    return {
      phase: 'q',
      order: order,
      i: Math.max(0, Math.min(g.i | 0, NQ)),
      streak: g.streak | 0,
      maxStreak: g.maxStreak | 0,
      pts: g.pts | 0,
      first: g.first | 0,
      lens: (typeof g.lens === 'number') ? g.lens : 2,
      wrong: wrong,
      cur: {
        tried: (c.tried || []).slice(),
        hinted: !!c.hinted,
        lensUsed: !!c.lensUsed,
        bookShown: !!c.bookShown,
        gone: goneOpts(g)
      }
    };
  }
  function buildG(order, st, upto) {
    var wrong = [], i, k;
    var w = (st && st.wrong) || [];
    for (i = 0; i < w.length; i++) {
      k = w[i];
      if (typeof k === 'number' && k >= 0 && k < NQ) wrong.push(D.exam[k]);
    }
    return {
      id: 'boss',
      v: { id: 'boss', title: 'التحدي الشهري', q: D.exam },
      q: order.map(function (k) { return D.exam[k]; }),
      i: upto,
      streak: (st && st.streak | 0) || 0,
      maxStreak: (st && st.maxStreak | 0) || 0,
      pts: (st && st.pts | 0) || 0,
      first: (st && st.first | 0) || 0,
      lens: (st && typeof st.lens === 'number') ? st.lens : 2,
      wrong: wrong,
      tries: 0,
      used: 0,
      cardsNext: true
    };
  }

  /* ---------------------------------------------------------------- الواجهة */
  function cardHtml(st) {
    var line, btn = 'كمّل من مكاني';
    if (st.phase === 'cards') {
      var ci = Math.max(0, Math.min((st.ci | 0) + 1, NC));
      line = 'وقفت عند بطاقة التفكير ' + DIG(ci) + ' من ' + DIG(NC);
    } else {
      var i = Math.max(0, Math.min(st.i | 0, NQ));
      if (i >= NQ) line = 'خلصت أسئلة الامتحان وباقي بطاقات التفكير';
      else { line = 'وقفت عند سؤال ' + DIG(i + 1) + ' من ' + DIG(NQ); btn = 'كمّل من سؤال ' + DIG(i + 1); }
    }
    return '<div class="card" id="mbxCard" style="border:2.5px solid #f6b93b">'
      + '<div style="display:flex;gap:10px;align-items:flex-start"><div style="font-size:2rem;line-height:1">🏆</div>'
      + '<div style="flex:1"><b>فيه امتحان مجمّع ناقص</b>'
      + '<div style="font-size:.92rem;color:#4b5563;margin-top:3px;line-height:1.7">' + line
      + ' · آخر مرة ' + when(st.ts) + '<br>التقدم محفوظ على الجهاز ده لوحده.</div></div></div>'
      + '<div class="pw" style="margin-top:10px">'
      + '<button class="btn" data-oc="mbxResume()">' + btn + '</button>'
      + '<button class="btn sec" data-oc="mbxRestart()">ابدأ من الأول (ترتيب جديد)</button>'
      + '</div>'
      + '<div style="margin-top:10px"><a href="#" data-oc="mbxClear(this)" style="color:#b91c1c;font-size:.85rem;font-weight:800">امسح الامتحان الناقص</a></div>'
      + '</div>';
  }

  function showChoice(st) {
    var app = X.app;
    if (!app) return;
    app.innerHTML = '<div class="top"><button class="btn ghost" data-oc="home()">← الخريطة</button></div>'
      + cardHtml(st);
    try { window.scrollTo(0, 0); } catch (e) {}
  }

  /* ---------------------------------------------------------------- الأفعال */
  function startFresh(prev) {
    clearRaw();
    phase = null;
    var prevOrder = (prev && prev.phase === 'q' && isPerm(prev.order, NQ)) ? prev.order.join(',') : '';
    var guard = 0, g, ord;
    do {
      rawBoss();
      g = X.getG();
      ord = g ? orderOf(g) : null;
      if (!prevOrder || !ord || ord.join(',') !== prevOrder) return;
      guard++;
    } while (guard < 4);
  }

  function applyState(st) {
    var g = X.getG();
    if (!g || !g.cur) return;
    var c = st.cur || {}, opts = g.opts || [], btns = document.querySelectorAll('.opt'), i, t;
    var tried = (c.tried || []).slice(), gone = c.gone || [];
    g.cur.tried = tried;
    g.cur.hinted = !!c.hinted;
    g.cur.lensUsed = !!c.lensUsed;
    g.cur.bookShown = !!c.bookShown;
    for (i = 0; i < btns.length; i++) {
      t = opts[+btns[i].getAttribute('data-t')];
      if (tried.indexOf(t) >= 0) btns[i].classList.add('no');
      if (gone.indexOf(t) >= 0) btns[i].classList.add('off', 'gone');
    }
    var fb = document.getElementById('fb');
    if (fb) {
      if (g.cur.bookShown) {
        fb.insertAdjacentHTML('afterbegin', '<div class="hint">📖 ارجع إلى ' + D.L[g.cur.q.l]
          + '<br><small>(الإجابة الصحيحة هنا بتديك نقاط أقل)</small></div>');
      } else if (tried.length) {
        fb.insertAdjacentHTML('afterbegin', '<div class="hint">لسه محتاجين نجرّب تاني، الخطأ بيعلّمنا'
          + '<br>📖 تلميح: ارجع إلى ' + D.L[g.cur.q.l] + ' وبعدها جرّب تاني.</div>');
      }
    }
  }

  function resumeQ(st) {
    if (!isPerm(st.order, NQ)) {
      clearRaw();
      try { X.toast('التقدم المحفوظ مش سليم، هنبدأ من الأول'); } catch (e) {}
      startFresh(null);
      return;
    }
    if ((st.i | 0) >= NQ) {            /* خلص الأسئلة وباقي البطاقات */
      X.setG(buildG(st.order, st, NQ));
      phase = 'cards';
      rawCards(0);
      return;
    }
    X.setG(buildG(st.order, st, st.i | 0));
    phase = 'q';
    rawAsk();
    applyState(st);
    var again = snapshot(X.getG());
    if (again) writeRaw(again);
  }

  function resumeCards(st) {
    var order = isPerm(st.order, NQ) ? st.order : D.exam.map(function (_, k) { return k; });
    X.setG(buildG(order, st, NQ));
    var ci = Math.max(0, st.ci | 0);
    phase = 'cards';
    if (ci === 0) { rawCards(0); return; }
    var cd = st.cd || {};
    X.setCD({ ok: cd.ok | 0, pts: cd.pts | 0, first: cd.first | 0, n: cd.n | 0, max: cd.max | 0 });
    rawCards(ci);
  }

  /* ---------------------------------------------------------------- اللفّ */
  var rawAsk = X.ask, rawPick = X.pick, rawBoss = X.boss, rawCards = X.cards,
      rawFin = X.fin, rawHome = X.home, rawRst = X.rst, rawLens = X.lens, rawBook = X.book;

  X.ask = function () {
    rawAsk.apply(this, arguments);
    var g = X.getG();
    phase = (g && g.id === 'boss') ? 'q' : null;
    if (phase !== 'q') return;
    var st = snapshot(g);
    if (st) writeRaw(st);
  };

  X.pick = function () {
    rawPick.apply(this, arguments);
    var g = X.getG();
    if (!g || g.id !== 'boss') return;
    if (g.cur && g.cur.done) {
      var st = snapshot(g);
      if (st) {
        st.i = Math.min((g.i | 0) + 1, NQ);
        st.cur = { tried: [], hinted: false, lensUsed: false, bookShown: false, gone: [] };
        writeRaw(st);
      }
    } else {
      var st2 = snapshot(g);
      if (st2) writeRaw(st2);
    }
  };

  /* العدسة والكتاب بيغيّروا حالة السؤال من غير إجابة، فلازم يتسجّلوا هم كمان */
  X.lens = function () {
    rawLens.apply(this, arguments);
    var g = X.getG();
    if (!g || g.id !== 'boss') return;
    var st = snapshot(g);
    if (st) writeRaw(st);
  };

  X.book = function () {
    rawBook.apply(this, arguments);
    var g = X.getG();
    if (!g || g.id !== 'boss') return;
    var st = snapshot(g);
    if (st) writeRaw(st);
  };

  X.cards = function (i) {
    rawCards.apply(this, arguments);
    var ci = (typeof i === 'number') ? (i | 0) : 0;
    if (ci >= NC) { clearRaw(); return; }
    var g = X.getG(), prev = readRaw() || {}, cd = X.getCD() || {};
    var isBoss = !!(g && g.id === 'boss');
    writeRaw({
      phase: 'cards',
      ci: ci,
      order: isBoss ? orderOf(g) : (prev.order || null),
      pts: isBoss ? (g.pts | 0) : (prev.pts | 0),
      first: isBoss ? (g.first | 0) : (prev.first | 0),
      maxStreak: isBoss ? (g.maxStreak | 0) : (prev.maxStreak | 0),
      streak: 0, lens: 2, wrong: prev.wrong || [],
      cur: { tried: [], hinted: false, lensUsed: false, bookShown: false, gone: [] },
      cd: { ok: cd.ok | 0, pts: cd.pts | 0, first: cd.first | 0, n: cd.n | 0, max: cd.max | 0 }
    });
  };

  X.fin = function () {
    rawFin.apply(this, arguments);
    clearRaw();
    phase = null;
  };

  X.home = function () {
    rawHome.apply(this, arguments);
    var st = readRaw();
    if (!hasProgress(st)) return;
    var app = X.app;
    if (!app) return;
    var bar = app.querySelector('.brandbar');
    if (bar) bar.insertAdjacentHTML('afterend', cardHtml(st));
    else app.insertAdjacentHTML('afterbegin', cardHtml(st));
  };

  X.boss = function () {
    var st = readRaw();
    if (hasProgress(st)) { showChoice(st); return; }
    startFresh(null);
  };

  X.rst = function (el) {
    var before = X.getS();
    var r = rawRst.apply(this, arguments);
    if (X.getS() !== before) {
      clearRaw();
      phase = null;
      X.home();            /* نعيد رسم الخريطة من غير بطاقة الامتحان الناقص */
    }
    return r;
  };

  /* أزرار البطاقة */
  FN.mbxResume = function () {
    var st = readRaw();
    if (!st) { X.home(); return; }
    if (st.phase === 'cards') resumeCards(st);
    else resumeQ(st);
  };
  FN.mbxRestart = function () {
    startFresh(readRaw());
  };
  FN.mbxClear = function (el) {
    if (!el || el.getAttribute('data-mbx-c') !== '1') {
      if (el) {
        el.setAttribute('data-mbx-c', '1');
        el.textContent = 'اضغط مرة أخرى للمسح';
      }
      return;
    }
    clearRaw();
    phase = null;
    X.home();
  };

  /* الصفحة بترسم الخريطة قبل ما الملف ده يتحمّل، فلو فيه امتحان ناقص بنعيد رسمها
     مرة واحدة عشان تظهر البطاقة. الخريطة إعادة رسمها آمنة (مفيش حالة بتضيع). */
  try {
    if (hasProgress(readRaw())) {
      X.home();
      window.scrollTo(0, 0);
      setTimeout(function () { try { window.scrollTo(0, 0); } catch (e) {} }, 80);
    }
  } catch (e) {}
})();

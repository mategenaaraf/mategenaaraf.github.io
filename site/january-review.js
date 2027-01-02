/* مراجعة يناير — محرّك مشترك لكل المواد.
   الاستخدام في أي صفحة مادة (3 سطور بس):
     <div data-january="KEY"></div>
     <script src="/banks/january/KEY.js" defer></script>
     <script src="/site/january-review.js" defer></script>
   البيانات كلها في banks/january/KEY.js تحت window.MGNJAN[KEY]
   الشكل: {key,title,subject,gradeLabel,term,book,minutes,pdf,questions:[{lvl,lvlShort,t,o[],a,n,p}]}
*/
(function () {
  'use strict';
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var LET = ['أ', 'ب', 'ج', 'د'];
  function ar(n) { return String(n).replace(/[0-9]/g, function (c) { return AR[+c]; }); }
  function arT(s) { return String(s == null ? '' : s).replace(/[0-9]/g, function (c) { return AR[+c]; }); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // عنوان المراجعة: البنوك اللي فيها revLabelFromTitle بتقرا العنوان من bank.title،
  // وأي بنك تاني بيمشي على السلوك القديم بالحرف: «مراجعة يناير».
  function revLabel(bank) {
    if (bank && bank.revLabelFromTitle) {
      var t = (bank.title || '').split('\u2014')[0].trim();
      if (t) return t;
    }
    return 'مراجعة يناير';
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function stars(n, total) {
    var t = total || 3, s = '';
    for (var i = 0; i < t; i++) s += (i < n ? '★' : '☆');
    return s;
  }
  function rating(pct) { return pct >= 85 ? 3 : (pct >= 60 ? 2 : (pct > 0 ? 1 : 0)); }

  /* ---- حفظ محلي: كل مراجعة ليها مفتاحها على الجهاز ---- */
  var SKEY = 'mbj:v1:';
  function lsGet(k) { try { var r = window.localStorage.getItem(k); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function lsDel(k) { try { window.localStorage.removeItem(k); } catch (e) {} }

  var CSS = ''
    + '.mgnj-card{background:#fffbeb;border:3px solid #f59e0b;border-radius:20px;padding:14px 16px;margin:14px 0;box-shadow:0 6px 0 #b4530922}'
    + '.mgnj-card .mgnj-t{font-weight:900;font-size:1.12rem;color:#7c2d12;display:flex;align-items:center;gap:8px}'
    + '.mgnj-card .mgnj-t .mgnj-s{color:#f59e0b;font-size:1.3rem}'
    + '.mgnj-card .mgnj-p{margin:6px 0 12px;color:#7c2d12;font-size:.92rem;line-height:1.8}'
    + '.mgnj-r{display:flex;gap:10px;flex-wrap:wrap}'
    + '.mgnj-b{font:inherit;font-weight:900;border:0;border-radius:14px;padding:12px 18px;cursor:pointer;background:#f59e0b;color:#3b2a00;box-shadow:0 4px 0 #b45309;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;min-height:48px;flex:1 1 180px}'
    + '.mgnj-b:active{transform:translateY(2px);box-shadow:0 2px 0 #b45309}'
    + '.mgnj-b.sec{background:#fff;color:#065f46;box-shadow:0 4px 0 #9ca3af}'
    + '.mgnj-ov{position:fixed;inset:0;z-index:999999;background:#052e22ee;display:flex;align-items:flex-start;justify-content:center;padding:10px;overflow:auto;direction:rtl}'
    + '.mgnj-panel{background:#fffdf5;border-radius:20px;max-width:720px;width:100%;margin:auto;box-shadow:0 10px 30px #0006;overflow:hidden}'
    + '.mgnj-top{display:flex;align-items:center;gap:8px;background:#065f46;color:#fff;padding:10px 12px;font-weight:800;font-size:.9rem;flex-wrap:wrap}'
    + '.mgnj-pill{background:#ffffff22;border-radius:999px;padding:4px 12px}'
    + '.mgnj-timer{margin-inline-start:auto;background:#fbbf24;color:#3b2a00;font-weight:900}'
    + '.mgnj-timer.low{background:#dc2626;color:#fff}'
    + '.mgnj-x{border:0;background:#ffffff22;color:#fff;border-radius:10px;font:inherit;font-weight:900;cursor:pointer;padding:4px 10px;min-height:34px}'
    + '.mgnj-prog{height:10px;background:#d1fae5}'
    + '.mgnj-prog i{display:block;height:100%;width:0;background:linear-gradient(90deg,#10b981,#fbbf24);transition:width .25s}'
    + '.mgnj-body{padding:16px}'
    + '.mgnj-q{font-size:1.08rem;line-height:2;font-weight:800;margin:0 0 14px;color:#10231b}'
    + '.mgnj-opts{display:grid;gap:10px}'
    + '.mgnj-opt{font:inherit;text-align:right;width:100%;min-height:52px;background:#fff;border:3px solid #a7f3d0;border-radius:16px;padding:11px 14px;font-size:1rem;line-height:1.9;color:#10231b;cursor:pointer;box-shadow:0 4px 0 #6ee7b7}'
    + '.mgnj-opt .mgnj-l{font-weight:900;margin-inline-end:6px;color:#065f46}'
    + '.mgnj-opt.on{border-color:#f59e0b;background:#fffbeb;box-shadow:0 4px 0 #f59e0b}'
    + '.mgnj-opt:active{transform:translateY(2px);box-shadow:0 2px 0 #6ee7b7}'
    + '.mgnj-nav{display:flex;gap:10px;margin-top:16px;flex-wrap:wrap}'
    + '.mgnj-big{font-size:2.2rem;font-weight:900;color:#065f46;text-align:center;margin:6px 0}'
    + '.mgnj-stars{font-size:2.4rem;letter-spacing:.15rem;text-align:center;color:#f59e0b;margin:2px 0 6px}'
    + '.mgnj-msg{text-align:center;font-weight:800;margin:0 0 12px}'
    + '.mgnj-lessons{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 14px}'
    + '.mgnj-ls{background:#ecfdf5;border:2px solid #a7f3d0;border-radius:999px;padding:5px 12px;font-size:.85rem;font-weight:800;color:#065f46}'
    + '.mgnj-ls b{color:#f59e0b;margin-inline-start:4px}'
    + '.mgnj-rev{margin-top:12px;border-top:2px dashed #cbd5e1;padding-top:10px}'
    + '.mgnj-item{background:#fff;border:2px solid #e5e7eb;border-radius:14px;padding:10px 12px;margin:0 0 8px}'
    + '.mgnj-item.bad{border-color:#fca5a5;background:#fef2f2}'
    + '.mgnj-item .mgnj-qq{font-weight:800;line-height:1.9;margin:0 0 4px}'
    + '.mgnj-item .mgnj-aa{font-size:.92rem;line-height:1.8;margin:0}'
    + '.mgnj-item .mgnj-nn{font-size:.82rem;color:#4b5563;line-height:1.7;margin:4px 0 0}'
    + '.mgnj-note{font-size:.85rem;color:#065f46;background:#ecfdf5;border:2px solid #a7f3d0;border-radius:12px;padding:7px 10px;margin:0 0 10px;line-height:1.7;font-weight:700}'
    + '.mgnj-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(46px,1fr));gap:8px;margin:6px 0 14px}'
    + '.mgnj-chip{font:inherit;font-weight:900;min-height:44px;border-radius:12px;border:2px solid #e5e7eb;background:#fff;color:#6b7280;cursor:pointer}'
    + '.mgnj-chip.on{border-color:#10b981;background:#ecfdf5;color:#065f46}'
    + '.mgnj-chip.now{box-shadow:0 0 0 3px #fbbf24}'
    + '.mgnj-legend{display:flex;gap:14px;flex-wrap:wrap;font-size:.82rem;color:#4b5563;margin:0 0 10px}'
    + '.mgnj-legend i{display:inline-block;width:12px;height:12px;border-radius:4px;margin-inline-end:5px;vertical-align:-1px}'
    + '.mgnj-hide{display:none!important}'
    + '@media (max-width:420px){.mgnj-body{padding:12px}.mgnj-q{font-size:1rem}}';

  function injectCSS() {
    if (document.getElementById('mgnj-css')) return;
    var s = document.createElement('style');
    s.id = 'mgnj-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function buildCard(bank) {
    var n = bank.questions.length;
    var sv = lsGet(SKEY + bank.key);
    var has = !!(sv && sv.v === 1 && sv.n === n && sv.a && sv.a.length === n);
    var answered = 0;
    if (has) { for (var z = 0; z < n; z++) if (sv.a[z] != null) answered++; }
    var c = el('div', 'mgnj-card');
    var where = has ? Math.max(1, Math.min((sv.i | 0) + 1, n)) : 0;
    c.innerHTML = '<div class="mgnj-t"><span class="mgnj-s">★</span> ' + esc(revLabel(bank)) + ' — ' + esc(bank.subject || '') + '</div>'
      + (has
        ? '<p class="mgnj-p">وقفت عند سؤال ' + ar(where) + ' من ' + ar(n) + ' · جاوبت ' + ar(answered) + ' سؤال. إجاباتك محفوظة على الجهاز، وتقدر تكمّل من نفس المكان.</p>'
        : '<p class="mgnj-p">' + ar(n) + ' سؤال على كل دروس المنهج · ' + ar(bank.minutes) + ' دقيقة · تقييم بالنجوم في الآخر.</p>')
      + '<div class="mgnj-r">'
      + (has
        ? '<button type="button" class="mgnj-b mgnj-start">كمّل من سؤال ' + ar(where) + '</button>'
          + '<button type="button" class="mgnj-b sec mgnj-fresh">ابدأ من الأول</button>'
        : '<button type="button" class="mgnj-b mgnj-start">ابدأ المراجعة</button>')
      + (bank.pdf ? '<a class="mgnj-b sec" href="' + esc(bank.pdf) + '" download>🖨️ ورقة الأسئلة PDF</a>' : '')
      + '</div>';
    return c;
  }

  function openExam(bank) {
    injectCSS();
    var Q = bank.questions, N = Q.length, total = bank.minutes * 60;
    var SK = SKEY + bank.key;
    var sv = lsGet(SK), resumed = false;
    var answers = new Array(N), idx = 0, left = total, timer = null, done = false;
    if (sv && sv.v === 1 && sv.n === N && sv.a && sv.a.length === N) {
      answers = sv.a.slice();
      idx = Math.max(0, Math.min(sv.i | 0, N - 1));
      left = Math.max(0, Math.min(sv.left == null ? total : (sv.left | 0), total));
      resumed = true;
    }

    var ov = el('div', 'mgnj-ov');
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    var panel = el('div', 'mgnj-panel');
    var top = el('div', 'mgnj-top');
    var countPill = el('span', 'mgnj-pill', '');
    var timerPill = el('span', 'mgnj-pill mgnj-timer', '');
    var closeBtn = el('button', 'mgnj-x', '✕');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'إغلاق');
    top.appendChild(countPill); top.appendChild(timerPill); top.appendChild(closeBtn);
    var prog = el('div', 'mgnj-prog', '<i></i>');
    var bar = prog.firstChild;
    var body = el('div', 'mgnj-body');
    panel.appendChild(top); panel.appendChild(prog); panel.appendChild(body);
    ov.appendChild(panel);
    document.body.appendChild(ov);
    document.body.style.overflow = 'hidden';

    function answeredCount() { var c = 0; for (var i = 0; i < N; i++) if (answers[i] != null) c++; return c; }

    /* الحفظ التلقائي: مع كل إجابة وكل تنقّل، وكل ١٠ ثواني، وعند القفل */
    function save() {
      if (done) return;
      lsSet(SK, { v: 1, n: N, a: answers, i: idx, left: left, ts: Date.now() });
      try {
        window.localStorage.setItem('mbl:v1', JSON.stringify({
          u: location.href.split('#')[0], t: revLabel(bank) + ' — ' + (bank.subject || ''),
          k: 'j', bk: bank.key, n: N, ts: Date.now()
        }));
      } catch (e) {}
    }

    function fmt(sec) {
      var m = Math.floor(Math.max(0, sec) / 60), ss = Math.max(0, sec) % 60;
      return '⏱ ' + ar(m) + ':' + (ss < 10 ? '٠' : '') + ar(ss);
    }
    function paintTimer() {
      timerPill.textContent = fmt(left);
      timerPill.className = 'mgnj-pill mgnj-timer' + (left <= 60 ? ' low' : '');
    }
    function startTimer() { if (timer === null && !done && left > 0) timer = setInterval(tick, 1000); }
    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

    function close() {
      stopTimer();
      save();
      document.body.style.overflow = '';
      if (ov.parentNode) ov.parentNode.removeChild(ov);
    }
    closeBtn.addEventListener('click', function () {
      if (!done && !window.confirm('تقفل المراجعة؟ إجاباتك محفوظة على الجهاز وهتكمّل من نفس السؤال.')) return;
      close();
    });

    /* المؤقت بيعد بس والصفحة مفتوحة وقدّام التلميذ؛ مع القفل بيقف ويتحفظ */
    function tick() {
      left--;
      paintTimer();
      if (left <= 0) { stopTimer(); finish(true); return; }
      if (left % 10 === 0) save();
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { stopTimer(); save(); }
      else if (!done) startTimer();
    });
    window.addEventListener('pagehide', function () { stopTimer(); save(); });

    function renderQuestion(firstAfterResume) {
      if (!done) startTimer();
      var q = Q[idx];
      countPill.textContent = 'سؤال ' + ar(idx + 1) + ' من ' + ar(N);
      bar.style.width = Math.round(answeredCount() / N * 100) + '%';
      var h = '';
      if (firstAfterResume) h += '<p class="mgnj-note">كمّلت من حيث وقفت — إجاباتك محفوظة على الجهاز.</p>';
      h += '<p class="mgnj-q">' + esc(arT(q.t)) + '</p><div class="mgnj-opts">';
      for (var i = 0; i < q.o.length; i++) {
        h += '<button type="button" class="mgnj-opt' + (answers[idx] === i ? ' on' : '') + '" data-i="' + i + '">'
          + '<span class="mgnj-l">' + LET[i] + ')</span>' + esc(arT(q.o[i])) + '</button>';
      }
      h += '</div><div class="mgnj-nav">'
        + (idx > 0 ? '<button type="button" class="mgnj-b sec mgnj-prev">السابق</button>' : '')
        + (idx < N - 1 ? '<button type="button" class="mgnj-b mgnj-next">التالي</button>' : '')
        + '<button type="button" class="mgnj-b sec mgnj-list">مراجعة قبل التسليم</button>'
        + '<button type="button" class="mgnj-b sec mgnj-fin">تسليم وإنهاء</button>'
        + '</div>';
      body.innerHTML = h;
      var opts = body.querySelectorAll('.mgnj-opt');
      for (var k = 0; k < opts.length; k++) {
        opts[k].addEventListener('click', function () {
          answers[idx] = +this.getAttribute('data-i');
          var all = body.querySelectorAll('.mgnj-opt');
          for (var z = 0; z < all.length; z++) all[z].className = 'mgnj-opt' + (all[z] === this ? ' on' : '');
          bar.style.width = Math.round(answeredCount() / N * 100) + '%';
          save();
        });
      }
      var nx = body.querySelector('.mgnj-next'); if (nx) nx.addEventListener('click', function () { idx++; renderQuestion(); save(); });
      var pv = body.querySelector('.mgnj-prev'); if (pv) pv.addEventListener('click', function () { idx--; renderQuestion(); save(); });
      body.querySelector('.mgnj-list').addEventListener('click', function () { reviewScreen(); });
      body.querySelector('.mgnj-fin').addEventListener('click', function () {
        var blank = N - answeredCount();
        if (blank && !window.confirm('فيه ' + ar(blank) + ' سؤال مش متجاوب. تسلّم برضه؟')) return;
        finish(false);
      });
      panel.scrollTop = 0;
      ov.scrollTop = 0;
    }

    /* شاشة المراجعة قبل التسليم: كل سؤال ورقمه، المتجاوب بلون، ودوسة تروح له */
    function reviewScreen() {
      if (!done) startTimer();
      var answered = answeredCount();
      countPill.textContent = 'مراجعة قبل التسليم';
      var h = '<p class="mgnj-msg">جاوبت ' + ar(answered) + ' من ' + ar(N) + ' · فاضل ' + ar(N - answered) + '</p>'
        + '<div class="mgnj-legend"><span><i style="background:#10b981"></i>اتجاوب</span>'
        + '<span><i style="background:#e5e7eb"></i>فاضل</span></div><div class="mgnj-grid">';
      for (var i = 0; i < N; i++) {
        h += '<button type="button" class="mgnj-chip' + (answers[i] != null ? ' on' : '') + (i === idx ? ' now' : '')
          + '" data-q="' + i + '">' + ar(i + 1) + '</button>';
      }
      h += '</div><div class="mgnj-nav"><button type="button" class="mgnj-b mgnj-backq">رجوع للسؤال ' + ar(idx + 1) + '</button>'
        + '<button type="button" class="mgnj-b mgnj-fin2">تسليم وإنهاء</button></div>';
      body.innerHTML = h;
      var chips = body.querySelectorAll('.mgnj-chip');
      for (var k = 0; k < chips.length; k++) {
        chips[k].addEventListener('click', function () {
          idx = +this.getAttribute('data-q');
          renderQuestion();
          save();
        });
      }
      body.querySelector('.mgnj-backq').addEventListener('click', function () { renderQuestion(); });
      body.querySelector('.mgnj-fin2').addEventListener('click', function () {
        var blank = N - answeredCount();
        if (blank && !window.confirm('فيه ' + ar(blank) + ' سؤال مش متجاوب. تسلّم برضه؟')) return;
        finish(false);
      });
      panel.scrollTop = 0;
      ov.scrollTop = 0;
    }

    function finish(byTime) {
      if (done) return;
      done = true;
      stopTimer();
      lsDel(SK);
      var score = 0, per = {}, wrong = [];
      for (var i = 0; i < N; i++) {
        var q = Q[i], ok = answers[i] === q.a;
        if (ok) score++;
        var key = q.lvlShort || q.lvl || '—';
        if (!per[key]) per[key] = { ok: 0, n: 0 };
        per[key].n++;
        if (ok) per[key].ok++;
        if (!ok) wrong.push(i);
      }
      var pct = Math.round(score / N * 100), st = rating(pct);
      lsSet('mbj:res:' + bank.key, { score: score, n: N, pct: pct, ts: Date.now() });
      try {
        var _rec = JSON.parse(window.localStorage.getItem('mbl:v1') || 'null');
        if (_rec && _rec.bk === bank.key) window.localStorage.removeItem('mbl:v1');
      } catch (e) {}

      /* خطاف دفتر أخطائي: حفظ الأخطاء محليًا بنفس صيغة mgn-mistakes-v1
         (انظر site/ideas.js) — لا يغيّر تقدم المراجعة ولا نتيجتها. */
      try {
        var _mk = JSON.parse(window.localStorage.getItem('mgn-mistakes-v1') || 'null') || { v: 1, mastered: 0, items: [] };
        if (!Array.isArray(_mk.items)) _mk.items = [];
        var _now = Date.now(), _day = new Date(_now); _day.setHours(0, 0, 0, 0);
        wrong.forEach(function (qi) {
          var qq = Q[qi];
          var _id = 'jan-' + bank.key + '-' + qi;
          var _ex = null;
          _mk.items.forEach(function (it) { if (it.id === _id) _ex = it; });
          if (_ex) { _ex.pick = answers[qi]; _ex.step = 0; _ex.due = _day.getTime() + 864e5; _ex.added = _now; }
          else _mk.items.push({ id: _id, q: qq.t, o: qq.o, a: qq.a, pick: answers[qi], note: qq.n || '', src: (bank.title || '') + (qq.lvlShort ? ' — ' + qq.lvlShort : ''), tag: revLabel(bank) + ': ' + (bank.subject || bank.key), added: _now, step: 0, due: _day.getTime() + 864e5 });
        });
        if (_mk.items.length > 400) _mk.items = _mk.items.slice(-400);
        window.localStorage.setItem('mgn-mistakes-v1', JSON.stringify(_mk));
      } catch (e) {}
      countPill.textContent = 'النتيجة';
      var used = total - Math.max(0, left);
      timerPill.textContent = byTime ? '⌛ خلص الوقت' : '⏱ ' + ar(Math.floor(used / 60)) + ':' + (used % 60 < 10 ? '٠' : '') + ar(used % 60);
      bar.style.width = '100%';
      var h = '<p class="mgnj-big">' + ar(score) + ' / ' + ar(N) + '</p>'
        + '<div class="mgnj-stars">' + stars(st, 3) + '</div>'
        + '<p class="mgnj-msg">' + (byTime ? 'خلص الوقت — ' : '') + ar(pct) + '٪ · ' + (st === 3 ? 'ممتاز، جاهز للامتحان' : st === 2 ? 'كويس، محتاج مراجعة بسيطة' : 'محتاج تراجع الدروس تاني') + '</p>'
        + '<div class="mgnj-lessons">';
      for (var lk in per) {
        if (!Object.prototype.hasOwnProperty.call(per, lk)) continue;
        var lp = Math.round(per[lk].ok / per[lk].n * 100);
        h += '<span class="mgnj-ls">' + esc(arT(lk)) + ' <b>' + stars(rating(lp), 3) + '</b></span>';
      }
      h += '</div><div class="mgnj-r">'
        + '<button type="button" class="mgnj-b mgnj-again">أعد المحاولة</button>'
        + (bank.pdf ? '<a class="mgnj-b sec" href="' + esc(bank.pdf) + '" download>🖨️ ورقة الأسئلة PDF</a>' : '')
        + '<button type="button" class="mgnj-b sec mgnj-showrev">الإجابات والمراجعة</button>'
        + '<a class="mgnj-b sec" href="/site/mistakes.html">📓 دفتر أخطائي</a>'
        + '<button type="button" class="mgnj-b sec mgnj-close2">إغلاق</button>'
        + '</div><div class="mgnj-rev mgnj-hide">';
      if (!wrong.length) {
        h += '<p class="mgnj-msg">كل الإجابات صح 🎉</p>';
      } else {
        for (var w = 0; w < wrong.length; w++) {
          var qi = wrong[w], qq = Q[qi];
          h += '<div class="mgnj-item bad"><p class="mgnj-qq">' + ar(qi + 1) + '. ' + esc(arT(qq.t)) + '</p>'
            + '<p class="mgnj-aa">إجابتك: ' + (answers[qi] == null ? 'مفيش' : LET[answers[qi]] + ') ' + esc(arT(qq.o[answers[qi]]))) + '</p>'
            + '<p class="mgnj-aa"><b>الصح: ' + LET[qq.a] + ') ' + esc(arT(qq.o[qq.a])) + '</b></p>'
            + (qq.n ? '<p class="mgnj-nn">' + esc(arT(qq.n)) + (qq.p ? ' — ص ' + arT(qq.p) : '') + '</p>' : '')
            + '</div>';
        }
      }
      h += '</div>';
      body.innerHTML = h;
      body.querySelector('.mgnj-again').addEventListener('click', function () {
        idx = 0; left = total; answers = new Array(N); done = false;
        lsDel(SK);
        paintTimer();
        renderQuestion();
      });
      body.querySelector('.mgnj-close2').addEventListener('click', close);
      body.querySelector('.mgnj-showrev').addEventListener('click', function () {
        var r = body.querySelector('.mgnj-rev');
        r.classList.toggle('mgnj-hide');
        this.textContent = r.classList.contains('mgnj-hide') ? 'الإجابات والمراجعة' : 'إخفاء الإجابات';
      });
      ov.scrollTop = 0;
    }

    paintTimer();
    renderQuestion(resumed);
  }

  function mountAll() {
    var hosts = document.querySelectorAll('[data-january]');
    if (!hosts.length) return;
    injectCSS();
    for (var i = 0; i < hosts.length; i++) {
      (function (host) {
        var key = host.getAttribute('data-january');
        var bank = (window.MGNJAN || {})[key];
        if (!bank || !bank.questions || !bank.questions.length) {
          host.innerHTML = '<div class="mgnj-card"><div class="mgnj-t">مراجعة يناير</div><p class="mgnj-p">بيانات المراجعة مش متحمّلة.</p></div>';
          return;
        }
        var card = buildCard(bank);
        host.appendChild(card);
        card.querySelector('.mgnj-start').addEventListener('click', function () { openExam(bank); });
        var fresh = card.querySelector('.mgnj-fresh');
        if (fresh) fresh.addEventListener('click', function () {
          if (!window.confirm('تبدأ من الأول؟ إجاباتك المحفوظة هتتشال.')) return;
          lsDel(SKEY + bank.key);
          openExam(bank);
        });
        /* الشريط بيبعت #mbj عشان المراجعة تفتح على طول */
        if (/[?&]mbj=1/.test(location.search) || location.hash === '#mbj') {
          try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
          openExam(bank);
        }
      })(hosts[i]);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountAll);
  else mountAll();
  window.MGNJan = { open: openExam, mountAll: mountAll };
})();

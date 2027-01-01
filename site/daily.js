/* سؤال اليوم — عرض واختيار حتمي حسب تاريخ القاهرة، وسلسلة أيام في localStorage.
   كل إجابة بتيجي من نص حلقة منشورة، ومصدرها ظاهر تحتها. */
(function () {
  'use strict';
  var host = document.getElementById('mbDaily');
  if (!host) return;
  /* حجز ارتفاع البطاقة من أول لحظة فلا يدفع المحتوى تحتها عند وصول البيانات */
  host.style.minHeight = '360px';
  function start() {
  if (!window.MB_DAILY || !window.MB_DAILY.length) { host.style.minHeight = ''; return; }

  var LIST = window.MB_DAILY;
  var KEY = 'mbdaily:v1';

  function lsGet(k) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function ar(n) { return String(n).replace(/[0-9]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'[+c]; }); }

  // تاريخ القاهرة بصيغة YYYY-MM-DD
  function cairoDay() {
    try {
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit'
      }).formatToParts(new Date());
      var v = {}; parts.forEach(function (x) { v[x.type] = x.value; });
      return v.year + '-' + v.month + '-' + v.day;
    } catch (e) {
      var d = new Date();
      return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    }
  }
  function dayNumber(day) {
    var t = Date.parse(day + 'T00:00:00Z');
    return Math.floor((isNaN(t) ? 0 : t) / 86400000);
  }

  var day = cairoDay();
  var idx = ((dayNumber(day) % LIST.length) + LIST.length) % LIST.length;
  var item = LIST[idx];

  var st = lsGet(KEY) || {};
  var streak = st.streak || 0;
  var answeredToday = st.day === day;

  var css = document.createElement('style');
  css.textContent =
    '.mbd{background:#fffbeb;border:2px solid #f59e0b;border-radius:18px;padding:12px 14px;margin:12px 0;' +
    'box-shadow:0 4px 0 #b4530922;color:#7c2d12;font-size:.94rem}' +
    '.mbd h3{margin:0 0 6px;font-size:.82rem;color:#b45309;font-weight:900;letter-spacing:.2px}' +
    '.mbd .q{font-weight:800;margin:0 0 10px;line-height:1.6;color:#3f2a12}' +
    '.mbd button.o{display:block;box-sizing:border-box;width:100%;text-align:right;margin:6px 0;padding:10px 12px;border:2px solid #e7c99a;' +
    'border-radius:12px;background:#fff;font:inherit;font-weight:700;color:#3f2a12;cursor:pointer}' +
    '.mbd button.o:disabled{opacity:.95;cursor:default}' +
    '.mbd button.o.ok{border-color:#10b981;background:#ecfdf5;color:#065f46}' +
    '.mbd button.o.no{border-color:#ef4444;background:#fef2f2;color:#991b1b}' +
    '.mbd .ans{margin:10px 0 0;padding:10px 12px;background:#fff;border-radius:12px;border:1px dashed #d6b483}' +
    '.mbd .ans b{color:#065f46}' +
    '.mbd .src{margin:8px 0 0;font-size:.8rem;color:#92400e;line-height:1.7}' +
    '.mbd .src a{color:#065f46;font-weight:800;white-space:nowrap}' +'.mbd .src.l{margin-top:4px}' +
    '.mbd .note{margin:8px 0 0;font-size:.76rem;color:#92400e;opacity:.95}' +
    '.mbd .streak{font-size:.78rem;font-weight:800;color:#b45309;margin-top:8px}' +
    '.mbd .share{display:flex;gap:8px;margin-top:10px}.mbd .share a{flex:1;text-align:center;text-decoration:none;font-weight:900;border-radius:999px;padding:9px 6px;color:#fff}.mbd .share .wa{background:#128c4a}.mbd .share .fb{background:#1877f2}';
  document.head.appendChild(css);

  function render() {
    var h = '<h3>سؤال اليوم</h3><p class="q">' + esc(item.q) + '</p>';
    for (var i = 0; i < item.o.length; i++) {
      h += '<button type="button" class="o" data-i="' + i + '">' + ar(i + 1) + '. ' + esc(item.o[i]) + '</button>';
    }
    h += '<div class="reveal"></div>';
    var shareText = 'سؤال سريع من «ماتيجي نعرف» — اختبر نفسك وشارك السؤال: ' + item.q + ' https://mategenaaraf.github.io/site/#daily';
    h += '<div class="share"><a class="wa" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=' + encodeURIComponent(shareText) + '">شارك على واتساب</a>'
      + '<a class="fb" target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent('https://mategenaaraf.github.io/site/#daily') + '">شارك على فيسبوك</a></div>';
    host.innerHTML = h;
    var box = document.createElement('div');
    box.className = 'mbd';
    while (host.firstChild) box.appendChild(host.firstChild);
    host.appendChild(box);

    var btns = box.querySelectorAll('button.o');
    for (var j = 0; j < btns.length; j++) {
      btns[j].addEventListener('click', function () { answer(parseInt(this.getAttribute('data-i'), 10), box); });
    }
    if (answeredToday && typeof st.pick === 'number') answer(st.pick, box, true);
  }

  function answer(pick, box, silent) {
    var btns = box.querySelectorAll('button.o');
    for (var i = 0; i < btns.length; i++) {
      btns[i].disabled = true;
      if (i === item.a) btns[i].classList.add('ok');
      else if (i === pick) btns[i].classList.add('no');
    }
    var right = pick === item.a;
    var r = box.querySelector('.reveal');
    r.innerHTML = '<div class="ans"><b>' + (right ? 'إجابة صح ✓' : 'الإجابة الصح: ' + esc(item.o[item.a])) + '</b><br>'
      + esc(item.from) + '</div>'
      + '<p class="src">المصدر: ' + ar(esc(item.src)) + '</p>'
      + '<p class="src l"><a href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer">نص الفتوى ↗</a>'
      + ' <a href="https://www.youtube.com/watch?v=' + esc(item.yt) + '" target="_blank" rel="noopener noreferrer">الحلقة ' + ar(parseInt(item.n, 10)) + ' ↗</a></p>'
      + '<p class="note">ده تبسيط لفتوى منشورة من مصدرها، مش فتوى جديدة. الصوت والرسم في الحلقات اصطناعيان.</p>';

    if (silent) return;
    var prev = lsGet(KEY) || {};
    var yesterday = new Date(Date.parse(day + 'T00:00:00Z') - 86400000).toISOString().slice(0, 10);
    var s = prev.streak || 0;
    if (prev.day !== day) s = (prev.day === yesterday) ? s + 1 : 1;
    lsSet(KEY, { day: day, pick: pick, streak: s });
    st = { day: day, pick: pick, streak: s };
    var stEl = box.querySelector('.streak');
    if (!stEl) {
      stEl = document.createElement('div');
      stEl.className = 'streak';
      box.appendChild(stEl);
    }
    stEl.textContent = 'سلسلة أيامك: ' + ar(s) + (s === 1 ? ' يوم' : ' يوم');
  }

  render();
  host.style.minHeight = '';
  }
  /* البيانات (45KB) لا تُطلب إلا عند اقتراب البطاقة من الشاشة؛
     ولو الصفحة حمّلتها أصلًا نبدأ فورًا كما كان. */
  if (window.MB_DAILY) start();
  else {
    var loadData = function () {
      var s = document.createElement('script');
      s.src = '/site/daily-data.js';
      s.onload = start;
      s.onerror = function () { host.style.minHeight = ''; };
      document.head.appendChild(s);
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); loadData(); }
      }, { rootMargin: '800px' });
      io.observe(host);
    } else loadData();
  }
})();

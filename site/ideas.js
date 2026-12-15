/* ماتيجي نعرف — نواة أفكار 15 ديسمبر 2026.
   كل البيانات على جهاز الزائر (localStorage) — بلا خادم وبلا حسابات.
   دفتر الأخطاء: مفتاح واحد mgn-mistakes-v1 بصيغة قابلة للتوسع:
   {v:1, mastered:N, items:[{id,q,o[],a,pick,note,src,tag,added,due,step}]}
   أي لعبة/امتحان يقدر يحفظ خطأ بنفس الصيغة (انظر خطاف january-review.js). */
(function (global) {
  'use strict';
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (c) { return AR[+c]; }); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function lsGet(k) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }

  /* ---------- بذرة حتمية: نفس الرابط = نفس الأسئلة عند الصديق ---------- */
  function hashSeed(s) {
    var h = 2166136261;
    s = String(s);
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    var a = hashSeed(seed) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function seededPick(pool, n, seed) {
    var idx = pool.map(function (_, i) { return i; });
    var r = rng(seed);
    for (var i = idx.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1));
      var t = idx[i]; idx[i] = idx[j]; idx[j] = t;
    }
    return idx.slice(0, Math.min(n, idx.length)).map(function (i) { return pool[i]; });
  }
  function newSeed() {
    return Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
  }

  /* ---------- دفتر أخطائي ---------- */
  var MKEY = 'mgn-mistakes-v1';
  var INTERVALS = [1, 3, 7, 14]; /* أيام: بكرة، بعد ٣، بعد أسبوع، بعد أسبوعين */
  function mLoad() {
    var d = lsGet(MKEY);
    if (!d || !Array.isArray(d.items)) return { v: 1, mastered: 0, items: [] };
    return d;
  }
  function mSave(d) { return lsSet(MKEY, d); }
  function dayStart(ts) { var d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); }
  var Mistakes = {
    key: MKEY,
    intervals: INTERVALS,
    all: function () { return mLoad(); },
    due: function (now) {
      now = now || Date.now();
      return mLoad().items.filter(function (it) { return it.due <= now; });
    },
    /* item: {q,o,a,pick,note,src,tag} — الشرح كما هو من البنك، لا شرح جديد */
    add: function (item) {
      if (!item || !item.q || !Array.isArray(item.o) || typeof item.a !== 'number') return false;
      var d = mLoad();
      var id = hashSeed((item.tag || '') + '|' + item.q).toString(36);
      var ex = null;
      for (var i = 0; i < d.items.length; i++) if (d.items[i].id === id) ex = d.items[i];
      var now = Date.now();
      if (ex) {
        ex.pick = item.pick; ex.step = 0;
        ex.due = dayStart(now) + INTERVALS[0] * 864e5;
        ex.added = now;
      } else {
        d.items.push({
          id: id, q: item.q, o: item.o, a: item.a,
          pick: (typeof item.pick === 'number' ? item.pick : null),
          note: item.note || '', src: item.src || '', tag: item.tag || '',
          added: now, step: 0, due: dayStart(now) + INTERVALS[0] * 864e5
        });
      }
      if (d.items.length > 400) d.items = d.items.slice(-400);
      return mSave(d);
    },
    addMany: function (items) {
      var n = 0;
      (items || []).forEach(function (it) { if (Mistakes.add(it)) n++; });
      return n;
    },
    /* مراجعة: صح = خطوة لقدام بفاصل أطول، وبعد آخر خطوة يخرج بإتقان.
       غلط = يرجع لأول فاصل. يرجع {mastered:bool, due:ts} */
    review: function (id, correct) {
      var d = mLoad(), now = Date.now(), out = { mastered: false, due: null };
      for (var i = 0; i < d.items.length; i++) {
        if (d.items[i].id !== id) continue;
        var it = d.items[i];
        if (correct) {
          it.step = (it.step || 0) + 1;
          if (it.step >= INTERVALS.length) {
            d.items.splice(i, 1);
            d.mastered = (d.mastered || 0) + 1;
            out.mastered = true;
          } else {
            it.due = dayStart(now) + INTERVALS[it.step] * 864e5;
            out.due = it.due;
          }
        } else {
          it.step = 0;
          it.due = dayStart(now) + INTERVALS[0] * 864e5;
          out.due = it.due;
        }
        break;
      }
      mSave(d);
      return out;
    },
    remove: function (id) {
      var d = mLoad();
      d.items = d.items.filter(function (it) { return it.id !== id; });
      return mSave(d);
    }
  };

  /* ---------- تذكير التقويم .ics (توقيت محلي على جهاز الزائر) ---------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function icsDate(d) {
    return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) +
      'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00';
  }
  function icsEscape(s) {
    return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;')
      .replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
  }
  function fold(line) {
    /* طيّ أسطر ICS عند مسافة قبل ٦٠ حرفًا، دون كسر كلمة أو هروب \\n أو رابط */
    var out = [];
    while (line.length > 60) {
      var cut = line.lastIndexOf(' ', 60);
      if (cut < 20) cut = 60;
      if (line[cut - 1] === '\\') cut--;
      out.push(line.slice(0, cut));
      line = ' ' + line.slice(cut); /* المسافة الأصلية تبقى بعد علامة الطيّ */
    }
    out.push(line);
    return out.join('\r\n');
  }
  function nextWeekday(day, hour, minute, from) {
    var d = new Date(from || Date.now());
    d.setHours(hour, minute, 0, 0);
    var add = (day - d.getDay() + 7) % 7;
    if (add === 0 && d.getTime() <= (from || Date.now())) add = 7;
    d.setDate(d.getDate() + add);
    return d;
  }
  var SITE = 'https://mategenaaraf.github.io';
  function buildICS(opts, from) {
    opts = opts || {};
    var events = [];
    function ev(uid, start, rrule, summary, desc, url) {
      var end = new Date(start.getTime() + 15 * 60000);
      events.push([
        'BEGIN:VEVENT',
        'UID:' + uid + '@mategenaaraf.github.io',
        'DTSTAMP:' + icsDate(new Date(from || Date.now())) + 'Z',
        'DTSTART:' + icsDate(start),
        'DTEND:' + icsDate(end),
        'RRULE:' + rrule,
        fold('SUMMARY:' + icsEscape(summary)),
        fold('DESCRIPTION:' + icsEscape(desc + '\n' + url)),
        'URL:' + url,
        'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY',
        fold('DESCRIPTION:' + icsEscape(summary)),
        'END:VALARM',
        'END:VEVENT'
      ].join('\r\n'));
    }
    if (opts.fast !== false) {
      ev('mgn-fast-sun', nextWeekday(0, 20, 0, from), 'FREQ=WEEKLY;BYDAY=SU',
        '🌙 بكرة الاثنين — ناوي تصوم؟',
        'تذكير بصيام الاثنين. افتح يومك في ماتيجي نعرف:', SITE + '/site/today.html');
      ev('mgn-fast-wed', nextWeekday(3, 20, 0, from), 'FREQ=WEEKLY;BYDAY=WE',
        '🌙 بكرة الخميس — ناوي تصوم؟',
        'تذكير بصيام الخميس. افتح يومك في ماتيجي نعرف:', SITE + '/site/today.html');
    }
    if (opts.salat !== false) {
      ev('mgn-salat-thu', nextWeekday(4, 18, 30, from), 'FREQ=WEEKLY;BYDAY=TH',
        '🤲 ليلة الجمعة — الصلاة على النبي ﷺ',
        'ساعة تقريبية بعد المغرب؛ الموعد الشرعي حسب أذان المغرب في بلدك. الأذكار:', SITE + '/site/adhkar.html');
    }
    if (opts.friday !== false) {
      ev('mgn-friday', nextWeekday(5, 8, 0, from), 'FREQ=WEEKLY;BYDAY=FR',
        '🕌 صباح الجمعة — سؤال اليوم وورقة العيلة',
        'ابدأ جمعتك بسؤال اليوم ونشاط العيلة:', SITE + '/site/today.html');
    }
    if (opts.daily !== false) {
      var d0 = new Date(from || Date.now());
      d0.setHours(9, 0, 0, 0);
      if (d0.getTime() <= (from || Date.now())) d0.setDate(d0.getDate() + 1);
      ev('mgn-daily', d0, 'FREQ=DAILY',
        '❓ سؤال اليوم في ماتيجي نعرف',
        'سؤال واحد كل يوم بمصدره:', SITE + '/site/today.html');
    }
    return ['BEGIN:VCALENDAR', 'VERSION:2.0',
      'PRODID:-//mategenaaraf//reminders//AR',
      'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'X-WR-CALNAME:ماتيجي نعرف']
      .concat(events).concat(['END:VCALENDAR']).join('\r\n') + '\r\n';
  }
  function download(name, blob) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  }

  /* ---------- حصادك: قراءة مفاتيح التقدم الحقيقية فقط (نفس مفاتيح الجواز) ---------- */
  function harvest() {
    var daily = lsGet('mbdaily:v1') || {};
    var naw = lsGet('nawawi_done');
    var az = lsGet('az4') || {};
    var tf = lsGet('mgn-truefalse:v1') || {};
    var wa = lsGet('mgn-whoami:v1') || {};
    var oe = lsGet('mgn-order-events:v1') || {};
    var fam = lsGet('mgn-family:v1') || {};
    var ct = lsGet('mgn-complete-text:v1') || {};
    var worship = lsGet('worship_v1') || {};
    var favs = lsGet('mgn-favs-v1') || [];
    var subjQ = 0, levels = 0, jan = 0;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k) continue;
        if (k.indexOf('mbjp:v1:') === 0) { var s = lsGet(k); if (s && s.h) subjQ += s.h.length; }
        else if (k.indexOf('mbj:v1') === 0) { var j = lsGet(k); if (j && j.a) jan += j.a.filter(function (x) { return x != null; }).length; }
        else if (k.indexOf('mb-') === 0) { var m = lsGet(k); if (m && m.done) levels += Object.keys(m.done).filter(function (x) { return x !== 'boss'; }).length; }
      }
    } catch (e) {}
    var worshipDays = worship.days ? Object.keys(worship.days).length : 0;
    var games = (tf.games || 0) + (oe.games || 0) + (fam.games || 0) + (ct.games || 0) + (az.rounds || 0);
    var stats = [
      { n: daily.streak || 0, label: 'يوم سلسلة سؤال اليوم', show: true },
      { n: subjQ + jan, label: 'سؤال مذاكرة ومراجعة جاوبته', show: true },
      { n: games, label: 'جولة لعب وتحدي', show: true },
      { n: levels, label: 'مستوى مذاكرة منجز', show: levels > 0 },
      { n: Array.isArray(naw) ? naw.length : 0, label: 'حديث من الأربعين النووية', show: Array.isArray(naw) && naw.length > 0 },
      { n: wa.known || 0, label: 'شخصية عرفتها في «من أنا؟»', show: (wa.known || 0) > 0 },
      { n: worshipDays, label: 'يوم مسجل في تحدي ٧ أيام', show: worshipDays > 0 },
      { n: Array.isArray(favs) ? favs.length : 0, label: 'صفحة مفضلة عندك', show: Array.isArray(favs) && favs.length > 0 },
      { n: mLoad().mastered || 0, label: 'سؤال أتقنته في دفتر أخطائي', show: (mLoad().mastered || 0) > 0 }
    ];
    var total = stats.reduce(function (s, x) { return s + x.n; }, 0);
    var title = total === 0 ? 'بذرة معرفة 🌱'
      : total < 10 ? 'مستكشف المعرفة 🧭'
      : total < 40 ? 'بطل المذاكرة 📚'
      : total < 120 ? 'صيّاد الكنوز 🏆'
      : 'أسطورة ماتيجي نعرف 🌙';
    return { stats: stats, total: total, title: title, hasProgress: total > 0 };
  }

  /* ---------- بطاقة صورة للمشاركة/التنزيل (Canvas على الجهاز) ---------- */
  function wrapText(ctx, text, x, y, maxW, lh) {
    var words = String(text).split(' '), line = '', yy = y;
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, x, yy); yy += lh; line = words[i];
      } else line = test;
    }
    if (line) { ctx.fillText(line, x, yy); yy += lh; }
    return yy;
  }
  function cardCanvas(headline, sub, lines, footer) {
    var c = document.createElement('canvas');
    c.width = 1080; c.height = 1350;
    var x = c.getContext('2d');
    var g = x.createLinearGradient(0, 0, 0, 1350);
    g.addColorStop(0, '#0d4a3a'); g.addColorStop(1, '#082d24');
    x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
    x.strokeStyle = '#c9962e'; x.lineWidth = 6;
    x.strokeRect(36, 36, 1008, 1278);
    x.textAlign = 'center'; x.direction = 'rtl';
    x.fillStyle = '#f2c14e';
    x.font = '800 54px Cairo, Tahoma, sans-serif';
    x.fillText('🌙 ماتيجي نعرف', 540, 150);
    x.fillStyle = '#ffffff';
    x.font = '900 76px Cairo, Tahoma, sans-serif';
    var y = wrapText(x, headline, 540, 280, 920, 96);
    if (sub) {
      x.fillStyle = '#f2c14e';
      x.font = '800 52px Cairo, Tahoma, sans-serif';
      y = wrapText(x, sub, 540, y + 26, 920, 72);
    }
    x.fillStyle = '#fdf6e0';
    x.font = '700 46px Cairo, Tahoma, sans-serif';
    (lines || []).slice(0, 6).forEach(function (ln) {
      y = wrapText(x, ln, 540, y + 34, 900, 62);
    });
    x.fillStyle = '#f2c14e';
    x.font = '800 40px Cairo, Tahoma, sans-serif';
    x.fillText(footer || 'mategenaaraf.github.io', 540, 1240);
    return c;
  }
  function shareCanvas(canvas, name, text) {
    return new Promise(function (resolve) {
      canvas.toBlob(function (blob) {
        if (!blob) { resolve('fail'); return; }
        var file = null;
        try { file = new File([blob], name, { type: 'image/png' }); } catch (e) {}
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], text: text || '' })
            .then(function () { resolve('shared'); })
            .catch(function () { download(name, blob); resolve('downloaded'); });
        } else {
          download(name, blob);
          resolve('downloaded');
        }
      }, 'image/png');
    });
  }
  function copyText(t) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(t).then(function () { return true; }, function () { return false; });
    }
    return Promise.resolve(false);
  }
  function shareLink(url, text) {
    if (navigator.share) {
      return navigator.share({ url: url, text: text || '' })
        .then(function () { return 'shared'; })
        .catch(function () { return copyText(url).then(function (ok) { return ok ? 'copied' : 'fail'; }); });
    }
    return copyText(url).then(function (ok) { return ok ? 'copied' : 'fail'; });
  }

  global.MGN = {
    ar: ar, esc: esc, lsGet: lsGet, lsSet: lsSet,
    rng: rng, seededPick: seededPick, newSeed: newSeed, hashSeed: hashSeed,
    Mistakes: Mistakes, buildICS: buildICS, download: download,
    harvest: harvest, cardCanvas: cardCanvas, shareCanvas: shareCanvas,
    copyText: copyText, shareLink: shareLink, SITE: SITE
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = global.MGN;
})(typeof window !== 'undefined' ? window : globalThis);

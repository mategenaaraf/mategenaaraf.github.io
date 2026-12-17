/*!
 * page-return.js — «ارجع للصفحة» | موديول مستقل لصفحات مذاكرة بلعبة
 *
 * بيحوّل شارة «صفحة N» (span.pg) اللي الصفحة بترسمها بعد الإجابة لزرار
 * بيفتح عارض ملء الشاشة بصورة الصفحة الأصلية (ورقة النموذج أو صفحة الكتاب).
 *
 * بيقرا من الصفحة (كلها اختيارية):
 *   DATA.paper        = {"1": "paper/page-1.jpg"}            خريطة صريحة: رقم الصفحة ← مسار الصورة
 *   DATA.paperDir     = "img"                                مجلد الصور
 *   DATA.paperFile    = "f1-{n3}.png"                        قالب اسم الملف
 *   DATA.paperPath    = "paper/book-p{n3}.png"               قالب المسار الكامل (بيغلب اللي فوقه)
 *   DATA.paperCaption = "صفحة {n} من الكتاب"                 عنوان العارض (اختياري)
 *
 * القوالب: {p} و {n} = رقم الصفحة بأرقام لاتينية، {n2} / {n3} = بنفس عدد الخانات.
 * لو الصفحة مظبطتش أي مسار، الافتراضي: paper/p{n3}.png
 *
 * مفيش اعتماد على أي كود تاني في الصفحة، ومفيش أي تعديل في بيانات الأسئلة.
 */
(function () {
  'use strict';

  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  var failed = {};    // مسارات صور فشلت في التحميل
  var ready = {};     // مسارات اتأكد إنها بتحمّل
  var probing = {};   // مسارات بيتأكد منها دلوقتي
  var waiting = {};   // شارات مستنية نتيجة التأكد
  var DEFAULT_PATH = 'paper/p{n3}.png';   // الافتراضي لو الصفحة مظبطتش أي مسار

  /* ---------- أدوات ---------- */
  function toLatin(v) {
    return String(v == null ? '' : v).replace(/[٠-٩]/g, function (c) {
      return String(AR_DIGITS.indexOf(c));
    });
  }
  function clean(v) {
    var s = toLatin(v).trim();
    if (!s || s === 'undefined' || s === 'null') return '';
    return s;
  }
  function dataObj() {
    try { if (typeof DATA !== 'undefined' && DATA) return DATA; } catch (e) {}
    return window.DATA || null;
  }
  function arNum(n) {
    try { if (typeof ar === 'function') return ar(n); } catch (e) {}
    return String(n);
  }
  function pad(num, len) {
    var s = String(num);
    while (s.length < len) s = '0' + s;
    return s;
  }

  /* ---------- مسار صورة الصفحة ---------- */
  // رقم صفحة صحيح: لازم يكون عدد صحيح أكبر من صفر.
  // ٠ أو سالب أو "3:93" أو "٨أ" أو فراغ → 0 (يعني مفيش صفحة، ومفيش زرار خالص).
  function pageNumber(v) {
    var s = clean(v);
    if (!/^[0-9]+$/.test(s)) return 0;
    var n = parseInt(s, 10);
    return (isFinite(n) && n > 0) ? n : 0;
  }

  // بيرجع {src, label} لو الصفحة ليها صورة، أو null لو مفيش.
  function paperFor(p) {
    var raw = clean(p);
    var n = pageNumber(raw);
    if (!n) return null;
    var num = String(n);

    var D = dataObj() || {};
    var label = String(p).trim();
    var src = '';

    var map = D.paper;
    if (map && typeof map === 'object') {
      var hit = map[raw];
      if (hit == null) hit = map[num];
      if (hit == null) hit = map[label];
      if (hit != null) {
        if (typeof hit === 'string') {
          src = hit;
        } else if (hit && typeof hit === 'object') {
          src = hit.src || '';
          if (hit.label) label = String(hit.label);
        }
      }
    }

    // ٢) قالب المسار: DATA.paperPath، أو DATA.paperDir + DATA.paperFile، وإلا الافتراضي.
    if (!src) {
      src = fillTemplate(pathTemplate(D), num);
    }

    src = String(src || '').trim();
    if (!src || src === 'undefined' || src === 'null') return null;
    if (failed[src]) return null;
    return { src: src, label: label };
  }

  // قالب مسار الصورة اللي الصفحة بتحدده (اختياري).
  function pathTemplate(D) {
    if (D && D.paperPath) return String(D.paperPath);
    if (D && (D.paperDir || D.paperFile)) {
      var dir = String(D.paperDir || 'paper').replace(/\/+$/, '');
      var file = String(D.paperFile || 'p{n3}.png').replace(/^\/+/, '');
      return dir ? dir + '/' + file : file;
    }
    return DEFAULT_PATH;
  }

  // {p} و {n} = رقم الصفحة بأرقام لاتينية، {n2} / {n3} = بنفس عدد الخانات.
  function fillTemplate(tpl, num) {
    return String(tpl)
      .replace(/\{p\}/g, num)
      .replace(/\{n3\}/g, pad(num, 3))
      .replace(/\{n2\}/g, pad(num, 2))
      .replace(/\{n\}/g, num);
  }

  function captionFor(label) {
    var D = dataObj() || {};
    var tpl = D.paperCaption || 'صفحة {n} من ورقة النموذج';
    return String(tpl).replace('{n}', label);
  }

  /* ---------- العارض ---------- */
  var pv = null, stage = null, img = null, titleEl = null, msgEl = null, zoomBtn = null, closeBtn = null;
  var scale = 1, tx = 0, ty = 0;
  var MIN = 1, MAX = 6;
  var pointers = {};
  var gesture = null;
  var lastFocus = null;
  var opened = false;

  function buildViewer() {
    if (pv) return true;
    pv = document.createElement('div');
    pv.className = 'pv';
    pv.id = 'pv';
    pv.hidden = true;
    pv.setAttribute('role', 'dialog');
    pv.setAttribute('aria-modal', 'true');
    pv.setAttribute('aria-labelledby', 'pvTitle');
    pv.innerHTML =
      '<div class="pv-bar">' +
        '<p class="pv-title" id="pvTitle"></p>' +
        '<button class="pv-x" id="pvClose" type="button">✕ قفل</button>' +
      '</div>' +
      '<div class="pv-stage" id="pvStage">' +
        '<img class="pv-img" id="pvImg" alt="" draggable="false">' +
        '<p class="pv-msg" id="pvMsg" hidden></p>' +
      '</div>' +
      '<div class="pv-tools">' +
        '<button id="pvOut" type="button" aria-label="تصغير">−</button>' +
        '<button id="pvReset" type="button" aria-label="الحجم الطبيعي">١٠٠٪</button>' +
        '<button id="pvIn" type="button" aria-label="تكبير">+</button>' +
      '</div>' +
      '<p class="pv-hint">اسحب بإصبعك للتحريك · استخدم إصبعين للتكبير والتصغير</p>';
    document.body.appendChild(pv);

    stage = pv.querySelector('#pvStage');
    img = pv.querySelector('#pvImg');
    titleEl = pv.querySelector('#pvTitle');
    msgEl = pv.querySelector('#pvMsg');
    zoomBtn = pv.querySelector('#pvReset');
    closeBtn = pv.querySelector('#pvClose');

    closeBtn.addEventListener('click', function () { closePaper(); });
    zoomBtn.addEventListener('click', function () { zoomTo(1); });
    pv.querySelector('#pvIn').addEventListener('click', function () { zoomTo(scale * 1.35); });
    pv.querySelector('#pvOut').addEventListener('click', function () { zoomTo(scale / 1.35); });

    img.addEventListener('load', function () {
      msgEl.hidden = true;
      img.hidden = false;
      reset();
    });
    img.addEventListener('error', function () {
      var src = img.getAttribute('src');
      if (src) {
        failed[src] = true;
        degrade(src);
      }
      img.hidden = true;
      msgEl.hidden = false;
      msgEl.textContent = 'الصورة مش متاحة حاليًا. جرّب تفتح الصفحة من الفهرس الرسمي.';
    });

    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerup', onUp);
    stage.addEventListener('pointercancel', onUp);
    stage.addEventListener('wheel', function (e) {
      if (!opened) return;
      e.preventDefault();
      zoomTo(scale * Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY);
    }, { passive: false });

    var lastTap = 0, lastX = 0, lastY = 0;
    stage.addEventListener('click', function (e) {
      var now = Date.now();
      if (now - lastTap < 320 && Math.abs(e.clientX - lastX) < 40 && Math.abs(e.clientY - lastY) < 40) {
        zoomTo(scale > 1.2 ? 1 : 2.5, e.clientX, e.clientY);
        lastTap = 0;
      } else {
        lastTap = now; lastX = e.clientX; lastY = e.clientY;
      }
    });

    document.addEventListener('keydown', onKey);
    return true;
  }

  function onKey(e) {
    if (!opened) return;
    if (e.key === 'Escape') { e.preventDefault(); closePaper(); return; }
    if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomTo(scale * 1.3); return; }
    if (e.key === '-' || e.key === '_') { e.preventDefault(); zoomTo(scale / 1.3); return; }
    if (e.key === '0') { e.preventDefault(); zoomTo(1); return; }
    if (e.key === 'ArrowLeft') { tx -= 40; clampPan(); apply(); }
    if (e.key === 'ArrowRight') { tx += 40; clampPan(); apply(); }
    if (e.key === 'ArrowUp') { ty += 40; clampPan(); apply(); }
    if (e.key === 'ArrowDown') { ty -= 40; clampPan(); apply(); }
    if (e.key === 'Tab') {
      var f = pv.querySelectorAll('button');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }

  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
  function mid(a, b) { return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }
  function pts() { return Object.keys(pointers).map(function (k) { return pointers[k]; }); }

  function onDown(e) {
    if (!opened) return;
    try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    stage.classList.add('grabbing');
    var p = pts();
    if (p.length === 1) {
      gesture = { mode: 'pan', sx: e.clientX, sy: e.clientY, tx: tx, ty: ty };
    } else if (p.length === 2) {
      gesture = { mode: 'pinch', d: dist(p[0], p[1]) || 1, s: scale, tx: tx, ty: ty, mid: mid(p[0], p[1]) };
    }
  }

  function onMove(e) {
    if (!opened || !pointers[e.pointerId]) return;
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    if (!gesture) return;
    var p = pts();
    if (gesture.mode === 'pan' && p.length === 1) {
      tx = gesture.tx + (e.clientX - gesture.sx);
      ty = gesture.ty + (e.clientY - gesture.sy);
      clampPan(); apply();
    } else if (gesture.mode === 'pinch' && p.length === 2) {
      var d = dist(p[0], p[1]);
      var next = Math.min(MAX, Math.max(MIN, gesture.s * (d / gesture.d)));
      var r = stage.getBoundingClientRect();
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var f = next / gesture.s;
      var cur = mid(p[0], p[1]);
      tx = cur.x - cx - f * (gesture.mid.x - cx - gesture.tx);
      ty = cur.y - cy - f * (gesture.mid.y - cy - gesture.ty);
      scale = next;
      clampPan(); apply();
    }
  }

  function onUp(e) {
    delete pointers[e.pointerId];
    var p = pts();
    if (p.length === 0) {
      gesture = null;
      stage.classList.remove('grabbing');
    } else if (p.length === 1) {
      gesture = { mode: 'pan', sx: p[0].x, sy: p[0].y, tx: tx, ty: ty };
    }
  }

  function clampPan() {
    if (!stage || !img) return;
    var r = stage.getBoundingClientRect();
    var w = img.clientWidth * scale, h = img.clientHeight * scale;
    var mx = Math.max(0, (w - r.width) / 2), my = Math.max(0, (h - r.height) / 2);
    tx = Math.min(mx, Math.max(-mx, tx));
    ty = Math.min(my, Math.max(-my, ty));
  }

  function zoomTo(next, cx, cy) {
    if (!stage) return;
    next = Math.min(MAX, Math.max(MIN, next));
    var r = stage.getBoundingClientRect();
    var ox = r.left + r.width / 2, oy = r.top + r.height / 2;
    if (cx == null) { cx = ox; cy = oy; }
    var f = next / scale;
    tx = cx - ox - f * (cx - ox - tx);
    ty = cy - oy - f * (cy - oy - ty);
    scale = next;
    clampPan(); apply();
  }

  function apply() {
    if (!img) return;
    img.style.transform = 'translate(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px) scale(' + scale.toFixed(3) + ')';
    if (zoomBtn) zoomBtn.textContent = arNum(Math.round(scale * 100)) + '٪';
  }

  function reset() { scale = 1; tx = 0; ty = 0; apply(); }

  function openPaper(src, label, opener) {
    if (!src) return;
    buildViewer();
    lastFocus = opener || null;
    var cap = captionFor(label);
    titleEl.textContent = cap;
    img.alt = cap;
    img.hidden = false;
    msgEl.hidden = true;
    img.setAttribute('src', src);
    reset();
    pv.hidden = false;
    opened = true;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    setTimeout(function () { try { closeBtn.focus({ preventScroll: true }); } catch (e) {} }, 40);
  }

  function closePaper() {
    if (!pv) return;
    opened = false;
    pv.hidden = true;
    pointers = {};
    gesture = null;
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    reset();
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }

  /* ---------- تحويل الشارة لزرار ---------- */
  function makeButton(span, hit) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'pg pg-btn';
    b.setAttribute('data-paper-src', hit.src);
    b.setAttribute('data-paper-page', hit.label);
    b.setAttribute('aria-label', 'ارجع لصفحة ' + hit.label);
    b.textContent = 'ارجع للصفحة ' + hit.label;
    if (span.parentNode) span.parentNode.replaceChild(b, span);
  }

  function upgrade(span) {
    if (!span || span.nodeType !== 1) return;
    if (span.tagName !== 'SPAN') return;
    if (!span.classList || !span.classList.contains('pg')) return;
    if (span.classList.contains('cf') || span.classList.contains('rv')) return;

    var txt = (span.textContent || '').trim();
    var m = txt.match(/-?[٠-٩0-9][٠-٩0-9:\-–\s]*/);
    if (!m) return;
    var label = m[0].trim();
    var hit = paperFor(label);
    if (!hit) return;

    if (ready[hit.src]) { makeButton(span, hit); return; }

    // بنتأكد إن الصورة موجودة الأول، ولو مش موجودة الشارة بتفضل نص زي ما هي.
    if (!waiting[hit.src]) waiting[hit.src] = [];
    // بنحفظ الشارة مع الصفحة بتاعتها: كذا سؤال ممكن يشاوروا على نفس الصورة.
    waiting[hit.src].push({ el: span, hit: hit });
    if (probing[hit.src]) return;
    probing[hit.src] = true;
    var probe = new Image();
    probe.onload = function () {
      ready[hit.src] = true;
      var list = waiting[hit.src] || [];
      delete waiting[hit.src];
      for (var i = 0; i < list.length; i++) {
        if (list[i].el.isConnected) makeButton(list[i].el, list[i].hit);
      }
    };
    probe.onerror = function () {
      failed[hit.src] = true;
      delete waiting[hit.src];
      degrade(hit.src);
    };
    probe.src = hit.src;
  }

  // لو الصورة مش موجودة: نشيل الزرار ونرجّع الشارة النصية زي الأول.
  function degrade(src) {
    var list = document.querySelectorAll('.pg-btn');
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      if (b.getAttribute('data-paper-src') !== src) continue;
      var span = document.createElement('span');
      span.className = 'pg';
      span.textContent = 'صفحة ' + b.getAttribute('data-paper-page');
      if (b.parentNode) b.parentNode.replaceChild(span, b);
    }
  }

  function scan(root) {
    var box = root || document;
    var list = box.querySelectorAll ? box.querySelectorAll('.pg') : [];
    for (var i = 0; i < list.length; i++) upgrade(list[i]);
  }

  var scheduled = false;
  function scheduleScan() {
    if (scheduled) return;
    scheduled = true;
    // setTimeout مش requestAnimationFrame: الـ rAF بيتوقف في التاب اللي في الخلفية،
    // وساعتها الشارة اللي بتترسم بعد الإجابة ما كانتش بتتحول لزرار.
    setTimeout(function () { scheduled = false; scan(document); }, 0);
  }

  // مرجع الـ observer متحفظ هنا عن قصد: مراقب من غير مرجع ممكن يتجمع كـ garbage،
  // وساعتها الشارات اللي بتترسم بعد التحميل (زي شارة «صفحة N» بعد الإجابة)
  // ما بتتحولش لزرار.
  var observer = null;

  function watch() {
    if (!window.MutationObserver) return;
    if (observer) { try { observer.disconnect(); } catch (e) {} }
    observer = new MutationObserver(scheduleScan);
    // بنراقب document نفسه مش body: لو الصفحة استبدلت الـ body، المراقبة بتفضل شغالة.
    observer.observe(document, { childList: true, subtree: true, characterData: true });
  }

  // شبكة أمان إضافية: أي تفاعل أو رجوع للتاب بيعمل فحص برضه.
  function safetyNet() {
    var events = ['click', 'keyup', 'touchend', 'focus'];
    for (var i = 0; i < events.length; i++) {
      document.addEventListener(events[i], scheduleScan, true);
    }
    document.addEventListener('visibilitychange', scheduleScan);
  }

  /* ---------- الضغط على الزرار ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target;
    var b = t && t.closest ? t.closest('.pg-btn') : null;
    if (!b) return;
    var src = b.getAttribute('data-paper-src');
    if (!src) return;
    e.preventDefault();
    openPaper(src, b.getAttribute('data-paper-page'), b);
  });

  /* ---------- الواجهة العامة ---------- */
  window.mbPaper = {
    for: paperFor,
    pageNumber: pageNumber,
    caption: captionFor,
    open: openPaper,
    close: closePaper,
    refresh: function () { scan(document); }
  };

  function start() { watch(); safetyNet(); scan(document); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

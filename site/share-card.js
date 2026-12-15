/* ماتيجي نعرف — بطاقة مشاركة مولّدة (صورة بهوية الموقع + QR)
   الاستخدام: mgnShareCard({title, sub, url, badge})
   أو زر: <button data-share-card data-title="…" data-sub="…" data-url="…">شارك كبطاقة</button>
   كل شيء في متصفح الزائر: لا حسابات ولا رفع لأي خادم. يعتمد على qr-lib.js إن وُجدت. */
(function () {
  'use strict';
  if (window.mgnShareCard) return;

  function qrModules(text) {
    if (!window.qrcode) return null;
    try {
      if (qrcode.stringToBytesFuncs && qrcode.stringToBytesFuncs['UTF-8'])
        qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
      for (var t = 4; t <= 12; t++) {
        try {
          var qr = qrcode(t, 'M');
          qr.addData(text);
          qr.make();
          return qr;
        } catch (e) { /* جرّب حجمًا أكبر */ }
      }
    } catch (e) {}
    return null;
  }

  function wrap(ctx, text, maxW) {
    var words = String(text || '').split(/\s+/).filter(Boolean), lines = [], cur = '';
    words.forEach(function (w) {
      var trial = cur ? cur + ' ' + w : w;
      if (ctx.measureText(trial).width > maxW && cur) { lines.push(cur); cur = w; }
      else cur = trial;
    });
    if (cur) lines.push(cur);
    return lines;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function draw(o) {
    var W = 1080, H = 1350;
    var c = document.createElement('canvas');
    c.width = W; c.height = H;
    var x = c.getContext('2d');
    /* خلفية خضراء فاخرة */
    var g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#0d4a3a'); g.addColorStop(0.55, '#0a3d2f'); g.addColorStop(1, '#082d24');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    var rg = x.createRadialGradient(W / 2, -120, 60, W / 2, -120, 780);
    rg.addColorStop(0, 'rgba(23,128,95,.85)'); rg.addColorStop(1, 'rgba(23,128,95,0)');
    x.fillStyle = rg; x.fillRect(0, 0, W, 760);
    /* إطار ذهبي مزدوج */
    x.strokeStyle = '#c9962e'; x.lineWidth = 6; roundRect(x, 36, 36, W - 72, H - 72, 44); x.stroke();
    x.strokeStyle = 'rgba(242,193,78,.45)'; x.lineWidth = 2; roundRect(x, 56, 56, W - 112, H - 112, 34); x.stroke();
    /* هلال وكتاب مفتوح */
    x.save();
    x.translate(W / 2, 215);
    x.fillStyle = '#f2c14e';
    x.beginPath(); x.arc(0, -38, 62, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#0b4234';
    x.beginPath(); x.arc(30, -56, 54, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#f2c14e';
    x.beginPath();
    x.moveTo(0, 34);
    x.bezierCurveTo(-34, 12, -86, 8, -128, 16);
    x.lineTo(-128, 92);
    x.bezierCurveTo(-86, 84, -34, 88, 0, 110);
    x.bezierCurveTo(34, 88, 86, 84, 128, 92);
    x.lineTo(128, 16);
    x.bezierCurveTo(86, 8, 34, 12, 0, 34);
    x.closePath(); x.fill();
    x.strokeStyle = '#082d24'; x.lineWidth = 5;
    x.beginPath(); x.moveTo(0, 34); x.lineTo(0, 110); x.stroke();
    x.restore();

    x.textAlign = 'center';
    x.direction = 'rtl';
    x.fillStyle = '#f2c14e';
    x.font = '800 58px Cairo, "Noto Sans Arabic", sans-serif';
    x.fillText('ماتيجي نعرف', W / 2, 428);
    x.fillStyle = 'rgba(248,240,224,.85)';
    x.font = '600 30px Cairo, "Noto Sans Arabic", sans-serif';
    x.fillText('شرح مبسّط بمصدره • مذاكرة وألعاب وأدوات مجانية', W / 2, 478);

    if (o.badge) {
      x.font = '800 34px Cairo, "Noto Sans Arabic", sans-serif';
      var bw = x.measureText(o.badge).width + 64;
      x.fillStyle = '#f2c14e';
      roundRect(x, (W - bw) / 2, 516, bw, 62, 31); x.fill();
      x.fillStyle = '#3b2a00';
      x.fillText(o.badge, W / 2, 560);
    }

    var y = o.badge ? 676 : 600;
    x.fillStyle = '#fdf6e0';
    x.font = '800 66px Cairo, "Noto Sans Arabic", sans-serif';
    wrap(x, o.title, W - 220).slice(0, 3).forEach(function (ln) { x.fillText(ln, W / 2, y); y += 86; });
    if (o.sub) {
      y += 6;
      x.fillStyle = 'rgba(217,239,228,.92)';
      x.font = '600 38px Cairo, "Noto Sans Arabic", sans-serif';
      wrap(x, o.sub, W - 260).slice(0, 3).forEach(function (ln) { x.fillText(ln, W / 2, y); y += 56; });
    }

    /* QR */
    var url = o.url || location.href;
    var qr = qrModules(url);
    var box = 300, bx = (W - box) / 2, by = H - 470;
    x.fillStyle = '#fffdf8';
    roundRect(x, bx - 18, by - 18, box + 36, box + 36, 28); x.fill();
    x.strokeStyle = '#c9962e'; x.lineWidth = 4;
    roundRect(x, bx - 18, by - 18, box + 36, box + 36, 28); x.stroke();
    if (qr) {
      var n = qr.getModuleCount(), cell = box / n;
      x.fillStyle = '#082d24';
      for (var r = 0; r < n; r++)
        for (var col = 0; col < n; col++)
          if (qr.isDark(r, col)) x.fillRect(bx + col * cell, by + r * cell, Math.ceil(cell), Math.ceil(cell));
    }
    x.direction = 'ltr';
    x.fillStyle = '#f2c14e';
    x.font = '700 34px Cairo, sans-serif';
    x.fillText(url.replace(/^https?:\/\//, ''), W / 2, H - 96);
    x.direction = 'rtl';
    x.fillStyle = 'rgba(248,240,224,.8)';
    x.font = '600 28px Cairo, "Noto Sans Arabic", sans-serif';
    x.fillText('امسح الرمز أو افتح الرابط — مجانًا وبدون تسجيل', W / 2, H - 52);
    return c;
  }

  function modal(canvas, o) {
    var old = document.getElementById('mgnShareCard');
    if (old) old.remove();
    var url = o.url || location.href;
    var ov = document.createElement('div');
    ov.id = 'mgnShareCard';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-label', 'بطاقة المشاركة');
    ov.style.cssText = 'position:fixed;inset:0;z-index:100002;background:rgba(4,31,24,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:18px;font-family:Cairo,system-ui,sans-serif';
    var img = document.createElement('img');
    img.alt = 'بطاقة مشاركة: ' + (o.title || 'ماتيجي نعرف');
    img.style.cssText = 'max-width:min(92vw,420px);max-height:68vh;border-radius:18px;box-shadow:0 18px 50px rgba(0,0,0,.5)';
    img.src = canvas.toDataURL('image/png');
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;justify-content:center';
    function btn(label, gold) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = label;
      b.style.cssText = 'font:inherit;font-weight:800;font-size:15px;border-radius:999px;padding:11px 22px;cursor:pointer;border:1.5px solid #c9962e;' +
        (gold ? 'background:#f2c14e;color:#3b2a00' : 'background:#fffdf8;color:#0d4a3a');
      return b;
    }
    var bShare = btn('شارك الصورة', true);
    var bDown = btn('نزّل الصورة');
    var bCopy = btn('انسخ الرابط');
    var bClose = btn('إغلاق');
    bDown.onclick = function () {
      var a = document.createElement('a');
      a.href = img.src; a.download = 'mategenaaraf-card.png';
      document.body.appendChild(a); a.click(); a.remove();
    };
    bCopy.onclick = function () {
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { bCopy.textContent = 'تم النسخ ✓'; });
      else prompt('انسخ الرابط', url);
    };
    bShare.onclick = function () {
      canvas.toBlob(function (blob) {
        var file = blob && new File([blob], 'mategenaaraf-card.png', { type: 'image/png' });
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: o.title || 'ماتيجي نعرف', text: (o.title || '') + '\n' + url }).catch(function () {});
        } else if (navigator.share) {
          navigator.share({ title: o.title || 'ماتيجي نعرف', text: o.title || '', url: url }).catch(function () {});
        } else bDown.click();
      }, 'image/png');
    };
    bClose.onclick = function () { ov.remove(); };
    ov.addEventListener('click', function (e) { if (e.target === ov) ov.remove(); });
    row.appendChild(bShare); row.appendChild(bDown); row.appendChild(bCopy); row.appendChild(bClose);
    ov.appendChild(img); ov.appendChild(row);
    document.body.appendChild(ov);
    bClose.focus();
  }

  window.mgnShareCard = function (o) {
    o = o || {};
    var go = function () { modal(draw(o), o); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
  };

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-share-card]');
    if (!b) return;
    window.mgnShareCard({
      title: b.getAttribute('data-title') || document.title,
      sub: b.getAttribute('data-sub') || '',
      badge: b.getAttribute('data-badge') || '',
      url: b.getAttribute('data-url') || location.href
    });
  });
})();

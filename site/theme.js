/* ماتيجي نعرف — تبديل الوضع المظلم/النهاري.
   بيتحفظ في المتصفح، وأول زيارة بتمشي على إعداد الجهاز.
   الزر بيتحط في الشريط العلوي (صفحات الكروت) أو جنب زر المشاركة (الرئيسية)،
   مش عائم فوق المحتوى. */
(function () {
  var KEY = 'mbtheme:v1';
  var MOON = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.8 6.8 0 0 0 9.8 9.8z"/></svg>';
  var SUN = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.1"/><path d="M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M18.7 5.3l-1.5 1.5M6.8 17.2l-1.5 1.5"/></svg>';

  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function initial() {
    var s = stored();
    if (s === 'dark' || s === 'light') return s;
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }
  function apply(t) {
    document.documentElement.setAttribute('data-theme', t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'dark' ? '#041f18' : '#082d24');
    var b = document.getElementById('mbThemeBtn');
    if (b) {
      b.innerHTML = t === 'dark' ? SUN : MOON;
      b.setAttribute('aria-label', t === 'dark' ? 'الوضع النهاري' : 'الوضع المظلم');
      b.setAttribute('title', t === 'dark' ? 'الوضع النهاري' : 'الوضع المظلم');
      b.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
    }
  }
  function mount() {
    if (document.getElementById('mbThemeBtn')) return;
    var b = document.createElement('button');
    b.id = 'mbThemeBtn';
    b.type = 'button';
    var head = document.querySelector('.chead');
    var sb = document.querySelector('.mgn-sb2') || document.querySelector('.share');
    if (head) {
      b.className = 'mb-chead';
      head.appendChild(b);
    } else if (sb && sb.parentNode) {
      b.className = 'mb-hero';
      sb.parentNode.appendChild(b);
      var pr = sb.parentNode.getBoundingClientRect(), sr = sb.getBoundingClientRect();
      if (pr.width) {
        b.style.top = Math.round(sr.top - pr.top) + 'px';
        b.style.left = Math.round(sr.right - pr.left + 8) + 'px';
      }
    } else {
      b.className = 'mb-fab';
      document.body.appendChild(b);
    }
    b.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
    apply(document.documentElement.getAttribute('data-theme') || initial());
  }
  apply(initial());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();

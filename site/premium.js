/* ماتيجي نعرف — المرحلة الثانية: بحث فوري + بانر ترحيب + تنقل سفلي.
   لا يغيّر أي وظيفة قائمة؛ يضيف عناصر فقط. */
(function () {
  'use strict';
  var norm = function (s) {
    return (s || '').replace(/[ً-ٰٟ]/g, '').replace(/[إأآ]/g, 'ا')
      .replace(/ة/g, 'ه').replace(/ى/g, 'ي').toLowerCase().trim();
  };
  var isTools = /cards\/tools\.html$/.test(location.pathname);
  var base = isTools ? '../' : '';

  function el(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }

  /* بحث + ترحيب */
  var anchor = document.querySelector(isTools ? '.wrap' : 'main');
  if (anchor) {
    var wrap = el('<div class="pm-wrap">' +
      '<form class="pm-search" role="search"><input type="search" id="pmQ" autocomplete="off" placeholder="' +
      (isTools ? 'ابحث عن أداة…' : 'ابحث عن درس أو قصة أو أداة…') +
      '" aria-label="بحث"><button class="pm-go" type="submit" aria-label="ابحث">⌕</button></form>' +
      (isTools ? '' : '<div class="pm-welcome"><b>مرحباً! جاهز لرحلتك التعليمية اليوم؟</b><span>ابدأ الآن — جميع المحتويات مجانية 100%، من غير تسجيل ولا إعلانات.</span></div>') +
      '<p class="pm-none" id="pmNone">لا توجد نتائج مطابقة — جرّب كلمة أخرى.</p></div>');
    anchor.insertBefore(wrap, anchor.firstChild);

    var items = Array.prototype.slice.call(document.querySelectorAll(isTools ? '.list .row' : '.tiles .tile'));
    var input = wrap.querySelector('#pmQ'), none = wrap.querySelector('#pmNone');
    input.addEventListener('input', function () {
      var q = norm(input.value), shown = 0;
      items.forEach(function (it) {
        var hit = !q || norm(it.textContent).indexOf(q) !== -1;
        it.style.display = hit ? '' : 'none'; if (hit) shown++;
      });
      none.style.display = shown ? 'none' : 'block';
    });
    wrap.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!isTools && input.value.trim()) location.href = base + 'search.html?q=' + encodeURIComponent(input.value.trim());
      else input.blur();
    });
  }

  /* التنقل السفلي */
  var links = [
    ['الرئيسية', '⌂', base + 'index.html', !isTools],
    ['الأقسام', '✦', base + 'index.html#tools', false],
    ['الأدوات', '⚒', isTools ? 'tools.html' : 'cards/tools.html', isTools],
    ['الحلقات', '▶', base + 'cards/episodes.html', false],
    ['المصادر', '❦', base + 'sources.html', false]
  ];
  var nav = el('<nav class="pm-nav" aria-label="التنقل الرئيسي">' + links.map(function (l) {
    return '<a href="' + l[2] + '"' + (l[3] ? ' class="pm-on" aria-current="page"' : '') +
      '><span class="pm-ic" aria-hidden="true">' + l[1] + '</span>' + l[0] + '</a>';
  }).join('') + '</nav>');
  document.body.appendChild(nav);
})();

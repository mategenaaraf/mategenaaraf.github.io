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
      (isTools ? '' : '<div class="pm-welcome"><b>مرحباً! جاهز لرحلتك التعليمية اليوم؟</b><span>ابدأ الآن — جميع المحتويات مجانية 100%</span></div>') +
      '<p class="pm-none" id="pmNone">لا توجد نتائج مطابقة — جرّب كلمة أخرى.</p></div>');
    var tasbihCard = isTools ? null : document.getElementById('mgnTasbihCard');
    /* المحطات قبل البحث دائمًا مهما كان ترتيب وصول السكربتات */
    var stations = isTools ? null : (document.querySelector('.v7-stations') || document.getElementById('v7StationsSlot'));
    if (stations && stations.parentNode === anchor) anchor.insertBefore(wrap, stations.nextSibling);
    else if (tasbihCard && tasbihCard.parentNode === anchor) anchor.insertBefore(wrap, tasbihCard.nextSibling);
    else anchor.insertBefore(wrap, anchor.firstChild);

    var items = Array.prototype.slice.call(document.querySelectorAll(isTools ? '.list .row' : '.tiles .tile'));
    /* لو تعذّر وصول v7 لا تبقى فجوات محجوزة للأبد */
    if (!isTools) setTimeout(function () {
      if (!document.querySelector('.v7-stations')) {
        ['v7StationsSlot', 'v7BentoSlot'].forEach(function (id) {
          var s = document.getElementById(id); if (s) s.remove();
        });
      }
    }, 6000);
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
  var links = isTools ? [
    ['الأدوات', '▦', 'tools.html', true],
    ['المفضلة', '♡', 'tools.html#fav', false],
    ['الرئيسية', '⌂', '../index.html', false],
    ['الملف الشخصي', '○', '../passport.html', false]
  ] : [
    ['الرئيسية', '⌂', 'index.html', true],
    ['الأنشطة', '✦', 'cards/games.html', false],
    ['التعلم', '▤', 'cards/study.html', false],
    ['المحفوظات', '⚑', 'cards/books.html', false],
    ['حسابي', '○', 'passport.html', false]
  ];
  var nav = el('<nav class="pm-nav" aria-label="التنقل الرئيسي">' + links.map(function (l) {
    return '<a href="' + l[2] + '"' + (l[3] ? ' class="pm-on" aria-current="page"' : '') +
      '><span class="pm-ic" aria-hidden="true">' + l[1] + '</span>' + l[0] + '</a>';
  }).join('') + '</nav>');

  document.body.appendChild(nav);
  if(isTools){
    var favs=[]; try{favs=JSON.parse(localStorage.getItem('mgn-fav-tools')||'[]')}catch(e){}
    var favOnly=location.hash==='#fav';
    document.querySelectorAll('.list .row').forEach(function(r){
      var href=r.getAttribute('href'); var star=document.createElement('span');
      star.textContent=favs.indexOf(href)>-1?'★':'☆'; star.title='المفضلة'; star.setAttribute('role','button'); star.setAttribute('aria-label','إضافة للمفضلة');
      star.style.cssText='font-size:22px;color:#b8860b;padding:6px;flex:none';
      star.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var i=favs.indexOf(href); if(i>-1)favs.splice(i,1);else favs.push(href); try{localStorage.setItem('mgn-fav-tools',JSON.stringify(favs))}catch(err){} star.textContent=favs.indexOf(href)>-1?'★':'☆'; if(favOnly&&favs.indexOf(href)<0)r.style.display='none';});
      r.appendChild(star);
      if(favOnly&&favs.indexOf(href)<0)r.style.display='none';
    });
    if(favOnly&&!favs.length){var n=document.getElementById('pmNone'); if(n){n.textContent='لا أدوات مفضلة بعد — اضغط ☆ جنب أي أداة.';n.style.display='block';}}
  }
  /* مرحلة 3: نصوص وترتيب الصور المتفق عليها */
  var slogan=document.querySelector('.hero .slogan'); if(slogan) slogan.textContent='منصّة تعليمية مجانية • تعلّم بثقة وأناقة';
  if(isTools){
    var h=document.querySelector('.chead h1'); if(h){var em=el('<div class="pm-emblem" aria-hidden="true"><img src="/site/icons/icon-192.png" alt="" width="72" height="72" style="width:100%;height:100%;border-radius:50%;object-fit:cover"></div>');h.parentNode.insertBefore(em,h);}
    var rows=Array.prototype.slice.call(document.querySelectorAll('.list .row'));
    var want=['PDF','إزالة الخلفية','QR','ضغط','استخراج النص','الزكاة'];
    var list=document.querySelector('.list');
    if(list){want.forEach(function(w){var r=rows.filter(function(x){return x.textContent.indexOf(w)>-1})[0]; if(r)list.appendChild(r);});
      rows.forEach(function(r){list.appendChild(r);});
      var gh=el('<h2 class="pm-sections">الأدوات المتاحة</h2>'); list.parentNode.insertBefore(gh,list);}
  } else {
    var tiles=Array.prototype.slice.call(document.querySelectorAll('.tiles .tile'));
    var map={'cards/quran.html':['قرآن وأذكار','تلاوة • أذكار الصباح والمساء'],'cards/study.html':['مذاكرة','دروس • ملخصات • تمارين'],'cards/games.html':['ألعاب','ألعاب تعليمية وتفاعلية'],'cards/tools.html':['أدوات مجانية','حاسبة • محوّل • أدوات مفيدة'],'cards/stories.html':['قصص','قصص هادفة وتعليمية'],'cards/episodes.html':['حلقات','سلاسل وحلقات تعليمية']};
    var order=Object.keys(map), box=document.querySelector('.tiles');
    if(box){var sh=el('<h2 class="pm-sections">الأقسام</h2>');box.parentNode.insertBefore(sh,box);
      order.forEach(function(href){var tile=tiles.filter(function(x){return (x.getAttribute('href')||'').indexOf(href)>-1})[0];
        if(tile){var h3=tile.querySelector('h3'),p=tile.querySelector('p');if(h3)h3.textContent=map[href][0];if(p)p.textContent=map[href][1];box.appendChild(tile);}});
      tiles.forEach(function(tile){box.appendChild(tile);});}
  }

})();

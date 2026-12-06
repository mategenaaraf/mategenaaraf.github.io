/* ===== ماتيجي نعرف — الشريط الموحّد (ملف واحد) =====
   الاستخدام: سطر واحد في كل صفحة قبل </body>:
   <script src="/site/nav.js" defer></script>
   لإضافة صفحة جديدة: سطر واحد في P تحت. لا شيء غير كده. */
(function () {
  if (window.__mgn) return; window.__mgn = 1;
  var G = [["quran","القرآن والعبادات"],["kids","للأطفال"],["study","المذاكرة"],["tools","الأدوات"],["episodes","الحلقات"]];
  var P = [
["/site/adhkar.html","quran","أذكار الصباح والمساء من حصن المسلم","أذكار الصباح والمساء والأذكار اليومية من حصن المسلم بشكل سهل ومرتب، مع عداد لكل ذكر ومصدره"],
["/site/asbab.html","quran","أسباب النزول","أسباب النزول للإمام النووي: النص كاملا مقسما على السور مع بحث."],
["/site/daa.html","quran","الداء والدواء","الداء والدواء (الجواب الكافي لمن سأل عن الدواء الشافي) لابن القيم: النص كاملا على الفصول م"],
["/site/feroo.html","quran","ففروا إلى الله","تعريف بكتاب ففروا إلى الله لأبي ذر القلموني، مع وصف مختصر ورابط التحميل المجاني على إسلام "],
["/site/hifz.html","quran","خطة الحفظ",""],
["/site/horuf.html","quran","الحروف مع الحركات — اسمع وكرر واختبر نفسك","الحروف العربية مع الفتحة والكسرة والضمة للأطفال: اسمع وكرر واختبر نفسك، مجانًا وبدون تسجيل"],
["/site/imsakiya.html","quran","إمساكية رجب وشعبان ورمضان 1448 (2026-2027) مجانًا","إمساكية رجب وشعبان ورمضان 1448 هـ مجانية: مواقيت الفجر والمغرب والعشاء لكل يوم بتوقيت القا"],
["/site/juz.html","quran","تحفيظ جزء عم للأطفال بالتكرار","تحفيظ جزء عم سورة سورة بالاستماع والتكرار بصوت الحصري المعلّم، مناسب للأطفال."],
["/site/kalimat.html","quran","كلمات القرآن","تعريف بكتاب كلمات القرآن تفسير وبيان للشيخ حسنين مخلوف، مع مقتطف قصير من مقدمته ورابط النا"],
["/site/khatma.html","quran","ورد ختمة القرآن اليومي","اختر ختمة القرآن في كام يوم، ويحسب لك الورد اليومي ويفتحه في المصحف، مجانًا وبدون إعلانات."],
["/site/listen.html","quran","اسمع كتابك — ماتيجي نعرف","كلاسيكيات الأدب العربي صوتًا… مجانًا. البخلاء للجاحظ وكليلة ودمنة، بثلاث أصوات والقراءة بت"],
["/site/minhaj.html","quran","مختصر منهاج القاصدين","مختصر منهاج القاصدين لنجم الدين ابن قدامة المقدسي: النص كاملا على الفصول مع بحث."],
["/site/nawawi.html","quran","الأربعون النووية","متن الأربعين النووية للإمام النووي: ٤٢ حديثا بالتشكيل مع تخريج المؤلف، وتتبع ما حفظته."],
["/site/prayer.html","quran","مواقيت الصلاة اليوم","مواقيت الصلاة لمدن مصر، والصلاة القادمة تظهر أول ما تفتح الموقع، مع مقارنة بجدول دار الإفت"],
["/site/quran.html","quran","القرآن الكريم","المصحف الشريف كاملًا 604 صفحات يعمل بدون إنترنت، واستمع لتلاوة المنشاوي المرتل والحصري الم"],
["/site/raheeq.html","quran","الرحيق المختوم","تعريف بكتاب الرحيق المختوم في السيرة النبوية للمباركفوري، مع مقتطف قصير من مقدمته ورابط ال"],
["/site/riyad.html","quran","رياض الصالحين","رياض الصالحين للإمام النووي: النص كاملا مقسما على الأبواب مع بحث وتتبع ما حفظته."],
["/site/tafsir.html","quran","التفسير الميسر","اقرأ التفسير الميسر لكل آية من القرآن الكريم، من إصدار مجمع الملك فهد، بدون إعلانات."],
["/site/tawahhum.html","quran","كتاب التوهم","كتاب التوهم للحارث المحاسبي: النص كاملا مقسما لأجزاء مع بحث."],
["/site/tuhfa.html","quran","تحفة الأطفال في التجويد — اسمع وكرر واختبر نفسك","متن تحفة الأطفال للجمزوري: اسمع وكرر واختبر نفسك، مجانًا وبدون تسجيل."],
["/site/wabil.html","quran","الوابل الصيب من الكلم الطيب","الوابل الصيب من الكلم الطيب لابن القيم: النص كاملا على الفصول مع بحث."],
["/site/walad.html","quran","رسالة أيها الولد","رسالة «أيها الولد» للإمام الغزالي: النص كاملا مقسما لفقرات مع بحث."],
["/site/worship.html","quran","سجل العبادات","تابع صلاتك وأذكارك وورد القرآن كل يوم في سجل واحد على جهازك."],
["/site/zakat.html","tools","حاسبة الزكاة — احسب زكاتك بسهولة","أدخل أموالك واعرف زكاتك المستحقة في ثوانٍ حسب فتاوى دار الإفتاء المصرية، مجانًا."],
["/four-houses/","kids","البيوت الأربعة","أسئلة سهلة ومتوسطة وصعبة في أربعة بيوت: العبادات والأخلاق، السيرة والقصص، الحديث، القرآن. "],
["/site/sila.html","kids","مذكّر صلة الرحم — مجانًا","مذكّر صلة الرحم: سجّل أحبابك، اختر قالب رسالة أو كارت تهنئة باسمهم، وخلّي تقويم موبايلك يف"],
["/site/stories/","kids","ركن الحكايات — حكايات مصورة للأطفال","٢٠ حكاية مصورة للأطفال بالصوت والصورة: الرحمة، الأمانة، الصدق، الوفاء، الإيثار، العطاء، ال"],
["/site/stories/fil.html","kids","حكاية الفيل","حكاية مصورة للأطفال عن الرحمة"],
["/azhari-saghir/","study","رحلة الأزهري الصغير",""],
["/knowledge-ladder/","study","رحلة المعرفة",""],
["/mozakra-belaaba/","study","مذاكرة بلعبة",""],
["/site/cv/","tools","السيرة الذاتية","اكتب سيرتك الذاتية عربي أو إنجليزي وحمّلها PDF"],
["/site/debt.html","tools","مدير الديون والأقساط والجمعيات — مجانًا","سجّل فلوسك عند الناس وعليك، وأقساطك المتبقية والجمعيات، في مكان واحد. بياناتك محفوظة على ج"],
["/site/invoice.html","tools","مولد الفواتير وعروض الأسعار — مجانًا","اعمل فاتورة أو عرض سعر في دقيقة، بضريبة قيمة مضافة ١٤٪ وخصم، وحفظ PDF من نافذة الطباعة. بي"],
["/site/salary.html","tools","حاسبة صافي المرتب والضرائب والتأمينات مصر 2026 — مجانًا","احسب صافي مرتبك في مصر ٢٠٢٦: تأمينات ١١٪ وشرائح ضريبة قانون ٧ لسنة ٢٠٢٤، أو اعكس الحساب من"],
["/site/episodes.html","episodes","حلقات ماتيجي نعرف — في عباداتنا ومعاملاتنا","حلقات قصيرة في العبادات والمعاملات بمصادر موثوقة، مع المسابقة الخاصة بكل حلقة."],
["/site/","home","ماتيجي نعرف","أسئلة من حياتنا اليومية في العبادات والمعاملات، وإجابات مبسّطة بمصدرها، مع أدوات وألعاب إس"],
["/site/privacy.html","home","سياسة الخصوصية","سياسة الخصوصية لخدمة التنبيهات التشغيلية الخاصة بمشروع Project Investigation For All."],
["/site/sections/quran.html","quran","فهرس القرآن والعبادات","كل صفحات القسم في مكان واحد: المصحف والتفسير، والأذكار والصلوات، والمتون والكتب."],
["/site/sections/kids.html","kids","فهرس للأطفال","حكايات مصورة وألعاب مراجعة وجزء عم والحروف وصلة الرحم."],
["/site/sections/study.html","study","فهرس المذاكرة","مسارات مراجعة بالألعاب لكل صف ولكل مادة."],
["/site/sections/tools.html","tools","فهرس الأدوات","ديون وأقساط وفواتير ومرتب وزكاة وسيرة ذاتية — أدوات مجانية."],
["/site/sections/episodes.html","episodes","فهرس الحلقات","حلقات ماتيجي نعرف في العبادات والمعاملات، مع المسابقة الخاصة بكل حلقة."]
];
  var REL = {"/site/quran.html": ["/site/tafsir.html","/site/khatma.html","/site/kalimat.html"],"/site/tafsir.html": ["/site/quran.html","/site/asbab.html","/site/kalimat.html"],"/site/zakat.html": ["/site/debt.html","/site/salary.html","/site/invoice.html"],"/site/prayer.html": ["/site/adhkar.html","/site/worship.html","/site/imsakiya.html"],"/site/adhkar.html": ["/site/prayer.html","/site/worship.html","/site/nawawi.html"],"/site/juz.html": ["/site/horuf.html","/site/tuhfa.html","/site/stories/"],"/site/horuf.html": ["/site/juz.html","/site/tuhfa.html","/site/stories/"],"/site/tuhfa.html": ["/site/juz.html","/site/horuf.html","/site/nawawi.html"],"/site/hifz.html": ["/site/khatma.html","/site/juz.html","/mozakra-belaaba/"],"/site/listen.html": ["/site/quran.html","/site/tafsir.html","/site/episodes.html"],"/site/episodes.html": ["/site/listen.html","/site/","/site/quran.html"],"/site/salary.html": ["/site/invoice.html","/site/debt.html","/site/cv/"],"/site/invoice.html": ["/site/salary.html","/site/debt.html","/site/cv/"],"/site/debt.html": ["/site/zakat.html","/site/salary.html","/site/invoice.html"],"/site/stories/": ["/site/juz.html","/site/horuf.html","/four-houses/"],"/site/sila.html": ["/site/stories/","/four-houses/","/site/adhkar.html"],"/four-houses/": ["/site/stories/","/site/juz.html","/site/sila.html"],"/mozakra-belaaba/": ["/azhari-saghir/","/knowledge-ladder/","/site/hifz.html"],"/azhari-saghir/": ["/mozakra-belaaba/","/knowledge-ladder/","/site/stories/"],"/knowledge-ladder/": ["/mozakra-belaaba/","/azhari-saghir/","/site/hifz.html"]};
  var GU = {quran: "/site/sections/quran.html", kids: "/site/sections/kids.html", study: "/site/sections/study.html", tools: "/site/sections/tools.html", episodes: "/site/sections/episodes.html"};
  var p = location.pathname.replace(/\/index\.html$/, "/");
  if (p === "/site") p = "/site/";
  var cur = null, i, u;
  for (i = 0; i < P.length; i++) if (P[i][0] === p) { cur = P[i]; break; }
  if (!cur) { var best = ""; for (i = 0; i < P.length; i++) { u = P[i][0]; if (u.length > best.length && p.indexOf(u) === 0) { best = u; cur = P[i]; } } }
  var gate = cur ? cur[1] : "", glabel = "", gurl = "/site/";
  for (i = 0; i < G.length; i++) if (G[i][0] === gate) { glabel = G[i][1]; }
  function n(s) { return (s || "").replace(/[\u064B-\u0652\u0670\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه"); }
  var css = ".mgn-bar{position:fixed;inset-block-start:0;inset-inline:0;z-index:99999;display:flex;flex-wrap:wrap;align-items:center;gap:2px;background:#0e5c3f;padding:7px 6px;font-family:Cairo,system-ui,sans-serif;box-shadow:0 1px 6px #0002}"
   + ".mgn-bar a,.mgn-bar button{text-decoration:none;border:0;background:none;font:inherit;cursor:pointer}"
   + ".mgn-b{order:1;color:#fff;font-weight:900;font-size:11px;white-space:nowrap;margin-inline-end:3px}"
   + ".mgn-g{display:inline-block;line-height:1.4;color:#d7ecdf;font-size:9.5px;font-weight:700;padding:4px 4.5px;border-radius:6px;white-space:nowrap}"
   + ".mgn-g.on{background:#f2c14e;color:#3b2a00}"
   + ".mgn-gs{order:3;display:flex;align-items:center;gap:2px;flex:1 0 100%;justify-content:space-between;overflow-x:auto;scrollbar-width:none}"
   + ".mgn-gs::-webkit-scrollbar{display:none}"
   + ".mgn-s{order:2;flex:none;margin-inline-start:4px;background:#ffffff22;color:#fff;border-radius:6px;padding:3px 6px;font-size:13px;line-height:1.1}"
   + ".mgn-crumb{order:4;flex:1 0 100%;font-size:11px;color:#6b7280;font-family:Cairo,system-ui,sans-serif;padding:7px 10px;background:#f6f3ea;border-top:1px solid #d9e5dd}"
   + ".mgn-crumb a{color:#0d4a3a;text-decoration:none;font-weight:700}"
   + ".mgn-rel,.mgn-why{max-width:1040px;margin:0 auto;padding:22px 14px 12px;font-family:Cairo,system-ui,sans-serif}"
   + ".mgn-rel{margin:26px auto 30px}"
   + ".mgn-rel h3,.mgn-why h2{font-size:15px;color:#0d4a3a;margin:0 0 10px;font-weight:800}"
   + ".mgn-why .cs,.mgn-rel .r{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}"
   + ".mgn-why .c,.mgn-rel .r a{display:flex;align-items:center;gap:10px;min-width:0;margin:0;background:#fffdf7;border:1.5px solid #e8dfc4;border-radius:13px;padding:11px 12px;min-height:64px;text-decoration:none;color:#0d4a3a;line-height:1.45;box-sizing:border-box}"
   + ".mgn-rel .r a{justify-content:center;text-align:center;font-size:12px;font-weight:700}"
   + ".mgn-why .ic{width:38px;height:38px;border-radius:11px;background:#eef6f0;display:flex;align-items:center;justify-content:center;font-weight:900;color:#0e5c3f;flex:none}"
   + ".mgn-why b{display:block;font-size:13.5px;color:#0d4a3a}"
   + ".mgn-why span{display:block;font-size:10.5px;color:#6b7280;margin-top:2px;line-height:1.5}"
   + "@media(max-width:760px){.mgn-why .cs{grid-template-columns:1fr}.mgn-rel .r{grid-template-columns:repeat(2,minmax(0,1fr))}}"
   + ".mgn-ov{position:fixed;inset:0;z-index:100000;background:#0b3a2aee;display:none;padding:18px;font-family:Cairo,system-ui,sans-serif}"
   + ".mgn-ov.on{display:block}.mgn-ov input{width:100%;padding:12px;border-radius:11px;border:0;font:inherit;font-size:15px}"
   + ".mgn-ov .res{margin-top:10px}.mgn-ov .res a{display:block;background:#fff;border-radius:11px;padding:10px 12px;margin-bottom:7px;text-decoration:none;color:#0d4a3a}"
   + ".mgn-ov .res b{font-size:13px}.mgn-ov .res i{display:block;font-size:10.5px;color:#6b7280;font-style:normal;margin-top:2px}"
   + "@media(max-width:420px){.mgn-b{font-size:10.5px}.mgn-g{font-size:9px;padding:4px 3.5px}}";
  css += ".mgn-bar .mgn-gs{gap:6px;padding:2px 0 1px;justify-content:flex-start;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}"
   + ".mgn-bar .mgn-g{flex:1 0 auto;display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:34px;padding:5px 11px;border-radius:10px;font-size:12.5px;font-weight:800;color:#fff;border:2px solid transparent;scroll-snap-align:center;box-sizing:border-box;background:var(--gc,#14806f)}"
   + ".mgn-bar .mgn-g::before{content:var(--gi,\"\");font-size:14px;line-height:1}"
   + ".mgn-bar .mgn-g[data-k=quran]{--gc:#14806f;--gi:\"📖\"}.mgn-g[data-k=kids]{--gc:#b4550f;--gi:\"🧸\"}.mgn-g[data-k=study]{--gc:#7a4fb8;--gi:\"🎓\"}.mgn-g[data-k=tools]{--gc:#2f6fb5;--gi:\"🧰\"}.mgn-g[data-k=episodes]{--gc:#1b6b4a;--gi:\"🎬\"}"
   + ".mgn-bar .mgn-g.on{background:var(--gc);color:#fff;border-color:#f2c14e;box-shadow:0 0 0 2px #f2c14e55;font-weight:900}"
   + ".mgn-bar .mgn-g:not(.on){opacity:.88}"
   + "@media(max-width:420px){.mgn-bar .mgn-g{font-size:12px;padding:5px 10px}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var backs = [].slice.call(document.querySelectorAll("a"));
  for (var z = 0; z < backs.length; z++) {
    var ba = backs[z], bh = ba.getAttribute("href") || "";
    if ((ba.textContent || "").indexOf("الرجوع للموقع") < 0) continue;
    if (!/\/site\/?$/.test(bh)) continue;
    var be = ba.parentNode, bu = 0, bdone = 0;
    while (be && be !== document.body && bu < 3) {
      var btx = (be.textContent || "").trim();
      if (be.querySelectorAll("a").length === 1 && be.querySelectorAll("button,input,select,textarea").length === 0 && btx.length < 60) { be.parentNode.removeChild(be); bdone = 1; break; }
      be = be.parentNode; bu++;
    }
    if (!bdone && ba.parentNode) ba.parentNode.removeChild(ba);
  }
  var bar = document.createElement("div"); bar.className = "mgn-bar";
  var h = '<a class="mgn-b" href="/site/">ماتيجي نعرف</a><span class="mgn-gs">';
  for (i = 0; i < G.length; i++) h += '<a data-k="' + G[i][0] + '" class="mgn-g' + (G[i][0] === gate ? " on" : "") + '" href="' + (GU[G[i][0]] || "/site/") + '">' + G[i][1] + "</a>";
  h += '</span><button class="mgn-s" aria-label="بحث"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4.2-4.2"></path></svg></button>';
  bar.innerHTML = h; document.body.appendChild(bar);
  if (p !== "/site/" && cur) {
    var c = document.createElement("div"); c.className = "mgn-crumb";
    c.innerHTML = '<a href="/site/">الرئيسية</a> › <a href="' + (GU[gate] || "/site/") + '">' + glabel + "</a> › " + cur[2];
    bar.appendChild(c);
  }
  if (p === "/site/") {
    var w = document.createElement("div"); w.className = "mgn-why";
    w.innerHTML = '<h2>إنت جاي النهاردة ليه؟</h2><div class="cs">'
      + '<a class="c" href="/site/quran.html"><div class="ic">ع</div><div><b>طالب علم</b><span>مصحف وتفسير وأذكار وأحاديث ومتون</span></div></a>'
      + '<a class="c" href="/site/stories/"><div class="ic">أ</div><div><b>أب أو أم</b><span>حكايات مصورة وجزء عم والحروف وألعاب المراجعة</span></div></a>'
      + '<a class="c" href="/site/zakat.html"><div class="ic">أد</div><div><b>محتاج أداة</b><span>زكاة ومرتب وفواتير وسيرة ذاتية وديون</span></div></a></div>';
    var wslot = document.getElementById("mgn-why-slot");
    if (wslot) { wslot.appendChild(w); } else { document.body.insertBefore(w, document.body.firstChild); }
  }
  document.body.style.paddingTop = bar.offsetHeight + "px";
  var r = REL[cur ? cur[0] : ""];
  if (!r) { r = []; for (i = 0; i < P.length; i++) if (P[i][1] === gate && P[i][0] !== p && r.length < 3) r.push(P[i][0]); }
  if (r.length && p !== "/site/") {
    var box = document.createElement("div"); box.className = "mgn-rel"; var hh = "<h3>ذات صلة</h3><div class=\"r\">";
    for (i = 0; i < r.length; i++) { var t = r[i]; for (var j = 0; j < P.length; j++) if (P[j][0] === t) { t = P[j][2]; break; } hh += '<a href="' + r[i] + '">' + t + "</a>"; }
    box.innerHTML = hh + "</div>"; document.body.appendChild(box);
  }
  var ov = document.createElement("div"); ov.className = "mgn-ov";
  ov.innerHTML = '<input type="search" placeholder="دوّر على صفحة أو أداة…" aria-label="بحث"><div class="res"></div>';
  document.body.appendChild(ov);
  var inp = ov.querySelector("input"), res = ov.querySelector(".res");
  function run() {
    var q = n(inp.value.trim()), out = "";
    if (q.length < 2) { res.innerHTML = ""; return; }
    for (var k = 0, c2 = 0; k < P.length && c2 < 8; k++) if (n(P[k][2] + " " + P[k][3]).indexOf(q) > -1) { out += '<a href="' + P[k][0] + '"><b>' + P[k][2] + '</b><i>' + P[k][3] + "</i></a>"; c2++; }
    res.innerHTML = out || '<a><b>مفيش نتيجة</b><i>جرّب كلمة تانية</i></a>';
  }
  inp.addEventListener("input", run);
  bar.querySelector(".mgn-s").addEventListener("click", function () { ov.classList.add("on"); inp.focus(); });
  ov.addEventListener("click", function (e) { if (e.target === ov) ov.classList.remove("on"); });
})();

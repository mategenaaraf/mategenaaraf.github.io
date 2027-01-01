/* ===== ماتيجي نعرف — الشريط الموحّد (ملف واحد) =====
   الاستخدام: سطر واحد في كل صفحة قبل </body>:
   <script src="/site/nav.js" defer></script>
   لإضافة صفحة جديدة: سطر واحد في P تحت. لا شيء غير كده. */
(function () {
  if (window.__mgn) return; window.__mgn = 1;
  /* تناسق عام: زر تثبيت + canonical + وصف لكل صفحة (مراجعة 17 ديسمبر) */
  try {
    if (!document.querySelector('link[rel="canonical"]')) {
      var cn = document.createElement("link"); cn.rel = "canonical";
      cn.href = location.origin + location.pathname; document.head.appendChild(cn);
    }
    if (!document.querySelector('meta[name="description"]')) {
      var md = document.createElement("meta"); md.name = "description";
      md.content = (document.title || "ماتيجي نعرف") + " — ماتيجي نعرف: تعليم مجاني مبسط بمصادر موثقة.";
      document.head.appendChild(md);
    }
    if (!document.querySelector('script[src*="install.js"]')) {
      var is = document.createElement("script"); is.src = "/site/install.js?v=121"; is.defer = true;
      document.head.appendChild(is);
    }
    if (!document.querySelector('link[href*="theme.css"]')) {
      var tc = document.createElement("link"); tc.rel = "stylesheet"; tc.href = "/site/theme.css?v=121";
      document.head.appendChild(tc);
    }
    if (!document.querySelector('script[src*="theme.js"]')) {
      var tj = document.createElement("script"); tj.src = "/site/theme.js?v=134"; tj.defer = true;
      document.head.appendChild(tj);
    }
    try{var _t=localStorage.getItem('mgn-theme-v7');document.documentElement.setAttribute('data-mgn-theme',(_t==='ivory'||_t==='bronze')?_t:'emerald')}catch(e){}
    if (!document.querySelector('link[href*="v7.css"]')) {
      var vc = document.createElement("link"); vc.rel = "stylesheet"; vc.href = "/site/v7.css?v=121";
      var themeLink = document.querySelector('link[href*="theme.css"]');
      if (themeLink && themeLink.parentNode) themeLink.parentNode.insertBefore(vc, themeLink.nextSibling);
      else document.head.insertBefore(vc, document.head.firstChild);
    }
    if (!/^\/(azhari-saghir|four-houses|knowledge-ladder|games|install-preview)\//.test(location.pathname) && location.pathname.indexOf('/site/preview/')!==0 && !document.querySelector('script[src*="sw-register.js"]')) {
      var swr = document.createElement("script"); swr.src = "/site/sw-register.js?v=121"; swr.defer = true;
      document.head.appendChild(swr);
    }
    if (!document.querySelector('script[src*="v7.js"]')) {
      var v7 = document.createElement("script"); v7.src = "/site/v7.js?v=123"; v7.defer = true;
      document.head.appendChild(v7);
    }
  } catch (e) {}
  try{var fx=document.createElement("style");fx.textContent=".mgn-unav a.on,.mgn-unav a.on *{color:#2e2000!important}.mgn-toast,.toast{pointer-events:none!important}";document.head.appendChild(fx);}catch(e){}
  var SO = document.documentElement.getAttribute("data-mgn") === "search";
  var G = [["quran","قرآن وعبادات"],["study","ذاكر وراجع"],["games","ألعاب"],["tools","أدوات مجانية"],["stories","قصص وحكايات"],["series","مسلسلات كرتونية"],["books","كتب مقروءة"],["audiobooks","كتب مسموعة"],["episodes","حلقات تبسيط الفتاوى"]];
  var P = [
["/site/adhkar.html","quran","أذكار الصباح والمساء من حصن المسلم","أذكار الصباح والمساء والأذكار اليومية من حصن المسلم بشكل سهل ومرتب، مع عداد لكل ذكر ومصدره"],
["/site/asbab.html","books","أسباب النزول","أسباب النزول للواحدي: النص كاملا مقسما على السور مع بحث."],
["/site/daa.html","books","الداء والدواء","الداء والدواء (الجواب الكافي لمن سأل عن الدواء الشافي) لابن القيم: النص كاملا على الفصول م"],
["/site/feroo.html","books","ففروا إلى الله","تعريف بكتاب ففروا إلى الله لأبي ذر القلموني، مع وصف مختصر ورابط التحميل المجاني على إسلام "],
["/site/hajj-umrah.html","quran","تعلّم الحج والعمرة — كروت بالشرح","مناسك الحج والعمرة بالترتيب في كروت مرسومة: الأركان والواجبات وخطوات المناسك وأخطاء شائعة، بمصادر من وزارة الحج والعمرة ودار الإفتاء."],
["/site/hifz.html","study","خطة الحفظ",""],
["/site/horuf.html","study","الحروف مع الحركات — اسمع وكرر واختبر نفسك","الحروف العربية مع الفتحة والكسرة والضمة للأطفال: اسمع وكرر واختبر نفسك، مجانًا وبدون تسجيل"],
["/site/imsakiya.html","quran","إمساكية رجب وشعبان ورمضان 1448 (2026-2027) مجانًا","إمساكية رجب وشعبان ورمضان 1448 هـ مجانية: مواقيت الفجر والمغرب والعشاء لكل يوم بتوقيت القا"],
["/site/juz.html","quran","تحفيظ جزء عم للأطفال بالتكرار","تحفيظ جزء عم سورة سورة بالاستماع والتكرار بصوت الحصري المعلّم، مناسب للأطفال."],
["/site/kalimat.html","books","كلمات القرآن","تعريف بكتاب كلمات القرآن تفسير وبيان للشيخ حسنين محمد مخلوف، مع مقتطف قصير من مقدمته ورابط النا"],
["/site/khatma.html","quran","ورد ختمة القرآن اليومي","اختر ختمة القرآن في كام يوم، ويحسب لك الورد اليومي ويفتحه في المصحف، مجانًا وبدون إعلانات."],
["/site/listen.html","audiobooks","اسمع كتابك — ماتيجي نعرف","كلاسيكيات الأدب العربي صوتًا… مجانًا. البخلاء للجاحظ وكليلة ودمنة، بثلاث أصوات والقراءة بت"],
["/site/cards/audio-books.html","audiobooks","الكتب المسموعة","اسمع كتابك: البخلاء وكليلة ودمنة بصوت واضح سطر بسطر، ودروس صوتية قصيرة."],["/site/audio-lessons.html","audiobooks","دروس صوتية","دروس قصيرة في العقيدة والفقه والسيرة مع مصدر كل درس."],["/site/minhaj.html","books","مختصر منهاج القاصدين","مختصر منهاج القاصدين لنجم الدين ابن قدامة المقدسي: النص كاملا على الفصول مع بحث."],
["/site/nawawi.html","books","الأربعون النووية","متن الأربعين النووية للإمام النووي: ٤٢ حديثا بالتشكيل مع تخريج المؤلف، وتتبع ما حفظته."],
["/site/prayer.html","quran","مواقيت الصلاة اليوم","مواقيت الصلاة لمدن مصر، والصلاة القادمة تظهر أول ما تفتح الموقع، مع مقارنة بجدول دار الإفت"],
["/site/quran.html","quran","القرآن الكريم","المصحف الشريف كاملًا 604 صفحات يعمل بدون إنترنت، واستمع لتلاوة المنشاوي المرتل والحصري الم"],
["/site/raheeq.html","books","الرحيق المختوم","تعريف بكتاب الرحيق المختوم في السيرة النبوية للمباركفوري، مع مقتطف قصير من مقدمته ورابط ال"],
["/site/riyad.html","books","رياض الصالحين","رياض الصالحين للإمام النووي: النص كاملا مقسما على الأبواب مع بحث وتتبع ما حفظته."],
["/site/tafsir.html","books","التفسير الميسر","اقرأ التفسير الميسر لكل آية من القرآن الكريم، من إصدار مجمع الملك فهد، بدون إعلانات."],
["/site/tawahhum.html","books","كتاب التوهم","كتاب التوهم للحارث المحاسبي: النص كاملا مع صوت مقسما لأجزاء وبحث."],
["/site/tuhfa.html","study","تحفة الأطفال في التجويد — اسمع وكرر واختبر نفسك","متن تحفة الأطفال للجمزوري: اسمع وكرر واختبر نفسك، مجانًا وبدون تسجيل."],
["/site/wabil.html","books","الوابل الصيب من الكلم الطيب","الوابل الصيب من الكلم الطيب لابن القيم: النص كاملا مع صوت ٣٧ جزءا وبحث."],
["/site/walad.html","books","رسالة أيها الولد","رسالة «أيها الولد» للإمام الغزالي: النص كاملا مع صوت مقسما لفقرات وبحث."],
["/site/worship.html","quran","سجل العبادات","تابع صلاتك وأذكارك وورد القرآن كل يوم في سجل واحد على جهازك."],
["/site/zakat-ahkam.html","quran","تعلّم أحكام الزكاة — كروت بالشرح","على من تجب الزكاة، والأموال اللي فيها زكاة، والنصاب ٨٥ جرام، والحساب ٢٫٥٪، والمصارف الثمانية."],
["/site/zakat.html","tools","حاسبة الزكاة — احسب زكاتك بسهولة","أدخل أموالك واعرف زكاتك المستحقة في ثوانٍ حسب فتاوى دار الإفتاء المصرية، مجانًا."],
["/four-houses/","games","البيوت الأربعة","أسئلة سهلة ومتوسطة وصعبة في أربعة بيوت: العبادات والأخلاق، السيرة والقصص، الحديث، القرآن. "],
["/site/sila.html","quran","مذكّر صلة الرحم — مجانًا","مذكّر صلة الرحم: سجّل أحبابك، اختر قالب رسالة أو كارت تهنئة باسمهم، وخلّي تقويم موبايلك يف"],
["/site/siyam-ahkam.html","quran","أحكام الصيام — كروت بالشرح","شروط الصوم وواجباته ومكروهاته ومحرماته ومبطلاته، والأعذار اللي تبيح الفطر، في كروت قصيرة."],
["/site/cards/series.html","series","مسلسلات كرتونية موثوقة","قصص الإنسان والحيوان والنساء وكليم الله وحبيب الله وأنبياء الله وغزوات الرسول على يوتيوب."],["/site/stories/","stories","ركن الحكايات — حكايات مصورة للأطفال","١٩ حكاية مصورة للأطفال بالصوت والصورة: الرحمة، الأمانة، الصدق، الوفاء، الإيثار، العطاء، ال"],
["/site/stories/fil.html","stories","حكاية الفيل","حكاية مصورة للأطفال عن الرحمة"],
["/azhari-saghir/","study","رحلة الأزهري الصغير",""],
["/knowledge-ladder/","games","رحلة المعرفة",""],
["/site/crossword.html","games","كلمات متقاطعة إسلامية","لعبة كلمات متقاطعة في ٢٠ مستوى و١٧٠ كلمة: الصحابة والغزوات والأنبياء والعلماء والأخلاق، مع تلميحات ونجوم وحفظ للتقدم."],
["/site/true-false.html","games","صح ولا غلط؟ ٦٠ ثانية","لعبة بطاقات سريعة في ٦٠ ثانية من بنك ٨٨٦ سؤالًا موثّق المصدر: اسحب أو اضغط صح/غلط، ابنِ سلسلة إجابات، وشارك نتيجتك واجمع ختم جواز سفر المعرفة."],
["/site/who-am-i.html","games","من أنا؟","لعبة من أنا؟: ٤٠ شخصية من الأنبياء والنساء والصحابة بخمسة تلميحات متدرجة موثّقة المصدر، وشخصية يومية واحدة للكل. خمّن بدري تكسب أكتر وشارك نتيجتك واجمع ختم جواز سفر المعرفة."],
["/site/order-events.html","games","رتّب الأحداث","لعبة رتّب الأحداث: أحداث من السيرة النبوية مخلوطة ومهمتك ترتيبها من الأقدم للأحدث في ٣ مستويات صعوبة، مع شرح وتاريخ ومصدر كل حدث بعد الحل وشارك نتيجتك."],
["/site/family-challenge.html","games","تحدي العيلة","لعبة تحدي العيلة: لاعبين على نفس الجهاز يتناوبون الأسئلة من بنك ٨٨٦ سؤالًا موثّق المصدر، مع لوحة نتائج وبطاقة فائز جاهزة للمشاركة واجمع ختم جواز سفر المعرفة."],
["/site/complete-text.html","games","أكمل الآية/الحديث","لعبة أكمل الآية/الحديث: ٢٤ آية و١٨ حديثًا مشهورًا بكلمة ناقصة و٣ اختيارات، والنص كاملًا بمصدره بعد كل إجابة. شارك نتيجتك واجمع ختم جواز سفر المعرفة."],

["/mozakra-belaaba/","study","مذاكرة بلعبة",""],["/mozakra-belaaba/?pick=1","study","مذاكرة بلعبة",""],
["/site/cv/","tools","السيرة الذاتية","اكتب سيرتك الذاتية عربي أو إنجليزي وحمّلها PDF"],
["/site/debt.html","tools","مدير الديون والأقساط والجمعيات — مجانًا","سجّل فلوسك عند الناس وعليك، وأقساطك المتبقية والجمعيات، في مكان واحد. بياناتك محفوظة على ج"],
["/site/invoice.html","tools","مولد الفواتير وعروض الأسعار — مجانًا","اعمل فاتورة أو عرض سعر في دقيقة، بضريبة قيمة مضافة ١٤٪ وخصم، وحفظ PDF من نافذة الطباعة. بي"],
["/site/salary.html","tools","حاسبة صافي المرتب والضرائب والتأمينات مصر 2026 — مجانًا","احسب صافي مرتبك في مصر ٢٠٢٦: تأمينات ١١٪ وشرائح ضريبة قانون ٧ لسنة ٢٠٢٤، أو اعكس الحساب من"],
["/site/episodes.html","episodes","حلقات ماتيجي نعرف — في عباداتنا ومعاملاتنا","حلقات قصيرة في العبادات والمعاملات بمصادر موثوقة، مع المسابقة الخاصة بكل حلقة."],
["/site/","home","ماتيجي نعرف","أسئلة من حياتنا اليومية في العبادات والمعاملات، وإجابات مبسّطة بمصدرها، مع أدوات وألعاب إس"],
["/site/today.html","home","يومك في ماتيجي نعرف","سؤال اليوم وكنز اليوم ولعبة اليوم وتذكير النهارده وكمّل مذاكرتك"],
["/site/find.html","home","بحث في الموقع كله","بحث موحد في الحلقات والأدوات والحكايات والمذاكرة والألعاب من شريط واحد"],
["/site/my.html","home","مفضلتي وكمّل من حيث وقفت","صفحاتك المفضلة وآخر ما فتحته وتكملة مذاكرتك وتحدي ٧ أيام — على جهازك فقط"],
["/site/mawqif.html","episodes","مواقف من حياتنا","حلقات مجمعة حسب الموقف اليومي بالعامية، كل حلقة بمصدرها من دار الإفتاء"],
["/site/worksheets.html","tools","أوراق عمل ووضع المعلم","ورقة عمل للطباعة ومفتاح إجابة للمعلم وQR يفتح نفس الأسئلة كلعبة فصل"],
["/site/doc-scanner.html","tools","ماسح المستندات — صوّر وحوّل إلى PDF","صوّر الورقة بكاميرا موبايلك وقصّ وحسّن كل صفحة واجمعها في PDF واحد بدون علامة مائية، وملفاتك لا تغادر جهازك."],
["/site/privacy-shield.html","tools","درع الخصوصية — اطمس واحذف بيانات الصورة","غطِّ رقم البطاقة والوجه بمربعات طمس أو تسويد واحذف بيانات EXIF والموقع قبل ما تبعت صورتك، وهي لا تغادر جهازك."],
["/site/pdf-sign.html","tools","توقيع وختم وتعبئة PDF","ارسم توقيعك وحط الختم والاسم والتاريخ على ملف PDF بالسحب ونزّله، وملفك لا يغادر جهازك. توقيع بصري وليس رقميًا قانونيًا."],
["/site/arabic-dictation.html","tools","الإملاء الصوتي العربي","اتكلم بالعربي وخليه يكتب، راجع ونزّل النص أو SRT."],
["/site/arabic-text-cleaner.html","tools","منقّح النص العربي","شيل التشكيل والتطويل ووحّد الأرقام وفقيط المبالغ بالحروف."],
["/site/certificate-maker.html","tools","صانع الشهادات والمنشورات","شهادات تقدير ومنشورات وستوري عربية جاهزة للتنزيل."],
["/site/video-trimmer.html","tools","محرر الفيديو القصير","قصّ الفيديو وخفّف حجمه والتقط صورة منه — على جهازك."],
["/site/image-enhancer.html","tools","تحسين وتكبير الصور","كبّر الصورة وحسّن إضاءتها وحدّتها واخفي عنصرًا صغيرًا."],
["/site/barcode-labels.html","tools","باركود وملصقات أسعار","اعمل باركود منتجات وملصقات أسعار واطبعها."],
["/site/csv-cleaner.html","tools","منظّف جداول CSV","شيل التكرار ووحّد أرقام الموبايل ونزّل جدولًا نظيفًا."],
["/site/timetable-maker.html","tools","صانع جداول الحصص والمناوبات","رتّب حصصك أو وردياتك واكتشف التعارض واطبع الجدول."],
["/site/finance-calculator.html","tools","حاسبة التمويل والتقسيط","القسط وجدول السداد ومقارنة عرضين والسداد المبكر."],
["/site/search.html","episodes","ابحث بموقفك","اكتب موقفك بالعامية وهنقرّبك لأقرب حلقة بمصدرها"],
["/site/privacy.html","home","سياسة الخصوصية","سياسة الخصوصية لخدمة التنبيهات التشغيلية الخاصة بمشروع Project Investigation For All."],
];
  var REL = {"/site/quran.html": ["/site/tafsir.html","/site/khatma.html","/site/kalimat.html"],"/site/tafsir.html": ["/site/quran.html","/site/asbab.html","/site/kalimat.html"],"/site/zakat.html": ["/site/debt.html","/site/salary.html","/site/invoice.html"],"/site/prayer.html": ["/site/adhkar.html","/site/worship.html","/site/imsakiya.html"],"/site/adhkar.html": ["/site/prayer.html","/site/worship.html","/site/nawawi.html"],"/site/juz.html": ["/site/horuf.html","/site/tuhfa.html","/site/stories/"],"/site/horuf.html": ["/site/juz.html","/site/tuhfa.html","/site/stories/"],"/site/tuhfa.html": ["/site/juz.html","/site/horuf.html","/site/nawawi.html"],"/site/hifz.html": ["/site/khatma.html","/site/juz.html","/mozakra-belaaba/"],"/site/listen.html": ["/site/quran.html","/site/tafsir.html","/site/episodes.html"],"/site/episodes.html": ["/site/listen.html","/site/","/site/quran.html"],"/site/salary.html": ["/site/invoice.html","/site/debt.html","/site/cv/"],"/site/invoice.html": ["/site/salary.html","/site/debt.html","/site/cv/"],"/site/debt.html": ["/site/zakat.html","/site/salary.html","/site/invoice.html"],"/site/stories/": ["/site/juz.html","/site/horuf.html","/four-houses/"],"/site/sila.html": ["/site/stories/","/four-houses/","/site/adhkar.html"],"/four-houses/": ["/site/stories/","/site/juz.html","/site/sila.html"],"/mozakra-belaaba/": ["/azhari-saghir/","/knowledge-ladder/","/site/hifz.html"],"/azhari-saghir/": ["/mozakra-belaaba/","/knowledge-ladder/","/site/stories/"],"/knowledge-ladder/": ["/mozakra-belaaba/","/azhari-saghir/","/site/hifz.html"]};
  var GU = {audiobooks: "/site/cards/audio-books.html", quran: "/site/cards/quran.html", study: "/site/cards/study.html", games: "/site/cards/games.html", tools: "/site/cards/tools.html", stories: "/site/cards/stories.html", series: "/site/cards/series.html", books: "/site/cards/books.html", episodes: "/site/cards/episodes.html"};
  var p = location.pathname.replace(/\/index\.html$/, "/");
  if (p === "/site") p = "/site/";
  var cur = null, i, u;
  for (i = 0; i < P.length; i++) if (P[i][0] === p) { cur = P[i]; break; }
  if (!cur) { var best = ""; for (i = 0; i < P.length; i++) { u = P[i][0]; if (u.length > best.length && p.indexOf(u) === 0) { best = u; cur = P[i]; } } }
  var gate = cur ? cur[1] : "", glabel = "", gurl = "/site/";
  for (i = 0; i < G.length; i++) if (G[i][0] === gate) { glabel = G[i][1]; }
  function n(s) { return (s || "").replace(/[\u064B-\u0652\u0670\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه"); }
  /* ===== بحث موحد + مفضلة و«كمّل» (بيانات محلية فقط) ===== */
  var GL = {home:"الرئيسية",quran:"قرآن وعبادات",study:"مذاكرة",games:"ألعاب",tools:"أدوات",stories:"حكايات",series:"مسلسلات",books:"كتب مقروءة",audiobooks:"كتب مسموعة",episodes:"حلقات ومواقف"};
  var idxLoaded = false, idxLoading = false;
  function loadIndex(cb) {
    if (window.MGN_SEARCH_INDEX) { idxLoaded = true; cb && cb(); return; }
    if (idxLoading) return;
    idxLoading = true;
    var sc = document.createElement("script");
    sc.src = "/site/search-index.js";
    sc.onload = function () { idxLoaded = true; cb && cb(); };
    sc.onerror = function () { idxLoading = false; };
    document.head.appendChild(sc);
  }
  function searchRows(q) {
    var words = n(q.trim()).split(/\s+/).filter(Boolean);
    if (!words.length || words.join("").length < 2) return null;
    var src = window.MGN_SEARCH_INDEX || P;
    var out = [];
    for (var k = 0; k < src.length; k++) {
      var r = src[k], hay = n(r[2] + " " + (r[3] || "") + " " + (r[4] || ""));
      var ok = true, score = 0, title = n(r[2]);
      for (var w = 0; w < words.length; w++) {
        if (hay.indexOf(words[w]) < 0) { ok = false; break; }
        score += title.indexOf(words[w]) === 0 ? 3 : (title.indexOf(words[w]) > -1 ? 2 : 1);
      }
      if (ok) out.push({ r: r, score: score });
    }
    out.sort(function (a, b) { return b.score - a.score; });
    return out.slice(0, 10).map(function (o) { return o.r; });
  }
  function renderSearch(q, res) {
    var rows = searchRows(q);
    if (!rows) { res.innerHTML = ""; return; }
    res.innerHTML = rows.length ? rows.map(function (r) {
      return '<a href="' + r[0] + '"><b>' + r[2] + '</b><i>' + (GL[r[1]] || "") + (r[3] ? " — " + r[3] : "") + "</i></a>";
    }).join("") : '<a href="/site/find.html"><b>مفيش نتيجة هنا</b><i>جرّب البحث الموحد أو كلمة تانية</i></a>';
  }
  var FAVK = "mgn-favs-v1", RECK = "mgn-recent-v1";
  function lsGet(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function pageTitle() { return (cur && cur[0] === p && cur[2]) || document.title.replace(/\s*\|.*$/, ""); }
  (function recordRecent() {
    if (p === "/site/" || p === "/site/my.html" || p === "/site/find.html") return;
    var rec = lsGet(RECK).filter(function (r) { return r.u !== p; });
    rec.unshift({ u: p, t: pageTitle(), ts: Date.now() });
    lsSet(RECK, rec.slice(0, 12));
  })();
  function isFav() { return lsGet(FAVK).some(function (f) { return f.u === p; }); }
  function favButton(cls) {
    var b = document.createElement("button");
    b.type = "button"; b.className = cls;
    function paint() {
      var on = isFav();
      b.textContent = on ? "★" : "☆";
      b.setAttribute("aria-label", on ? "إزالة من المفضلة" : "أضف للمفضلة");
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.title = on ? "في مفضلتك — اضغط للإزالة" : "أضف لمفضلتك";
      b.style.color = on ? "#f2c14e" : "";
    }
    paint();
    b.addEventListener("click", function () {
      var favs = lsGet(FAVK);
      if (isFav()) favs = favs.filter(function (f) { return f.u !== p; });
      else favs.unshift({ u: p, t: pageTitle(), ts: Date.now() });
      lsSet(FAVK, favs.slice(0, 60));
      paint();
      var tb = document.getElementById("mgn-toast");
      if (tb) {
        tb.innerHTML = isFav() ? 'اتضافت لمفضلتك ★ — <a href="/site/my.html" style="color:#f2c14e;font-weight:800">شوف مفضلتك وكمّل من حيث وقفت</a>' : "اتشالت من المفضلة";
        tb.classList.add("on");
        setTimeout(function () { tb.classList.remove("on"); }, 3200);
      }
    });
    return b;
  }
  if (SO) { mgnSearchOnly(); return; }
  var css = ".mgn-bar{position:fixed;inset-block-start:0;inset-inline:0;z-index:99999;display:flex;flex-wrap:wrap;align-items:center;gap:2px;background:#065D69;padding:7px 6px;font-family:Cairo,system-ui,sans-serif;box-shadow:0 1px 6px #0002}"
   + ".mgn-bar a,.mgn-bar button{text-decoration:none;border:0;background:none;font:inherit;cursor:pointer}"
   + ".mgn-b{order:1;color:#fff;font-weight:900;font-size:10.5px;white-space:nowrap;margin-inline-end:3px}"
   + ".mgn-g{display:inline-block;line-height:1.4;color:#d7ecdf;font-size:9.5px;font-weight:700;padding:4px 4.5px;border-radius:6px;white-space:nowrap}"
   + ".mgn-g.on{background:#f2c14e;color:#3b2a00}"
   + ".mgn-gs{order:3;display:flex;align-items:center;gap:2px;flex:1 0 100%;justify-content:space-between;overflow-x:auto;scrollbar-width:none}"
   + ".mgn-gs::-webkit-scrollbar{display:none}"
   + ".mgn-s{order:2;flex:none;margin-inline-start:4px;background:#ffffff22;color:#fff;border-radius:6px;padding:3px 6px;font-size:13px;line-height:1.1}"
   + ".mgn-crumb{order:4;flex:1 0 100%;font-size:11.5px;color:#334155;font-family:Cairo,system-ui,sans-serif;padding:7px 10px;background:#f6f3ea;border-top:1px solid #d9e5dd}"
   + ".mgn-crumb a{color:#0d4a3a;text-decoration:none;font-weight:700}"
   + ".mgn-rel,.mgn-why{max-width:1040px;margin:0 auto;padding:22px 14px 12px;font-family:Cairo,system-ui,sans-serif}"
   + ".mgn-rel{margin:26px auto 30px}"
   + "body:has(.bottomnav) .mgn-rel{margin-bottom:calc(44px + env(safe-area-inset-bottom,0px))}"
   + "body:has(.bottomnav) .mgn-end .navend .exit{display:none}"
   + "body:has(.bottomnav) .mgn-end .navend{justify-content:center}"
   + ":where(.mgn-rel) h3,:where(.mgn-why) h2{font-size:15px;color:#0d4a3a;margin:0 0 10px;font-weight:800}"
   + ".mgn-why .cs,.mgn-rel .r{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}"
   + ".mgn-why .c,.mgn-rel .r a{display:flex;align-items:center;gap:10px;min-width:0;margin:0;background:#fffdf7;border:1.5px solid #e8dfc4;border-radius:13px;padding:11px 12px;min-height:64px;text-decoration:none;color:#0d4a3a;line-height:1.45;box-sizing:border-box}"
   + ".mgn-rel .r a{justify-content:center;text-align:center;font-size:12px;font-weight:700}"
   + ".mgn-why .ic{width:38px;height:38px;border-radius:11px;background:#eef6f0;display:flex;align-items:center;justify-content:center;font-weight:900;color:#0e5c3f;flex:none}"
   + ".mgn-why b{display:block;font-size:13.5px;color:#0d4a3a}"
   + ".mgn-why span{display:block;font-size:10.5px;color:#6b7280;margin-top:2px;line-height:1.5}"
   + "@media(max-width:760px){.mgn-why .cs{grid-template-columns:1fr}.mgn-rel .r{grid-template-columns:repeat(2,minmax(0,1fr))}}"
   + "@media(max-width:760px){.mgn-rel .r a:last-child:nth-child(odd){grid-column:1/-1}}"
   + ".mgn-ov{position:fixed;inset:0;z-index:100000;background:#0b3a2aee;display:none;padding:18px;font-family:Cairo,system-ui,sans-serif}"
   + ".mgn-ov.on{display:block}.mgn-ov input{width:100%;padding:12px;border-radius:11px;border:0;font:inherit;font-size:15px}"
   + ".mgn-ov .res{margin-top:10px}.mgn-ov .res a{display:block;background:#fff;border-radius:11px;padding:10px 12px;margin-bottom:7px;text-decoration:none;color:#0d4a3a}"
   + ".mgn-ov .res b{font-size:13px}.mgn-ov .res i{display:block;font-size:10.5px;color:#6b7280;font-style:normal;margin-top:2px}"
   + "@media(max-width:420px){.mgn-b{font-size:10.5px}.mgn-g{font-size:9px;padding:4px 3.5px}}";
  css += ".mgn-bar .mgn-gs{gap:6px;padding:2px 0 1px;justify-content:flex-start;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}"
   + ".mgn-bar .mgn-g{flex:1 0 auto;display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:34px;padding:5px 11px;border-radius:10px;font-size:12.5px;font-weight:800;color:#F8F0E0;border:1px solid rgba(248,240,224,.42);scroll-snap-align:center;box-sizing:border-box;background:rgba(248,240,224,.15);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
   + ".mgn-bar .mgn-g[data-k=quran]{--gc:#065D69}.mgn-bar .mgn-g[data-k=study]{--gc:#065D69}"
   + ".mgn-bar .mgn-g[data-k=games]{--gc:#065D69}.mgn-bar .mgn-g[data-k=tools]{--gc:#065D69}"
   + ".mgn-bar .mgn-g[data-k=stories]{--gc:#065D69}.mgn-bar .mgn-g[data-k=books]{background:#6b2340;color:#ffe9b0;border-color:#e5b557}.mgn-bar .mgn-g[data-k=books].on{background:#ffe9b0;color:#4a172c}"
   + ".mgn-bar .mgn-g[data-k=episodes]{--gc:#065D69}.mgn-bar .mgn-g[data-k=audiobooks]{background:#3b1d5e;color:#ffe9b0;border-color:#c9a7eb}.mgn-bar .mgn-g[data-k=audiobooks].on{background:#ffe9b0;color:#2a1245}"
   + ".mgn-bar .mgn-g.on{background:#F8F0E0;color:#065D69;border-color:#D6B16F;box-shadow:none;font-weight:900}"
   + ".mgn-bar .mgn-g:not(.on){opacity:1}"
   + "@media(max-width:520px){.mgn-bar .mgn-gs{flex-wrap:wrap;overflow:visible;scroll-snap-type:none}.mgn-bar .mgn-g{flex:1 1 calc(25% - 6px);font-size:11.5px;white-space:normal;text-align:center;padding:5px 6px}}"
   + "@media(max-width:360px){.mgn-bar .mgn-g{flex:1 1 calc(25% - 6px);font-size:10px;padding:4px 3px;line-height:1.15}}";
  css += ".mgn-end{max-width:1040px;margin:0 auto;padding:6px 14px 30px}"
   + ".mgn-end .navend{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:18px}"
   + ".mgn-end .navend a,.mgn-end .navend button{display:flex;align-items:center;justify-content:center;gap:5px;border-radius:14px;padding:11px 4px;font-size:12.5px;font-weight:800;font-family:inherit;border:1px solid #dfd3b4;background:#fffdf8;color:#0d4a3a;cursor:pointer;text-decoration:none}"
   + ".mgn-end .navend .home{background:#065D69;color:#F8F0E0;border-color:#065D69}"
   + ".mgn-end .navend .exit{background:#fff5f4;border-color:#f0d4cf;color:#a53b28}"
   + "@media(max-width:380px){.mgn-end .navend a,.mgn-end .navend button{font-size:11.5px;padding:10px 2px;gap:3px}}"
   + ".mgn-toast{position:fixed;inset-inline:14px;bottom:16px;background:#082d24;color:#fff;border-radius:14px;padding:12px 14px;font-size:12.5px;text-align:center;box-shadow:0 10px 30px #0006;opacity:0;transform:translateY(12px);transition:.25s;pointer-events:none;z-index:100001;font-family:Cairo,system-ui,sans-serif}"
   + ".mgn-toast.on{opacity:1;transform:none}"
   + ".mgn-fav{font-size:16px;line-height:1;padding:2px 7px}";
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
  try { var on = bar.querySelector(".mgn-g.on"); if (on) on.scrollIntoView({ block: "nearest", inline: "center" }); } catch (e) {}
  document.body.style.paddingTop = bar.offsetHeight + "px";
  document.documentElement.style.setProperty("--mgn-top", bar.offsetHeight + "px");
  var r = REL[cur ? cur[0] : ""];
  if (!r) { r = []; for (i = 0; i < P.length; i++) if (P[i][1] === gate && P[i][0] !== p && r.length < 3) r.push(P[i][0]); }
  if (r.length && p !== "/site/") {
    var box = document.createElement("div"); box.className = "mgn-rel"; var hh = "<h3>ذات صلة</h3><div class=\"r\">";
    for (i = 0; i < r.length; i++) { var t = r[i]; for (var j = 0; j < P.length; j++) if (P[j][0] === t) { t = P[j][2]; break; } hh += '<a href="' + r[i] + '">' + t + "</a>"; }
    box.innerHTML = hh + "</div>"; document.body.appendChild(box);
  }
  window.mgnBack = window.mgnBack || function () { if (history.length > 1) { history.back(); } else { location.href = "/site/"; } };
  window.mgnExit = window.mgnExit || function () {
    var back = (document.body && document.body.getAttribute('data-exit')) || '/site/';
    var popup = false;
    try { popup = !!(window.opener && !window.opener.closed); } catch (e) {}
    if (popup) { try { window.close(); return; } catch (e) {} }
    location.href = back;
  };
  if (!document.querySelector(".mgn-end .navend")) {
    var tb = document.createElement("div"); tb.className = "mgn-toast"; tb.id = "mgn-toast"; document.body.appendChild(tb);
  }
  var ov = document.createElement("div"); ov.className = "mgn-ov";
  ov.innerHTML = '<input type="search" placeholder="دوّر على صفحة أو أداة…" aria-label="بحث"><div class="res"></div>';
  document.body.appendChild(ov);
  var inp = ov.querySelector("input"), res = ov.querySelector(".res");
  function run() { renderSearch(inp.value, res); }
  inp.addEventListener("input", run);
  bar.querySelector(".mgn-s").addEventListener("click", function () { ov.classList.add("on"); inp.focus(); loadIndex(run); });
  bar.appendChild(favButton("mgn-s mgn-fav"));
  ov.addEventListener("click", function (e) { if (e.target === ov) ov.classList.remove("on"); });

  function mgnSearchOnly() {
    var css2 = ".mgn-fab{position:fixed;inset-inline-end:14px;bottom:18px;z-index:99998;width:50px;height:50px;border-radius:50%;border:0;background:#f2c14e;display:grid;place-items:center;box-shadow:0 10px 24px #082d2459;cursor:pointer;padding:0}"
      + ".mgn-fab:active{transform:scale(.96)}"
      + ".mgn-sbtn{padding:6px 8px;flex:none}"
      + ".mgn-sb2{position:absolute;top:0;left:44px;width:44px;height:44px;border-radius:50%;border:1px solid #ffffff33;background:#ffffff14;color:#fff;display:grid;place-items:center;cursor:pointer;padding:0}"
      + ".mgn-sb2:active{background:#f2c14e;color:#082d24}"
      + ".mgn-ov{position:fixed;inset:0;z-index:100000;background:#082d24f7;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);display:none;padding:56px 16px 18px;font-family:Cairo,system-ui,sans-serif}"
      + ".mgn-ov.on{display:block}.mgn-ov input{width:100%;padding:12px 14px;border-radius:12px;border:0;font:inherit;font-size:15px;box-sizing:border-box}"
      + ".mgn-ov .res{margin-top:10px;max-height:70vh;overflow:auto}.mgn-ov .res a{display:block;background:#fffdf8;border-radius:12px;padding:11px 13px;margin-bottom:8px;text-decoration:none;color:#0d4a3a}"
      + ".mgn-ov .res b{font-size:13.5px;font-weight:800}.mgn-ov .res i{display:block;font-size:10.5px;color:#6b7a72;font-style:normal;margin-top:2px;line-height:1.6}"
      + ".mgn-ov .cls{position:absolute;inset-block-start:12px;inset-inline-start:12px;width:44px;height:44px;border-radius:50%;border:0;background:#ffffff26;color:#fff;font-size:19px;line-height:1;cursor:pointer}"
      + "@media(min-width:760px){.mgn-ov .inr{max-width:640px;margin:0 auto}}";
    var st2 = document.createElement("style"); st2.textContent = css2; document.head.appendChild(st2);
    var ICON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4.2-4.2"></path></svg>';
    var fab = document.createElement("button"); fab.setAttribute("aria-label", "بحث في الموقع");
    var topbar = document.querySelector(".bar");
    if (topbar) {
      fab.className = "nb mgn-sbtn"; fab.innerHTML = ICON;
      topbar.insertBefore(fab, topbar.children[1] || null);
    } else {
      fab.className = "mgn-sb2"; fab.innerHTML = ICON;
      var brand = document.querySelector(".hero .brand");
      if (brand) { brand.appendChild(fab); } else { fab.className = "mgn-fab"; document.body.appendChild(fab); }
    }
    var o2 = document.createElement("div"); o2.className = "mgn-ov";
    o2.innerHTML = '<button class="cls" aria-label="إغلاق">×</button><div class="inr"><input type="search" placeholder="دوّر على صفحة أو أداة…" aria-label="بحث"><div class="res"></div></div>';
    document.body.appendChild(o2);
    var i2 = o2.querySelector("input"), r2 = o2.querySelector(".res");
    function run2() { renderSearch(i2.value, r2); }
    i2.addEventListener("input", run2);
    fab.addEventListener("click", function () { o2.classList.add("on"); i2.focus(); loadIndex(run2); });
    /* النجمة العائمة اتشالت بطلب المالك 16 ديسمبر — المفضلة من كارت «مفضلتي وكمّل» */
    o2.querySelector(".cls").addEventListener("click", function () { o2.classList.remove("on"); });
    o2.addEventListener("click", function (e) { if (e.target === o2) o2.classList.remove("on"); });
  }
})();

/* ===== analytics (added 2026-12-11) ===== */
(function(){
  try{
    if(window.__mgnGA) return;
    if(document.querySelector('script[src="/site/ga.js"]')) return;
    /* خصوصية: ٣٠ مسارًا ممنوع عليها أي تتبّع — (١) أدوات الملفات المحلية اللي بتوعد
       إن الملف/الصورة/البيانات ما بتغادرش الجهاز (٢) صفحات الصحة: الأدوية والحمل.
       نفس القائمة بالحرف في theme.js (عدّاد Cloudflare).
       قاعدة دائمة (١): أي تعديل في هذا الملف أو في theme.js لازم يمرّ بفحص انحدار
       لكل المسارات الـ٣٠ قبل النشر (صفر googletagmanager/google-analytics/cloudflareinsights).
       قاعدة دائمة (٢): أي صفحة جديدة فيها وعد صريح («لا تغادر جهازك» / «مفيش رفع لخادم» /
       «على جهازك فقط») تدخل القائمة دي في نفس الكوميت اللي بتنزل فيه، مش بعده.
       (اللي بيقول «بيتحفظ على جهازك» = كلام عن مكان التخزين، مش وعد بعدم الإرسال — مبيتضمّش.) */
    if(!/^\/site\/cv\//.test(location.pathname)&&!/^\/site\/(meds|pregnancy|kanz|doc-scanner|privacy-shield|pdf-sign|arabic-dictation|arabic-text-cleaner|certificate-maker|video-trimmer|image-enhancer|barcode-labels|csv-cleaner|timetable-maker|finance-calculator|pdf-tools|id-photo|ocr|image-tools|remove-bg|cv-checker|debt|invoice|salary|qr|spell-check|study-planner|total-percent|flashcards)\.html$/.test(location.pathname)){
      window.__mgnGA = 1;
      var s=document.createElement('script');
      s.async=true; s.src='/site/ga.js';
      document.head.appendChild(s);
    }
  }catch(e){}
})();

/* ===== الشريط السفلي الموحّد + زر الرجوع + زخرفة إسلامية (صور 14 ديسمبر) ===== */
(function () {
  if (window.__mgnUnified) return; window.__mgnUnified = 1;
  var p = location.pathname.replace(/\/index\.html$/, "/");
  var items = [
    ["quran", "القرآن", "/site/cards/quran.html", '<path d="M12 5.5C10.4 4.2 8.2 3.8 4.5 3.8v14.4c3.7 0 5.9.4 7.5 1.7 1.6-1.3 3.8-1.7 7.5-1.7V3.8c-3.7 0-5.9.4-7.5 1.7z"/><path d="M12 5.5v14.4"/><path d="M16.8 7.2a2.6 2.6 0 1 0 1.8 4.4 3.4 3.4 0 0 1-1.8-4.4z" fill="currentColor" stroke="none"/>'],
    ["study", "المذاكرة", "/site/cards/study.html", '<path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4.2c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3v-4.2"/><path d="M21.5 9.5V15"/>'],
    ["games", "الألعاب", "/site/cards/games.html", '<path d="M7.5 7h9a5 5 0 0 1 5 5v1.5a3.5 3.5 0 0 1-6.2 2.2L14 14.3H10l-1.3 1.4A3.5 3.5 0 0 1 2.5 13.5V12a5 5 0 0 1 5-5z"/><path d="M7 10v4M5 12h4"/><circle cx="16" cy="10.5" r=".9" fill="currentColor" stroke="none"/><circle cx="18.2" cy="12.7" r=".9" fill="currentColor" stroke="none"/>'],
    ["tools", "الأدوات", "/site/cards/tools.html", '<path d="M15.2 5.6a4.6 4.6 0 0 0-6.1 6.1L3.4 17.4a2.1 2.1 0 1 0 3 3l5.7-5.7a4.6 4.6 0 0 0 6.1-6.1l-3.4 3.4-2.7-2.7z"/><path d="M19.5 3.2l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" fill="currentColor" stroke="none"/>'],
    ["episodes", "الحلقات", "/site/cards/episodes.html", '<path d="M5 20V10a7 7 0 0 1 14 0v10"/><path d="M3.5 20h17"/><path d="M10 9.8l5 2.9-5 2.9z" fill="currentColor" stroke="none"/>'],
    ["books", "كتب", "/site/cards/books.html", '<path d="M4 19.5v-13A2.5 2.5 0 0 1 6.5 4H20v13H6.5A2.5 2.5 0 0 0 4 19.5z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20v3H6.5A2.5 2.5 0 0 1 4 19.5z"/><path d="M8 7.5h7M8 10.5h5"/>'],
    ["audiobooks", "المسموعة", "/site/cards/audio-books.html", '<path d="M4.2 14.5v-2.2a7.8 7.8 0 0 1 15.6 0v2.2"/><rect x="2.4" y="13.4" width="4.4" height="7" rx="2.2"/><rect x="17.2" y="13.4" width="4.4" height="7" rx="2.2"/><path d="M19.4 20.4c0 1.2-1 2.1-2.4 2.1h-2.5"/>'],
    ["series", "مسلسلات", "/site/cards/series.html", '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none"/>'],
    ["stories", "الحكايات", "/site/cards/stories.html", '<path d="M12 6.2C10 4.7 7.4 4.2 3.8 4.2v13.6c3.6 0 6.2.5 8.2 2 2-1.5 4.6-2 8.2-2V4.2c-3.6 0-6.2.5-8.2 2z"/><path d="M12 6.2v13.6"/><path d="M12 8.6l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" fill="currentColor" stroke="none"/>']
  ];
  function active() {
    if (/cards\/quran|quran\.html|adhkar|prayer|worship|khatma|hifz|juz|tafsir|hajj|siyam|zakat-ahkam|imsakiya|sila/.test(p)) return "quran";
    if (/cards\/study|azhari-saghir|mozakra|knowledge-ladder|tuhfa|worksheets|flashcards|passport/.test(p)) return "study";
    if (/cards\/games|crossword|true-false|complete-text|family-challenge|order-events|who-am-i|four-houses|horuf|games\.html/.test(p)) return "games";
    if (/kanz\.html|cards\/tools|pdf-tools|doc-scanner|privacy-shield|pdf-sign|arabic-dictation|arabic-text-cleaner|certificate-maker|video-trimmer|image-enhancer|barcode-labels|csv-cleaner|timetable-maker|finance-calculator|remove-bg|id-photo|image-tools|ocr\.html|qr\.html|salary|invoice|debt|gold|hijri|mirath|spell|cv|utilities|offers|total-percent|meds|pregnancy|english-work|interview|skills|study-planner|zakat\.html/.test(p)) return "tools";
    if (/cards\/episodes|episodes\.html|search\.html/.test(p)) return "episodes";
    if (/cards\/audio-books|listen\.html|audio-lessons/.test(p)) return "audiobooks";
    if (/cards\/books|asbab|daa\.html|feroo|kalimat|minhaj|nawawi|raheeq|riyad|tafsir|tawahhum|wabil|walad/.test(p)) return "books";
    if (/cards\/series/.test(p)) return "series";
    if (/cards\/stories|stories\//.test(p)) return "stories";
    return "";
  }
  var act = active();
  var pat = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'%3E%3Cg fill='none' stroke='%23c09848' stroke-width='1.4'%3E%3Cpath d='M48 8l9 22 22-9-9 22 22 9-22 9 9 22-22-9-9 22-9-22-22 9 9-22-22-9 22-9-9-22 22 9z'/%3E%3Ccircle cx='48' cy='48' r='13'/%3E%3C/g%3E%3C/svg%3E";
  var css = ".pm-nav,.bottomnav{display:none!important}"
    + "body::after{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;background-image:url(\"" + pat + "\");background-size:128px 128px;opacity:.04}"
    + "body{padding-bottom:calc(118px + env(safe-area-inset-bottom,0px))!important}"
    + ".mgn-unav{position:fixed;bottom:calc(10px + env(safe-area-inset-bottom,0px));inset-inline:10px;max-width:640px;margin:0 auto;z-index:99990;display:flex;gap:2px;background:linear-gradient(165deg,#fffaf0,#f7ecd2);border:1.5px solid #d9c48f;border-radius:26px;box-shadow:0 16px 38px rgba(4,63,73,.28);padding:7px 6px;font-family:Cairo,system-ui,sans-serif}"
    + ".mgn-unav a{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:3px;text-decoration:none;color:#065d69;font-size:10.5px;font-weight:800;line-height:1.15;padding:6px 1px 5px;border-radius:19px;white-space:nowrap}"
    + ".mgn-unav .uic{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#065d69;color:#f2c14e;border:1.5px solid #d9a441;box-shadow:0 4px 10px rgba(4,63,73,.25)}"
    + ".mgn-unav svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.05;stroke-linecap:round;stroke-linejoin:round}"
    + ".mgn-unav a.on{background:#065d69;color:#fdf6e0}.mgn-unav a[data-k=audiobooks] .uic{background:#3b1d5e;color:#ffe9b0;border-color:#c9a7eb}.mgn-unav a[data-k=audiobooks].on{background:#3b1d5e;color:#ffe9b0}.mgn-unav a[data-k=series] .uic{background:#7a1f2b;color:#ffe9b0;border-color:#e5b557}.mgn-unav a[data-k=series].on{background:#7a1f2b;color:#ffe9b0}.mgn-unav a[data-k=books] .uic{background:#6b2340;color:#ffe9b0;border-color:#e5b557}.mgn-unav a[data-k=books].on{background:#6b2340;color:#ffe9b0}.mgn-unav a{font-size:9.5px}"
    + ".mgn-unav a.on .uic{background:#f2c14e;color:#065d69;border-color:#fff3d6}"
    + ".mgn-back{position:fixed;top:calc(10px + env(safe-area-inset-top,0px));inset-inline-start:10px;z-index:99991;display:inline-flex;align-items:center;gap:5px;background:#fffaf0;color:#065d69;border:1.5px solid #d9c48f;border-radius:50%;width:44px;height:44px;display:grid;place-items:center;padding:0;font-family:Cairo,system-ui,sans-serif;font-size:13px;font-weight:900;cursor:pointer;box-shadow:0 8px 20px rgba(4,63,73,.22)}"
    + ".mgn-back svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}"
    + "body:has(.mgn-bar) .mgn-back{top:calc(8px + env(safe-area-inset-top,0px))}body:has(.mgn-back) .mgn-b{margin-inline-start:88px}body:has(.mgn-back) .hero,body:has(.mgn-back) .chead{padding-inline-start:96px!important}@media(max-width:640px){body:has(.mgn-back) .hero,body:has(.mgn-back) .chead{padding-inline-start:88px!important}}"
    + "@media(max-width:500px){.mgn-unav{flex-wrap:wrap;gap:2px;padding:5px 4px;border-radius:24px}.mgn-unav a{flex:1 1 calc(20% - 2px);font-size:10.5px!important;letter-spacing:0;padding:4px 0 3px}.mgn-unav .uic{width:30px;height:30px}.mgn-unav svg{width:18px;height:18px}body{padding-bottom:calc(158px + env(safe-area-inset-bottom,0px))!important}.player-bar{bottom:calc(132px + env(safe-area-inset-bottom,0px))!important}#mn-bar{bottom:calc(136px + env(safe-area-inset-bottom,0px))!important}body>#v7ThemeBtn{bottom:calc(136px + env(safe-area-inset-bottom,0px))!important;inset-inline-end:auto!important;inset-inline-start:14px!important}}"
    + "@media print{.mgn-unav,.mgn-back{display:none!important}body{padding-bottom:0!important}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var nav = document.createElement("nav"); nav.className = "mgn-unav"; nav.setAttribute("aria-label", "الأقسام الرئيسية");
  nav.innerHTML = items.map(function (it) {
    return '<a data-k="' + it[0] + '" href="' + it[2] + '"' + (it[0] === act ? ' class="on" aria-current="page"' : '') + '><span class="uic"><svg viewBox="0 0 24 24" aria-hidden="true">' + it[3] + "</svg></span>" + it[1] + "</a>";
  }).join("");
  document.body.appendChild(nav);
  var hasOwnBack = [].slice.call(document.querySelectorAll("button,a")).some(function (el) {
    if (el.closest(".navend,.mgn-unav,.mgn-bar")) return false;
    return (el.textContent || "").indexOf("رجوع") > -1 || (el.getAttribute("onclick") || "").indexOf("mgnBack") > -1;
  });
  if (p !== "/site/" && p !== "/" && !hasOwnBack && !document.querySelector(".mgn-back")) {
    var b = document.createElement("button"); b.className = "mgn-back"; b.type = "button";
    b.setAttribute("aria-label", "رجوع");
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15"/><path d="M13 5l7 7-7 7"/></svg>رجوع';
    b.addEventListener("click", function () { if (history.length > 1) history.back(); else location.href = "/site/"; });
    document.body.appendChild(b);
  }
})();

/* صفحات المواد: شخصية رحلة الأزهري حسب العمر في كل صفحة ومادة */
(function(){var p=location.pathname;if(/^\/(mozakra-belaaba|azhari-saghir|sec3)\//.test(p)){var s=document.createElement('script');s.src='/site/journey-subjects.js?v=3';s.defer=true;document.head.appendChild(s);}})();

/* البيوت الأربعة: زراير الصوت والحركة فوق الشريط على الموبايل (كانت تحته) */
(function(){if(!/^\/four-houses\//.test(location.pathname))return;try{var s=document.createElement('style');s.textContent='@media(max-width:500px){.sndbtn,.mbtn{bottom:calc(140px + env(safe-area-inset-bottom,0px))!important;z-index:99995!important}}';document.head.appendChild(s);}catch(e){}})();

/* اكتشاف ومشاركة: canonical وOpen Graph وزر مشاركة لكل صفحة */
(function(){try{var u=location.origin+location.pathname;function meta(a,b,c){if(document.querySelector('meta['+a+'="'+b+'"]'))return;var m=document.createElement('meta');m.setAttribute(a,b);m.content=c;document.head.appendChild(m)}
if(!document.querySelector('link[rel="canonical"]')){var l=document.createElement('link');l.rel='canonical';l.href=u;document.head.appendChild(l)}
var d=(document.querySelector('meta[name="description"]')||{}).content||'ماتيجي نعرف — منصة تعليمية مجانية';
meta('property','og:url',u);meta('property','og:title',document.title);meta('property','og:description',d);meta('property','og:image','https://mategenaaraf.github.io/site/og.png');meta('name','twitter:card','summary_large_image');
if(location.pathname!=='/site/'&&location.pathname!=='/site/index.html'&&!document.querySelector('.mgn-share')&&!document.querySelector('.share')){var b=document.createElement('button');b.className='mgn-share';b.type='button';b.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5.5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="18.5" r="2.6"/><path d="M8.4 10.8l7.2-4M8.4 13.2l7.2 4"/></svg>';b.setAttribute('aria-label','مشاركة هذه الصفحة');b.style.cssText='position:fixed;top:calc(10px + env(safe-area-inset-top,0px));left:56px;z-index:99991;background:#fffaf0;color:#065d69;border:1.5px solid #d9c48f;border-radius:50%;width:44px;height:44px;display:grid;place-items:center;padding:0;font-family:Cairo,system-ui,sans-serif;font-size:13px;font-weight:900;cursor:pointer;box-shadow:0 8px 20px rgba(4,63,73,.22)';
b.onclick=function(){var data={title:document.title,text:d,url:u};if(navigator.share)navigator.share(data).catch(function(){});else if(navigator.clipboard){navigator.clipboard.writeText(u);b.title='اتنسخ الرابط';setTimeout(function(){b.title=''},1800)}};var hd=document.querySelector('.chead');if(hd){hd.classList.add('mgn-has-theme');hd.appendChild(b)}else document.body.appendChild(b)}}catch(e){}})();

/* ===== مراجعة بصرية شاملة 16 ديسمبر: قصّ أفقي + تباين أيقونات ===== */
(function(){
  var css="html,body{overflow-x:clip!important;max-width:100%}"
   +"*,*::before,*::after{box-sizing:border-box}"
   +"img,svg,video,iframe,canvas{max-width:100%}"
   +"table{display:block;max-width:100%;overflow-x:auto}"
   +"input,select,textarea,button{max-width:100%}"
   +"select{width:100%;text-overflow:ellipsis}"
   +"p,li,td,th,h1,h2,h3,h4,span,a,div{overflow-wrap:break-word}"
   +".wrap,.container,main,section,article{max-width:100%}"
   +"[class*=drop],[class*=upload],[class*=dashed]{max-width:100%!important}label.drop{display:block;width:100%}"
   +".mgn-unav a.on{color:#054A54}.mgn-unav svg{width:22px;height:22px}";
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  function lum(c){var m=c.match(/[\d.]+/g);if(!m||m.length<3)return null;var a=m.slice(0,3).map(function(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*a[0]+0.7152*a[1]+0.0722*a[2]}
  function fixIcons(){
    document.querySelectorAll("svg").forEach(function(s){
      var el=s.parentElement,bg=null;
      for(var i=0;el&&i<4;i++,el=el.parentElement){
        var b=getComputedStyle(el).backgroundColor;
        var am=b.match(/rgba\([^)]*,\s*([\d.]+)\)/);if(b&&b!=="transparent"&&(!am||parseFloat(am[1])>=0.5)){bg=b;break}
      }
      if(!bg)return; var L=lum(bg); if(L===null)return;
      var col=L>0.35?"#054A54":"#F7E7BE";
      var holder=s.parentElement;
      if(holder&&((holder.children.length===1&&!(holder.textContent||"").trim())||/ic|icon|tile|badge/i.test(holder.className||""))){
        holder.style.setProperty("color",col,"important");
      }
      s.style.setProperty("color",col,"important");
      s.querySelectorAll("[stroke]").forEach(function(n){var v=n.getAttribute("stroke");if(v&&v!=="none"&&v!=="currentColor")n.setAttribute("stroke",col)});
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fixIcons);else fixIcons();
  setTimeout(fixIcons,300);
})();

/* مشغّل فيديو الحلقات اليومية من الأرشيف (26 Dec 2026) */
(function(){try{if(/^\/site\/episodes\/(ayah-day|hadith-day|kalima|ghalta)-/.test(location.pathname)){var s=document.createElement('script');s.src='/site/video-pages.js?v=1';s.defer=true;document.head.appendChild(s);}}catch(e){}})();

/* إصلاحات منتقاة من حزمة خارجية (1 يناير 2027، باعتماد مستر أحمد): Media Session + تنبيه أوفلاين + بديل صورة مكسورة + إيقاف الصوت المتزامن */
(function(){
  try{
    var OG='/site/og.png';
    /* 3) بديل الصورة المكسورة بالصورة الصحيحة، مع استثناء ما له بديل مقصود */
    document.addEventListener('error',function(e){
      var t=e.target;
      if(!(t instanceof HTMLImageElement))return;
      if(t.dataset.mgnFallback||t.hasAttribute('data-no-fallback')||t.getAttribute('onerror'))return;
      if((t.getAttribute('src')||'').indexOf(OG)>-1)return;
      t.dataset.mgnFallback='1'; t.src=OG;
    },true);
    /* 4) إيقاف أي صوت آخر + 1) Media Session لشاشة القفل */
    document.addEventListener('play',function(e){
      var t=e.target;
      if(!(t instanceof HTMLMediaElement))return;
      document.querySelectorAll('audio,video').forEach(function(o){if(o!==t&&!o.paused)o.pause();});
      if('mediaSession' in navigator&&window.MediaMetadata){
        try{
          navigator.mediaSession.metadata=new MediaMetadata({
            title:(t.dataset&&t.dataset.title)||document.title||'ماتيجي نعرف',
            artist:'ماتيجي نعرف',
            artwork:[{src:OG,sizes:'1200x630',type:'image/png'}]
          });
          navigator.mediaSession.setActionHandler('play',function(){t.play();});
          navigator.mediaSession.setActionHandler('pause',function(){t.pause();});
        }catch(err){}
      }
    },true);
    /* 2) شريط أوفلاين هادئ ثابت أسفل الشاشة، لا يزيح ترتيب الصفحة */
    var bar=document.createElement('div');
    bar.setAttribute('role','status');
    bar.textContent='أنت تتصفح الآن بدون إنترنت — الأقسام المحفوظة متاحة';
    bar.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:86px;z-index:9998;background:#0f3d2c;color:#f7f1de;border:1px solid #c9a227;border-radius:999px;padding:8px 16px;font-size:.9rem;font-weight:700;text-align:center;max-width:calc(100vw - 24px);box-shadow:0 8px 24px rgba(0,0,0,.25);display:none;pointer-events:none';
    function sync(){bar.style.display=navigator.onLine?'none':'block';}
    function mount(){if(document.body&&!bar.parentNode)document.body.appendChild(bar);sync();}
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
    window.addEventListener('online',sync);
    window.addEventListener('offline',sync);
  }catch(e){}
})();

/* شريط متابعة موحد — صفحات الحلقات والسلاسل فقط، روابط رسمية موثقة حيًا 1 يناير 2027 */
(function(){
  try{
    var p=location.pathname;
    var ep=/^\/site\/episodes\//.test(p)||/^\/site\/(clips|weekly-clips|sual-jawab|kanz-clips|hikaya-kol-yom|episodes|promos)\.html$/.test(p)||p==='/site/cards/episodes.html';
    /* توسيع ١ يناير (تدقيق٢): أدوات/ألعاب/حكايات/مذاكرة — كروت الأقسام وصفحاتها،
       باستثناء الـ٢٤ مسارًا الحساسًا (وعد عدم التتبع) وصفحات التطبيقات ملء الشاشة
       (cv وخرائط الطباعة وfour-houses/knowledge-ladder) حتى لا يزاحم الشريط الأداة أو اللعبة. */
    var sensitive=/^\/site\/(meds|pregnancy|kanz|doc-scanner|privacy-shield|pdf-sign|arabic-dictation|arabic-text-cleaner|certificate-maker|video-trimmer|image-enhancer|barcode-labels|csv-cleaner|timetable-maker|finance-calculator|pdf-tools|ocr|image-tools|remove-bg|cv-checker|debt|invoice|salary|qr|spell-check|study-planner|total-percent|flashcards)\.html$/.test(p);
    var other=!sensitive&&(/\/site\/cards\/(tools|games|stories|study)\.html$/.test(p)
      ||/^\/site\/stories\//.test(p)
      ||/^\/site\/(true-false|family-challenge|games-new|who-am-i|order-events|complete-text|crossword|horuf|tuhfa|pre-exam|exam|mistakes|worksheets|flashcards|passport|zakat|gold|hijri|mirath|spell-check|utilities|offers-calc|total-percent|study-planner|english-work|interview-prep|skills-map|id-photo|search|find|today)\.html$/.test(p));
    var on=ep||other;
    if(!on||document.querySelector('.mgn-follow'))return;
    var links=[
      ['فيسبوك','https://www.facebook.com/profile.php?id=61596779134167'],
      ['يوتيوب','https://www.youtube.com/@mategenaarafeg'],
      ['إنستجرام','https://www.instagram.com/mategenaaraf.eg/'],
      ['تيك توك','https://www.tiktok.com/@mategenaaraf.eg'],
      ['ثريدز','https://www.threads.com/@mategenaaraf.eg']];
    var box=document.createElement('section');
    box.className='mgn-follow';
    box.setAttribute('aria-label','تابع ماتيجي نعرف');
    box.style.cssText='max-width:760px;margin:22px auto;padding:16px;border:1.5px solid #c9a227;border-radius:20px;background:#0b4a37;color:#fff8e7;text-align:center;font-family:inherit;box-sizing:border-box';
    box.innerHTML='<b style="display:block;font-size:1.08rem;margin-bottom:4px">'+(ep?'عجبتك الحلقة؟':'عجبك الموقع؟')+' تابع «ماتيجي نعرف»</b>'+
      '<span style="display:block;color:#d1fae5;margin-bottom:12px">'+(ep?'حلقة جديدة كل يوم بنصها ومصدرها':'أدوات وألعاب وحكايات مجانية وحلقة جديدة كل يوم')+' — اختر منصتك</span>'+
      '<span style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">'+
      links.map(function(l){return '<a href="'+l[1]+'" target="_blank" rel="noopener noreferrer" aria-label="تابعنا على '+l[0]+'" style="display:inline-flex;align-items:center;min-height:44px;padding:6px 18px;border-radius:999px;background:#fffdf5;color:#0b4a37;font-weight:800;text-decoration:none">'+l[0]+'</a>'}).join('')+
      '</span>';
    function mount(){
      if(box.parentNode)return;
      var host=document.querySelector('main')||document.querySelector('.w')||document.body;
      var foot=host.querySelector?host.querySelector('footer'):null;
      if(foot)host.insertBefore(box,foot);else host.appendChild(box);
    }
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
  }catch(e){}

  /* وصولية: أزرار تشغيل متماثلة النص تأخذ aria-label من عنوان بطاقتها،
     واحترام prefers-reduced-motion في عناصر nav المتحركة. */
  try {
    var labelPlay = function () {
      document.querySelectorAll('button[data-v]:not([aria-label])').forEach(function (b) {
        var card = b.closest('.card,article,section,li') || b.parentElement;
        var h = card ? card.querySelector('h1,h2,h3') : null;
        var t = h ? h.textContent.replace(/\s+/g, ' ').trim() : '';
        b.setAttribute('aria-label', t ? 'شغّل: ' + t : 'شغّل الفيديو');
      });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', labelPlay);
    else labelPlay();
    var rm = document.createElement('style');
    rm.textContent = '@media (prefers-reduced-motion: reduce){'
      + 'html{scroll-behavior:auto!important}'
      + '[class^="mgn-"],[class*=" mgn-"]{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}'
      + '}';
    document.head.appendChild(rm);
  } catch (e) {}
})();

/* ===== أحداث GA4 مخصصة (تدقيق٢، ١ يناير ٢٠٢٧): متابعة/مشاركة/تشغيل =====
   بلا أي حدث على الـ٢٤ مسارًا الحساسًا (نفس قائمة ga.js حرفيًا)،
   وبلا بيانات شخصية: منصة/طريقة + مسار الصفحة وقسمها فقط. */
(function(){
  try{
    if(window.__mgnEvents) return; window.__mgnEvents=1;
    if(/^\/site\/(meds|pregnancy|kanz|doc-scanner|privacy-shield|pdf-sign|arabic-dictation|arabic-text-cleaner|certificate-maker|video-trimmer|image-enhancer|barcode-labels|csv-cleaner|timetable-maker|finance-calculator|pdf-tools|ocr|image-tools|remove-bg|cv-checker|debt|invoice|salary|qr|spell-check|study-planner|total-percent|flashcards)\.html$/.test(location.pathname)) return;
    function group(){
      var p=location.pathname;
      if(/hadith-day/.test(p))return 'hadith-day';
      if(/ayah-day/.test(p))return 'ayah-day';
      if(/kalima/.test(p))return 'kalima';
      if(/ghalta/.test(p))return 'ghalta';
      if(/^\/site\/episodes\//.test(p))return 'episodes';
      if(/cards\/tools/.test(p))return 'tools-card';
      if(/cards\/games/.test(p))return 'games-card';
      if(/cards\/stories|stories\//.test(p))return 'stories';
      if(/cards\/study/.test(p))return 'study-card';
      if(p==='/site/'||p==='/site/index.html')return 'home';
      return 'site';
    }
    function track(name,params){
      try{
        params=params||{}; params.page_path=location.pathname; params.content_group=group();
        if(typeof window.gtag==='function'){window.gtag('event',name,params);}
        else{window.dataLayer=window.dataLayer||[];window.dataLayer.push(['event',name,params]);}
      }catch(e){}
    }
    window.__mgnTrack=track;
    var PLAT=[[/facebook\.com\/(profile\.php|share\/)/,'facebook'],[/youtube\.com\/@/,'youtube'],[/instagram\.com\//,'instagram'],[/tiktok\.com\/@/,'tiktok'],[/threads\.(com|net)\/@/,'threads']];
    document.addEventListener('click',function(e){
      var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;
      var b=e.target&&e.target.closest?e.target.closest('button'):null;
      if(a){
        var href=a.getAttribute('href')||'';
        if(/wa\.me\/|api\.whatsapp\.com/.test(href)){track('share_click',{method:'whatsapp'});return;}
        if(/facebook\.com\/sharer/.test(href)){track('share_click',{method:'facebook'});return;}
        for(var i=0;i<PLAT.length;i++){if(PLAT[i][0].test(href)){track('follow_click',{platform:PLAT[i][1],in_follow_strip:!!a.closest('.mgn-follow')});return;}}
        if(/youtube\.com\/watch|youtu\.be\//.test(href)){track('play_click',{platform:'youtube',kind:'watch-link'});return;}
      }
      if(b){
        if(b.classList&&b.classList.contains('mgn-share')){track('share_click',{method:'native-or-copy'});return;}
        if(b.hasAttribute&&b.hasAttribute('data-v')){track('play_click',{kind:'clip'});return;}
        var t=(b.textContent||'').replace(/\s+/g,' ').trim();
        if(t.indexOf('انسخ الرابط')>-1){track('share_click',{method:'copy'});return;}
        if(b.closest&&b.closest('.pl')){track('play_click',{kind:'episode-player'});return;}
      }
    },true);
    document.addEventListener('play',function(e){
      var t=e.target;
      if(t&&t.tagName&&/^(AUDIO|VIDEO)$/.test(t.tagName)&&!t.dataset.mgnTracked){
        t.dataset.mgnTracked='1';track('play_click',{kind:t.tagName.toLowerCase()});
      }
    },true);
  }catch(e){}
})();

/* ===== وصولية وأمان قالبية (تدقيق٢، ١ يناير ٢٠٢٧) =====
   skip-link + landmark رئيسي/تذييل عند غيابهما، noopener لكل target=_blank،
   alt/title احتياطيان للصور والإطارات بلا وصف — بلا تغيير شكل أو ترتيب. */
(function(){
  try{
    if(window.__mgnA11y) return; window.__mgnA11y=1;
    function run(){
      try{
        document.querySelectorAll('a[target="_blank"]').forEach(function(a){
          var rel=(a.getAttribute('rel')||'').split(/\s+/).filter(Boolean);
          ['noopener','noreferrer'].forEach(function(t){if(rel.indexOf(t)<0)rel.push(t);});
          a.setAttribute('rel',rel.join(' '));
        });
        document.querySelectorAll('img:not([alt])').forEach(function(im){im.setAttribute('alt',im.getAttribute('title')||'');});
        document.querySelectorAll('iframe:not([title])').forEach(function(fr){fr.setAttribute('title','محتوى مضمّن');});
        var main=document.querySelector('main,[role="main"]');
        if(!main){
          main=document.querySelector('.wrap,.w,.container,.page,article');
          if(main)main.setAttribute('role','main');
        }
        if(main&&!main.id)main.id='mgn-main';
        if(main&&!document.querySelector('.mgn-skip')){
          var sk=document.createElement('a');
          sk.className='mgn-skip'; sk.href='#'+main.id; sk.textContent='تخطَّ إلى المحتوى';
          sk.style.cssText='position:absolute;inset-inline-start:10px;top:-60px;z-index:100001;background:#065d69;color:#fff8e7;padding:10px 16px;border-radius:0 0 12px 12px;font-weight:800;text-decoration:none;transition:top .15s';
          sk.addEventListener('focus',function(){sk.style.top='0';});
          sk.addEventListener('blur',function(){sk.style.top='-60px';});
          document.body.insertBefore(sk,document.body.firstChild);
        }
        if(!document.querySelector('footer,[role="contentinfo"]')){
          var foot=document.querySelector('.foot,.footer,.site-footer');
          if(foot)foot.setAttribute('role','contentinfo');
        }
      }catch(e){}
    }
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  }catch(e){}
})();

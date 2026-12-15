/* «يومك في ماتيجي نعرف» — لوحة يومية تجميعية، روابط فقط لميزات موجودة.
   - سؤال اليوم: daily.js + daily-data.js (نفس مفتاح التقدم mbdaily:v1)
   - كمّل مذاكرتك: continue-bar.js (نفس مفاتيحه)
   - هنا فقط: تذكير حسب يوم الأسبوع بتوقيت القاهرة، وكنز اليوم (يدور على
     الأدوات الـ29 كما في cards/tools.html)، ولعبة اليوم (تدور على الألعاب الثلاث).
   الاختيار حتمي برقم اليوم في القاهرة، فكل الزوار يشوفوا نفس اليوم. */
(function () {
  'use strict';

  var TOOLS = [
  [
    "/site/cv/index.html",
    "صانع السيرة الذاتية",
    "عربي وإنجليزي، بدون تسجيل، وتحمّل PDF جاهز"
  ],
  [
    "/site/cv-checker.html",
    "فاحص السيرة الذاتية",
    "درجة سيرتك مقابل وصف الوظيفة وإيه الناقص — على جهازك"
  ],
  [
    "/site/interview-prep.html",
    "محضّر المقابلة",
    "أسئلة مقابلة حسب وظيفتك وتقييم فوري لإجابتك"
  ],
  [
    "/site/english-work.html",
    "مدرب الإنجليزي للشغل",
    "من كلامك بالعربي لإيميل إنجليزي رسمي"
  ],
  [
    "/site/skills-map.html",
    "خريطة المهارات",
    "اختار وظيفتك وشوف مهاراتك الناقصة وابدأ بيها"
  ],
  [
    "/site/offers-calc.html",
    "حاسبة العروض",
    "قارن عرضين شغل جنب بعض: الراتب والبدلات والإجازات"
  ],
  [
    "/site/debt.html",
    "مدير الديون والأقساط والجمعيات",
    "مين دفع ومين لسه، وتنبيه بالمواعيد — بياناتك على جهازك"
  ],
  [
    "/site/invoice.html",
    "مولد الفواتير وعروض الأسعار",
    "فاتورة عربية بالتفقيط، تحفظها PDF — مجانًا"
  ],
  [
    "/site/qr.html",
    "مولّد رموز QR ثابتة",
    "رابط أو نص أو واي فاي أو جهة اتصال — مجانًا وبدون انتهاء، وبياناتك على جهازك"
  ],
  [
    "/site/image-tools.html",
    "ضغط الصور وتحويلها",
    "اضغط أو حوّل بين JPG وPNG وWebP وغيّر الأبعاد — صورتك على جهازك"
  ],
  [
    "/site/search.html",
    "ابحث بموقفك",
    "اكتب موقفك بكلماتك بالعامية، وهنقرّبك لأقرب حلقة اتكلمت عنه مع مصدرها"
  ],
  [
    "/site/worksheets.html",
    "أوراق عمل مطبوعة",
    "اختر الصف والمادة وولّد ورقة أسئلة عشوائية للطباعة، مع مفتاح إجابة منفصل للمعلم"
  ],
  [
    "/site/ocr.html",
    "استخراج النص العربي من صورة",
    "قصّ منطقة النص وحسّن الصورة وانسخ النص أو نزّله — والصورة لا تغادر جهازك"
  ],
  [
    "/site/pdf-tools.html",
    "صندوق أدوات PDF",
    "دمج وتقسيم وترقيم وعلامة مائية وصور إلى PDF — ملفاتك لا تغادر جهازك"
  ],
  [
    "/site/salary.html",
    "حاسبة صافي المرتب ٢٠٢٦",
    "التأمينات والضريبة بأرقام يناير ٢٠٢٦ الرسمية — تقدير توضيحي"
  ],
  [
    "/site/zakat.html",
    "حاسبة الزكاة",
    "حسب فتاوى دار الإفتاء"
  ],
  [
    "/site/total-percent.html",
    "حاسبة المجموع والنسبة",
    "اجمع درجات موادك واعرف مجموعك ونسبتك، على جهازك"
  ],
  [
    "/site/study-planner.html",
    "منظم المذاكرة",
    "اكتب مواعيد امتحاناتك واحصل على جدول يومي للطباعة، وبياناتك على جهازك"
  ],
  [
    "/site/spell-check.html",
    "فاحص الإملاء العربي",
    "يكشف أخطاء الهمزات والتاء المربوطة الشائعة بالقواعد، وحدوده مكتوبة بوضوح"
  ],
  [
    "/site/mirath.html",
    "حاسبة الميراث",
    "أصل المسألة والعول والرد وسهم كل وارث على منهج الوجيز الأزهري"
  ],
  [
    "/site/utilities.html",
    "حاسبة فاتورة الكهرباء والغاز",
    "شرائح الكهرباء والغاز والبوتاجاز، ومع كل رقم مصدره وتاريخه"
  ],
  [
    "/site/hijri.html",
    "محول التاريخ الهجري والميلادي",
    "في الاتجاهين، بأساس التحويل وتنبيه اختلاف بداية الشهر يومًا"
  ],
  [
    "/site/pregnancy.html",
    "حاسبة الحمل والولادة",
    "تاريخ الولادة المتوقع وعمر الحمل بالأسبوع — تقدير، والطبيب هو المرجع"
  ],
  [
    "/site/meds.html",
    "مذكّر الأدوية والمواعيد",
    "أدويتك بمواعيدها وتنبيه قبل ما تخلص، ومواعيد الدكتور والتحاليل، وملف تقويم لمنبّه موبايلك — على جهازك"
  ],
  [
    "/site/gold.html",
    "حاسبة شراء الذهب",
    "سعر الجرام والمصنعية والدمغة والضريبة، والسعر الفعلي للجرام"
  ],
  [
    "/site/remove-bg.html",
    "إزالة خلفية الصورة",
    "شيل الخلفية وحط شفافة أو بيضاء أو ملونة — صورتك على جهازك"
  ],
  [
    "/site/id-photo.html",
    "صانع الصور الشخصية الرسمية",
    "قص 4×6 وباقي المقاسات، خلفية بيضاء وورقة طباعة — على جهازك"
  ],
  [
    "/site/passport.html",
    "جواز سفر المعرفة",
    "أختام تقدمك في الكتب والألعاب والمواد وشهادة قابلة للطباعة"
  ],
  [
    "/site/flashcards.html",
    "البطاقات التعليمية",
    "راجع بنوك الأسئلة ببطاقات تنقلب: عرفتها أو لسه"
  ]
];

  var GAMES = [
    ['/four-houses/index.html', 'تحدي البيوت الأربعة', 'أسئلة سهلة ومتوسطة وصعبة في العبادات والأخلاق، السيرة والقصص، الحديث، القرآن'],
    ['/knowledge-ladder/', 'رحلة المعرفة', 'ارتقِ سلّم ١٥ خطوة من ١٠٠ لحد مليون نقطة، ومعاك ٣ مساعدات — للعائلة كلها'],
    ['/site/crossword.html', 'كلمات متقاطعة إسلامية', 'كلمات متقاطعة في الصحابة والغزوات والأماكن والعبادات والشهور الفاضلة، مع تلميحات ونجوم']
  ];

  /* تذكير الأسبوع: صيام الاثنين والخميس (التذكير قبلها بيوم)،
     الصلاة على النبي ليلة الجمعة، وفضل الجمعة. نصوص تذكيرية عامة بلا فتوى جديدة. */
  var REMINDERS = {
    0: ['بكرة الاثنين — يوم صيام', 'جهّز نيتك من النهارده لصيام بكرة، وافتح أحكام الصيام لو عندك سؤال.', '/site/siyam-ahkam.html', 'أحكام الصيام'],
    1: ['النهارده الاثنين — يوم صيام', 'لو صايم النهارده، ربنا يتقبل. ولو عندك سؤال في الصيام، شوف أحكامه بمصدرها.', '/site/siyam-ahkam.html', 'أحكام الصيام'],
    2: ['قرّب الخميس', 'بكرة الأربعاء تذكير صيام الخميس، وليلة الجمعة صلاة على النبي. ابدأ يومك بأذكار الصباح.', '/site/adhkar.html', 'الأذكار'],
    3: ['بكرة الخميس — صيام وصلاة على النبي', 'جهّز نيتك لصيام بكرة، وبعد مغرب الخميس ليلة الجمعة: أكثروا من الصلاة على النبي ﷺ.', '/site/adhkar.html', 'الأذكار'],
    4: ['النهارده الخميس — صيام، وليلة الجمعة', 'لو صايم النهارده ربنا يتقبل، وبعد المغرب ليلة الجمعة: أكثروا من الصلاة على النبي ﷺ.', '/site/adhkar.html', 'الأذكار'],
    5: ['النهارده الجمعة', 'يوم الجمعة: صلاة على النبي ﷺ، وسورة الكهف، ودعاء. افتح المصحف وابدأ.', '/site/quran.html', 'المصحف'],
    6: ['استعد لأسبوعك', 'راجع أذكارك النهارده، وبكرة الأحد تذكير صيام الاثنين. شوف مواقيت الصلاة لمدينتك.', '/site/prayer.html', 'مواقيت الصلاة']
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* تاريخ القاهرة YYYY-MM-DD + يوم الأسبوع (0=الأحد) */
  function cairoParts() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short'
      }).formatToParts(new Date());
      var m = {};
      parts.forEach(function (p) { m[p.type] = p.value; });
      var wd = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[m.weekday];
      return { day: m.year + '-' + m.month + '-' + m.day, weekday: wd };
    } catch (e) {
      var d = new Date();
      return {
        day: d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2),
        weekday: d.getDay()
      };
    }
  }

  var now = cairoParts();
  var dayNum = Math.floor(Date.parse(now.day + 'T00:00:00Z') / 86400000);
  if (isNaN(dayNum)) dayNum = 0;

  /* سطر التاريخ في الترويسة */
  var dateEl = document.getElementById('tdDate');
  if (dateEl) {
    try {
      var g = new Intl.DateTimeFormat('ar-EG', {
        timeZone: 'Africa/Cairo', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
      }).format(new Date());
      var h = '';
      try {
        h = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
          timeZone: 'Africa/Cairo', day: 'numeric', month: 'long', year: 'numeric'
        }).format(new Date());
      } catch (e2) {}
      dateEl.textContent = g + (h ? ' • ' + h : '');
    } catch (e) { dateEl.textContent = now.day; }
  }

  function card(id, kicker, title, desc, href, cta) {
    var el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = '<p class="td-k">' + esc(kicker) + '</p>'
      + '<h2 class="td-t">' + esc(title) + '</h2>'
      + '<p class="td-d">' + esc(desc) + '</p>'
      + '<a class="td-go" href="' + esc(href) + '">' + esc(cta) + ' ←</a>';
  }

  var r = REMINDERS[now.weekday] || REMINDERS[6];
  card('tdRemind', 'تذكير النهارده', r[0], r[1], r[2], r[3]);

  var tool = TOOLS[((dayNum % TOOLS.length) + TOOLS.length) % TOOLS.length];
  card('tdKanz', 'كنز اليوم — أداة من ٢٩', tool[1], tool[2], tool[0], 'جرّب الأداة');

  var game = GAMES[(((dayNum + 1) % GAMES.length) + GAMES.length) % GAMES.length];
  card('tdGame', 'لعبة اليوم', game[1], game[2], game[0], 'العب دلوقتي');

  /* كمّل مذاكرتك: continue-bar.js بيملأ #mbContinue لو فيه آخر مذاكرة محفوظة؛
     لو فاضي نظهر بطاقة البداية بدل ما نكرر نفس المحتوى. */
  var cont = document.getElementById('mbContinue');
  var fallback = document.getElementById('tdStudyFallback');
  if (fallback && (!cont || !cont.firstChild)) fallback.hidden = false;
})();

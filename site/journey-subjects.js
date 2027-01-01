/* رحلة الأزهري في كل صفحة مادة — الشكل المتفق عليه (صور 13-14 ديسمبر):
   هيرو كريمي بالشخصية حسب العمر (ابتدائي صغير بالشنطة، إعدادي أكبر بالكتاب، ثانوي بالعمامة)
   + شارات نجوم/تقدّم/امتحان/شهادة + بطاقات مواد ملونة عمودين بروح الرحلة.
   يُحمَّل من mb-nav.js (موجود في كل صفحات المواد) ومن nav.js. لا يغيّر الأسئلة ولا التقدم. */
(function () {
  if (window.__journeySubjects) return; window.__journeySubjects = 1;
  var p = decodeURIComponent(location.pathname);
  if (/azhari-saghir\/(index\.html)?$/.test(p) || /azhari-saghir\/sec\.html$/.test(p)) return;
  var title = document.title || "";
  var hay = (p + " " + title).toLowerCase();
  /* إصلاح: «القسم الأدبي/العلمي» قسم مش مادة، وكان «الأدبي» بيطابق قاعدة «أدب» فيطلع اللغة العربية */
  hay = hay.replace(/القسم الأدبي/g, " ").replace(/القسم العلمي/g, " ");
  function stage() {
    if (/azhar-prep|\/prep[123]\/|إعدادي|اعدادي/.test(hay)) return "prep";
    if (/\/sec[123]\/|secondary|ثانوي|بكالوريا/.test(hay)) return "sec";
    return "primary";
  }
  var st = stage();
  var CHAR = {
    primary: ["/site/assets/identity/char-primary-cut.png", "ابتدائي", 239, 387, "أهلاً يا بطل! جاهز نكمّل رحلتك اليوم؟"],
    prep: ["/site/assets/identity/char-prep.png", "إعدادي أزهر", 281, 414, "أهلاً! جاهز نكمّل رحلتك اليوم؟"],
    sec: ["/site/assets/identity/char-sec.png", "ثانوي أزهر", 300, 414, "أهلاً! جاهز نكمّل رحلتك اليوم؟"]
  }[st];
  var SUBJECTS = [
    /* إصلاح: صفحات التاريخ كانت بتطلع «اللغة العربية» بسبب «القسم الأدبي» في العنوان */
    [/\/tarikh\//, "التاريخ", "🏛️"],
    /* إصلاح: مسار quran-adabi كان بيطابق قاعدة adab فيطلع «اللغة العربية»؛ قاعدة القرآن تتفحص الأول */
    [/quran|قرآن|تجويد/, "القرآن الكريم والتجويد", "🕌"],
    [/arabic|nahw|sarf|balagha|adab|mutalaa|عربي|نحو|صرف|بلاغة|أدب|مطالعة/, "اللغة العربية", "📖"],
    [/math|رياضيات|حساب/, "الرياضيات", "🧮"],
    [/science|physics|chemistry|biology|علوم|فيزياء|كيمياء|أحياء/, "العلوم", "🔬"],
    [/social|history|geography|دراسات|تاريخ|جغرافيا/, "الدراسات الاجتماعية", "🗺️"],
    [/english|french|إنجليزي|انجليزي|فرنسي/, "اللغة الأجنبية", "🌍"],
    [/fiqh|فقه/, "الفقه", "⚖️"],
    [/tawhid|توحيد|أصول الدين|عقيدة/, "أصول الدين", "🌙"],
    [/tafsir|تفسير/, "التفسير", "📿"],
    [/hadith|حديث/, "الحديث", "📜"],
    [/thaqafa|ثقافة/, "الثقافة الإسلامية", "🌿"],
    [/religious|دين|تربية إسلامية|تربية دينية/, "التربية الدينية", "🕌"],
    [/ict|كمبيوتر|تكنولوجيا/, "الكمبيوتر وتكنولوجيا المعلومات", "💻"],
    [/exam|امتحان|اختبار/, "امتحان ومراجعة", "🏆"],
    [/booklet|كراسة|مراجعة/, "كراسة مراجعة", "⭐"]
  ];
  var subj = "", icon = "⭐";
  /* إصلاح: كلمة «علوم» موجودة جوّه «المعلومات»، فكانت صفحة الكمبيوتر بتطلع «العلوم» */
  if (/\/ict\/|كمبيوتر|تكنولوجيا المعلومات/.test(hay)) { subj = "الكمبيوتر وتكنولوجيا المعلومات"; icon = "💻"; }
  for (var i = 0; i < SUBJECTS.length && !subj; i++) {
    if (SUBJECTS[i][0].test(hay)) { subj = SUBJECTS[i][1]; icon = SUBJECTS[i][2]; break; }
  }
  var grade = "";
  var gm = title.match(/(الصف[^|—-]*|أولى[^|—-]*|ثانية[^|—-]*|ثالثة[^|—-]*|رابعة[^|—-]*|خامسة[^|—-]*|سادسة[^|—-]*)/);
  if (gm) grade = gm[1].trim();
  var pat = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'%3E%3Cg fill='none' stroke='%23c09848' stroke-opacity='.20' stroke-width='1'%3E%3Cpath d='M48 8l9 22 22-9-9 22 22 9-22 9 9 22-22-9-9 22-9-22-22 9 9-22-22-9 22-9-9-22 22 9z'/%3E%3Ccircle cx='48' cy='48' r='13'/%3E%3C/g%3E%3C/svg%3E";
  var css = ""
    + "body{background:#f7f0e4 url(\"" + pat + "\")!important;background-size:128px!important}"
    + ".ch-hero{display:none!important}"
    + ".js-hero{position:relative;overflow:hidden;display:flex;align-items:center;gap:14px;max-width:680px;margin:12px auto 14px;padding:16px 18px;background:linear-gradient(160deg,#fffaf0,#f7ecd2);border:1.5px solid #d9c48f;border-radius:26px;box-shadow:0 14px 34px rgba(4,63,73,.16);font-family:Cairo,system-ui,sans-serif;color:#0d4a3a;box-sizing:border-box;text-align:right}"
    + ".js-hero:before{content:'';position:absolute;inset:0;background:url(\"" + pat + "\");background-size:128px;opacity:.05;pointer-events:none}"
    + ".js-hero>*{position:relative}"
    + ".js-char{flex:none;width:104px;height:128px;object-fit:cover;object-position:50% 8%;border-radius:52px 52px 22px 22px;border:2.5px solid #d9a441;background:#065d69;box-shadow:0 10px 22px rgba(4,63,73,.25)}"
    + ".js-tx{min-width:0;flex:1}"
    + ".js-k{font-size:11.5px;font-weight:900;color:#6b4a00;letter-spacing:.2px}"
    + ".js-tx h2{margin:2px 0 4px;font-size:23px;font-weight:900;line-height:1.3;color:#065d69}"
    + ".js-tx p{margin:0;font-size:13px;line-height:1.7;color:#5b6f68;font-weight:700}"
    + ".js-chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px}"
    + ".js-chips span{font-size:11px;font-weight:900;color:#065d69;background:#fff;border:1px solid #e3d3a8;border-radius:999px;padding:4px 10px}"
    + ".js-chips .gold{background:#f2c14e;color:#3b2a00;border-color:#d9a441}"
    + "@media(max-width:420px){.js-char{width:84px;height:108px}.js-tx h2{font-size:20px}.js-hero{padding:13px 14px;gap:11px}}"
    + "#subjList{display:grid!important;grid-template-columns:1fr 1fr;gap:10px}"
    + "#subjList .card{margin:0!important;text-align:center;border-radius:20px!important;padding:16px 10px!important;border:1.5px solid #d9c48f!important;box-shadow:0 8px 20px rgba(4,63,73,.14)!important}"
    + "#subjList .card:nth-child(6n+1){background:#2a9db5!important;color:#001318!important}"
    + "#subjList .card:nth-child(6n+2){background:#f2c14e!important;color:#3b2a00!important}"
    + "#subjList .card:nth-child(6n+3){background:#7fc8bc!important;color:#063b33!important}"
    + "#subjList .card:nth-child(6n+4){background:#fffaf0!important;color:#065d69!important}"
    + "#subjList .card:nth-child(6n+5){background:#7db8dd!important;color:#06344a!important}"
    + "#subjList .card:nth-child(6n+6){background:#065d69!important;color:#fdf6e0!important}"
    + "#subjList .card b{color:inherit!important}#subjList .card small{color:inherit!important;opacity:.85}"
    + "@media(max-width:360px){#subjList{grid-template-columns:1fr}}"
    + ".card,.qcard,.box,.panel{border-radius:22px!important;border-color:#e3d3a8!important;box-shadow:0 10px 26px rgba(4,63,73,.12)!important}"
    + ".opt{border-radius:17px!important;border:1.5px solid #d9c48f!important;background:#fffdf8!important;font-weight:800!important}"
    + ".big,.btn,button.primary{border-radius:16px!important}"
    + "body{color:#173f3a!important}"
    + ".sub,.src,.foot,.bar,.lead,.desc,.hint2,.top{color:#3f5a50!important}"
    + ".tab:not(.on){background:#065d69!important;color:#fdf6e0!important}"
    + ".tab.mixed:not(.on){background:#f2c14e!important;color:#3b2a00!important}"
    + ".tab.mixed.on{box-shadow:0 0 0 3px rgba(6,93,105,.35)!important}"
    + ".pill{background:#065d69!important;color:#fdf6e0!important}"
    + ".back a{background:#065d69!important;color:#f2c14e!important}"
    + ".prog{background:rgba(6,93,105,.16)!important}"
    + ".ghost{background:#fffaf0!important;color:#065d69!important;border:1.5px solid #d9c48f!important}"
    + ".stat{background:#fffaf0!important;color:#173f3a!important}"
    + ".qtxt,.opt,.flip,.flip .q{color:#173f3a!important}"
    + ".card,.qcard,.box,.panel{background:#fffdf8!important;color:#173f3a!important}"
    + ".opt{background:#fff!important}.opt.ok{background:#ecfdf5!important}.opt.bad{background:#fef2f2!important}"
    + "h1{color:#065d69!important}";
  var stEl = document.createElement("style"); stEl.id = "journey-subjects-css"; stEl.textContent = css;
  document.head.appendChild(stEl);
  function mount() {
    if (document.querySelector(".js-hero")) return;
    var h1 = document.querySelector("h1");
    var headTitle = (h1 && h1.textContent.trim()) || (subj ? icon + " " + subj : "رحلة الأزهري");
    var hero = document.createElement("section");
    hero.className = "js-hero";
    hero.setAttribute("aria-label", "رحلة الأزهري — " + headTitle);
    hero.innerHTML =
      '<img class="js-char" width="' + CHAR[2] + '" height="' + CHAR[3] + '" src="' + CHAR[0] + '" alt="شخصية رحلة الأزهري — ' + CHAR[1] + '" loading="eager" decoding="async">'
      + '<div class="js-tx"><div class="js-k">رحلة الأزهري · ' + CHAR[1] + (grade && headTitle.indexOf(grade) < 0 ? " · " + grade : "") + (subj && headTitle.indexOf(subj) < 0 ? " · " + subj : "") + "</div>"
      + "<h2>" + headTitle + "</h2>"
      + "<p>" + CHAR[4] + " سؤال ومراجعة وتقدّم وشهادة، وتقدّمك محفوظ.</p>"
      + '<div class="js-chips"><span class="gold">⭐ نجوم وتقدّم</span><span>🏆 امتحان ومراجعة</span><span>🎓 شهادة</span></div></div>';
    var host = document.querySelector(".w,.wrap,main,#app,.container") || document.body;
    var back = host.querySelector(":scope > .back");
    if (back) back.insertAdjacentElement("afterend", hero);
    else host.insertBefore(hero, host.firstChild);
    if (h1 && host.contains(h1)) h1.style.display = "none";
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();

/* رحلة الأزهري في كل صفحة مادة: شخصية حسب العمر + روح الرحلة (صور مستر أحمد 14 ديسمبر)
   يُحمَّل من /site/nav.js في صفحات المواد فقط. لا يغيّر الأسئلة ولا التقدم. */
(function () {
  if (window.__journeySubjects) return; window.__journeySubjects = 1;
  var p = decodeURIComponent(location.pathname);
  var title = document.title || "";
  var hay = (p + " " + title).toLowerCase();

  function stage() {
    if (/sec3|sec2|sec1|secondary|ثانوي|بكالوريا/.test(hay)) return "sec";
    if (/prep|إعدادي|اعدادي/.test(hay)) return "prep";
    return "primary";
  }
  var st = stage();
  var CHAR = {
    primary: ["/site/assets/identity/char-primary-cut.png", "ابتدائي", "أهلاً يا بطل! جاهز نكمّل رحلتك اليوم؟"],
    prep: ["/site/assets/identity/char-prep.png", "إعدادي أزهر", "أهلاً! جاهز نكمّل رحلتك اليوم؟"],
    sec: ["/site/assets/identity/char-sec.png", "ثانوي أزهر", "أهلاً! جاهز نكمّل رحلتك اليوم؟"]
  }[st];

  var SUBJECTS = [
    [/arabic|nahw|sarf|balagha|adab|عربي|نحو|صرف|بلاغة|أدب/, "اللغة العربية", "📖"],
    [/math|رياضيات|حساب/, "الرياضيات", "🧮"],
    [/science|علوم|فيزياء|كيمياء|أحياء/, "العلوم", "🔬"],
    [/social|دراسات|تاريخ|جغرافيا/, "الدراسات الاجتماعية", "🗺️"],
    [/english|إنجليزي|انجليزي/, "اللغة الإنجليزية", "🌍"],
    [/quran|قرآن|تجويد/, "القرآن الكريم والتجويد", "🕌"],
    [/fiqh|فقه/, "الفقه", "⚖️"],
    [/tawhid|توحيد|أصول الدين|عقيدة/, "أصول الدين", "🌙"],
    [/tafsir|تفسير/, "التفسير", "📿"],
    [/hadith|حديث/, "الحديث", "📜"],
    [/religious|دين|تربية إسلامية|تربية دينية/, "التربية الدينية", "🕌"],
    [/ict|كمبيوتر|تكنولوجيا/, "الكمبيوتر وتكنولوجيا المعلومات", "💻"],
    [/exam|امتحان|اختبار/, "امتحان ومراجعة", "🏆"],
    [/booklet|كراسة|مراجعة/, "كراسة مراجعة", "⭐"]
  ];
  var subj = "رحلة المواد الدراسية", icon = "⭐";
  for (var i = 0; i < SUBJECTS.length; i++) {
    if (SUBJECTS[i][0].test(hay)) { subj = SUBJECTS[i][1]; icon = SUBJECTS[i][2]; break; }
  }
  var grade = "";
  var gm = title.match(/(الصف[^|—-]*|أولى[^|—-]*|ثانية[^|—-]*|ثالثة[^|—-]*|رابعة[^|—-]*|خامسة[^|—-]*|سادسة[^|—-]*)/);
  if (gm) grade = gm[1].trim();

  var pat = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'%3E%3Cg fill='none' stroke='%23c09848' stroke-width='1.4'%3E%3Cpath d='M48 8l9 22 22-9-9 22 22 9-22 9 9 22-22-9-9 22-9-22-22 9 9-22-22-9 22-9-9-22 22 9z'/%3E%3Ccircle cx='48' cy='48' r='13'/%3E%3C/g%3E%3C/svg%3E";
  var css = ""
    + "body{background:#f7f0e4 url(\"" + pat + "\")!important;background-size:96px!important}"
    + ".js-hero{position:relative;overflow:hidden;display:flex;align-items:center;gap:14px;max-width:680px;margin:14px auto 16px;padding:16px 18px;background:linear-gradient(160deg,#fffaf0,#f7ecd2);border:1.5px solid #d9c48f;border-radius:26px;box-shadow:0 14px 34px rgba(4,63,73,.16);font-family:Cairo,system-ui,sans-serif;color:#0d4a3a;box-sizing:border-box}"
    + ".js-hero:before{content:'';position:absolute;inset:0;background:url(\"" + pat + "\");background-size:96px;opacity:.08;pointer-events:none}"
    + ".js-hero>*{position:relative}"
    + ".js-char{flex:none;width:104px;height:128px;object-fit:cover;object-position:50% 8%;border-radius:52px 52px 22px 22px;border:2.5px solid #d9a441;background:#065d69;box-shadow:0 10px 22px rgba(4,63,73,.25)}"
    + ".js-tx{min-width:0;flex:1}"
    + ".js-k{font-size:11.5px;font-weight:900;color:#b27d00;letter-spacing:.2px}"
    + ".js-tx h2{margin:2px 0 4px;font-size:23px;font-weight:900;line-height:1.3;color:#065d69}"
    + ".js-tx p{margin:0;font-size:13px;line-height:1.7;color:#5b6f68;font-weight:700}"
    + ".js-chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px}"
    + ".js-chips span{font-size:11px;font-weight:900;color:#065d69;background:#fff;border:1px solid #e3d3a8;border-radius:999px;padding:4px 10px}"
    + ".js-chips .gold{background:#f2c14e;color:#3b2a00;border-color:#d9a441}"
    + "@media(max-width:420px){.js-char{width:84px;height:108px}.js-tx h2{font-size:20px}.js-hero{padding:13px 14px;gap:11px}}"
    /* روح الرحلة على بطاقات وأزرار المادة نفسها */
    + ".card,.qcard,.box,.panel{border-radius:22px!important;border-color:#e3d3a8!important;box-shadow:0 10px 26px rgba(4,63,73,.12)!important}"
    + ".opt{border-radius:17px!important;border:1.5px solid #d9c48f!important;background:#fffdf8!important;font-weight:800!important}"
    + ".big,.btn,button.primary{border-radius:16px!important}"
    + "h1{color:#065d69}";
  var stEl = document.createElement("style"); stEl.id = "journey-subjects-css"; stEl.textContent = css;
  document.head.appendChild(stEl);

  function mount() {
    if (document.querySelector(".js-hero")) return;
    if (/azhari-saghir\/?$/.test(p)) return; /* صفحة الرحلة نفسها فيها الشخصية */
    var hero = document.createElement("section");
    hero.className = "js-hero";
    hero.setAttribute("aria-label", "رحلة الأزهري — " + subj);
    hero.innerHTML =
      '<img class="js-char" src="' + CHAR[0] + '" alt="شخصية رحلة الأزهري — ' + CHAR[1] + '" loading="lazy" decoding="async">'
      + '<div class="js-tx"><div class="js-k">رحلة الأزهري · ' + CHAR[1] + (grade ? " · " + grade : "") + "</div>"
      + "<h2>" + icon + " " + subj + "</h2>"
      + "<p>" + CHAR[2] + " سؤال ومراجعة وتقدّم وشهادة، وتقدّمك محفوظ.</p>"
      + '<div class="js-chips"><span class="gold">⭐ نجوم وتقدّم</span><span>🏆 امتحان ومراجعة</span><span>🎓 شهادة</span></div></div>';
    var host = document.querySelector(".w,.wrap,main,#app,.container") || document.body;
    host.insertBefore(hero, host.firstChild);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();

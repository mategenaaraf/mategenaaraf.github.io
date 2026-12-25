# خطة تبديل روابط الميديا إلى mategi-media — الأحد ٢٧ ديسمبر (صباحًا)

الهدف: كل روابط الميديا على صفحات الموقع تتحول من المشاريع القديمة إلى `mategi-media.pages.dev`، مع الحفاظ على Range على كل رابط حيّ، ورجوع فوري لو حصل كسر.

---

## 0) قبل أي حاجة — ثغرة لازم تتقفل الأول (مهمة)
`mategi-media` **مافيهوش الحلقات ١٢٥–١٣٢**. صفحة الحكايات بقت بتشير لـep125 بالفعل، وep125 على mategi-media بيرجّع **٤٠٤** (متأكد بالاختبار). لو التبديل اتعمل قبل كده، حلقة واحدة على الأقل هتكسر.

**الخطوة 0 — مزامنة الحلقات الجديدة على mategi-media:**
1. الملفات الثمانية موجودة عندي في `/workspace/mategi-stories-deploy/stories/media/` (ومصدرها GitHub Releases `stories-2026-12`، ومتحققة md5).
2. تتحط في شجرة نشر mategi-media تحت `/stories/media/`.
3. **إعادة توليد `_worker.js` لمشروع mategi-media** — خريطة `SIZES` جواه لازم تشمل الملفات الجديدة، وإلا الوركر هيرجّع ٤٠٤ (نفس درس mategi-stories).
4. `check-missing` → `upload` للناقص → **`upsert-hashes`** → نشر بـ`npx wrangler pages deploy <dir> --project-name mategi-media --branch main`.
5. تحقق: الثمانية على `/stories/media/` و`/dl/stories/media/` = ٢٠٦ + content-range + accept-ranges، والمقاسات مطابقة.
6. **ساعتها بس** الخريطة تبقى ٦٧٢ + ٨ = ٦٨٠ صف.

**حالة الخطوة ٠: منفذة.** الثمانية ١٢٥–١٣٢ (ومنهم ١٢٦ و١٢٧) بقوا على `mategi-media` في deployment `9887a3bd`، والوركر مغطيهم، والخريطة بقت **٦٨٠ صف**، و`verify-media.py` رجّع **١٣٦٠/١٣٦٠** في ٨.٩ ثانية. مفيش أي حاجة محتاجة تتضاف قبل الأحد.

### قاعدة دائمة للحلقات الجديدة
أي حلقة جديدة توصل، تتضاف **للمشروعين قبل يوم نشرها**: `mategi-stories` (اللي بيخدم الحي دلوقتي) و`mategi-media` (اللي هيخدم بعد التبديل). لكل مشروع: ملف + إعادة توليد الوركر (خريطة SIZES) + `upsert-hashes` + نشر بـwrangler + تحقق ٢٠٦.
- البديل الأنضف: التبديل يتم الأول، وبعدها `mategi-stories` يبقى أرشيف بس وتتضاف الحلقات الجديدة على `mategi-media` لوحده.
- في الحالتين: **ممنوع نشر أي مشروع بدون الوركر** — الصفحات الساكنة مابتقدمش Range.

---

## 1) بصمة الحيّ وقت التنفيذ
قبل أي تعديل، سجّل بصمة كل صفحة من الصفحات الأربعة (حجم + sha256)، وقارنها بالـbaseline. **لو اختلفت، وقف** — يعني حد نشر بعد تجهيز الخطة.

## 2) التبديل (٤ ملفات بس)
| الملف | الاستبدال | عدد مرات متوقع |
|---|---|---|
| `site/stories/index.html` | `https://mategi-stories.pages.dev/dl/` → `https://mategi-media.pages.dev/dl/stories/media/` | ١٢٥ (بتزيد مع كل حلقة) |
| `site/stories/index.html` | `https://mategi-stories.pages.dev/stories/media/` → `https://mategi-media.pages.dev/stories/media/` | ١٢٥ |
| `site/listen.html` | `https://mategi-audio-7y4.pages.dev` → `https://mategi-media.pages.dev` | ١ |
| `site/listen.html` | `https://mategi-books-audio.pages.dev` → `https://mategi-media.pages.dev` | ١ |
| `site/listen.html` | `https://mategi-books-algieba.pages.dev` → `https://mategi-media.pages.dev` | ٣ |
| `site/tuhfa.html` | `https://mategi-audio-7y4.pages.dev` → `https://mategi-media.pages.dev` | ٢٠ |
| `site/horuf.html` | `https://mategi-audio-7y4.pages.dev` → `https://mategi-media.pages.dev` | ١ |
| `sw.js` | `mgn-v139` → `mgn-v140` | ١ |

**الترتيب مهم:** استبدال `/dl/` قبل `/stories/media/`، وإلا المسار الجديد يطلع غلط.

**ملفات ممنوع تلمسها** (مفيهاش أي `pages.dev`، وكل ميديها نسبي على جيت هاب): `site/cards/stories.html` · `site/cards/audio-books.html` · `site/episodes.html` · `site/sila.html`.

التنفيذ: `python3 mategi-switch-apply.py --repo <مسار المستودع>` (معاينة) وبعد المراجعة `--write`. السكربت بيوقف لو قاعدة مالقيتش تطابق أو لو فضل هوست قديم في أي ملف.

## 3) كاش بامب
السكربت بيرفع `mgn-v139` → `mgn-v140` في `/sw.js`. بعد النشر، اتأكد إن المتصفح بياخد النسخة الجديدة (افتح الصفحة بـ`?v=...` أو من نافذة خاصة).

## 4) التحقق بعد النشر (بالترتيب)
1. `python3 verify-media.py --map mategi-media-final-map.csv` → لازم **صفر فاشل** (الخريطة المحدّثة بعد الخطوة 0).
2. `python3 check-live-pages.py --baseline live-baseline.json` → لازم **صفر على أي هاست قديم**، وكل الهوستات `mategi-media`، والتغطية متساوية أو أكتر لكل صفحة إجبارية.
3. `network-probe-listen.js` و`network-probe-stories.js` في المتصفح → نفس عدد الأجزاء كتاب بكتاب، صفر فاشل، وكل الطلبات على `mategi-media`.
4. عيّنة يدوية بكسر كاش: `?cb=<nanotime>` على `/stories/media/ep1.mp4` و`/dl/stories/media/ep1.mp4` و`/tuhfa/charon/d1.mp3` و`/dawa/dawa-01.mp3` → ٢٠٦ + content-range.

## 5) الرجوع (Rollback)
- الصفحات كلها في git: `git revert` للكوميت، أو استرجاع الملفات الأربعة + `sw.js` من الوسم السابق، ثم push.
- المشاريع القديمة **شغالة زي ما هي** ومفيش أي حذف اتعمل، فأي رابط قديم لسه بيخدم — الرجوع آمن في أي لحظة.
- سجّل الـdeployment/الكوميت اللي رجعت منه في التقرير.

## 6) القاعدة الدائمة بعد التبديل
أي ملف ميديا جديد: يتحفظ في شجرة mategi-media → `check-missing` → `upload` → **`upsert-hashes`** → **إعادة توليد الوركر** → نشر بـwrangler → تحقق ٢٠٦. النشر بدون وركر بيكسر Range فورًا.

# mategi-media (Cloudflare Pages)

المشروع ده بيخدم كل روابط الميديا على الموقع **بعد التبديل** (كان `mategi-stories` للفيديو و`mategi-audio-7y4`/`mategi-books-audio`/`mategi-books-algieba` للصوت).
`media_worker.py` بيولّد `_worker.js` (خريطة `SIZES` من الملفات الفعلية) و`_routes.json`، وبأمر `upload` بيرفع الناقص بس.
**ممنوع أي نشر بدون الوركر** — الصفحات الساكنة مش بتدعم Range، وأي نشر كده بيكسر الـseek فورًا.
كل حلقة جديدة تتضاف **للمشروعين** (`mategi-stories` + `mategi-media`) قبل يوم نشرها، مع إعادة توليد الوركر و`upsert-hashes` وتحقق ٢٠٦.
التبديل نفسه مسؤولية وكيل النقل، مش الناشر على `mategi-stories`.

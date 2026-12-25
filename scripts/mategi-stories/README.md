# ناشر mategi-stories (Cloudflare Pages)

الملفات دي هي الـbundle اللي بيخلي `mategi-stories.pages.dev` يدعم Range (seek) ومسار `/dl/` بهيدر تحميل.
النسخة المرفوعة هنا مطابقة للـdeployment `0173bd3a` (٢٥ ديسمبر ٢٠٢٦).

- `_worker.js` — يخدم `/stories/media/<name>.mp4` و`/dl/<name>`، وبيمسك Range بنفسه (عادي/مفتوح/لاحقة) + 416 خارج النطاق.
  خريطة `SIZES` جوّاه **بتتولّد من الشجرة**، ولازم تشمل كل ملف منشور وإلا ٤٠٤.
- `_routes.json` — `{"version":1,"include":["/*"],"exclude":[]}`: كل الطلبات تعدي على الوركر.
- `stories_deploy.py` — بيولّد `_worker.js` و`_routes.json` من الشجرة، وبأمر `upload` بيرفع الناقص بس على Pages API.

## شكل شجرة النشر (مهم)

الشجرة = **الأصول المنشورة بالظبط**: ١٣٢ فيديو في `stories/media/` + `robots.txt`، ومفيش أي حاجة تانية.
**البوسترات مش جزء من الشجرة** — بتتقدم نسبي من المستودع، وأي بوستر في الشجرة هيخش في `SIZES` ويتخدم من كلاودفلير.
مفيش `_headers` ولا ملفات إعداد تانية في الشجرة؛ الهيدرز بتيجي من الوركر.

## تشغيل

```bash
pip install blake3
export DEPLOY_ROOT=/path/to/tree
export CF_TOKEN_FILE=/path/to/cf_token      # Pages:Edit على حساب البراند
export CF_ACCOUNT=383953804fcda195db81a47c9652c159
export CF_PROJECT=mategi-stories
python3 stories_deploy.py                    # يولّد الوركر + الـroutes + فحص ذاتي
python3 stories_deploy.py upload             # upload-token → check-missing → رفع الناقص → upsert-hashes → تأكيد صفر مفقود
npx wrangler pages deploy "$DEPLOY_ROOT" --project-name mategi-stories --branch main
```

- الرفع من الأول: `upload` قبل النشر عشان `check-missing` يرجع صفر ومايعيدش رفع ١.٢ جيجا.
- **wrangler فقط** للنشر — رفع `_worker.js` كأصل عادي مش بيشغّل الوركر.
- أي نشر بدون الوركر = الصفحات الساكنة مش بتدعم Range = الـseek يتكسر فورًا.

## ترتيب كل حلقة جديدة

أرشيف على release `stories-YYYY-MM` → تحقق حجم+sha256 → إضافة الفيديو للشجرة الكاملة → `stories_deploy.py` → `stories_deploy.py upload` → wrangler deploy → فحص بكسر كاش `?cb=` على مسار جديد + مسار قديم على `/stories/media/` و`/dl/` → بلاغ بالأرقام. أي فشل = رجوع لآخر deployment شاغل وبلاغ فوري.

## تحقق

شغّل السكربت على شجرة ١٣٣ ملف (١٢٤ من المستودع + ١٢٥–١٣٢ + robots.txt) وطلع `_worker.js` بـsha256
`2aeffe56b0bef8e8637ab2a22ab9ae89784f79df03f367428c0c7ef01f8bae72` — أي نفس الوركر المنشور بالحرف.

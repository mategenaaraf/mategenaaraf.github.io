# تنظيف ملفات الفيديو من المستودع — ١ يناير ٢٠٢٧

الملفات دي كانت مرفوعة جوه المستودع ومفيش أي صفحة بتستخدمها (اتأكدنا بالبحث في كل HTML/JS/JSON في الموقع).
اتشالت من الشجرة المنشورة عشان حجم الموقع المنشور يقرب من حد GitHub Pages (١ جيجا).

**اللي اتشال:** 28 ملف فيديو بحجم 71.9 ميجا.

**الرجوع:** كل ملف لسه موجود في تاريخ المستودع. مثلًا:
```
git show 428b01d:site/media/kanz/kanz-07-invoice-21cc59a7.mp4 > kanz-07.mp4
```

| الملف | الحجم |
|---|---|
| `site/5-intro.mp4` | 2.0 MB |
| `site/tools-intro-video.mp4` | 3.0 MB |
| `site/media/episodes/ep004.mp4` | 2.0 MB |
| `site/media/episodes/ep167.mp4` | 2.3 MB |
| `site/media/episodes/ep173.mp4` | 1.3 MB |
| `site/media/episodes/ep174.mp4` | 1.7 MB |
| `site/media/episodes/ep175.mp4` | 1.6 MB |
| `site/media/episodes/ep176.mp4` | 1.6 MB |
| `site/media/episodes/ep177.mp4` | 1.6 MB |
| `site/media/episodes/ep178.mp4` | 1.6 MB |
| `site/media/episodes/ep179.mp4` | 1.6 MB |
| `site/media/episodes/ep180.mp4` | 1.5 MB |
| `site/media/episodes/ep181.mp4` | 1.6 MB |
| `site/media/episodes/ep182.mp4` | 1.5 MB |
| `site/media/episodes/tools-roundup-v3.mp4` | 7.2 MB |
| `site/media/kanz/kanz-07-invoice-21cc59a7.mp4` | 3.0 MB |
| `site/media/kanz/kanz-08-percent-7f28b82e.mp4` | 2.3 MB |
| `site/media/kanz/kanz-09-study-0e451521.mp4` | 2.1 MB |
| `site/media/kanz/kanz-10-spelling-712ffcbd.mp4` | 2.6 MB |
| `site/media/kanz/kanz-11-mirath-75746922.mp4` | 4.2 MB |
| `site/media/kanz/kanz-12-electricity-b9f31bd2.mp4` | 3.8 MB |
| `site/media/kanz/kanz-13-hijri-d1352934.mp4` | 4.2 MB |
| `site/media/kanz/kanz-14-pregnancy-8fa5160c.mp4` | 3.4 MB |
| `site/media/kanz/kanz-15-meds-d4ef2891.mp4` | 2.0 MB |
| `site/media/kanz/kanz-16-gold-3761df6a.mp4` | 3.1 MB |
| `site/media/kanz/kanz-17-search-c72ed99a.mp4` | 3.7 MB |
| `site/media/kanz/kanz-18-passport-4010a1db.mp4` | 2.8 MB |
| `site/media/kanz/kanz-19-offers-c115210f.mp4` | 2.7 MB |
| `site/media/kanz/SHA256SUMS.txt` | 0.0 MB |

## قاعدة من هنا ورايح
الفيديو مش بيتحط في المستودع. الفيديوهات بتتخدم من Cloudflare Pages (`mategi-media.pages.dev` و `mategi-episodes-NN.pages.dev`) أو إمبد يوتيوب.

## اللي اتفضل في مكانه (بيستخدمه صفحات)
- `site/media/tools-roundup-v3.mp4` — `site/cards/tools.html`
- `site/isma-intro.mp4` — `site/listen.html`

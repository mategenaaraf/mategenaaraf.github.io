#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""توليد site/search-index.js من مصادر الموقع نفسها، لا يدويًا.

التشغيل بعد إضافة أداة/لعبة/حكاية/حلقة:  python3 site/_gen-search-index.py
المصادر: صفوف cards/{tools,games,study,quran}.html، حكايات stories/index.html،
روابط episodes/index.html، ومداخل الكتب/الرئيسية من الفهرس الحالي (لا مصدر صفوف لها).
كل رابط يظهر مرة واحدة؛ مدخل المصدر يغلب أي نسخة قديمة بنفس الرابط.
"""
import html
import json
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, 'search-index.js')

HUBS = [
    ['/site/clips.html', 'episodes', 'كل المقاطع', 'آية وحديث وكلمة وغلطة وسؤال وجواب وحكاية وكنز — كل السلاسل في مكان واحد', 'كل المقاطع فيديو سلاسل حلقات'],
    ['/site/weekly-clips.html', 'episodes', 'الأسبوعي — صيام وصلاة على النبي وجمعة', 'مقاطع أسبوعية: صيام الاثنين والخميس وفضل الصلاة على النبي وفضل الجمعة', 'اسبوعي صيام صلاة على النبي جمعة'],
    ['/site/sual-jawab.html', 'episodes', 'سؤال وجواب في دقيقة', 'سؤال قصير وإجابة مع مصدرها في دقيقة', 'سؤال وجواب دقيقة'],
    ['/site/kanz-clips.html', 'tools', 'كنز — مقاطع الأدوات', 'مقطع تعريفي لكل أداة مجانية وطريقة استخدامها', 'كنز مقاطع ادوات'],
    ['/site/hikaya-kol-yom.html', 'stories', 'حكاية كل يوم', 'حكاية مصورة كل يوم للأطفال والعائلة', 'حكاية كل يوم قصص'],
    ['/site/episodes/', 'episodes', 'كل الحلقات — نص ومصدر', 'كل حلقة بنصها ومصدرها الرسمي: فتاوى وآية وحديث وكلمة وغلطة وأسبوعي', 'كل الحلقات نص مصدر فهرس'],
    ['/site/mindmaps/', 'study', 'الخرائط الذهنية', 'خريطة ذهنية لكل درس لرابعة وخامسة وسادسة ابتدائي في العلوم والدراسات والعربي والرياضيات والإنجليزي والإسلامية', 'خرائط ذهنية خريطة درس رابعة خامسة سادسة علوم دراسات عربي رياضيات انجليزي'],
    ['/site/kanz.html', 'tools', 'كنز — ٤١ أداة مجانية في جيبك', '٤١ أداة مجانية بدون تسجيل على جهازك', 'كنز ادوات مجانية جيبك'],
    ['https://mategenaaraf.github.io/azhari-saghir/', 'study', 'رحلة الأزهري الصغير', 'تدريب ومراجعة باللعب لطلاب الأزهر في القرآن والتربية الإسلامية والمواد الدراسية', 'ازهري صغير ازهر مراجعة لعب'],
    ['https://mategenaaraf.github.io/mozakra-belaaba/', 'study', 'مذاكرة بلعبة', 'تعليم مجاني مبسط بمصادر موثقة، بدون تسجيل أو إعلانات', 'مذاكرة بلعبة مذاكره لعبة'],
    ['/site/find.html', 'home', 'بحث في الموقع كله', 'دوّر في الأدوات والألعاب والحكايات والحلقات والمذاكرة', 'بحث دور موقع'],
]

SERIES = [
    (re.compile(r'^ep\d{3}\.html$'), 'حلقة فتوى مبسطة من مصدر رسمي'),
    (re.compile(r'^ayah-day-'), 'آية اليوم — تلاوة وتفسير مبسط'),
    (re.compile(r'^hadith-day-'), 'حديث اليوم — نص وشرح مبسط'),
    (re.compile(r'^kalima-'), 'كلمة من القرآن — معنى كلمة من كلمات القرآن'),
    (re.compile(r'^ghalta-'), 'غلطة بنعملها — تصحيح من مصادر رسمية'),
]


def clean(t):
    return html.unescape(re.sub(r'<[^>]+>', '', t)).strip()


def card_rows(name, cat):
    s = open(os.path.join(ROOT, 'cards', name + '.html'), encoding='utf-8').read()
    out = []
    for url, title, desc in re.findall(
            r'<a class="row" href="([^"]+)"[^>]*>.*?<b>(.*?)</b>(?:<small>(.*?)</small>)?',
            s, re.S):
        title, desc = clean(title), clean(desc or '')
        # وصف الخرائط في كارت المذاكرة يحمل العدد الحالي؛ البحث يكتفي بالمواد والصفوف
        desc = re.sub(r'^[٠-٩0-9,٬]+ خريطة على ', 'خرائط على ', desc)
        out.append([url, cat, title, desc, title + ' ' + desc])
    return out


def stories():
    s = open(os.path.join(ROOT, 'stories', 'index.html'), encoding='utf-8').read()
    out = []
    for num, body in re.findall(r'<article class="ep" id="ep(\d+)"[^>]*>(.*?)</article>', s, re.S):
        h = re.search(r'<h[23][^>]*>(.*?)</h[23]>', body, re.S)
        title = clean(h.group(1)) if h else 'حكاية ' + num
        text = clean(re.sub(r'<(script|style)[^>]*>.*?</\1>', '', body, flags=re.S))
        desc = ''
        for part in re.split(r'\s{2,}|\n', text):
            part = part.strip()
            if len(part) > 25 and title not in part and 'متصفحك' not in part:
                desc = part[:140]
                break
        out.append(['/site/stories/index.html#ep' + num, 'stories', title,
                    desc or 'حكاية مصورة من حكايات ماتيجي نعرف', title + ' حكاية قصة ' + desc])
    return out


def episodes():
    s = open(os.path.join(ROOT, 'episodes', 'index.html'), encoding='utf-8').read()
    out = []
    for url, title in re.findall(r'<a href="(/site/episodes/[a-z0-9\-]+\.html)">(.*?)</a>', s):
        name, title = url.rsplit('/', 1)[1], clean(title)
        title = re.sub(r'\s*\(\d{2}:\d{2}\)\s*$', '', title)
        desc = 'حلقة بنصها ومصدرها الرسمي'
        for pat, d in SERIES:
            if pat.match(name):
                desc = d
                break
        if name in ('fasting.html', 'salat.html', 'friday-virtue.html', 'friday-early.html'):
            desc = 'مقطع أسبوعي بنصه ومصدره'
        out.append([url, 'episodes', title, desc, title + ' ' + desc])
    return out


def kept_existing():
    """مداخل لا مصدر صفوف لها (كتب/رئيسية/صفحات) من الفهرس الحالي، بعد إصلاح القسم."""
    if not os.path.exists(OUT):
        return []
    s = open(OUT, encoding='utf-8').read()
    try:
        data = json.loads(s[s.index('=') + 1:].strip().rstrip(';'))
    except Exception:
        return []
    out = []
    for row in data:
        if len(row) != 5:
            continue
        url, cat, title, desc, kw = row
        if cat == 'audiobooks':
            cat = 'books'
        if cat in ('books', 'home'):
            out.append([url, cat, title, desc, kw or (title + ' ' + desc)])
    return out


def main():
    entries = []
    entries += HUBS
    entries += card_rows('tools', 'tools')
    entries += card_rows('games', 'games')
    entries += card_rows('study', 'study')
    entries += card_rows('quran', 'quran')
    entries += stories()
    entries += episodes()
    entries += kept_existing()
    seen, uniq = set(), []
    for e in entries:
        if e[0] in seen:
            continue
        seen.add(e[0])
        uniq.append(e)
    header = ('/* فهرس البحث الموحد — مولَّد بـ site/_gen-search-index.py من مصادر الموقع '
              '(كروت/حكايات/حلقات) — لا يُحرَّر يدويًا.\n'
              '   [الرابط, القسم, العنوان, الوصف, كلمات بحث] */\n')
    body = 'window.MGN_SEARCH_INDEX=' + json.dumps(uniq, ensure_ascii=False) + ';\n'
    open(OUT, 'w', encoding='utf-8').write(header + body)
    from collections import Counter
    print(len(uniq), dict(Counter(e[1] for e in uniq)))


if __name__ == '__main__':
    main()

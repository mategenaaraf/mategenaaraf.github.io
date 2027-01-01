#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ربط أي صفحة حلقة معتمدة غير مربوطة في site/episodes/index.html وتحديث أعداد الأقسام.

التشغيل بعد نشر حلقات جديدة:  python3 site/_gen-episodes-index.py
- الصفحة المعتمدة: لكل (سلسلة، رقم) صفحة واحدة؛ نسخة slug المكررة (ep008–ep014)
  لا تُربط ما دامت النسخة العادية موجودة، ونسخة slug الوحيدة (ep002–ep007) هي المعتمدة.
- العنوان يؤخذ من <title> صفحة الحلقة نفسها، بلا موعد نشر وبلا اسم الموقع.
- آمن للتكرار: لا يضيف رابطًا موجودًا.
"""
import html
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
EP = os.path.join(ROOT, 'episodes')
INDEX = os.path.join(EP, 'index.html')
WEEKLY = [
    ('fasting.html', 'الأسبوعي — صيام الاثنين والخميس'),
    ('salat.html', 'الأسبوعي — فضل الصلاة على النبي ﷺ'),
    ('friday-virtue.html', 'الأسبوعي — فضل يوم الجمعة'),
    ('friday-early.html', 'الأسبوعي — التبكير لصلاة الجمعة'),
]
SECTIONS = [
    ('فتاوى', re.compile(r'^ep\d{3}\.html$')),
    ('آية اليوم', re.compile(r'^ayah-day-\d{3}\.html$')),
    ('حديث اليوم', re.compile(r'^hadith-day-\d{3}\.html$')),
    ('كلمة من القرآن', re.compile(r'^kalima-ep\d{3}(-[a-z]+)?\.html$')),
    ('غلطة بنعملها', re.compile(r'^ghalta-ep\d{3}(-[a-z]+)?\.html$')),
]


def canonical_files():
    """أسماء الصفحات المعتمدة الموجودة فعلًا في مجلد الحلقات."""
    names = [n for n in os.listdir(EP) if n.endswith('.html') and n != 'index.html']
    plain = set(names)
    out = []
    for n in names:
        m = re.match(r'^((?:kalima|ghalta)-ep\d{3})-[a-z]+\.html$', n)
        if m and (m.group(1) + '.html') in plain:
            continue  # نسخة slug مكررة لصفحة عادية موجودة
        out.append(n)
    return sorted(out)


def page_title(name):
    s = open(os.path.join(EP, name), encoding='utf-8').read()
    m = re.search(r'<title>(.*?)</title>', s, re.S)
    t = html.unescape(m.group(1)).strip() if m else name
    t = re.sub(r'\s*\|\s*ماتيجي نعرف\s*$', '', t)
    t = re.sub(r'\s*\(\d{2}:\d{2}\)\s*$', '', t)
    return t


def main():
    s = open(INDEX, encoding='utf-8').read()
    # تنظيف عناوين مربوطة أصلًا: موعد النشر لا يدخل عنوان الحلقة
    s = re.sub(r' \(\d{2}:\d{2}\)</a>', '</a>', s)
    files = canonical_files()
    weekly_names = {n for n, _ in WEEKLY}
    for label, pat in SECTIONS:
        missing = [n for n in files if pat.match(n)
                   and ('/site/episodes/' + n) not in s]
        if missing:
            links = ''.join(
                '<a href="/site/episodes/%s">%s</a>' % (n, html.escape(page_title(n)))
                for n in missing)
            # أضف في نهاية قائمة القسم نفسه
            head = re.search(r'<h2 class="sec">%s \(\d+\)</h2><div class="idx">' % re.escape(label), s)
            if not head:
                raise SystemExit('section not found: ' + label)
            end = s.index('</div>', head.end())
            s = s[:end] + links + s[end:]
        count = re.findall(
            r'<h2 class="sec">%s \(\d+\)</h2><div class="idx">(.*?)</div>' % re.escape(label),
            s, re.S)[0].count('<a href=')
        s = re.sub(r'(<h2 class="sec">%s )\((\d+)\)' % re.escape(label),
                   r'\g<1>(%d)' % count, s, count=1)
    # القسم الأسبوعي
    missing_w = [(n, t) for n, t in WEEKLY
                 if n in files and ('/site/episodes/' + n) not in s]
    if missing_w:
        links = ''.join('<a href="/site/episodes/%s">%s</a>' % (n, t) for n, t in missing_w)
        if '<h2 class="sec">الأسبوعي' in s:
            head = re.search(r'<h2 class="sec">الأسبوعي \(\d+\)</h2><div class="idx">', s)
            end = s.index('</div>', head.end())
            s = s[:end] + links + s[end:]
        else:
            block = ('<h2 class="sec">الأسبوعي (%d)</h2><div class="idx">%s</div>'
                     % (len(missing_w), links))
            marker = '</div></div><script defer src="/site/nav.js"></script>'
            if marker not in s:
                raise SystemExit('weekly insertion marker not found')
            # أول </div> يغلق قائمة القسم الأخير، والثاني يغلق الحاوية:
            # الأسبوعي بينهما، لا داخل قائمة القسم الأخير.
            s = s.replace(marker, '</div>' + block +
                          '</div><script defer src="/site/nav.js"></script>', 1)
    if '<h2 class="sec">الأسبوعي' in s:
        inner = re.findall(r'<h2 class="sec">الأسبوعي \(\d+\)</h2><div class="idx">(.*?)</div>',
                           s, re.S)[0]
        s = re.sub(r'(<h2 class="sec">الأسبوعي )\((\d+)\)',
                   r'\g<1>(%d)' % inner.count('<a href='), s, count=1)
    open(INDEX, 'w', encoding='utf-8').write(s)
    total = len(re.findall(r'href="/site/episodes/[a-z0-9\-]+\.html"', s))
    print('episodes index links:', total)


if __name__ == '__main__':
    main()

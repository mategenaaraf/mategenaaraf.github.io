#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""توحيد عناوين الأدوات والألعاب من مصدر واحد: صفوف الكروت.

التشغيل بعد إضافة/تعديل أداة أو لعبة:  python3 site/_gen-today.py
المصدر: site/cards/tools.html (٤١ أداة) وsite/cards/games.html (١٤ لعبة).
يحدّث:
  - مصفوفتي TOOLS وGAMES في site/today.js (بين علامتي GEN-TOOLS/GEN-GAMES)
    فتدوير «كنز اليوم» و«لعبة اليوم» يغطي الكل بعناوين الكروت نفسها.
  - عناوين قائمة «كل الأدوات» في site/kanz.html (مطابقة بالرابط).
لا يحرّر counts-data.js ولا يغيّر ترتيب الكروت نفسها.
"""
import html
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))


def clean(t):
    return html.unescape(re.sub(r'<[^>]+>', '', t or '')).strip()


def card_rows(name):
    s = open(os.path.join(ROOT, 'cards', name + '.html'), encoding='utf-8').read()
    rows = []
    for url, title, desc in re.findall(
            r'<a class="row" href="([^"]+)"[^>]*>.*?<b>(.*?)</b>(?:<small>(.*?)</small>)?',
            s, re.S):
        url = re.sub(r'^https://mategenaaraf\.github\.io', '', url)
        rows.append([url, clean(title), clean(desc)])
    return rows


def js_array(name, rows):
    body = ',\n'.join('  ' + json.dumps(r, ensure_ascii=False) for r in rows)
    return 'var %s = [\n%s\n];' % (name, body)


def main():
    tools = card_rows('tools')
    games = card_rows('games')
    if len(tools) != 41 or len(games) != 14:
        sys.exit('عدد غير متوقع: أدوات=%d ألعاب=%d (المتوقع 41/14)'
                 % (len(tools), len(games)))

    path = os.path.join(ROOT, 'today.js')
    s = open(path, encoding='utf-8').read()
    for marker, name, rows in (('GEN-TOOLS', 'TOOLS', tools),
                               ('GEN-GAMES', 'GAMES', games)):
        pat = re.compile(r'(/\* %s:START[^\n]*\*/\n).*?(/\* %s:END \*/)'
                         % (marker, marker), re.S)
        if not pat.search(s):
            sys.exit('علامة %s غير موجودة في today.js' % marker)
        s = pat.sub(lambda m: m.group(1) + '  ' + js_array(name, rows)
                    + '\n  ' + m.group(2), s, count=1)
    open(path, 'w', encoding='utf-8').write(s)

    # قائمة كنز الكاملة: العنوان من الكروت، والرابط (بـUTM) كما هو
    titles = {r[0]: r[1] for r in tools}
    kpath = os.path.join(ROOT, 'kanz.html')
    k = open(kpath, encoding='utf-8').read()
    changed = [0]

    def fix(m):
        url = re.sub(r'\?.*$', '', m.group(1))
        url = re.sub(r'^https://mategenaaraf\.github\.io', '', url)
        title = titles.get(url)
        if title and title != m.group(2):
            changed[0] += 1
            return '<a class="trow" href="%s"><b>%s</b>' % (m.group(1), title)
        return m.group(0)

    k = re.sub(r'<a class="trow" href="([^"]+)"><b>(.*?)</b>', fix, k)
    open(kpath, 'w', encoding='utf-8').write(k)
    print('today.js: %d أداة، %d لعبة | عناوين كنز مصححة: %d'
          % (len(tools), len(games), changed[0]))


if __name__ == '__main__':
    main()

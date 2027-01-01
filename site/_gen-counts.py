#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Regenerate site/counts-data.js from the real site data.
Run after adding a tool, a story, or a question bank:  python3 site/_gen-counts.py
"""
import re, os, sys, json, subprocess, tempfile

ROOT = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(ROOT)


def tools_count():
    s = open(os.path.join(ROOT, 'cards/tools.html'), encoding='utf-8').read()
    return len(re.findall(r'class="row" href="/site/', s))


def stories_count():
    """Total stories = video episodes + standalone audio stories that have a page.

    Single source of truth:
      - episodes:   the <article class="ep"> blocks in stories/index.html
      - standalone: site/stories/<slug>.html pages linked from site/cards/stories.html
    The cards page is used as the index of what is published; every #epN card must
    match an episode block, otherwise a warning is printed (the blocks still win).
    """
    stories_html = open(os.path.join(ROOT, 'stories/index.html'), encoding='utf-8').read()
    episodes = len(re.findall(r'<article class="ep"', stories_html))
    cards_html = open(os.path.join(ROOT, 'cards/stories.html'), encoding='utf-8').read()
    ep_links = set(int(n) for n in re.findall(r'href="/site/stories/index\.html#ep(\d+)"', cards_html))
    if ep_links and ep_links != set(range(1, episodes + 1)):
        print('warning: cards episodes %s != story blocks 1..%d' % (sorted(ep_links), episodes),
              file=sys.stderr)
    standalone = set()
    for slug in re.findall(r'href="/site/stories/([a-z0-9][a-z0-9\-]*)\.html"', cards_html):
        if slug != 'index' and os.path.exists(os.path.join(ROOT, 'stories', slug + '.html')):
            standalone.add(slug)
    return episodes + len(standalone)


def lesson_banks_count():
    """Sum of the per-bank question counts in the study app manifest (45 banks)."""
    p = os.path.join(REPO, 'azhari-saghir/banklist.js')
    s = open(p, encoding='utf-8').read()
    m = re.search(r'window\.MGN\s*=\s*(\[.*\])\s*;?\s*$', s, re.S)
    if not m:
        return 0
    return sum(int(e.get('n') or 0) for e in json.loads(m.group(1)))


def religion_bank_count():
    """Number of questions in the religion bank (azhari-saghir/rel.js -> window.REL.D)."""
    p = os.path.join(REPO, 'azhari-saghir/rel.js')
    # same filter the study app uses: drop EXCL (retired grade-6 bank) and type 'o' items
    js = ("global.window=globalThis;eval(require('fs').readFileSync(%s,'utf8'));"
          "var D=window.REL.D,EX=new Set();"
          "D.forEach(function(d,i){if(d[0]===6&&!(typeof d[6]==='string'&&d[6].indexOf('\u0645\u0646 \u0627\u0644\u0643\u062a\u0627\u0628')===0))EX.add(i)});"
          "console.log(D.filter(function(d,i){return !EX.has(i)&&d[2]!=='o'}).length);" % json.dumps(p))
    f = tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8')
    f.write(js); f.close()
    try:
        out = subprocess.run(['node', f.name], capture_output=True, text=True, timeout=120)
        return int((out.stdout or '0').strip().splitlines()[-1] or 0)
    except Exception:
        return 0
    finally:
        os.unlink(f.name)


def books_count():
    """عدد الكتب المقروءة/المسموعة = صفوف صفحة الكروت، وكل كتاب لازم صفحته تفتح."""
    s = open(os.path.join(ROOT, 'cards/books.html'), encoding='utf-8').read()
    return len(re.findall(r'class="row" data-cat=', s))


def games_count():
    """عدد الألعاب الشغالة = صفوف صفحة كروت الألعاب."""
    s = open(os.path.join(ROOT, 'cards/games.html'), encoding='utf-8').read()
    return len(re.findall(r'class="row"', s))


def mindmaps_count():
    """عدد الخرائط المفهرسة = مداخل MAPS في فهرس الخرائط (كل مدخل ملفه موجود)."""
    s = open(os.path.join(ROOT, 'mindmaps/index.html'), encoding='utf-8').read()
    m = re.search(r'var MAPS = (\[.*?\]);', s, re.S)
    return len(json.loads(m.group(1))) if m else 0


def episodes_count():
    """عدد صفحات الحلقات المعتمدة: لكل (سلسلة، رقم) صفحة واحدة + الأسبوعي الأربع.
    نسخة slug المكررة (ep008–ep014) لا تُعدّ، ونسخة slug الوحيدة (ep002–ep007) تُعدّ."""
    names = [n for n in os.listdir(os.path.join(ROOT, 'episodes'))
             if n.endswith('.html') and n != 'index.html']
    plain = set(names)
    total = 0
    for n in names:
        m = re.match(r'^((?:kalima|ghalta)-ep\d{3})-[a-z]+\.html$', n)
        if m and (m.group(1) + '.html') in plain:
            continue
        total += 1
    return total


def quran_count():
    """عدد صفحات ركن القرآن = صفوف صفحة كروته (كلها صفحات موجودة)."""
    s = open(os.path.join(ROOT, 'cards/quran.html'), encoding='utf-8').read()
    return len(re.findall(r'class="row" href="/site/', s))


counts = {
    'tools': tools_count(),
    'stories': stories_count(),
    'books': books_count(),
    'games': games_count(),
    'quran': quran_count(),
    'mindmaps': mindmaps_count(),
    'episodes': episodes_count(),
    'lessonBanks': lesson_banks_count(),
    'religionBank': religion_bank_count(),
}
counts['questions'] = counts['lessonBanks'] + counts['religionBank']
out = '/* generated by site/_gen-counts.py — do not edit by hand */\nwindow.MGN_COUNTS=%s;\n' % json.dumps(counts, ensure_ascii=False)
open(os.path.join(ROOT, 'counts-data.js'), 'w', encoding='utf-8').write(out)
print(json.dumps(counts, ensure_ascii=False))

#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""توليد sitemap.xml من ملفات الموقع نفسها.

التشغيل بعد إضافة صفحات:  python3 site/_gen-sitemap.py
- يمشي على site/**/*.html ويحوّل index.html لرابط مجلد.
- يستبعد: preview* (ممنوعة في robots)، offline، أي صفحة noindex،
  ونسخة slug المكررة لحلقة لها نسخة عادية (ep008–ep014).
- روابط خارج site/ الموجودة أصلًا في sitemap (mozakra/azhari/…) تُحفظ كما هي.
- ترتيب الروابط الحالية يبقى، والجديد يُضاف مرتبًا في النهاية.
- lastmod حقيقي من تاريخ آخر كوميت لمس الملف (git log)، ويُحذف عند غياب التاريخ
  بدل اختراع تاريخ توليد موحّد. وضع --refresh-lastmod يعيد كتابة sitemap الحالي
  بنفس روابطه مع lastmod فقط (لنسخ جزئية لا تمشي على الشجرة كلها).
"""
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(ROOT)
SITEMAP = os.path.join(REPO, 'sitemap.xml')
BASE = 'https://mategenaaraf.github.io'


def site_urls():
    urls = []
    ep_plain = set()
    ep_dir = os.path.join(ROOT, 'episodes')
    if os.path.isdir(ep_dir):
        ep_plain = set(os.listdir(ep_dir))
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if not d.startswith('preview')]
        for name in filenames:
            if not name.endswith('.html') or name == 'offline.html':
                continue
            path = os.path.join(dirpath, name)
            rel = os.path.relpath(path, REPO).replace(os.sep, '/')
            m = re.match(r'^site/episodes/((?:kalima|ghalta)-ep\d{3})-[a-z]+\.html$', rel)
            if m and (m.group(1) + '.html') in ep_plain:
                continue
            head = open(path, encoding='utf-8', errors='ignore').read(6000)
            if re.search(r'name=["\']robots["\'][^>]*noindex', head, re.I):
                continue
            if name == 'index.html':
                rel = rel[:-len('index.html')]
            urls.append(BASE + '/' + rel)
    return urls


def lastmod_map():
    """أحدث تاريخ كوميت لكل مسار في الريبو (git log واحد، بلا ملفات)."""
    try:
        out = subprocess.check_output(
            ['git', '-C', REPO, 'log', '--format=DATE %cs', '--name-only'],
            text=True, stderr=subprocess.DEVNULL)
    except Exception:
        return {}
    dates, cur = {}, None
    for line in out.splitlines():
        if line.startswith('DATE '):
            cur = line[5:].strip()
        elif line.strip() and cur and line.strip() not in dates:
            dates[line.strip()] = cur
    return dates


def url_relpath(url):
    rel = url[len(BASE) + 1:] if url.startswith(BASE + '/') else ''
    if rel.endswith('/'):
        rel += 'index.html'
    return rel


def render(urls, dates):
    out = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for u in urls:
        d = dates.get(url_relpath(u))
        if d:
            out.append('<url><loc>%s</loc><lastmod>%s</lastmod></url>' % (u, d))
        else:
            out.append('<url><loc>%s</loc></url>' % u)
    out.append('</urlset>')
    return '\n'.join(out) + '\n'


def main():
    existing = []
    if os.path.exists(SITEMAP):
        existing = re.findall(r'<loc>([^<]+)</loc>',
                               open(SITEMAP, encoding='utf-8').read())
    fresh = set(site_urls())
    # صفحات «أهم الأسئلة قبل الامتحان» في مذاكرة بلعبة: قابلة للفهرسة وعالية النية
    import glob as _g
    for _f in _g.glob(os.path.join(REPO, 'mozakra-belaaba', '**', 'top*.html'), recursive=True):
        _rel = os.path.relpath(_f, REPO).replace(os.sep, '/')
        _head = open(_f, encoding='utf-8', errors='ignore').read(6000)
        if not re.search(r'name=["\']robots["\'][^>]*noindex', _head, re.I):
            fresh.add(BASE + '/' + _rel)
    # روابط site/ القديمة التي لم تعد صفحات صالحة (noindex/مكررة/محذوفة) تسقط،
    # وروابط خارج site/ تُحفظ لأن مولّدها خارج هذا السكربت.
    kept = [u for u in existing if (not u.startswith(BASE + '/site/')) or u in fresh]
    added = sorted(fresh - set(kept))
    urls = kept + added
    dates = lastmod_map()
    open(SITEMAP, 'w', encoding='utf-8').write(render(urls, dates))
    print('sitemap urls:', len(urls), 'added:', len(added),
          'with lastmod:', sum(1 for u in urls if url_relpath(u) in dates))


if __name__ == '__main__':
    if '--refresh-lastmod' in sys.argv:
        existing = re.findall(r'<loc>([^<]+)</loc>',
                              open(SITEMAP, encoding='utf-8').read())
        dates = lastmod_map()
        open(SITEMAP, 'w', encoding='utf-8').write(render(existing, dates))
        print('sitemap urls:', len(existing),
              'with lastmod:', sum(1 for u in existing if url_relpath(u) in dates))
    else:
        main()

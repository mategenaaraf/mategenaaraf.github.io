#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""توليد sitemap.xml من ملفات الموقع نفسها.

التشغيل بعد إضافة صفحات:  python3 site/_gen-sitemap.py
- يمشي على site/**/*.html ويحوّل index.html لرابط مجلد.
- يستبعد: preview* (ممنوعة في robots)، offline، أي صفحة noindex،
  ونسخة slug المكررة لحلقة لها نسخة عادية (ep008–ep014).
- روابط خارج site/ الموجودة أصلًا في sitemap (mozakra/azhari/…) تُحفظ كما هي.
- ترتيب الروابط الحالية يبقى، والجديد يُضاف مرتبًا في النهاية.
"""
import os
import re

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


def main():
    existing = []
    if os.path.exists(SITEMAP):
        existing = re.findall(r'<loc>([^<]+)</loc>',
                               open(SITEMAP, encoding='utf-8').read())
    fresh = set(site_urls())
    # روابط site/ القديمة التي لم تعد صفحات صالحة (noindex/مكررة/محذوفة) تسقط،
    # وروابط خارج site/ تُحفظ لأن مولّدها خارج هذا السكربت.
    kept = [u for u in existing if (not u.startswith(BASE + '/site/')) or u in fresh]
    added = sorted(fresh - set(kept))
    urls = kept + added
    out = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    out += ['<url><loc>%s</loc></url>' % u for u in urls]
    out.append('</urlset>')
    open(SITEMAP, 'w', encoding='utf-8').write('\n'.join(out) + '\n')
    print('sitemap urls:', len(urls), 'added:', len(added))


if __name__ == '__main__':
    main()

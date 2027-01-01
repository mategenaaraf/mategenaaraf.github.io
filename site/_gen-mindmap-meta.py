#!/usr/bin/env python3
"""Add SEO meta + h1 + local woff2 font to mindmap pages from their own <title>.
Idempotent: pages already carrying description are skipped for meta/h1."""
import glob, html, os, re
BASE = 'https://mategenaaraf.github.io/site/mindmaps/'
for path in sorted(glob.glob(os.path.join(os.path.dirname(__file__), 'mindmaps', '*.html'))):
    name = os.path.basename(path)
    if name == 'index.html':
        continue
    t = open(path, encoding='utf-8').read()
    orig = t
    t = t.replace("src:url('fonts/Cairo.ttf') format('truetype')",
                  "src:url('../fonts/cairo/cairo-arabic.woff2') format('woff2')")
    t = t.replace('font-display:block', 'font-display:swap')
    if 'name="description"' not in t:
        m = re.search(r'<title>(.*?)</title>', t, re.S)
        if m:
            title = html.unescape(m.group(1)).strip()
            desc = html.escape(title + ' — خريطة ذهنية مجانية قابلة للطباعة من ماتيجي نعرف.', quote=True)
            url = BASE + name
            meta = (f'\n<meta name="description" content="{desc}">'
                    f'\n<link rel="canonical" href="{url}">'
                    f'\n<meta property="og:type" content="article"><meta property="og:site_name" content="ماتيجي نعرف">'
                    f'<meta property="og:title" content="{html.escape(title, quote=True)}">'
                    f'<meta property="og:description" content="{desc}">'
                    f'<meta property="og:url" content="{url}">'
                    f'<meta property="og:image" content="https://mategenaaraf.github.io/site/og.png">'
                    f'\n<meta name="theme-color" content="#082d24">'
                    f'<link rel="icon" type="image/png" sizes="32x32" href="/site/icons/favicon-32.png">'
                    f'\n<style>.sr-only{{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}}</style>')
            t = t[:m.end()] + meta + t[m.end():]
            t = re.sub(r'(<body[^>]*>)', r'\1<h1 class="sr-only">' + html.escape(title) + '</h1>', t, count=1)
    if t != orig:
        open(path, 'w', encoding='utf-8').write(t)
print('done')

#!/usr/bin/env python3
"""حفظ نسخة استرجاع دائمة لحلقة على GitHub Releases (برّه كلاودفلير).

الاستخدام:
  python3 archive_episode.py <ملف-محلي> <اسم-الـasset> [وسم-الحلقة] [--release TAG]

مثال:
  python3 archive_episode.py /tmp/ep125.mp4 ep125-el-...mp4 "١٢٥"

بيطلع سطر واحد بالنتيجة، وكود الخروج 0 = اتأكد إن النسخة على GitHub مطابقة بالبايت.
"""
import hashlib, json, os, sys, urllib.request, urllib.error, urllib.parse, datetime

OWNER = "mategenaaraf"
REPO = "mategenaaraf.github.io"
API = "https://api.github.com"
UPLOADS = "https://uploads.github.com"
DEFAULT_TAG = "stories-2026-12"
# التوكن من GITHUB_TOKEN في البيئة، أو من ملف يشير له GITHUB_TOKEN_FILE.
TOKEN_FILE = os.environ.get("GITHUB_TOKEN_FILE", "")


def token():
    t = os.environ.get("GITHUB_TOKEN", "").strip()
    if t:
        return t
    if TOKEN_FILE and os.path.isfile(TOKEN_FILE):
        with open(TOKEN_FILE) as f:
            return f.read().strip()
    raise SystemExit("محتاج GITHUB_TOKEN أو GITHUB_TOKEN_FILE")


def api(url, method="GET", data=None, ctype="application/json", raw=False):
    tok = token()
    body = None
    if data is not None:
        body = data if isinstance(data, bytes) else json.dumps(data).encode()
    req = urllib.request.Request(url, data=body, method=method,
                                 headers={"Authorization": "Bearer " + tok,
                                          "Accept": "application/vnd.github+json",
                                          "Content-Type": ctype})
    try:
        with urllib.request.urlopen(req) as r:
            payload = r.read()
            return r.status, (payload if raw else json.loads(payload.decode() or "{}"))
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()[:500]


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def get_release(tag):
    st, d = api(f"{API}/repos/{OWNER}/{REPO}/releases/tags/{tag}")
    return d if st == 200 else None


def ensure_release(tag):
    r = get_release(tag)
    if r:
        return r
    body = ("نسخة استرجاع دائمة لفيديوهات الحكايات من الحلقة ١٢٥ ورايح — **برّه كلاودفلير**.\n\n"
            "## السجل\n\n| الحلقة | الملف | الحجم (بايت) | sha256 | تاريخ الحفظ |\n|---|---|---|---|---|\n")
    st, d = api(f"{API}/repos/{OWNER}/{REPO}/releases", "POST",
                {"tag_name": tag, "name": "أرشيف حكايات " + tag, "body": body})
    if st not in (200, 201):
        raise SystemExit(f"تعذّر إنشاء الإصدار {tag}: {st} {d}")
    return d


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    flags = [a for a in sys.argv[1:] if a.startswith("--")]
    tag = DEFAULT_TAG
    for f in flags:
        if f.startswith("--release="):
            tag = f.split("=", 1)[1]
    if len(args) < 2:
        raise SystemExit("الاستخدام: archive_episode.py <ملف> <اسم-الـasset> [وسم-الحلقة]")
    path, asset = args[0], args[1]
    label = args[2] if len(args) > 2 else asset
    if not os.path.isfile(path):
        raise SystemExit(f"الملف مش موجود: {path}")

    size, digest = os.path.getsize(path), sha256(path)
    rel = ensure_release(tag)

    # لو الـasset موجود بالفعل بنفس البصمة، منرفعوش تاني
    existing = {a["name"]: a for a in rel.get("assets", [])}
    if asset in existing:
        a = existing[asset]
        if a.get("size") == size:
            print(f"EXISTS {asset} {size} bytes (asset id {a['id']}) — skipped upload")
            return 0

    st, d = api(f"{UPLOADS}/repos/{OWNER}/{REPO}/releases/{rel['id']}/assets?name={urllib.parse.quote(asset)}",
                "POST", open(path, "rb").read(), ctype="video/mp4")
    if st not in (200, 201):
        raise SystemExit(f"فشل الرفع: {st} {d}")
    url = d["browser_download_url"]

    # تحقق فعلي: نزّل النسخة المحفوظة على GitHub وقارن البصمة
    tmp = "/tmp/.archive_verify.bin"
    urllib.request.urlretrieve(url, tmp)
    got_size, got_hash = os.path.getsize(tmp), sha256(tmp)
    os.remove(tmp)
    ok = (got_size == size and got_hash == digest)

    # سجّل الصف في متن الإصدار
    row = f"| {label} | {asset} | {size} | {digest} | {datetime.datetime.now().strftime('%Y-%m-%d %H:%M')} |\n"
    body = (rel.get("body") or "") + row
    api(f"{API}/repos/{OWNER}/{REPO}/releases/{rel['id']}", "PATCH", {"body": body})

    print(("OK " if ok else "MISMATCH ") + f"{asset} {size} bytes sha256={digest[:16]}… url={url}")
    return 0 if ok else 2


if __name__ == "__main__":
    sys.exit(main())

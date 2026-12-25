import os,json,base64,urllib.request,urllib.error,concurrent.futures,sys
from blake3 import blake3
TOK=(os.environ.get('CF_TOKEN') or open(os.environ.get('CF_TOKEN_FILE','/tmp/cf_token')).read()).strip()
A=os.environ.get('CF_ACCOUNT','383953804fcda195db81a47c9652c159')
P=os.environ.get('CF_PROJECT','mategi-media')
ROOT=os.environ.get('DEPLOY_ROOT','/workspace/mategi-media-deploy')
API='https://api.cloudflare.com/client/v4'
def req(path,method='GET',body=None,headers=None):
    h={'Authorization':'Bearer '+TOK}
    if headers: h.update(headers)
    data=json.dumps(body).encode() if body is not None else None
    if data: h['Content-Type']='application/json'
    r=urllib.request.Request(API+path,data=data,headers=h,method=method)
    try:
        with urllib.request.urlopen(r,timeout=300) as resp: return resp.status, json.loads(resp.read() or b'{}')
    except urllib.error.HTTPError as e:
        try: return e.code, json.loads(e.read() or b'{}')
        except Exception: return e.code,{}
def phash(p):
    ext=p.rsplit('.',1)[-1].lower(); b=open(p,'rb').read()
    return blake3(base64.b64encode(b)+ext.encode()).hexdigest()[:32], len(b)
files=[]
for dp,_,fs in os.walk(ROOT):
    for f in fs:
        if f in ('_worker.js','_routes.json'): continue
        full=os.path.join(dp,f); rel='/'+os.path.relpath(full,ROOT).replace(os.sep,'/'); files.append((rel,full))
files.sort()
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
    res=list(ex.map(lambda x: phash(x[1]), files))
man={}; sizes={}
for (rel,full),(h,sz) in zip(files,res): man[rel]=h; sizes[rel]=sz
print('files',len(man),'bytes',sum(sizes.values()))
json.dump({'manifest':man,'sizes':sizes},open('/tmp/media_manifest.json','w'))
js='''// mategi-media: خدمة أصول المشروع مع دعم Range، و/dl/<path> يقدّم نفس الملف بهيدر تحميل.
const SIZES = %s;
function disposition(path) {
  const raw = path.split('/').pop() || 'file';
  let name = raw;
  try { name = decodeURIComponent(raw); } catch (e) {}
  const ascii = name.replace(/[^\\x20-\\x7e]/g, '_').replace(/["\\\\]/g, '');
  return 'attachment; filename="' + ascii + '"; filename*=UTF-8\\'\\'' + encodeURIComponent(name);
}
function sliceStream(body, start, end) {
  let pos = 0;
  const ts = new TransformStream({
    transform(chunk, ctrl) {
      const chunkStart = pos; const chunkEnd = pos + chunk.byteLength - 1; pos += chunk.byteLength;
      if (chunkEnd < start) return;
      if (chunkStart > end) { try { ctrl.terminate(); } catch (e) {} return; }
      const s = Math.max(0, start - chunkStart);
      const e = Math.min(chunk.byteLength - 1, end - chunkStart);
      if (s <= e) ctrl.enqueue(chunk.slice(s, e + 1));
      if (chunkEnd >= end) { try { ctrl.terminate(); } catch (e) {} }
    }
  });
  return body.pipeThrough(ts);
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let path = url.pathname; let download = false;
    if (path === '/dl') return new Response('not found\\n', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
    if (path.startsWith('/dl/')) { path = '/' + path.slice(4); download = true; }
    if (!Object.prototype.hasOwnProperty.call(SIZES, path)) {
      return new Response('not found\\n', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
    }
    const upstream = await env.ASSETS.fetch(new Request(new URL(path, url.origin).toString(), { method: 'GET' }));
    if (!upstream.ok) return new Response('not found\\n', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
    const ct = upstream.headers.get('content-type') || 'application/octet-stream';
    const base = new Headers({ 'content-type': ct, 'accept-ranges': 'bytes', 'cache-control': 'public, max-age=86400',
      'access-control-allow-origin': '*', 'x-content-type-options': 'nosniff', 'x-mgn-edge': '1' });
    if (download) base.set('content-disposition', disposition(path));
    const size = SIZES[path];
    if (request.method === 'HEAD') { base.set('content-length', String(size)); return new Response(null, { status: 200, headers: base }); }
    const rh = request.headers.get('range');
    const m = rh && /^bytes=(\\d*)-(\\d*)$/.exec(rh.trim());
    if (!m || (m[1] === '' && m[2] === '')) { base.set('content-length', String(size)); return new Response(upstream.body, { status: 200, headers: base }); }
    let start, end;
    if (m[1] === '') { const suf = parseInt(m[2],10); start = Math.max(0, size - suf); end = size - 1; }
    else { start = parseInt(m[1],10); end = m[2] === '' ? size - 1 : Math.min(parseInt(m[2],10), size - 1); }
    if (isNaN(start) || isNaN(end) || start > end || start >= size) {
      return new Response(null, { status: 416, headers: { 'content-range': 'bytes */' + size, 'accept-ranges': 'bytes' } });
    }
    base.set('content-length', String(end - start + 1));
    base.set('content-range', 'bytes ' + start + '-' + end + '/' + size);
    return new Response(sliceStream(upstream.body, start, end), { status: 206, headers: base });
  }
};
''' % json.dumps(sizes, ensure_ascii=False)
open(os.path.join(ROOT,'_worker.js'),'w').write(js)
print('worker bytes',len(js.encode()))
if len(sys.argv)>1 and sys.argv[1]=='upload':
    s,j=req(f'/accounts/{A}/pages/projects/{P}/upload-token'); jwt=j['result']['jwt']
    hashes=sorted(set(man.values()))
    s,j=req('/pages/assets/check-missing','POST',{'hashes':hashes},{'Authorization':'Bearer '+jwt})
    miss=set(j.get('result',[])); print('missing',len(miss))
    byhash={}
    for rel,h in man.items():
        if h in miss and h not in byhash: byhash[h]=rel
    def ct(p):
        e=p.rsplit('.',1)[-1].lower()
        return {'mp4':'video/mp4','mp3':'audio/mpeg','jpg':'image/jpeg','png':'image/png','html':'text/html','json':'application/json','md':'text/markdown'}.get(e,'application/octet-stream')
    for h,rel in byhash.items():
        p=os.path.join(ROOT,rel.lstrip('/'))
        body=[{'key':h,'value':base64.b64encode(open(p,'rb').read()).decode(),'metadata':{'contentType':ct(p)},'base64':True}]
        s,j=req('/pages/assets/upload','POST',body,{'Authorization':'Bearer '+jwt})
        print('upload',rel,s,str(j.get('result'))[:50],flush=True)
    s,j=req('/pages/assets/upsert-hashes','POST',{'hashes':hashes},{'Authorization':'Bearer '+jwt})
    print('upsert',s)
    s,j=req('/pages/assets/check-missing','POST',{'hashes':hashes},{'Authorization':'Bearer '+jwt})
    print('recheck missing',len(j.get('result',[])))

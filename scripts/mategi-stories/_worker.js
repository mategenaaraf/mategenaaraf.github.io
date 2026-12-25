// mategi-stories: خدمة أصول الحكايات مع دعم Range، و/dl/<name> يقدّم نفس الملف بهيدر تحميل.
const SIZES = {"/robots.txt": 1248, "/stories/media/ep1-al-qeta-al-raheema.mp4": 10642372, "/stories/media/ep10-el-ra3i-el-kaddab.mp4": 14096098, "/stories/media/ep100-kelma-tayyeba.mp4": 5763091, "/stories/media/ep101-nahr-fel-bab.mp4": 5885660, "/stories/media/ep102-salla-ala-mehal.mp4": 6923288, "/stories/media/ep103-el-doa-howwa-el-ebada.mp4": 6776331, "/stories/media/ep104-ma-teglesh.mp4": 5969110, "/stories/media/ep105-sammi-allah.mp4": 6984005, "/stories/media/ep106-amanet-el-tager.mp4": 6410509, "/stories/media/ep107-kelma-abl-el-nom.mp4": 6656549, "/stories/media/ep108-el-kelma-elli-wagaat.mp4": 5615670, "/stories/media/ep109-atqal-haga-fel-mizan.mp4": 5336726, "/stories/media/ep11-la3allo-khair.mp4": 13012461, "/stories/media/ep110-shatla-soghayara.mp4": 9480853, "/stories/media/ep111-awwal-siyam.mp4": 6261461, "/stories/media/ep112-elm-bifdal.mp4": 8175178, "/stories/media/ep113-wodo-kammel.mp4": 5789689, "/stories/media/ep114-el-ziyara-el-metaakhara.mp4": 5313877, "/stories/media/ep115-mama-tabana.mp4": 5736538, "/stories/media/ep116-sahbi-elli-negah.mp4": 4451968, "/stories/media/ep117-garetna-el-kebira.mp4": 5637442, "/stories/media/ep118-abl-ma-tenam.mp4": 4427544, "/stories/media/ep119-ghosn-el-shok.mp4": 14534346, "/stories/media/ep12-el-deeb-wel-homar.mp4": 12515179, "/stories/media/ep120-el-qeta-el-atshana.mp4": 15739780, "/stories/media/ep121-el-shanta-el-teqila.mp4": 15821621, "/stories/media/ep122-dayf-el-beit.mp4": 13383214, "/stories/media/ep123-el-refq.mp4": 15960009, "/stories/media/ep124-khbat-wastanna.mp4": 13683036, "/stories/media/ep125-el-setr.mp4": 12611711, "/stories/media/ep126-nosra.mp4": 13973987, "/stories/media/ep127-shokran.mp4": 15947324, "/stories/media/ep128-el-alwan.mp4": 13681266, "/stories/media/ep129-el-rahma.mp4": 13548698, "/stories/media/ep13-ithar-fawq-el-khayal.mp4": 9939813, "/stories/media/ep130-el-sedq.mp4": 13893105, "/stories/media/ep131-kelma-teyba.mp4": 12830243, "/stories/media/ep132-el-amana.mp4": 17765287, "/stories/media/ep14-el-malek-wel-kalb.mp4": 12972992, "/stories/media/ep15-la-tansaw-el-foqara.mp4": 13564130, "/stories/media/ep16-amanet-el-zawga.mp4": 13197024, "/stories/media/ep17-el-ayyam-dowal.mp4": 13990683, "/stories/media/ep18-wala-yahiq-el-makr.mp4": 18057717, "/stories/media/ep19-kafel-el-yateem.mp4": 14945469, "/stories/media/ep2-al-laban-al-maghshoush.mp4": 11418334, "/stories/media/ep20-khayrohom-yebdaa-bel-salam.mp4": 10708045, "/stories/media/ep21-la-taghdab.mp4": 12734738, "/stories/media/ep22-shentet-mama-el-teqila.mp4": 11707018, "/stories/media/ep23-ammo-fathy-we-garn-el-rehan.mp4": 12184118, "/stories/media/ep24-sondooq-amm-ragab.mp4": 12721145, "/stories/media/ep25-kalmet-el-sobh.mp4": 12660236, "/stories/media/ep26-dayf-fi-leilet-sheta.mp4": 15334270, "/stories/media/ep27-id-ala-id.mp4": 11913932, "/stories/media/ep28-elli-qal-el-haqiqa.mp4": 9097229, "/stories/media/ep29-ziyarat-yom-el-gom3a.mp4": 11251835, "/stories/media/ep3-ser-al-arbaeen-dinar.mp4": 11203618, "/stories/media/ep30-shukran-ya-amm-saber.mp4": 10736033, "/stories/media/ep31-far3-el-shok.mp4": 11608115, "/stories/media/ep32-el-hita-elli-etkatab-aleiha.mp4": 9082582, "/stories/media/ep33-bel-raha-ya-hamza.mp4": 11296607, "/stories/media/ep34-match-kebir.mp4": 9541475, "/stories/media/ep35-el-kora-mesh-kol-haga.mp4": 7836603, "/stories/media/ep36-wa3d-yom-el-khamis.mp4": 10698509, "/stories/media/ep37-el-shanta-elli-nesetha.mp4": 11751812, "/stories/media/ep38-fatar-yom-el-gom3a.mp4": 12440811, "/stories/media/ep39-el-fasl-elli-rihto-wahsha.mp4": 11446292, "/stories/media/ep4-al-hisan-al-wafi.mp4": 12434752, "/stories/media/ep40-gardal-el-mayya.mp4": 11717801, "/stories/media/ep41-nos-sandawish.mp4": 8627202, "/stories/media/ep42-el-bab-el-mo2fal.mp4": 9354105, "/stories/media/ep43-el-qeta-elli-ala-el-sellem.mp4": 11324914, "/stories/media/ep44-taba2-fadi.mp4": 9548483, "/stories/media/ep45-el-kob-el-maksoor.mp4": 7616745, "/stories/media/ep46-el-kotob-el-te2ila.mp4": 7817761, "/stories/media/ep47-el-walad-el-gedid.mp4": 7969316, "/stories/media/ep48-el-dayf-elli-gah-bel-leil.mp4": 8479645, "/stories/media/ep49-kelma-abl-ma-yaghlat.mp4": 7589629, "/stories/media/ep5-al-iwad-men-allah.mp4": 17451423, "/stories/media/ep50-el-ghadab-elli-3adda.mp4": 8918791, "/stories/media/ep51-el-korsi-elli-fadi.mp4": 7736217, "/stories/media/ep52-el-ghosn-elli-fel-tari2.mp4": 10968794, "/stories/media/ep53-el-zogag-elli-etkasar.mp4": 8283427, "/stories/media/ep54-el-arabeya-el-fakha.mp4": 8718550, "/stories/media/ep55-elli-kan-fa-idi.mp4": 7685729, "/stories/media/ep56-lamma-sakto-kollohom.mp4": 8097118, "/stories/media/ep57-elli-fat-men-el-wa2t.mp4": 7298579, "/stories/media/ep58-el-khamsa-genih.mp4": 7579436, "/stories/media/ep59-khabz-we-gibn.mp4": 7905895, "/stories/media/ep6-goha-wel-homar.mp4": 12861381, "/stories/media/ep60-el-shanta-elli-etfatahat.mp4": 7673267, "/stories/media/ep61-el-kalam-elli-fel-fesha.mp4": 7805992, "/stories/media/ep62-ana-elli-kasarto.mp4": 7227830, "/stories/media/ep63-elli-3eref-esm-koll-wahed.mp4": 7543107, "/stories/media/ep64-mobayl-ebn-khalti.mp4": 7424413, "/stories/media/ep65-el-dor-fel-taboor.mp4": 6685541, "/stories/media/ep66-karar-el-fasl.mp4": 6724641, "/stories/media/ep67-el-flous-elli-fedlat.mp4": 7334016, "/stories/media/ep68-ziyara-fel-mostashfa.mp4": 5204605, "/stories/media/ep69-el-salam-abl-el-kalam.mp4": 6517713, "/stories/media/ep7-fostan-al-eid.mp4": 12294922, "/stories/media/ep70-garo-el-gedid.mp4": 5900684, "/stories/media/ep71-el-ged-elli-waaf.mp4": 6929669, "/stories/media/ep72-elli-eref-el-tariq.mp4": 7165919, "/stories/media/ep73-sura-soghayara.mp4": 6107289, "/stories/media/ep74-khamas-daqayeq.mp4": 6609634, "/stories/media/ep75-elli-ma-shareksh.mp4": 5965062, "/stories/media/ep76-el-zahma.mp4": 7740534, "/stories/media/ep77-elli-fereh-la-khooh.mp4": 5720736, "/stories/media/ep78-lesanak-w-eidak.mp4": 6753277, "/stories/media/ep79-el-tariq-elli-bewassal.mp4": 5809666, "/stories/media/ep8-mazraa-wa-mangam.mp4": 13463855, "/stories/media/ep80-ebtesamet-el-sobh.mp4": 6539945, "/stories/media/ep81-el-shagara-elli-shalet-gherha.mp4": 7406487, "/stories/media/ep82-elli-sameh.mp4": 6877330, "/stories/media/ep83-haget-sahbo.mp4": 5009140, "/stories/media/ep84-elli-ando-ahsan.mp4": 6238438, "/stories/media/ep85-el-ghalta-marra-wahda.mp4": 5464170, "/stories/media/ep86-el-walad-elli-assab.mp4": 5124837, "/stories/media/ep87-el-sehha-wel-faragh.mp4": 5833797, "/stories/media/ep88-men-amal-eedo.mp4": 5614164, "/stories/media/ep89-elli-gowwa-albo.mp4": 6401922, "/stories/media/ep9-faras-el-nehr.mp4": 14702313, "/stories/media/ep90-ommi-el-awwal.mp4": 5773553, "/stories/media/ep91-noss-el-iman.mp4": 5954020, "/stories/media/ep92-selat-el-rahim.mp4": 6446208, "/stories/media/ep93-el-kheir-kollo.mp4": 6665388, "/stories/media/ep94-ashar-marrat.mp4": 5961659, "/stories/media/ep95-el-haya-mesh-eib.mp4": 6715546, "/stories/media/ep96-bel-roofq.mp4": 6375516, "/stories/media/ep97-elli-beirham.mp4": 7012552, "/stories/media/ep98-bel-adl.mp4": 6274752, "/stories/media/ep99-astaghfirullah.mp4": 7443941};
const PREFIX = '/stories/media/';
function disposition(name) {
  const ascii = name.replace(/[^\x20-\x7e]/g, '_').replace(/["\\]/g, '');
  return 'attachment; filename="' + ascii + '"; filename*=UTF-8\'\'' + encodeURIComponent(name);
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
    let path = url.pathname; let download = false; let dlName = '';
    if (path.startsWith('/dl/')) { dlName = decodeURIComponent(path.slice(4)); path = PREFIX + dlName; download = true; }
    if (!Object.prototype.hasOwnProperty.call(SIZES, path)) {
      return new Response('', { status: 404, headers: { 'cache-control': 'public, max-age=86400' } });
    }
    const upstream = await env.ASSETS.fetch(new Request(new URL(path, url.origin).toString(), { method: 'GET' }));
    if (!upstream.ok) return new Response('', { status: 404, headers: { 'cache-control': 'public, max-age=86400' } });
    const ct = upstream.headers.get('content-type') || 'application/octet-stream';
    const base = new Headers({ 'content-type': ct, 'accept-ranges': 'bytes', 'cache-control': 'public, max-age=86400',
      'access-control-allow-origin': '*', 'x-content-type-options': 'nosniff', 'x-stories-edge': '1' });
    if (download) base.set('content-disposition', disposition(dlName || path.split('/').pop()));
    const size = SIZES[path];
    if (request.method === 'HEAD') { base.set('content-length', String(size)); return new Response(null, { status: 200, headers: base }); }
    const rh = request.headers.get('range');
    const m = rh && /^bytes=(\d*)-(\d*)$/.exec(rh.trim());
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

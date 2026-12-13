const assert = require("assert");
const JC = require("../azhari-saghir/journey-core.js");
const CATALOG = require("../azhari-saghir/journey-catalog.js");
const shuf = a => a.slice().reverse();
// adapter: classic bank {q,c,w}
const q = JC.adaptQuestion({q:"٢+٢؟",c:"٤",w:["٣","٥","٦"],n:"٢+٢=٤. (ص 3-4)",p:"3-4"},
  {subject:"الرياضيات",unit:"مراجعة ديسمبر"}, shuf);
assert.strictEqual(q.opts[q.ans], "٤");
assert.strictEqual(q.opts.length, 4);
assert.strictEqual(q.expl, "٢+٢=٤.");
assert.strictEqual(q.book.pg, "3-4");
assert.strictEqual(JC.adaptQuestion({q:"x"}, {}, shuf), null);
// adapter: prep/secondary page question {t,c,w} keeps level title
const qp = JC.adaptQuestion({t:"ما الفاعل؟",c:"المسند إليه",w:["المنصوب","المجرور","المجزوم"],n:"شرح ابن عقيل.",p:"6",levelTitle:"باب الفاعل"},
  {subject:"النحو",unit:"الترم الأول"}, shuf);
assert.strictEqual(qp.opts[qp.ans], "المسند إليه");
assert.strictEqual(qp.book.unit, "باب الفاعل");
// adapter: january question {t,o,a}
const qj = JC.adaptQuestion({t:"يناير؟",o:["أ","ب","ج","د"],a:2,n:"شرح",p:""}, {subject:"النحو",unit:"مراجعة يناير"}, shuf);
assert.strictEqual(qj.opts[qj.ans], "ج");
// stars / progress (total falls back to rec.total for catalog entries with n=0)
assert.deepStrictEqual([95,80,55,20].map(JC.starsOfPct), [3,2,1,0]);
const pr = JC.bankProgress({seen:{0:1,1:1},stars:2,best:8,played:3,exam:{best:17,n:20}}, 10);
assert.strictEqual(pr.pct, 20); assert.strictEqual(pr.examBest, 85);
assert.strictEqual(JC.bankProgress({seen:{0:1},total:4}, 0).pct, 25);
// no-repeat pick + new cycle keeps stars
const levels = Array.from({length:12},(_,i)=>i);
const rec = {seen:{},stars:3};
let picked = JC.pickUnseen(levels, rec, 10, shuf);
picked.forEach(i=>rec.seen[i]=1);
let next = JC.pickUnseen(levels, rec, 10, shuf);
assert.strictEqual(new Set(next).size, 10);
assert.strictEqual(rec.stars, 3);
// stage switching: primary / prep / secondary (+ grade aliases)
assert.strictEqual(JC.stageOf("4"), "primary");
assert.strictEqual(JC.stageOf("grade6"), "primary");
assert.strictEqual(JC.stageOf("prep1"), "prep");
assert.strictEqual(JC.stageOf("prep3"), "prep");
assert.strictEqual(JC.stageOf("sec1"), "secondary");
assert.strictEqual(JC.stageOf("sec3"), "secondary");
assert.ok(JC.gradeLabel("sec1").includes("بكالوريا"));
assert.ok(JC.gradeLabel("prep2").includes("الإعدادي"));
// character variants: distinct, inline SVG only, age-appropriate labels
const chars = ["primary","prep","secondary"].map(s => JC.characterSVG(s));
assert.strictEqual(new Set(chars).size, 3);
chars.forEach(svg => {
  assert.ok(svg.startsWith("<svg"));
  assert.ok(!/https?:|<img|url\(/.test(svg), "no external images");
});
assert.ok(chars[0].includes("jc-primary") && chars[0].includes("طفل صغير"));
assert.ok(chars[1].includes("jc-prep") && chars[1].includes("إعدادي"));
assert.ok(chars[2].includes("jc-secondary") && chars[2].includes("عمامة الأزهر"));
assert.strictEqual(JC.characterSVG("prep2"), chars[1]); // grade -> stage
assert.strictEqual(JC.characterSVG("sec1"), chars[2]);
// page extraction: const DATA JSON parsed as text, questions flattened with levels
const page = '<html><script>const DATA = {"levels":[' +
  '{"id":"a","title":"باب {أول} \\"مقتبس\\"","q":[{"t":"س١؟","c":"ص","w":["خ١","خ٢","خ٣"],"n":"شرح","p":"5"}]},' +
  '{"id":"b","title":"باب ثانٍ","q":[{"t":"س٢؟","c":"ص٢","w":["خ"],"n":"","p":""}]}' +
  '],"cards":[],"total":2}; const AR=[];</script></html>';
const flat = JC.extractPageQuestions(page);
assert.strictEqual(flat.length, 2);
assert.strictEqual(flat[0].levelIndex, 0); assert.strictEqual(flat[1].levelIndex, 1);
assert.strictEqual(flat[0].q, "س١؟"); assert.ok(flat[0].levelTitle.includes("باب"));
assert.deepStrictEqual(JC.extractPageQuestions("<html>no data</html>"), []);
// january flatten
const jan = JC.flattenJanuary({questions:[{t:"أ؟",o:["١","٢"],a:1,n:"ن",p:"",lvlShort:"وحدة"}]});
assert.strictEqual(jan.length, 1); assert.strictEqual(jan[0].c, "٢");
assert.deepStrictEqual(jan[0].w, ["١"]); assert.strictEqual(jan[0].janIndex, 0);
// catalog integrity: prep 1-3, sec 1-3 (baccalaureate), january 41, unique ids, lazy srcs
const ids = CATALOG.map(m => m.id);
assert.strictEqual(new Set(ids).size, ids.length);
const byGrade = g => CATALOG.filter(m => m.grade === g);
assert.strictEqual(byGrade("prep1").length, 9);
assert.strictEqual(byGrade("prep2").length, 4);
assert.strictEqual(byGrade("prep3").length, 4);
assert.strictEqual(byGrade("sec1").length, 17);
assert.ok(byGrade("sec1").every(m => m.unit.includes("بكالوريا")));
assert.ok(byGrade("sec2").length >= 4 && byGrade("sec3").length >= 4);
assert.strictEqual(CATALOG.filter(m => m.kind === "january").length, 41);
CATALOG.forEach(m => {
  assert.ok(m.src && m.src.startsWith("../"), m.id);
  if (m.kind === "page") assert.ok(m.legacyPath && m.src.endsWith("index.html"), m.id);
  if (m.kind === "january") assert.ok(m.janKey && m.src.includes("banks/january/"), m.id);
});
// migration mig1: reads old keys, adds xp once, never deletes
const store = {"mb-ministry-sci-g4-oct":JSON.stringify({stars:12,best:9}),
  "mbj:v1":JSON.stringify({score:40}), "mbx-exam-v1":"not-json", "az4":"{}"};
const storage = {length:Object.keys(store).length,
  key:i=>Object.keys(store)[i], getItem:k=>store[k]};
const S = {xp:5};
const r1 = JC.migrateLegacy(storage, S);
assert.strictEqual(r1.migrated, true); assert.strictEqual(r1.keys, 3);
assert.strictEqual(S.xp, 5 + 12 + 40);
assert.strictEqual(Object.keys(store).length, 4); // nothing deleted
const r2 = JC.migrateLegacy(storage, S);
assert.strictEqual(r2.migrated, false); assert.strictEqual(S.xp, 57);
// migration mig2: per-bank progress (mbjp hashes, january answers + result), no reset
const prepArabic = CATALOG.filter(m => m.id === "prep1-arabic-term1-azhar")[0];
const janMath = CATALOG.filter(m => m.janKey === "g4-math-term1")[0];
const qs = [{q:"سؤال قديم؟",levelIndex:0},{q:"سؤال جديد؟",levelIndex:0}];
const store2 = {};
store2["mbjp:v1:" + prepArabic.legacyPath] = JSON.stringify({n:270,h:[JC.legacyHash("سؤال قديم؟",0)],l:0,i:1});
store2["mbj:v1:g4-math-term1"] = JSON.stringify({v:1,n:50,a:[1,null,0]});
store2["mbj:res:g4-math-term1"] = JSON.stringify({score:45,n:50,pct:90,ts:123});
store2["mbStage"] = "e"; // untouched non-progress key
const storage2 = {length:Object.keys(store2).length,
  key:i=>Object.keys(store2)[i], getItem:k=>store2[k]};
const S2 = {xp:0,bp:{},mig1:{at:1,keys:0,xp:0}}; // existing phase-1 user: xp not re-added
const rm = JC.migrateLegacy(storage2, S2, CATALOG);
assert.strictEqual(rm.banks, 3); assert.strictEqual(S2.xp, 0);
assert.strictEqual(Object.keys(store2).length, 4); // nothing deleted
const marked = JC.applyLegacySeen(S2.bp[prepArabic.id], qs);
assert.strictEqual(marked, 1);
assert.ok(S2.bp[prepArabic.id].seen[0] && !S2.bp[prepArabic.id].seen[1]);
const janQs = JC.flattenJanuary({questions:[{t:"أ",o:["١","٢"],a:0},{t:"ب",o:["١","٢"],a:0},{t:"ج",o:["١","٢"],a:0}]});
assert.strictEqual(JC.applyLegacySeen(S2.bp[janMath.id], janQs), 2);
assert.ok(S2.bp[janMath.id].seen[0] && S2.bp[janMath.id].seen[2] && !S2.bp[janMath.id].seen[1]);
assert.strictEqual(S2.bp[janMath.id].exam.best, 45);
assert.strictEqual(S2.bp[janMath.id].stars, 3);
// mig2 runs once only
assert.strictEqual(JC.migrateLegacy(storage2, S2, CATALOG).migrated, false);
console.log("journey-core tests: all passed");

const assert = require("assert");
const JC = require("../azhari-saghir/journey-core.js");
const shuf = a => a.slice().reverse();
// adapter
const q = JC.adaptQuestion({q:"٢+٢؟",c:"٤",w:["٣","٥","٦"],n:"٢+٢=٤. (ص 3-4)",p:"3-4"},
  {subject:"الرياضيات",unit:"مراجعة ديسمبر"}, shuf);
assert.strictEqual(q.opts[q.ans], "٤");
assert.strictEqual(q.opts.length, 4);
assert.strictEqual(q.expl, "٢+٢=٤.");
assert.strictEqual(q.book.pg, "3-4");
assert.strictEqual(JC.adaptQuestion({q:"x"}, {}, shuf), null);
// stars / progress
assert.deepStrictEqual([95,80,55,20].map(JC.starsOfPct), [3,2,1,0]);
const pr = JC.bankProgress({seen:{0:1,1:1},stars:2,best:8,played:3,exam:{best:17,n:20}}, 10);
assert.strictEqual(pr.pct, 20); assert.strictEqual(pr.examBest, 85);
// no-repeat pick + new cycle keeps stars
const levels = Array.from({length:12},(_,i)=>i);
const rec = {seen:{},stars:3};
let picked = JC.pickUnseen(levels, rec, 10, shuf);
picked.forEach(i=>rec.seen[i]=1);
let next = JC.pickUnseen(levels, rec, 10, shuf);
assert.strictEqual(new Set(next).size, 10);
assert.strictEqual(rec.stars, 3);
// migration: reads old keys, adds xp once, never deletes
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
console.log("journey-core tests: all passed");

/* ماتيجي نعرف — تدوير أسئلة الألعاب
   القاعدة المتفق عليها: غير المرئي أولًا، استبعاد جولة/دخول السابق،
   تنويع الفئات والمستويات داخل الجولة، وعدم التكرار داخل الجولة. */
(function(global){
"use strict";
function shuffle(a){a=(a||[]).slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function load(key){try{var s=JSON.parse(localStorage.getItem(key)||'null');return s&&typeof s==='object'?s:{};}catch(e){return {};}}
function save(key,s){try{localStorage.setItem(key,JSON.stringify(s));}catch(e){}}
function diverse(list,n,groupFn){
  if(!groupFn)return shuffle(list).slice(0,n);
  var groups={},order=[];
  shuffle(list).forEach(function(x){var g=String(groupFn(x)||'عام');if(!groups[g]){groups[g]=[];order.push(g);}groups[g].push(x);});
  order=shuffle(order);var out=[],again=true;
  while(out.length<n&&again){again=false;for(var i=0;i<order.length&&out.length<n;i++){var g=groups[order[i]];if(g.length){out.push(g.shift());again=true;}}}
  return out;
}
/* pick(pool,n,{key,id,group}) -> {items,seen,last}
   - seen: كل ما ظهر من قبل (يُفضَّل غيره)
   - last: جولة الدخول السابق (يُستبعد تمامًا ما دام البديل يكفي) */
function pick(pool,n,opts){
  opts=opts||{};var id=opts.id||function(x){return x&&x.q||x&&x.name||x&&x.text||String(x);};
  var st=opts.key?load(opts.key):{};
  var seen={},last={};
  (st.seen||[]).forEach(function(x){seen[x]=1;});
  (st.last||[]).forEach(function(x){last[x]=1;});
  var uniq=[],have={};
  (pool||[]).forEach(function(x){var k=id(x);if(k!=null&&!have[k]){have[k]=1;uniq.push(x);}});
  var fresh=uniq.filter(function(x){return !seen[id(x)]&&!last[id(x)];});
  var old=uniq.filter(function(x){return seen[id(x)]&&!last[id(x)];});
  var prev=uniq.filter(function(x){return last[id(x)];});
  var out=diverse(fresh,n,opts.group);
  if(out.length<n)out=out.concat(diverse(old,n-out.length,opts.group));
  if(out.length<n)out=out.concat(diverse(prev,n-out.length,opts.group));
  out=out.slice(0,n);
  if(opts.key){
    var merged={};(st.seen||[]).forEach(function(x){merged[x]=1;});
    out.forEach(function(x){merged[id(x)]=1;});
    /* عند استنفاد البنك نبدأ دورة جديدة لكن نحتفظ بآخر جولة مستبعدة */
    if(Object.keys(merged).length>=uniq.length){merged={};out.forEach(function(x){merged[id(x)]=1;});}
    st.seen=Object.keys(merged).slice(-Math.max(uniq.length,50));
    st.last=out.map(id);save(opts.key,st);
  }
  return out;
}
function mark(key,ids){
  if(!key||!ids||!ids.length)return;var st=load(key),m={};
  (st.seen||[]).forEach(function(x){m[x]=1;});ids.forEach(function(x){m[x]=1;});
  st.seen=Object.keys(m);st.last=ids.slice();save(key,st);
}
global.MGNRotation={shuffle:shuffle,pick:pick,mark:mark,load:load,save:save};
})(window);

/* ماتيجي نعرف v7 — ثيمات (زمردي/عاجي/ليلي برونزي) + هيرو محطات + تنقل سريع */
(function(){
var KEY='mgn-theme-v7';
function cur(){try{var t=localStorage.getItem(KEY);return (t==='ivory'||t==='bronze')?t:'emerald'}catch(e){return 'emerald'}}
function apply(t){document.documentElement.setAttribute('data-mgn-theme',t);try{localStorage.setItem(KEY,t)}catch(e){}}
apply(cur());
if(!document.querySelector('link[href*="v7.css"]')){var l=document.createElement('link');l.rel='stylesheet';l.href='/site/v7.css?v=8';document.head.appendChild(l)}
/* تحميل مسبق عند اللمس لتنقل لحظي */
var pref={};
document.addEventListener('pointerdown',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;try{var u=new URL(a.href,location.href);if(u.origin!==location.origin||pref[u.pathname])return;pref[u.pathname]=1;var r=document.createElement('link');r.rel='prefetch';r.href=u.pathname;document.head.appendChild(r)}catch(_){}},{passive:true});
var THEMES=[
 {k:'emerald',n:'زمردي',d:'هوية ماتيجي نعرف: أخضر زمردي ودهبي على كريمي',dots:['#0d5c44','#d99a26','#f7ead0','#0a3d2f'],style:'background:linear-gradient(150deg,#145c44,#0a3d2f);color:#fff8e7'},
 {k:'ivory',n:'عاجي',d:'ضوء عاجي وخضرة زيتون ولمسة نحاسية',dots:['#5c6e3c','#b87333','#fbf7ec','#33402a'],style:'background:linear-gradient(150deg,#fbf7ec,#eee3c8);color:#33402a'},
 {k:'bronze',n:'ليلي برونزي',d:'فخامة ليلية داكنة بلمسات البرونز والعنبر',dots:['#131a2e','#c98a3d','#e8a84c','#f3e9d2'],style:'background:linear-gradient(150deg,#1b2440,#0c1120);color:#f3e9d2'}];
function picker(){
 var ov=document.createElement('div');ov.className='v7-pick';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','اختر مظهر الموقع');
 function render(){var c=cur();ov.innerHTML='<div class="v7-sheet"><h2>اختر مظهر الموقع</h2><div class="sub">٣ ثيمات، اختيارك يتحفظ على جهازك ويتطبق فورًا على كل الصفحات</div>'+
  THEMES.map(function(t){return '<button type="button" class="v7-tcard" data-k="'+t.k+'" style="'+t.style+'">'+(c===t.k?'<span class="v7-check">✓</span>':'')+'<h3>ثيم '+t.n+'</h3><p>'+t.d+'</p><span class="v7-dots">'+t.dots.map(function(d){return '<i style="background:'+d+'"></i>'}).join('')+'</span><div class="v7-apply">'+(c===t.k?'المظهر النشط حاليًا':'اضغط لتطبيق هذا المظهر')+'</div></button>'}).join('')+
  '<button type="button" class="v7-apply" data-close="1" style="width:100%;background:none;color:inherit">إغلاق</button></div>';
  ov.querySelectorAll('.v7-tcard').forEach(function(b){b.addEventListener('click',function(){apply(b.getAttribute('data-k'));render()})});
  ov.querySelector('[data-close]').addEventListener('click',function(){ov.classList.remove('open')});}
 render();document.addEventListener('keydown',function(e){if(e.key==='Escape')ov.classList.remove('open')});ov.addEventListener('click',function(e){if(e.target===ov)ov.classList.remove('open')});
 document.body.appendChild(ov);return ov;
}
function loadImg(keys,cb){window.MGN_V7_IMG=window.MGN_V7_IMG||{};var left=keys.filter(function(k){return !window.MGN_V7_IMG[k]});if(!left.length)return cb(window.MGN_V7_IMG);var done=0;left.forEach(function(k){var s=document.createElement('script');s.src='/site/v7-img-'+k+'.js?v=124';s.async=true;s.onload=s.onerror=function(){if(++done===left.length)cb(window.MGN_V7_IMG)};document.head.appendChild(s)})}
function streak(){
 try{var k='mgn-streak-v1',today=new Date();today.setHours(0,0,0,0);
 var s=JSON.parse(localStorage.getItem(k)||'{"d":0,"n":0}');var day=today.getTime(),diff=Math.round((day-s.d)/864e5);
 if(diff===1)s.n+=1;else if(diff!==0)s.n=1;s.d=day;localStorage.setItem(k,JSON.stringify(s));return s.n}catch(e){return 1}
}
function home(){
 if(!/^\/(site\/?(index\.html)?)?$/.test(location.pathname))return;
 if(document.querySelector('.v7-stations'))return;
 var main=document.querySelector('main');if(!main)return;
 /* هيكل المحطات والبينتو يُدرج فورًا بأبعاده المحجوزة (min-height/صفوف ثابتة)
    فلا تقفز فوق البحث بعد تحميل الصور؛ والصور نفسها كسولة عند الاقتراب. */
 var start=function(){
  /* محطات النهارده بمواعيد القاهرة الفعلية، وتحترم تجربة التخفيف
     ٣١ ديسمبر ٢٠٢٦ – ٦ يناير ٢٠٢٧: كلمة/غلطة متوقفتان فلا تُعلنان،
     والمحطات هي آية ٧ص، كنز ١٢ظ، مساء واحد (فتوى ٧م/حديث ٨م بالتناوب،
     وصيام ٦ يناير ٧م)، سؤال وجواب ٩م، حكاية ١٠م، والأسبوعي في موعده
     (الخميس ٣١ ديسمبر صلاة على النبي ٥:٣٠م، الجمعة ١ يناير فضل الجمعة ٨ص).
     بعد التجربة يرجع الجدول الكامل، وسؤال وجواب حتى ٨ يناير فقط (أسبوعه الثاني). */
  var cp={date:'',wd:6,h:12};
  try{var parts=new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
   var m={};parts.forEach(function(x){m[x.type]=x.value});
   cp={date:m.year+'-'+m.month+'-'+m.day,wd:{Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[m.weekday],h:(+m.hour%24)+(+m.minute)/60};
  }catch(e){var d0=new Date();cp={date:d0.getFullYear()+'-'+('0'+(d0.getMonth()+1)).slice(-2)+'-'+('0'+d0.getDate()).slice(-2),wd:d0.getDay(),h:d0.getHours()+d0.getMinutes()/60}}
  var EP='cards/episodes.html';
  var AYAH=[7,'٧ ص','آية اليوم','آية اليوم',EP],KANZ=[12,'١٢ ظ','كنز','كنز — أداة مجانية','kanz-clips.html'],
      FATWA=[19,'٧ م','فتوى اليوم','فتوى اليوم',EP],HADITH=[20,'٨ م','حديث اليوم','حديث اليوم',EP],
      FAST=[19,'٧ م','صيام','صيام الاثنين والخميس','episodes/fasting.html'],
      SUAL=[21,'٩ م','سؤال وجواب','سؤال وجواب في دقيقة','sual-jawab.html'],
      HIKAYA=[22,'١٠ م','حكاية','حكاية كل يوم','hikaya-kol-yom.html'],
      SALAT=[17.5,'٥:٣٠ م','صلاة على النبي','فضل الصلاة على النبي','episodes/salat.html'],
      FRIDAY=[8,'٨ ص','فضل الجمعة','فضل يوم الجمعة','episodes/friday-virtue.html'];
  var stops;
  if(cp.date>='2026-12-31'&&cp.date<='2027-01-06'){
   var eve={'2026-12-31':FATWA,'2027-01-01':HADITH,'2027-01-02':FATWA,'2027-01-03':HADITH,'2027-01-04':FATWA,'2027-01-05':HADITH,'2027-01-06':FAST}[cp.date];
   stops=[AYAH,KANZ,eve,SUAL,HIKAYA];
   if(cp.date==='2026-12-31')stops.splice(2,0,SALAT);
   if(cp.date==='2027-01-01')stops.splice(1,0,FRIDAY);
  }else{
   stops=[AYAH,[9,'٩ ص','كلمة','كلمة من القرآن',EP],KANZ,[16,'٤ ع','غلطة','غلطة بنعملها',EP],
          (cp.wd===0||cp.wd===3)?FAST:FATWA,HADITH];
   if(cp.wd===4)stops.splice(4,0,SALAT);
   if(cp.wd===5)stops.splice(1,0,FRIDAY);
   if(cp.date<='2027-01-08')stops.push(SUAL);
  }
  var next=stops.find(function(x){return cp.h<x[0]})||stops[0];
  var sec=document.createElement('section');sec.className='v7-stations';sec.setAttribute('aria-label','محطات النهارده');
  sec.innerHTML='<img class="bg" decoding="async" alt="" width="720" height="342" data-img="mosque"><div class="shade"></div>'+
   '<div class="v7-streak">🔥 '+streak()+' أيام متابعة</div>'+
   '<div class="v7-next">المحطة الجاية: '+next[2]+' '+next[1]+'</div>'+
   '<div class="in"><h2>محطات النهارده</h2><p>ابدأ يومك بالنور واختمه بالنور</p><div class="v7-stops">'+
   stops.map(function(x){return '<a class="v7-stop'+(x===next?' now':'')+'" href="'+x[4]+'" aria-label="'+x[3]+' — '+x[1]+'"><b>'+x[1]+'</b>'+x[2]+'</a>'}).join('')+'</div></div>';
  var tasbih=document.getElementById('mgnTasbihCard'),slot=document.getElementById('v7StationsSlot');
  if(slot&&slot.parentNode)slot.parentNode.replaceChild(sec,slot);
  else if(tasbih&&tasbih.parentNode===main)main.insertBefore(sec,tasbih.nextSibling);else main.insertBefore(sec,main.firstChild);
  var bento=document.createElement('div');bento.className='v7-bento';
  function bc(img,cls,href,t,sub){var D={lantern:[416,520],kaaba:[558,418],mushaf:[416,520],mosque:[720,342]}[img]||[720,342];return '<a class="v7-bc '+cls+'" href="'+href+'"><img loading="lazy" decoding="async" alt="" width="'+D[0]+'" height="'+D[1]+'" data-img="'+img+'"><span class="v7-lab"><b>'+t+'</b><small>'+sub+'</small></span></a>'}
  var C=window.MGN_COUNTS||{},arN=function(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})};
  bento.innerHTML=bc('lantern','tall','cards/episodes.html','الحلقات',arN(C.episodes||244)+' حلقة بمصادرها')+
   bc('kaaba','wide','cards/quran.html','القرآن والحديث','آية وكلمة وحديث كل يوم')+
   bc('mushaf','rnd','cards/tools.html','الأدوات',arN(C.tools||41)+' أداة مجانية')+
   bc('mosque','rnd','cards/games.html','الألعاب','ألعاب للعائلة');
  var tiles=document.querySelector('.tiles'),bslot=document.getElementById('v7BentoSlot');
  if(bslot&&bslot.parentNode)bslot.parentNode.replaceChild(bento,bslot);
  else if(tiles&&tiles.parentNode)tiles.parentNode.insertBefore(bento,tiles);
  var fill=function(){loadImg(['mosque','lantern','kaaba','mushaf'],function(I){
   document.querySelectorAll('.v7-stations img[data-img],.v7-bento img[data-img]').forEach(function(im){
    var u=I[im.getAttribute('data-img')];if(u)im.src=u;});});};
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){
   if(es.some(function(e){return e.isIntersecting})){io.disconnect();fill()}},
   {rootMargin:'600px'});io.observe(sec);io.observe(bento)}else fill();
 };
 start();
}
function prayer(){
 var pr=document.querySelector('.prayer'),ims=/imsakiya/.test(location.pathname);
 if(!pr&&!ims)return;
 loadImg(['mosque'],function(I){if(!I.mosque)return;
  if(pr&&!pr.querySelector('.v7-pbg')){pr.classList.add('has-bg');
   pr.insertAdjacentHTML('afterbegin','<img class="v7-pbg" alt="" width="720" height="342" src="'+I.mosque+'"><div class="v7-pshade"></div>');}
  if(ims&&!document.querySelector('.v7-prayer-hero')){
   var hd=document.querySelector('header');if(!hd)return;
   var d=document.createElement('section');d.className='v7-prayer-hero';d.setAttribute('aria-label','مواقيت الصلاة');
   d.innerHTML='<img alt="" width="720" height="342" src="'+I.mosque+'"><div class="shade"></div><div class="in"><h2>مواقيت الصلاة</h2><p>الفجر والمغرب والعشاء لكل يوم · القاهرة والجيزة</p></div>';
   hd.parentNode.insertBefore(d,hd.nextSibling);}
 });
}

function section(){
 var path=location.pathname;
 var map=[[/tools|tool\//,'tools'],[/episode/,'episodes'],[/stories|story|hikaya/,'stories'],[/study|school|azhar|madrasa|dhakir/,'study'],[/games|game/,'games'],[/quran|adhkar|mushaf|hadith/,'mushaf'],[/imsakiya|prayer|salah/,'mosque']];
 var key=null;for(var i=0;i<map.length;i++){if(map[i][0].test(path)){key=map[i][1];break}}
 var secName=key==='mosque'?'prayer':key==='mushaf'?'quran':(key||'other');document.body.setAttribute('data-sec',secName);
 if(!key)return;
 loadImg([key],function(I){var img=I[key];if(!img)return;
  document.body.classList.add('v8-img');
  document.body.style.setProperty('--v8-img','url("'+img+'")');
  var hd=document.querySelector('.chead');
  if(hd&&!hd.querySelector('.v8-hbg')){hd.classList.add('v8-hero');
   var D={tools:[720,342],episodes:[720,342],stories:[720,342],study:[720,342],games:[720,342],mushaf:[416,520],mosque:[720,342]}[key]||[720,342];hd.insertAdjacentHTML('afterbegin','<img class="v8-hbg" alt="" loading="eager" width="'+D[0]+'" height="'+D[1]+'" src="'+img+'"><div class="v8-hshade"></div>');}
 });
}
function mount(){
 var ov=picker();
 var b=document.createElement('button');b.id='v7ThemeBtn';b.type='button';b.textContent='◐';
 b.setAttribute('aria-label','اختر مظهر الموقع');b.title='اختر مظهر الموقع';
 b.addEventListener('click',function(){ov.classList.add('open')});
 var hero=document.querySelector('.hero .brand'),chead=document.querySelector('.chead');
 if(hero){b.style.cssText='position:absolute;top:-42px;left:132px';hero.appendChild(b)}
 else if(chead){b.style.cssText='position:absolute;top:12px;left:144px';chead.appendChild(b)}
 else{b.style.cssText='position:fixed;bottom:calc(96px + env(safe-area-inset-bottom,0px));inset-inline-end:14px;z-index:99991;width:44px;height:44px';document.body.appendChild(b)}
 home();prayer();section();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();

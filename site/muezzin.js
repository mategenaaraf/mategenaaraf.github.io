/* ماتيجي نعرف — المؤذن مع مواقيت الصلاة، بخلفية حية تتناوب بين المسجد الحرام والمسجد النبوي والمسجد الأقصى.
   الأصوات كلها من مصادر مرخّصة بوضوح (روابط المصدر والترخيص داخل البطاقة).
   لا نضيف تسجيلات مشهورة تاريخيًا (مصر/السعودية) إلا بإذن أو ترخيص واضح.
   التنبيه والصوت يعملان أثناء فتح الموقع/التطبيق؛ المتصفح قد يمنع الصوت
   التلقائي قبل أول لمسة من المستخدم في الجلسة. */
(function(){
'use strict';
var VOICES=[
 {id:'cairo-omar',label:'القاهرة — مسجد عمر مكرم',src:'https://api.repository.cam.ac.uk/server/api/core/bitstreams/e71f4998-5000-477a-9ae5-a19bc951db09/content',credit:'الشيخ أحمد — Voices and Faces of the Adhan: Cairo Collection, University of Cambridge',source:'https://www.repository.cam.ac.uk/items/2fbf4253-d3c7-47ae-a7a6-d904f6ec0159',license:'CC BY-NC-ND 3.0',licenseUrl:'https://creativecommons.org/licenses/by-nc-nd/3.0/'},
 {id:'cairo-sultan',label:'القاهرة — السلطان حسن',src:'https://api.repository.cam.ac.uk/server/api/core/bitstreams/01d10371-ced2-4f95-be08-17b22dbb3cb5/content',credit:'الشيخ سعيد — Voices and Faces of the Adhan: Cairo Collection, University of Cambridge',source:'https://www.repository.cam.ac.uk/items/73daed49-989e-40c0-92be-9b2602c25532',license:'CC BY-NC-ND 3.0',licenseUrl:'https://creativecommons.org/licenses/by-nc-nd/3.0/'},
 {id:'cairo-fajr',label:'فجر القاهرة — المحمودية',src:'https://api.repository.cam.ac.uk/server/api/core/bitstreams/89e27493-5010-4d23-a754-d60b4584b016/content',credit:'الشيخ حامد، أذان الفجر — Voices and Faces of the Adhan: Cairo Collection, University of Cambridge',source:'https://www.repository.cam.ac.uk/items/2d759342-ebf9-41d7-b1b2-313efeff8fa9',license:'CC BY-NC-ND 3.0',licenseUrl:'https://creativecommons.org/licenses/by-nc-nd/3.0/',fajr:true},
 {id:'makkah',label:'مكة — المسجد الحرام',src:'https://upload.wikimedia.org/wikipedia/commons/a/a7/Adhan%2C_Great_Mosque_of_Mecca_-_Jan_21%2C_2013.webm',credit:'Seyfula Islam — Wikimedia Commons (بدون تعديل)',source:'https://commons.wikimedia.org/wiki/File:Adhan,_Great_Mosque_of_Mecca_-_Jan_21,_2013.webm',license:'CC BY 3.0',licenseUrl:'https://creativecommons.org/licenses/by/3.0/'},
 {id:'madinah',label:'المدينة — المسجد النبوي',src:'https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7c/33937_ejaz215_call-to-prayer-from-the-prophet-s-mo.ogg/33937_ejaz215_call-to-prayer-from-the-prophet-s-mo.ogg.mp3',credit:'ejaz215 — Wikimedia Commons (بدون تعديل)',source:'https://commons.wikimedia.org/wiki/File:33937_ejaz215_call-to-prayer-from-the-prophet-s-mo.ogg',license:'CC BY 3.0',licenseUrl:'https://creativecommons.org/licenses/by/3.0/'},
 {id:'general',label:'أذان عام هادئ',src:'https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b0/Beautiful_adhan.ogg/Beautiful_adhan.ogg.mp3',credit:'Adam-synagda — Wikimedia Commons (بدون تعديل)',source:'https://commons.wikimedia.org/wiki/File:Beautiful_adhan.ogg',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'}
];

var BACKGROUNDS=[
 {id:'haram',label:'المسجد الحرام',src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Kaaba%2C_Never_still.jpg/960px-Kaaba%2C_Never_still.jpg',credit:'omar_chatriwala — Wikimedia Commons',source:'https://commons.wikimedia.org/wiki/File:Kaaba,_Never_still.jpg',license:'CC BY 2.0',licenseUrl:'https://creativecommons.org/licenses/by/2.0/'},
 {id:'nabawi',label:'المسجد النبوي',src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Al-Masjid_al-Nabawi_-_panoramio_%282%29.jpg/960px-Al-Masjid_al-Nabawi_-_panoramio_%282%29.jpg',credit:'Tevfik Teker — Wikimedia Commons',source:'https://commons.wikimedia.org/wiki/File:Al-Masjid_al-Nabawi_-_panoramio_(2).jpg',license:'CC BY 3.0',licenseUrl:'https://creativecommons.org/licenses/by/3.0/'},
 {id:'aqsa',label:'المسجد الأقصى',src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Al-Aqsa_Mosque_by_David_Shankbone.jpg/960px-Al-Aqsa_Mosque_by_David_Shankbone.jpg',credit:'David Shankbone — Wikimedia Commons',source:'https://commons.wikimedia.org/wiki/File:Al-Aqsa_Mosque_by_David_Shankbone.jpg',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'}
];
var CITIES=[["القاهرة",30.0444,31.2357],["الجيزة",30.0131,31.2089],["الإسكندرية",31.2001,29.9187],["بورسعيد",31.2653,32.3019],["السويس",29.9668,32.5498],["الإسماعيلية",30.5965,32.2715],["دمياط",31.4165,31.8133],["المنصورة",31.0409,31.3785],["الزقازيق",30.5877,31.502],["بنها",30.466,31.1848],["طنطا",30.7865,31.0004],["شبين الكوم",30.5972,30.9876],["دمنهور",31.0341,30.4682],["كفر الشيخ",31.1107,30.9388],["الفيوم",29.3084,30.8428],["بني سويف",29.0661,31.0994],["المنيا",28.1099,30.7503],["أسيوط",27.1809,31.1847],["سوهاج",26.5591,31.6957],["قنا",26.1551,32.716],["الأقصر",25.6872,32.6396],["أسوان",24.0889,32.8998],["الغردقة",27.2579,33.8116],["شرم الشيخ",27.9158,34.33],["العريش",31.1316,33.7984],["مرسى مطروح",31.3543,27.2373]];
var NAMES=[["fajr","الفجر"],["dhuhr","الظهر"],["asr","العصر"],["maghrib","المغرب"],["isha","العشاء"]];
var KEY='mgn_muezzin',FIRED='mgn_muezzin_fired';
var settings={enabled:false,voice:'cairo-omar',volume:0.9,fajrVoice:true,notify:true};
try{var saved=JSON.parse(localStorage.getItem(KEY)||'null');if(saved)for(var k in settings)if(k in saved)settings[k]=saved[k];}catch(e){}
if(!VOICES.some(function(v){return v.id===settings.voice}))settings.voice='cairo-omar';
var audio=new Audio();audio.preload='none';audio.volume=Math.min(1,Math.max(0,+settings.volume||0.9));
var primed=false,playingLabel='',statusHoldUntil=0;
function save(){try{localStorage.setItem(KEY,JSON.stringify(settings));}catch(e){}}
function voiceById(id){return VOICES.filter(function(v){return v.id===id;})[0]||VOICES[0];}
function prayerTimes(y,m,d,lat,lon){
 var R=Math.PI/180,jd=Date.UTC(y,m-1,d,12)/86400000+2440587.5,n=jd-2451545.0;
 var L=(280.460+0.9856474*n)%360,g=((357.528+0.9856003*n)%360)*R;
 var lam=(L+1.915*Math.sin(g)+0.020*Math.sin(2*g))*R,eps=(23.439-0.0000004*n)*R;
 var dec=Math.asin(Math.sin(eps)*Math.sin(lam));
 var ra=Math.atan2(Math.cos(eps)*Math.sin(lam),Math.cos(lam))/R/15;
 var eqt=L/15-((ra%24)+24)%24;eqt=((eqt+12)%24+24)%24-12;
 var noon=12-lon/15-eqt,ph=lat*R;
 var at=function(ang,dir){var c=(Math.sin(-ang*R)-Math.sin(ph)*Math.sin(dec))/(Math.cos(ph)*Math.cos(dec));if(c<-1||c>1)return NaN;return noon+dir*Math.acos(c)/R/15;};
 var asrAng=Math.atan(1/(1+Math.tan(Math.abs(ph-dec))))/R;
 var ac=(Math.sin(asrAng*R)-Math.sin(ph)*Math.sin(dec))/(Math.cos(ph)*Math.cos(dec));
 return{fajr:at(19.5,-1),dhuhr:noon,asr:noon+Math.acos(ac)/R/15,maghrib:at(0.843,1),isha:at(17.5,1)};
}
function lastDow(y,m,dow){var d=new Date(Date.UTC(y,m+1,0));while(d.getUTCDay()!==dow)d.setUTCDate(d.getUTCDate()-1);return d.getUTCDate();}
function offsetFor(y,m,d){var s=lastDow(y,3,5),e=lastDow(y,9,4),v=Date.UTC(y,m-1,d);return(v>=Date.UTC(y,3,s)&&v<=Date.UTC(y,9,e))?3:2;}
function cairoNow(){var n=new Date(),o=offsetFor(n.getUTCFullYear(),n.getUTCMonth()+1,n.getUTCDate()),c=new Date(n.getTime()+o*3600000);return{y:c.getUTCFullYear(),m:c.getUTCMonth()+1,d:c.getUTCDate(),off:o};}
function cityIndex(){
 var sel=document.getElementById('city');
 if(sel&&sel.value!==''&&CITIES[+sel.value])return +sel.value;
 var v=parseInt(localStorage.getItem('mgn_city')||localStorage.getItem('prayer_city')||'0',10);
 return CITIES[v]?v:0;
}
function daySchedule(y,m,d,ci){
 var c=CITIES[ci],t=prayerTimes(y,m,d,c[1],c[2]),base=Date.UTC(y,m-1,d);
 return NAMES.map(function(p){return{key:p[0],name:p[1],at:base+t[p[0]]*3600000,city:c[0],ci:ci,y:y,m:m,d:d};});
}
function upcoming(){
 var cn=cairoNow(),ci=cityIndex(),now=Date.now(),list=daySchedule(cn.y,cn.m,cn.d,ci);
 for(var i=0;i<list.length;i++)if(list[i].at>now)return list[i];
 var tm=new Date(Date.UTC(cn.y,cn.m-1,cn.d+1));
 return daySchedule(tm.getUTCFullYear(),tm.getUTCMonth()+1,tm.getUTCDate(),ci)[0];
}
function fmtTime(ms){
 var cn=cairoNow(),s=Math.round(ms/60000)+cn.off*60,mm=((s%1440)+1440)%1440,h=Math.floor(mm/60),mi=mm%60,ap=h>=12?'م':'ص';h=h%12||12;
 return String(h).padStart(2,'0')+':'+String(mi).padStart(2,'0')+' '+ap;
}
function firedMap(){try{return JSON.parse(localStorage.getItem(FIRED)||'{}');}catch(e){return{};}}
function markFired(id){
 var map=firedMap(),cut=Date.now()-3*86400000;
 Object.keys(map).forEach(function(k){if(map[k]<cut)delete map[k];});
 map[id]=Date.now();try{localStorage.setItem(FIRED,JSON.stringify(map));}catch(e){}
}
var ui={};
function setStatus(txt,hold){if(ui.status)ui.status.textContent=txt;if(hold)statusHoldUntil=Date.now()+hold;}
function refreshStatus(){
 if(!ui.status)return;
 var next=upcoming();
 if(playingLabel){setStatus('يُرفع الآن: '+playingLabel);return;}
 if(!settings.enabled){setStatus('المؤذن متوقف. فعّله ليُرفع الأذان في وقته أثناء فتح الموقع.');return;}
 setStatus('المؤذن مفعّل — الأذان الجاي: '+next.name+' '+fmtTime(next.at)+' بتوقيت '+next.city+(primed?'':' — اضغط «معاينة الصوت» مرة واحدة حتى يسمح المتصفح بالصوت.'));
}
function notify(prayer){
 if(!settings.notify||!('Notification' in window)||Notification.permission!=='granted')return;
 var title='حان وقت صلاة '+prayer.name,body='الأذان يُرفع الآن بتوقيت '+prayer.city+' — ماتيجي نعرف';
 try{
  if(navigator.serviceWorker&&navigator.serviceWorker.ready){
   navigator.serviceWorker.ready.then(function(reg){
    if(reg&&reg.showNotification)reg.showNotification(title,{body:body,tag:'mgn-adhan-'+prayer.key,renotify:true,icon:'/site/icons/icon-192.png'});
    else new Notification(title,{body:body,tag:'mgn-adhan-'+prayer.key});
   }).catch(function(){try{new Notification(title,{body:body});}catch(e){}});
  }else new Notification(title,{body:body,tag:'mgn-adhan-'+prayer.key});
 }catch(e){}
}
function playVoice(voice,label){
 audio.pause();audio.src=voice.src;audio.volume=Math.min(1,Math.max(0,+settings.volume||0.9));
 playingLabel=label;refreshStatus();
 var p=audio.play();
 if(p&&p.then)p.then(function(){primed=true;refreshStatus();}).catch(function(){
  playingLabel='';setStatus('المتصفح منع الصوت التلقائي — اضغط «معاينة الصوت» مرة واحدة حتى يسمح بالصوت.',20000);
 });
}
function stopAudio(){audio.pause();try{audio.currentTime=0;}catch(e){}playingLabel='';refreshStatus();}
audio.addEventListener('ended',function(){playingLabel='';refreshStatus();});
audio.addEventListener('error',function(){if(playingLabel){playingLabel='';setStatus('تعذّر تحميل هذا الصوت الآن — جرّب صوتًا آخر أو تحقق من الإنترنت.',20000);}});
function checkPrayer(){
 if(!settings.enabled)return;
 var cn=cairoNow(),ci=cityIndex(),now=Date.now();
 var lists=daySchedule(cn.y,cn.m,cn.d,ci);
 for(var i=0;i<lists.length;i++){
  var p=lists[i],diff=now-p.at;
  if(diff>=0&&diff<60000){
   var id=p.y+'-'+p.m+'-'+p.d+'-'+p.key+'-'+p.ci;
   if(firedMap()[id])continue;
   markFired(id);
   var v=(p.key==='fajr'&&settings.fajrVoice)?voiceById('cairo-fajr'):voiceById(settings.voice);
   notify(p);
   playVoice(v,'أذان '+p.name+' — '+v.label);
   return;
  }
 }
}
function build(){
 if(document.getElementById('mgnMuezzin'))return;
 var anchor=document.querySelector('.prayer')||document.querySelector('main .card')||document.querySelector('.card');
 if(!anchor)return;
 var style=document.createElement('style');
 style.textContent=
 '#mgnMuezzin{position:relative;isolation:isolate;overflow:hidden;margin:.8rem 0;background:#07392b;color:#fff8e7;border:1px solid rgba(232,200,119,.65);border-radius:24px 24px 24px 8px;padding:1rem;box-shadow:0 14px 34px rgba(4,35,27,.28);font-family:inherit;line-height:1.7}'+
 '#mgnMuezzin *{box-sizing:border-box}#mgnMuezzin h2{margin:0;font-size:1.25rem;line-height:1.5;color:#ffe9ad}#mgnMuezzin p{margin:.25rem 0 .7rem;color:#fff8e7}'+
 '#mgnMuezzin .mz-head{display:flex;gap:.75rem;align-items:flex-start}#mgnMuezzin .mz-icon{flex:none;width:46px;height:46px;border-radius:16px 16px 16px 6px;background:rgba(255,233,173,.16);display:grid;place-items:center;color:#ffe9ad}'+
 '#mgnMuezzin label{font-weight:800;color:#fff8e7}#mgnMuezzin select{width:100%;margin:.3rem 0 .65rem;padding:.72rem .8rem .72rem 2.3rem;border-radius:14px;font-size:.98rem;border:2px solid #e8c877;background:#fffdf4;color:#12352a;font:inherit;font-weight:700}'+
 '#mgnMuezzin .mz-row{display:flex;flex-wrap:wrap;gap:.55rem;align-items:center;margin:.55rem 0}#mgnMuezzin button{font:inherit;font-weight:900;border:0;border-radius:999px;padding:.62rem 1rem;cursor:pointer;background:#f2c14e;color:#17352a}#mgnMuezzin button.secondary{background:#fffdf4;color:#0b4a37}#mgnMuezzin button:disabled{opacity:.55;cursor:default}'+
 '#mgnMuezzin .mz-switch{display:flex;align-items:center;gap:.55rem;background:rgba(255,255,255,.12);border:1px solid rgba(255,233,173,.45);border-radius:999px;padding:.45rem .8rem}#mgnMuezzin input[type=checkbox]{width:1.25rem;height:1.25rem;accent-color:#f2c14e}'+
 '#mgnMuezzin input[type=range]{flex:1;min-width:130px;accent-color:#f2c14e}#mgnMuezzin #mzStatus{background:rgba(0,0,0,.24);border-radius:14px;padding:.65rem .8rem;margin:.7rem 0;color:#fff}'+
 '#mgnMuezzin details{margin-top:.6rem;color:#fff8e7}#mgnMuezzin summary{cursor:pointer;font-weight:900;color:#ffe9ad}#mgnMuezzin details li{margin:.45rem 0}#mgnMuezzin a{color:#ffe9ad;text-decoration:underline;text-underline-offset:3px}'+

 '#mgnMuezzin .mz-bg{position:absolute;inset:0;z-index:-3;overflow:hidden;background:#07392b}'+
 '#mgnMuezzin .mz-bg img{position:absolute;inset:-6%;width:112%;height:112%;object-fit:cover;opacity:0;transition:opacity 1.6s ease;will-change:transform,opacity}'+
 '#mgnMuezzin .mz-bg img.active{opacity:1;animation:mzKenBurns 16s ease-in-out infinite alternate}'+
 '@keyframes mzKenBurns{from{transform:scale(1.02) translate3d(0,0,0)}to{transform:scale(1.13) translate3d(-2.2%,-1.6%,0)}}'+
 '#mgnMuezzin::before{content:"";position:absolute;inset:0;z-index:-2;background:linear-gradient(180deg,rgba(3,31,24,.72),rgba(3,31,24,.88) 58%,rgba(3,31,24,.94)),radial-gradient(circle at 88% 0,rgba(242,193,78,.28),transparent 46%)}'+
 '#mgnMuezzin::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(255,255,255,.08),transparent 42%);pointer-events:none}'+
 '#mgnMuezzin .mz-bgbar{display:flex;align-items:center;justify-content:space-between;gap:.7rem;margin:.65rem 0 .2rem}'+
 '#mgnMuezzin .mz-bglabel{background:rgba(3,31,24,.78);border:1px solid rgba(255,233,173,.55);color:#ffe9ad;border-radius:999px;padding:.18rem .75rem;font-weight:900;backdrop-filter:blur(8px)}'+
 '#mgnMuezzin .mz-dots{display:flex;gap:.38rem}#mgnMuezzin .mz-dot{width:.72rem;height:.72rem;padding:0;border-radius:50%;background:rgba(255,255,255,.45);border:1px solid rgba(255,255,255,.8)}'+
 '#mgnMuezzin .mz-dot.active{background:#f2c14e;transform:scale(1.25)}'+
 '#mgnMuezzin select,#mgnMuezzin #mzStatus{box-shadow:0 8px 22px rgba(0,0,0,.24)}'+
 '@media (prefers-reduced-motion:reduce){#mgnMuezzin .mz-bg img{transition:none;animation:none!important}}'+
 '@media(max-width:430px){#mgnMuezzin{padding:.9rem}#mgnMuezzin button{flex:1 1 auto}}';
 document.head.appendChild(style);
 var card=document.createElement('section');
 card.id='mgnMuezzin';card.setAttribute('aria-label','إعدادات المؤذن');
 var options=VOICES.map(function(v){return '<option value="'+v.id+'">'+v.label+'</option>';}).join('');
 var bgCredits=BACKGROUNDS.map(function(v){return '<li><b>خلفية '+v.label+'</b><br>'+v.credit+' — <a href="'+v.source+'" target="_blank" rel="noopener noreferrer">المصدر</a> · <a href="'+v.licenseUrl+'" target="_blank" rel="noopener noreferrer">'+v.license+'</a></li>';}).join('');
 var credits=VOICES.map(function(v){
  return '<li><b>'+v.label+'</b><br>'+v.credit+' — <a href="'+v.source+'" target="_blank" rel="noopener noreferrer">المصدر</a> · <a href="'+v.licenseUrl+'" target="_blank" rel="noopener noreferrer">'+v.license+'</a></li>';
 }).join('');
 var bgImgs=BACKGROUNDS.map(function(b,i){return '<img src="'+b.src+'" alt="" loading="'+(i?'lazy':'eager')+'" decoding="async" class="'+(i?'':'active')+'">';}).join('');
 var bgDots=BACKGROUNDS.map(function(b,i){return '<button type="button" class="mz-dot'+(i?'':' active')+'" data-bg-index="'+i+'" aria-label="عرض خلفية '+b.label+'"></button>';}).join('');
 card.innerHTML=
 '<div class="mz-bg" aria-hidden="true">'+bgImgs+'</div>'+
 '<div class="mz-bgbar"><span class="mz-bglabel" id="mzBgLabel">'+BACKGROUNDS[0].label+'</span><span class="mz-dots">'+bgDots+'</span></div>'+
 '<div class="mz-head"><span class="mz-icon" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M19 14.5A8 8 0 1 1 9.5 5a6.5 6.5 0 0 0 9.5 9.5z"/><path d="M17.5 3.5v3M16 5h3"/></svg></span><div><h2>المؤذن مع مواقيت الصلاة</h2><p>اختر صوتًا من القاهرة أو الحرمين، وسيُرفع الأذان في وقته أثناء فتح الموقع.</p></div></div>'+
 '<label for="mzVoice">صوت المؤذن</label><select id="mzVoice">'+options+'</select>'+
 '<div class="mz-row"><label class="mz-switch"><input id="mzEnabled" type="checkbox"> تفعيل الأذان في وقته</label>'+
 '<label class="mz-switch"><input id="mzFajr" type="checkbox"> أذان فجر القاهرة للفجر</label>'+
 '<label class="mz-switch"><input id="mzNotify" type="checkbox"> تنبيه المتصفح</label></div>'+
 '<div class="mz-row"><label for="mzVolume">مستوى الصوت</label><input id="mzVolume" type="range" min="0" max="100" step="5"></div>'+
 '<div class="mz-row"><button id="mzPreview" type="button">معاينة الصوت</button><button id="mzStop" type="button" class="secondary">إيقاف</button><button id="mzPermission" type="button" class="secondary">السماح بالتنبيهات</button></div>'+
 '<div id="mzStatus" role="status" aria-live="polite"></div>'+
 '<details><summary>مصادر الأصوات والصور وتراخيصها</summary><p>اخترنا تسجيلات مرخّصة بوضوح فقط. أصوات المشاهير التاريخيين في مصر والسعودية لا نضيفها إلا بإذن أو ترخيص صريح، حتى لا نستخدم تسجيلًا بغير حق.</p><ul>'+credits+'</ul></details>';
 anchor.parentNode.insertBefore(card,anchor.nextSibling);
 ui={voice:card.querySelector('#mzVoice'),enabled:card.querySelector('#mzEnabled'),fajr:card.querySelector('#mzFajr'),notify:card.querySelector('#mzNotify'),volume:card.querySelector('#mzVolume'),preview:card.querySelector('#mzPreview'),stop:card.querySelector('#mzStop'),permission:card.querySelector('#mzPermission'),status:card.querySelector('#mzStatus')};
 ui.voice.value=settings.voice;ui.enabled.checked=!!settings.enabled;ui.fajr.checked=settings.fajrVoice!==false;ui.notify.checked=settings.notify!==false;ui.volume.value=Math.round((+settings.volume||0.9)*100);
 function syncPermission(){
  if(!('Notification' in window)){ui.permission.textContent='التنبيهات غير مدعومة';ui.permission.disabled=true;}
  else if(Notification.permission==='granted'){ui.permission.textContent='التنبيهات مسموحة';ui.permission.disabled=true;}
  else if(Notification.permission==='denied'){ui.permission.textContent='التنبيهات محظورة من المتصفح';ui.permission.disabled=true;}
  else{ui.permission.textContent='السماح بالتنبيهات';ui.permission.disabled=false;}
 }
 syncPermission();refreshStatus();
 ui.voice.addEventListener('change',function(){settings.voice=ui.voice.value;save();refreshStatus();});
 ui.enabled.addEventListener('change',function(){
  settings.enabled=ui.enabled.checked;save();
  if(settings.enabled&&!primed){
   var v=voiceById(settings.voice);
   audio.src=v.src;audio.volume=0;
   var p=audio.play();
   if(p&&p.then)p.then(function(){audio.pause();try{audio.currentTime=0;}catch(e){}audio.volume=+settings.volume||0.9;primed=true;refreshStatus();}).catch(function(){audio.volume=+settings.volume||0.9;refreshStatus();});
  }else refreshStatus();
 });
 ui.fajr.addEventListener('change',function(){settings.fajrVoice=ui.fajr.checked;save();});
 ui.notify.addEventListener('change',function(){settings.notify=ui.notify.checked;save();});
 ui.volume.addEventListener('input',function(){settings.volume=ui.volume.value/100;audio.volume=settings.volume;save();});
 ui.preview.addEventListener('click',function(){var v=voiceById(settings.voice);playVoice(v,'معاينة — '+v.label);});
 ui.stop.addEventListener('click',stopAudio);
 ui.permission.addEventListener('click',function(){
  if(!('Notification' in window))return;
  Notification.requestPermission().then(function(){syncPermission();refreshStatus();}).catch(function(){syncPermission();});
 });
 var citySel=document.getElementById('city');
 if(citySel)citySel.addEventListener('change',function(){
  try{localStorage.setItem('mgn_city',citySel.value);localStorage.setItem('prayer_city',citySel.value);}catch(e){}
  refreshStatus();
 });

 var bgIndex=0,bgTimer=null,reducedMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 var bgEls=card.querySelectorAll('.mz-bg img'),dotEls=card.querySelectorAll('.mz-dot'),bgLabel=card.querySelector('#mzBgLabel');
 function showBg(i){
  bgIndex=(i+BACKGROUNDS.length)%BACKGROUNDS.length;
  bgEls.forEach(function(el,j){el.classList.toggle('active',j===bgIndex);});
  dotEls.forEach(function(el,j){el.classList.toggle('active',j===bgIndex);el.setAttribute('aria-pressed',j===bgIndex?'true':'false');});
  if(bgLabel)bgLabel.textContent=BACKGROUNDS[bgIndex].label;
 }
 function startBg(){
  if(reducedMotion||bgTimer)return;
  bgTimer=setInterval(function(){if(!document.hidden)showBg(bgIndex+1);},8000);
 }
 dotEls.forEach(function(el){el.addEventListener('click',function(){showBg(+el.getAttribute('data-bg-index'));});});
 document.addEventListener('visibilitychange',function(){
  if(document.hidden){if(bgTimer){clearInterval(bgTimer);bgTimer=null;}}else startBg();
 });
 showBg(0);startBg();
 setInterval(checkPrayer,1000);setInterval(function(){if(!playingLabel&&Date.now()>statusHoldUntil)refreshStatus();},30000);
 checkPrayer();
 /* نقطة اختبار آمنة للمحاكاة المحلية فقط: ?muezzin-test=1 */
 if(/[?&]muezzin-test=1(?:&|$)/.test(location.search)){
  window.__mgnMuezzinTest={voices:VOICES,upcoming:upcoming,settings:function(){return settings;},play:function(id){playVoice(voiceById(id),'اختبار — '+voiceById(id).label);},stop:stopAudio};
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();

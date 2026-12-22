/* تسجيل Service Worker واحد للموقع كله — المصدر الوحيد للتسجيل (مرحلة التنظيف الاحترافي ٢).
   nav.js بيحمّله في كل صفحة، وinstall.js بيحمّله عند الحاجة للتثبيت. */
(function(){try{
  if(window.__mgnSWReg||!('serviceWorker' in navigator))return;window.__mgnSWReg=1;
  var hadController=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',function(){
    if(!hadController)return;
    try{if(sessionStorage.getItem('mgn-sw-reloaded'))return;sessionStorage.setItem('mgn-sw-reloaded','1')}catch(e){}
    location.reload();
  });
  navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(function(r){
    function kick(){try{r.update()}catch(e){}
      try{if(r.waiting)r.waiting.postMessage({type:'SKIP_WAITING'})}catch(e){}}
    kick();
    try{r.addEventListener('updatefound',function(){var w=r.installing;if(!w)return;
      w.addEventListener('statechange',function(){
        if(w.state==='installed'&&navigator.serviceWorker.controller){try{w.postMessage({type:'SKIP_WAITING'})}catch(e){}}});
    })}catch(e){}
    document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')kick()});
    window.addEventListener('pageshow',kick);
    setInterval(function(){if(document.visibilityState==='visible')kick()},60000);
    /* إلغاء تسجيل /site/ القديم حتى لا يتنافس عاملان */
    try{navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(x){
      if(x.scope===location.origin+'/site/'){try{x.unregister()}catch(e){}}})}).catch(function(){})}catch(e){}
  }).catch(function(){});
}catch(e){}})();

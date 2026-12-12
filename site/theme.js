/* ماتيجي نعرف — theme toggle: persisted, respects system first visit */
(function(){
  var KEY='mbtheme:v1';
  function stored(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function initial(){
    var s=stored();
    if(s==='dark'||s==='light')return s;
    return (window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';
  }
  function apply(t){
    document.documentElement.setAttribute('data-theme',t);
    var m=document.querySelector('meta[name="theme-color"]');
    if(m)m.setAttribute('content',t==='dark'?'#041f18':'#082d24');
    var b=document.getElementById('mbThemeBtn');
    if(b){b.textContent=t==='dark'?'☀️':'🌙';b.setAttribute('aria-label',t==='dark'?'الوضع النهاري':'الوضع المظلم')}
  }
  apply(initial());
  document.addEventListener('DOMContentLoaded',function(){
    if(document.getElementById('mbThemeBtn'))return;
    var b=document.createElement('button');
    b.id='mbThemeBtn';b.type='button';
    b.addEventListener('click',function(){
      var next=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';
      try{localStorage.setItem(KEY,next)}catch(e){}
      apply(next);
    });
    document.body.appendChild(b);
    apply(document.documentElement.getAttribute('data-theme')||initial());
  });
})();

/* دواير الحروف الذهبية: ينقل «أ) …» جوه دايرة على اليمين من غير ما يلمس الأزرار نفسها */
(function(){
  var RE=/^([أ-ي])\s*[\)\.\:]?\s*([\s\S]*)$/;
  function fix(el){
    if(el.dataset && el.dataset.lt==='1') return;
    var t=(el.textContent||'').trim();
    if(!t) return;
    var m=RE.exec(t);
    if(!m || !m[2]) return;
    el.dataset.lt='1';
    el.innerHTML='<span class="lt">'+m[1]+'</span><span class="tx">'+m[2]+'</span>';
  }
  function scan(){
    var els=document.querySelectorAll('.opt');
    for(var i=0;i<els.length;i++) fix(els[i]);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',scan);
  scan();
  try{ new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true}); }catch(e){}
})();

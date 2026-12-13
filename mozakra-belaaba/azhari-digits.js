/* أرقام عربي-هندي + فاصل آلاف عربي ٬ — نفس منطق طبقة نص رحلة الأزهري */
(function () {
  if (window.__skd) return; window.__skd = 1;
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function conv(s){ return s.replace(/[0-9]/g, function(d){ return AR[+d]; }); }
  function grp(d){
    if (d.length < 5) return d;
    var out = "";
    for (var i = d.length; i > 0; i -= 3) {
      var st = Math.max(0, i - 3);
      out = d.slice(st, i) + (out ? "\u066C" + out : "");
    }
    return out;
  }
  function group(s){
    return s.replace(/[0-9\u0660-\u0669][0-9\u0660-\u0669,٬]*/g, function(m){
      return grp(m.replace(/[,٬]/g,"").replace(/[0-9]/g, function(x){ return AR[+x]; }));
    });
  }
  function process(el){
    if (!el || el.nodeType !== 1) return;
    if (el.getAttribute("data-jt") === "1") return;
    el.setAttribute("data-jt","1");
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: function(n){
        var p = n.parentNode; if (!p) return 2;
        var tag = p.nodeName.toUpperCase();
        if (tag==="SCRIPT"||tag==="STYLE"||tag==="SVG") return 2;
        if (p.closest && p.closest("svg")) return 2;
        return n.nodeValue && /[0-9]/.test(n.nodeValue) ? 1 : 2;
      }
    });
    var nodes=[],n; while((n=walker.nextNode())) nodes.push(n);
    nodes.forEach(function(t){
      var s=t.nodeValue, out="", i=0;
      var re=/([0-9][0-9.,٬]*)([.!؟]?)/g, m;
      while((m=re.exec(s))){
        out += group(conv(s.slice(i,m.index)));
        out += '<bdi dir="ltr">'+group(conv(m[1]))+(m[2]||"")+'</bdi>';
        i = m.index + m[0].length;
      }
      out += group(conv(s.slice(i)));
      if (out !== conv(s)) {
        var sp=document.createElement("span"); sp.className="jt-wrap"; sp.innerHTML=out;
        t.parentNode.replaceChild(sp,t);
      } else if (s !== group(conv(s))) { t.nodeValue = group(conv(s)); }
    });
  }
  function scan(root){
    if (!root) return;
    if (root.nodeType === 1) { process(root); }
    var all = root.querySelectorAll ? root.querySelectorAll("body,div,p,span,b,small,button,h1,h2,h3,li,td,th,a") : [];
    for (var i=0;i<all.length;i++) process(all[i]);
  }
  var busy=false;
  function clearMarks(el){
    el.removeAttribute("data-jt");
    var all=el.querySelectorAll?el.querySelectorAll('[data-jt]'):[];
    for(var i=0;i<all.length;i++) all[i].removeAttribute("data-jt");
  }
  function boot(){
    scan(document.body);
    try{
      new MutationObserver(function(muts){
        if (busy) return;
        var roots=[];
        for (var i=0;i<muts.length;i++){
          var t=muts[i].target;
          var el=(t.nodeType===1)?t:(t.parentNode||document.body);
          var box=el.closest?el.closest(".card,.top,.wrap,body"):null;
          if (box && roots.indexOf(box)<0) roots.push(box);
        }
        if(!roots.length) return;
        busy=true;
        try{ for(var k=0;k<roots.length;k++){ clearMarks(roots[k]); process(roots[k]); } }catch(e){}
        busy=false;
      }).observe(document.body,{childList:true,subtree:true,characterData:true});
    }catch(e){}
  }
  if (document.readyState==="loading") document.addEventListener("DOMContentLoaded",boot); else boot();
})();

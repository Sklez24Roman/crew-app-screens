(function(){
  var root=document.documentElement;
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href="#"]');
    if(a)e.preventDefault();
  });
  if(location.hash==='#embed'){root.classList.add('pv-embed');return;}
  var frame=document.querySelector('.pv-frame');
  function fit(){
    var w=window.innerWidth,h=window.innerHeight-44;
    var pad=w<=560?0:24;
    var s=Math.min(1,(w-pad)/390,(h-pad)/844);
    frame.style.transform='scale('+s+')';
  }
  window.addEventListener('resize',fit);fit();
  document.addEventListener('keydown',function(e){
    if(e.target.matches('input,textarea,select'))return;
    var id=e.key==='ArrowLeft'?'pv-prev':e.key==='ArrowRight'?'pv-next':null;
    var link=id&&document.getElementById(id);
    if(link&&link.href)location.href=link.href;
  });
})();

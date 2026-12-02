(function(){
  var views=[].slice.call(document.querySelectorAll('.view'));
  var phone=document.querySelector('.phone'),fitBox=document.querySelector('.fit'),tools=document.querySelector('.tools');
  var first=views[0].dataset.key,current=null;
  function find(key){for(var i=0;i<views.length;i++)if(views[i].dataset.key===key)return views[i];return null;}
  function show(key){
    var v=find(key)||find(first);
    if(v===current)return;
    views.forEach(function(x){x.classList.toggle('active',x===v);});
    current=v;
    var theme=v.dataset.key.split('/')[0];
    document.body.dataset.theme=theme;
    document.title=v.dataset.title+' - '+document.body.dataset.name;
    document.getElementById('theme').textContent=theme==='dark'?'Світла тема':'Темна тема';
  }
  function route(){show(decodeURIComponent(location.hash.slice(1)));}
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href="#"]');
    if(a)e.preventDefault();
  });
  document.getElementById('theme').addEventListener('click',function(){
    var p=current.dataset.key.split('/');
    var key=(p[0]==='dark'?'light':'dark')+'/'+p[1];
    location.hash=find(key)?key:(p[0]==='dark'?'light':'dark')+'/'+first.split('/')[1];
  });
  document.getElementById('restart').addEventListener('click',function(){
    location.hash=current.dataset.key.split('/')[0]+'/'+first.split('/')[1];
  });
  function fit(){
    var w=window.innerWidth,h=window.innerHeight,narrow=w<=480;
    var s=narrow?Math.min(1,w/390,h/844):Math.min(1,(w-24)/390,(h-24-tools.offsetHeight-14)/844);
    phone.style.transform='scale('+s+')';
    fitBox.style.width=390*s+'px';fitBox.style.height=844*s+'px';
  }
  window.addEventListener('resize',fit);
  window.addEventListener('hashchange',route);
  fit();route();
})();

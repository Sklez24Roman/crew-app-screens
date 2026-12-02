(function(){
  var buttons=[].slice.call(document.querySelectorAll('.switch button'));
  var sections=[].slice.call(document.querySelectorAll('section.theme'));
  function show(id,push){
    sections.forEach(function(s){s.hidden=s.dataset.theme!==id;});
    buttons.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.show===id));});
    if(push)history.replaceState(null,'','#'+id);
  }
  buttons.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.show,true);});});
  if(buttons.length)show(location.hash==='#dark'?'dark':'light',false);
  function scale(){
    [].forEach.call(document.querySelectorAll('.variant .thumb'),function(t){t.style.setProperty('--k',t.clientWidth/390);});
  }
  window.addEventListener('resize',scale);scale();
})();

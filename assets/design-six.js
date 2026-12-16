/* Design 6: menus, pricing filter and preview-only forms. Nothing is sent or stored. */
(function(){
  var h=document.querySelector('.d6h');
  if(h){
    var mb=h.querySelector('.menu-b');
    if(mb)mb.addEventListener('click',function(){var o=h.classList.toggle('mob');mb.setAttribute('aria-expanded',o)});
    var items=h.querySelectorAll('.nav>ul>li.has');
    function closeAll(ex){items.forEach(function(li){if(li!==ex){li.classList.remove('open');li.querySelector('button').setAttribute('aria-expanded','false')}})}
    items.forEach(function(li){
      var b=li.querySelector('button');
      b.addEventListener('click',function(e){e.stopPropagation();var o=li.dataset.hv?true:!li.classList.contains('open');delete li.dataset.hv;closeAll(li);li.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
      li.addEventListener('mouseenter',function(){if(window.innerWidth>1080){closeAll(li);if(!li.classList.contains('open'))li.dataset.hv=1;li.classList.add('open');b.setAttribute('aria-expanded','true')}});
      li.addEventListener('mouseleave',function(){if(window.innerWidth>1080){delete li.dataset.hv;li.classList.remove('open');b.setAttribute('aria-expanded','false')}});
    });
    document.addEventListener('click',function(e){if(!h.contains(e.target))closeAll()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});
  }
  var tabs=document.querySelectorAll('.tabs button');
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(x){x.setAttribute('aria-pressed',x===t)});
    var f=t.getAttribute('data-f');
    document.querySelectorAll('.rc[data-s]').forEach(function(c){c.hidden=!(f==='all'||c.getAttribute('data-s')===f)});
  })});
  document.querySelectorAll('form.f').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();f.classList.add('sent')})});
})();

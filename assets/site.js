(function(){
  var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
  var WA='https://wa.me/5531998215130?text=';
  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  var b=$('#burger'),n=$('#menu'),h=$('header');
  function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');if(o)h.classList.add('solid');else h.classList.toggle('solid',scrollY>30)}
  b.addEventListener('click',function(){set(!n.classList.contains('open'))});
  n.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
  addEventListener('scroll',function(){if(!n.classList.contains('open'))h.classList.toggle('solid',scrollY>30)},{passive:true});
  var y=$('#ano');if(y)y.textContent=new Date().getFullYear();
  if('IntersectionObserver' in window&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    $$('.rv').forEach(function(el){io.observe(el)});
  }else{$$('.rv').forEach(function(el){el.classList.add('in')})}
  $$('[data-wa]').forEach(function(el){
    var m=el.getAttribute('data-wa');
    el.href=WA+encodeURIComponent(m);el.target='_blank';el.rel='noopener';
  });
  if(fine&&!reduce){
    $$('.s').forEach(function(t){t.addEventListener('pointermove',function(e){var r=t.getBoundingClientRect();t.style.setProperty('--mx',(e.clientX-r.left)+'px');t.style.setProperty('--my',(e.clientY-r.top)+'px')})});
    $$('.mag').forEach(function(m){
      m.addEventListener('pointermove',function(e){var r=m.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;m.style.transform='translate('+x*.18+'px,'+y*.28+'px)'});
      m.addEventListener('pointerleave',function(){m.style.transform=''});
    });
  }
})();

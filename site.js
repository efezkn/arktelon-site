(function(){
document.documentElement.classList.add('js');
var top=document.querySelector('.top'),nav=document.querySelector('.nav'),btn=document.querySelector('.menu');
if(btn&&nav){btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');btn.textContent=o?'Kapat':'Menü';});}
var els=document.querySelectorAll('.flowx .lane,.ratio');
if(els.length){if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -12% 0px'});Array.prototype.forEach.call(els,function(el){io.observe(el);});}
else Array.prototype.forEach.call(els,function(el){el.classList.add('in');});}
if(!top)return;
var last=window.pageYOffset||0,tick=false;
window.addEventListener('scroll',function(){if(tick)return;tick=true;requestAnimationFrame(function(){
var y=window.pageYOffset||0,open=nav&&nav.classList.contains('open');
if(y>last+6&&y>120&&!open)top.classList.add('hide');else if(y<last-6||y<=120)top.classList.remove('hide');
last=y;tick=false;});},{passive:true});
top.addEventListener('focusin',function(){top.classList.remove('hide');});
})();

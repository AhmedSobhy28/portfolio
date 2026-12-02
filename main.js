(function(){
var d=document,b=d.body,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var h=d.querySelector('[data-split]');
if(h){var t=h.textContent;h.setAttribute('aria-label',t);h.textContent='';var i=0;t.split(' ').forEach(function(w){var s=d.createElement('span');s.className='w';s.setAttribute('aria-hidden','true');w.split('').forEach(function(c){var l=d.createElement('span');l.className='l';l.style.setProperty('--i',i++);l.textContent=c;s.appendChild(l)});h.appendChild(s)})}
function ready(){b.classList.add('ready')}
if(rm)ready();else setTimeout(ready,900);
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
d.querySelectorAll('.reveal').forEach(function(el,k){el.style.transitionDelay=(k%3)*70+'ms';io.observe(el)});
function count(el){var n=+el.dataset.count,s=performance.now();(function f(x){var p=Math.min((x-s)/1400,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(s)}
if(!rm)d.querySelectorAll('[data-count]').forEach(function(el){el.textContent='0';setTimeout(function(){count(el)},1100)});
var wa=d.querySelector('.wa'),pr=d.getElementById('progress'),nav=d.getElementById('nav'),tb=d.getElementById('topbtn'),ly=0;
addEventListener('scroll',function(){var y=scrollY,m=d.documentElement.scrollHeight-innerHeight;pr.style.transform='scaleX('+(m>0?y/m:0)+')';tb.classList.toggle('show',y>700);wa.classList.toggle('show',y>700);nav.classList.toggle('hide',y>ly&&y>300);ly=y},{passive:true});
tb.onclick=function(){scrollTo({top:0})};
var bg=d.getElementById('burger'),mn=d.getElementById('menu');
bg.onclick=function(){var o=mn.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
mn.addEventListener('click',function(){mn.classList.remove('open');bg.setAttribute('aria-expanded',false)});
if(!rm&&matchMedia('(hover:hover)').matches){
var cu=d.getElementById('cursor');addEventListener('mousemove',function(e){cu.classList.add('on');cu.style.transform='translate('+(e.clientX-17)+'px,'+(e.clientY-17)+'px)'});
d.querySelectorAll('a,button').forEach(function(a){a.addEventListener('mouseenter',function(){cu.classList.add('big')});a.addEventListener('mouseleave',function(){cu.classList.remove('big')})});
d.querySelectorAll('.magnet').forEach(function(m){m.addEventListener('mousemove',function(e){var r=m.getBoundingClientRect();m.style.transform='translate('+(e.clientX-r.left-r.width/2)*.25+'px,'+(e.clientY-r.top-r.height/2)*.35+'px)'});m.addEventListener('mouseleave',function(){m.style.transform=''})});
d.querySelectorAll('[data-tilt]').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');if(c.classList.contains('in')){c.style.transition='border-color .3s,box-shadow .3s';c.style.transform='perspective(900px) rotateX('+(.5-y)*5+'deg) rotateY('+(x-.5)*7+'deg) translateY(-4px)'}});c.addEventListener('mouseleave',function(){c.style.transform=''})})}
})();

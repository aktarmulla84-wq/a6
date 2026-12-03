(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var K=[['fl','Flour'],['w','Water'],['s','Salt'],['y','Yeast'],['b','Butter or oil']];
function pc(){var f=+$('pc-fl').value,v={};K.forEach(function(k){v[k[0]]=+$('pc-'+k[0]).value;});$('pc-flv').textContent=f+' g';['w','s','y','b'].forEach(function(k){$('pc-'+k+'v').textContent=v[k]+'%';});
 var g={fl:f,w:f*v.w/100,s:f*v.s/100,y:f*v.y/100,b:f*v.b/100},tot=g.fl+g.w+g.s+g.y+g.b;
 $('pc-l').innerHTML=K.map(function(k){var x=g[k[0]];return '<li><span>'+k[1]+(k[0]==='fl'?' (100%)':'')+'</span><b>'+(x<20?x.toFixed(1):Math.round(x))+' g</b></li>';}).join('')+'<li class="tot"><span>Total dough</span><b>'+Math.round(tot)+' g</b></li>';
 var h=v.w,ft=h<60?'Stiff dough: easy to shape, tight crumb. Good for bagels and pretzels.':h<68?'Medium dough: smooth and easy to knead. Ideal for sandwich loaves and rolls.':h<76?'Soft, slightly sticky dough: more open crumb. Use wet hands and stretch and folds.':'Very wet dough: big open holes. Best with folds rather than kneading.';
 if(v.s<1.5)ft+=' Salt is low, so expect a bland, fast-rising dough.';if(v.y>2)ft+=' High yeast: it will rise quickly, so watch it closely.';$('pc-f').textContent=ft;
 var d=$('pc-dough');d.setAttribute('ry',12+Math.min(30,tot/80));d.setAttribute('cy',52-Math.min(26,tot/120));d.setAttribute('fill',h>72?'#F7D9A8':'#F2C38B');}
if($('pc-fl')){K.forEach(function(k){$('pc-'+k[0]).addEventListener('input',pc);});[].slice.call(document.querySelectorAll('.bk-pre button')).forEach(function(b){b.addEventListener('click',function(){var p=b.dataset.p.split(',');K.forEach(function(k,i){$('pc-'+k[0]).value=p[i];});pc();});});pc();}
var R='conv',M='fan';function gas(c){var t=[[135,1],[150,2],[165,3],[180,4],[190,5],[200,6],[220,7],[230,8],[245,9]];if(c<125)return '&frac12;';for(var i=0;i<t.length;i++)if(c<=t[i][0]+5)return t[i][1];return 9;}
function ov(){var t=+$('ov-t').value;$('ov-tv').textContent=t+' °C';var c=t+(R==='fan'&&M==='conv'?20:R==='conv'&&M==='fan'?-20:0),f=Math.round((c*9/5+32)/5)*5;
 $('ov-c').textContent=c+'°';$('ov-f').textContent=f+'°';$('ov-g').innerHTML=gas(R==='fan'?t+20:t);$('ov-k').style.transform='rotate('+(-135+(c-100)/170*270)+'deg)';
 var x=c<150?'Low and slow: meringues, slow-roasting and drying.':c<170?'Gentle heat: rich fruit cakes, cheesecakes and custards.':c<190?'Moderate: sponges, cupcakes, biscuits and brownies.':c<215?'Hot: bread rolls, scones, shortcrust and puff pastry.':'Very hot: crusty bread, pizza and flatbreads.';
 $('ov-x').textContent=(M==='fan'?'Fan oven: ':'Conventional oven: ')+'set it to '+c+'°C. '+x;}
function seg(id,f){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.classList.toggle('on',x===b);});ov();});});}
if($('ov-t')){$('ov-t').addEventListener('input',ov);seg('ov-r',function(v){R=v;});seg('ov-m',function(v){M=v;});ov();}
})();

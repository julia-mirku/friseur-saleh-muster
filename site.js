document.documentElement.classList.add('js');
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
/* burger */
$('.burger')?.addEventListener('click',()=>document.body.classList.toggle('mopen'));
$$('.mnav a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('mopen')));
$$('.dd>button').forEach(b=>b.addEventListener('click',()=>b.parentElement.classList.toggle('open')));
document.addEventListener('click',e=>{if(!e.target.closest('.dd'))$$('.dd').forEach(d=>d.classList.remove('open'))});
/* hours */
const H={1:null,2:[9,18],3:[9,18],4:[9,18],5:[9,18],6:[8,14],0:null};
const DN=['So','Mo','Di','Mi','Do','Fr','Sa'],DL=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
const now=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Berlin'}));const td=now.getDay(),hr=now.getHours()+now.getMinutes()/60;
const f=h=>String(h).padStart(2,'0')+':00';
/* nacht-22-12: Feiertage Baden-Württemberg geschlossen; 24.12. und 31.12. übliche Zeiten */
const tag=o=>new Date(now.getFullYear(),now.getMonth(),now.getDate()+o);
const ostern=y=>{const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,g=Math.floor((8*b+13)/25),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),x=h+l-7*m+114;return new Date(y,Math.floor(x/31)-1,x%31+1)};
const besonders=o=>{const x=tag(o),md=(x.getMonth()+1)*100+x.getDate(),fix={101:'Neujahr',106:'Heilige Drei Könige',501:'Tag der Arbeit',1003:'Tag der Deutschen Einheit',1101:'Allerheiligen',1225:'1. Weihnachtstag',1226:'2. Weihnachtstag'};
 if(fix[md])return{a:[101,106,1225,1226].includes(md)?1:0,n:fix[md]};
 const dd=Math.round((x-ostern(x.getFullYear()))/864e5),bew={'-2':'Karfreitag','1':'Ostermontag','39':'Christi Himmelfahrt','50':'Pfingstmontag','60':'Fronleichnam'};return bew[dd]?{a:0,n:bew[dd]}:null};
$$('.js-today').forEach(el=>{const st=$('.st',el),hs=$('.hs',el),dot=$('.dot',el),h=H[td],b=besonders(0);
 if(h&&b&&b.a){dot.classList.add('af');st.textContent='Heute Zeiten auf Anfrage';hs.textContent=b.n;return}
 if(h&&!b&&hr>=h[0]&&hr<h[1]){st.textContent='Jetzt geöffnet';hs.textContent='heute bis '+f(h[1])+' Uhr';return}
 dot.classList.add('zu');
 if(h&&!b&&hr<h[0]){st.textContent='Heute ab '+f(h[0])+' Uhr';hs.textContent='bis '+f(h[1])+' Uhr';return}
 const zu=j=>{const s=besonders(j);return !H[(td+j)%7]||(s&&!s.a)};
 let k=1;while(k<60&&zu(k))k++;const n=(td+k)%7,bk=besonders(k),sp=[...Array(k).keys()].some(j=>j>0&&H[(td+j)%7]);
 st.textContent=b?'Heute geschlossen':'Gerade geschlossen';
 hs.textContent=(b?b.n+' · ':'')+(bk?(k===1?'morgen':DL[n])+' '+bk.n+': Zeiten auf Anfrage':(sp?'regulär wieder '+DL[n]+' ab ':'öffnet '+(k===1?'morgen':DL[n])+' ')+f(H[n][0])+' Uhr')});
$$('.week').forEach(w=>{const di=w.nextElementSibling;
 [1,2,3,4,5,6,0].forEach(d=>{const b=document.createElement('button'),s=H[d]&&besonders((d-td+7)%7);b.type='button';b.innerHTML=DN[d]+'<small>'+(s?'Feiertag':(H[d]?H[d][0]+'–'+H[d][1]:'zu'))+'</small>';if(!H[d]||(s&&!s.a))b.classList.add('zu');b.dataset.d=d;w.appendChild(b)});
 const pick=d=>{const o=(d-td+7)%7,s=H[d]&&besonders(o),x=tag(o);$$('button',w).forEach(b=>b.classList.toggle('on',+b.dataset.d===d));
  di.innerHTML=(d===td?'<b>Heute</b> · ':'')+DL[d]+(s?', '+x.getDate()+'.'+(x.getMonth()+1)+'. '+s.n+': '+(s.a?'<b>Zeiten auf Anfrage</b>':'geschlossen'):': '+(H[d]?'<b>'+f(H[d][0])+' – '+f(H[d][1])+' Uhr</b>':'geschlossen'))};
 w.addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.d)});pick(td)});
/* rails */
$$('.rail-wrap').forEach(w=>{const r=$('.rail',w),l=$('.arr.l',w),rt=$('.arr.r',w),dots=$('.dots',w);
 const step=()=>r.children[0].getBoundingClientRect().width+parseFloat(getComputedStyle(r).columnGap||18);
 if(dots)dots.innerHTML=[...r.children].map(()=>'<i></i>').join('');
 const upd=()=>{if(l){l.disabled=r.scrollLeft<4;rt.disabled=r.scrollLeft>r.scrollWidth-r.clientWidth-4}
  if(dots){const i=Math.round(r.scrollLeft/step());[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i))}};
 l&&(l.onclick=()=>r.scrollBy({left:-step(),behavior:'smooth'}));rt&&(rt.onclick=()=>r.scrollBy({left:step(),behavior:'smooth'}));
 r.addEventListener('scroll',upd,{passive:true});
 /* schraeg-02-12: Rad/Touchpad schräg über der Reihe = die Seite scrollt; seitwärts bleibt die Reihe */
 r.addEventListener('wheel',e=>{if(!e.cancelable)return;const f=e.deltaMode===1?16:e.deltaMode===2?innerHeight:1,dx=e.deltaX*f,dy=e.deltaY*f;if(e.ctrlKey||dx===0||Math.abs(dy)<Math.abs(dx))return;e.preventDefault();window.scrollBy({top:dy,left:0,behavior:'instant'})},{passive:false});addEventListener('resize',upd);upd()});
/* team tap */
$$('.mem').forEach(m=>m.addEventListener('click',()=>{if(!matchMedia('(hover:hover)').matches)m.classList.toggle('open')}));
/* accordions */
$$('.qa>button,.pcat>button').forEach(b=>b.addEventListener('click',()=>{const p=b.parentElement;const o=!p.classList.contains('open');p.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}));
/* price tabs */
$$('.ptabs').forEach(t=>t.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const g=b.dataset.g;t.classList.toggle('her',g==='herren');
 $$('button',t).forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});$$('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==g)}));
/* form */
/* 22-12: Formular sendet nichts selbst, sondern öffnet eine fertige E-Mail; Eingaben bleiben stehen */
$$('.form').forEach(fm=>fm.addEventListener('submit',e=>{e.preventDefault();if(!fm.reportValidity())return;const v=n=>(fm.elements[n]&&fm.elements[n].value||'').trim();const body=v('v')+' '+v('n')+'\nE-Mail: '+v('e')+(v('t')?'\nTelefon: '+v('t'):'')+'\n\n'+v('m');location.href='mailto:info@saleh-friseursalon.de?subject='+encodeURIComponent('Anfrage über die Website')+'&body='+encodeURIComponent(body);fm.classList.add('sent')}));
/* counter */
$$('[data-count]').forEach(el=>{const to=+el.dataset.count;let s=null;const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();
 const t=ts=>{s=s||ts;const k=Math.min(1,(ts-s)/1400);el.textContent=Math.round(to*(1-Math.pow(1-k,3))).toLocaleString('de-DE');if(k<1)requestAnimationFrame(t)};requestAnimationFrame(t)});io.observe(el)});
/* lightbox */
const lb=$('.lb'),li=lb&&$('img',lb);
document.addEventListener('click',e=>{const fg=e.target.closest('[data-lb]');if(!fg||!lb)return;const im=$('img',fg);li.src=im.src;li.alt=im.alt;li.classList.remove('z');lb.classList.add('open');document.body.style.overflow='hidden'});
li&&li.addEventListener('click',e=>{e.stopPropagation();li.classList.toggle('z')});
lb&&lb.addEventListener('click',()=>{lb.classList.remove('open');document.body.style.overflow=''});
addEventListener('keydown',e=>{if(e.key==='Escape'&&lb){lb.classList.remove('open');document.body.style.overflow=''}});
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv,.himg,.pimg').forEach(el=>io.observe(el));

/* fon-06-12: Schalter entfernt, alte Wahl löschen */
try{localStorage.removeItem('saleh_bg')}catch(e){}

/* 22-12 Variante 2: Umschalter, Unterschrift, Strähne */
(function(){
 var H=document.documentElement;
 function setV(v){H.setAttribute('data-v',v);try{localStorage.setItem('saleh-v',v)}catch(e){}
  document.querySelectorAll('.vsw button').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-set')===v?'true':'false')});
  if(v==='2')start()}
 document.querySelectorAll('.vsw button').forEach(function(b){b.addEventListener('click',function(){setV(b.getAttribute('data-set'))})});
 var NS='http://www.w3.org/2000/svg',hero=document.querySelector('.hero2'),st1=document.querySelector('.st1'),st2=document.querySelector('.st2');
 var ruhig=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 function grad(svg,id,x1,x2){var d=document.createElementNS(NS,'defs'),g=document.createElementNS(NS,'linearGradient');
  g.setAttribute('id',id);g.setAttribute('gradientUnits','userSpaceOnUse');g.setAttribute('x1',x1);g.setAttribute('x2',x2);g.setAttribute('y1',0);g.setAttribute('y2',0);
  [['0','#3b2a22'],['.45','#8a5a3e'],['1','#ecd3aa']].forEach(function(s){var o=document.createElementNS(NS,'stop');o.setAttribute('offset',s[0]);o.setAttribute('stop-color',s[1]);g.appendChild(o)});
  d.appendChild(g);svg.appendChild(d)}
 function linie(svg,d,id,w,op){var p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('pathLength','1');p.setAttribute('stroke','url(#'+id+')');p.setAttribute('stroke-width',w);p.setAttribute('opacity',op);svg.appendChild(p)}
 var N=15;
 function r(i,k){var x=Math.sin(i*12.9898+k*78.233)*43758.5453;return x-Math.floor(x)}
 function baue1(){
  if(!hero||!st1)return;
  var hb=hero.getBoundingClientRect(),sv=hero.querySelector('.sigsvg').getBoundingClientRect(),tm=hero.querySelector('.team3').getBoundingClientRect();
  if(!sv.width)return;
  var sx=sv.width/688,px=sv.left-hb.left+683*sx,py=sv.top-hb.top+151*sx;
  st1.setAttribute('width',hb.width);st1.setAttribute('height',hb.height);st1.style.width=hb.width+'px';st1.style.height=hb.height+'px';
  st1.innerHTML='';
  var mobil=hb.width<900*1.0&&window.innerWidth<=900,i,y,d,ex,band;
  if(!mobil){
   band=tm.bottom-hb.top+8;ex=tm.right-hb.left;var gx=tm.left-hb.left-44;
   grad(st1,'sg1',px,ex);
   for(i=0;i<N;i++){y=band+i*(70/(N-1))+ (r(i,1)-.5)*4;
    d='M'+px+' '+(py+(i-N/2)*.25)+' C'+(px+(gx-px)*.75)+' '+(py+8+i*.5)+' '+(gx+i*.5)+' '+(band-110+i*2)+' '+(gx+14+i*1.4)+' '+(band+i*2.4)+
      ' S'+(gx+(ex-gx)*.55)+' '+(y+(r(i,2)-.5)*16)+' '+(ex-(r(i,3))*40)+' '+(y+(r(i,4)-.5)*10);
    linie(st1,d,'sg1',(0.7+r(i,5)*0.9).toFixed(2),(0.55+r(i,6)*0.45).toFixed(2))}
  }else{
   var top=sv.bottom-hb.top+6,lx=hb.width*0.04;band=36;
   grad(st1,'sg1',px,lx);
   for(i=0;i<N;i++){y=top+i*(band/(N-1))+(r(i,1)-.5)*2.5;
    d='M'+px+' '+(py+(i-N/2)*.2)+' C'+(px+18)+' '+(py+12)+' '+(px+8)+' '+(y-2)+' '+(px-30)+' '+(y)+
      ' S'+(lx+(px-lx)*.45)+' '+(y+(r(i,2)-.5)*8)+' '+(lx+r(i,3)*28)+' '+(y+(r(i,4)-.5)*5);
    linie(st1,d,'sg1',(0.6+r(i,5)*0.7).toFixed(2),(0.55+r(i,6)*0.45).toFixed(2))}
  }
 }
 function baue2(){
  if(!st2)return;var b=st2.getBoundingClientRect(),W=b.width,Hh=b.height;if(!W)return;
  st2.setAttribute('viewBox','0 0 '+W+' '+Hh);st2.innerHTML='';grad(st2,'sg2',0,W);
  var M=18,i,x0=W*0.02,y0=Hh*0.5;
  for(i=0;i<M;i++){var t=i/(M-1),ye=Hh*0.08+t*Hh*0.84,a=(r(i,7)-.5)*Hh*0.5;
   var d='M'+x0+' '+(y0+(t-.5)*6)+' C'+(W*0.22)+' '+(y0+(t-.5)*30-a*.3)+' '+(W*0.38)+' '+(y0-Hh*0.32+(t-.5)*Hh*0.5+a)+' '+(W*0.55)+' '+(y0+(t-.5)*Hh*0.62)+
     ' S'+(W*0.84)+' '+(ye+(r(i,8)-.5)*Hh*0.2)+' '+(W*(0.94+r(i,9)*0.05))+' '+ye;
   linie(st2,d,'sg2',(0.8+r(i,5)*1.1).toFixed(2),(0.5+r(i,6)*0.5).toFixed(2))}
 }
 var gestartet=false;
 function start(){
  if(gestartet||!hero)return;gestartet=true;
  baue1();
  var img=hero.querySelector('.sigimg');
  if(ruhig){img.removeAttribute('mask');st1.classList.add('go');}
  else{hero.classList.add('go');st1.classList.add('go');setTimeout(function(){img.removeAttribute('mask')},1300)}
  if(st2){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){baue2();st2.classList.add('go');io.disconnect()}})},{threshold:.35});io.observe(st2)}
 }
 var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(gestartet){baue1();if(st2&&st2.classList.contains('go'))baue2()}},150)});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(gestartet)baue1()});
 window.addEventListener('load',function(){if(gestartet)baue1()});
 setV(H.getAttribute('data-v')==='2'?'2':'1');
})();

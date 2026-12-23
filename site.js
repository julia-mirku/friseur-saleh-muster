document.documentElement.classList.add('js');
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
/* umbruch-22-12: die letzten zwei Wörter eines Absatzes bleiben zusammen */
$$('main p,main q').forEach(e=>{const n=e.lastChild;if(!n||n.nodeType!==3)return;if(/^ \S{1,24}\s*$/.test(n.data)){n.data='\u00a0'+n.data.slice(1);return}const m=n.data.match(/^([\s\S]*\S) (\S{1,24}\s*)$/);if(m&&m[1].split(' ').length>3&&!/\u00a0/.test(m[2])&&!m[2].includes('@'))n.data=m[1]+'\u00a0'+m[2]});
/* burger */
const menu=an=>{document.body.classList.toggle('mopen',an);document.body.style.overflow=an?'hidden':''};
$('.burger')?.addEventListener('click',()=>menu(!document.body.classList.contains('mopen')));
$$('.mnav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('mopen'))menu(false)});
addEventListener('resize',()=>{if(document.body.classList.contains('mopen')&&!$('.burger').offsetWidth)menu(false)});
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
 if(fix[md])return{/* feiertage-2027 */a:1,n:fix[md]};
 const dd=Math.round((x-ostern(x.getFullYear()))/864e5),bew={'-2':'Karfreitag','1':'Ostermontag','39':'Christi Himmelfahrt','50':'Pfingstmontag','60':'Fronleichnam'};return bew[dd]?{a:1,n:bew[dd]}:null};
$$('.js-today').forEach(el=>{const st=$('.st',el),hs=$('.hs',el),dot=$('.dot',el),h=H[td],b=besonders(0);
 if(h&&b&&b.a){dot.classList.add('af');st.textContent='Heute Zeiten\u00a0auf\u00a0Anfrage';hs.textContent=b.n;return}
 if(h&&!b&&hr>=h[0]&&hr<h[1]){st.textContent='Jetzt geöffnet';hs.textContent='heute bis '+f(h[1])+'\u00a0Uhr';return}
 dot.classList.add('zu');
 if(h&&!b&&hr<h[0]){st.textContent='Heute ab '+f(h[0])+'\u00a0Uhr';hs.textContent='bis '+f(h[1])+'\u00a0Uhr';return}
 const zu=j=>{const s=besonders(j);return !H[(td+j)%7]||(s&&!s.a)};
 let k=1;while(k<60&&zu(k))k++;const n=(td+k)%7,bk=besonders(k),sp=[...Array(k).keys()].some(j=>j>0&&H[(td+j)%7]);
 st.textContent=b?'Heute geschlossen':'Gerade geschlossen';
 hs.textContent=(b?b.n+' · ':'')+(bk?(k===1?'morgen':DL[n])+' '+bk.n+': Zeiten\u00a0auf\u00a0Anfrage':(sp?'regulär wieder '+DL[n]+' ab ':'öffnet '+(k===1?'morgen':DL[n])+' ')+f(H[n][0])+'\u00a0Uhr')});
$$('.week').forEach(w=>{const di=w.nextElementSibling;
 [1,2,3,4,5,6,0].forEach(d=>{const b=document.createElement('button'),s=H[d]&&besonders((d-td+7)%7);b.type='button';b.innerHTML=DN[d]+'<small>'+(s?(s.a?'auf Anfrage':'Feiertag'):(H[d]?H[d][0]+'–'+H[d][1]:'zu'))+'</small>';if(!H[d]||(s&&!s.a))b.classList.add('zu');b.dataset.d=d;w.appendChild(b)});
 const pick=d=>{const o=(d-td+7)%7,s=H[d]&&besonders(o),x=tag(o);$$('button',w).forEach(b=>b.classList.toggle('on',+b.dataset.d===d));
  di.innerHTML=(d===td?'<b>Heute</b> · ':'')+DL[d]+(s?', '+x.getDate()+'.'+(x.getMonth()+1)+'. '+s.n+': '+(s.a?'<b>Zeiten\u00a0auf\u00a0Anfrage</b>':'geschlossen'):': '+(H[d]?'<b>'+f(H[d][0])+' – '+f(H[d][1])+' Uhr</b>':'geschlossen'))};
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
/* 22-12: Text im ersten Bild erst einblenden, wenn seine Schriften da sind (höchstens 0,9 s), sonst springt die Überschrift */
const warten=document.documentElement.classList.contains('frueh')&&document.fonts?$$('.hero .rv'):[];
$$('.rv,.himg,.pimg').forEach(el=>warten.includes(el)||io.observe(el));
if(warten.length){document.body.offsetHeight;Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,900))]).then(()=>warten.forEach(el=>io.observe(el)))}

/* fon-06-12: Schalter entfernt, alte Wahl löschen */
try{localStorage.removeItem('saleh_bg')}catch(e){}

/* Team NISMO: pages that grow out of their cards, a Back that shrinks them home, and a menu that opens from its button.
   View Transitions API where the browser has it; without it the page simply swaps. Only transform and opacity animate. */
{
const $=i=>document.getElementById(i),N=window.NISMO,UI=window.UI,H=document.documentElement;
const still=matchMedia('(prefers-reduced-motion:reduce)');
const page=$('page'),pgb=$('pgb'),back=$('pgback'),crumb=$('pgcrumb'),main=document.querySelector('main'),foot=document.querySelector('.foot');
const baseTitle=document.title,esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),pad=n=>String(n).padStart(2,'0');

/* ---------- content ---------- */
const TAGNAME={orange:'Orange finish',white:'White finish',close:'Close-up'};
/* from the team's own sponsorship proposal */
const UNI=(d,r)=>[['Department',d+', MUET'],['Roll no.',r],['Year','1st'],['Semester','2nd']];
const BIO={'mustafa-ali':[UNI('Mechatronics Engineering','108'),'Ghulam Nabi told him and Shahzaib about Race Pakistan. Mustafa brought in Ahmed Raza and Farhan, and the team chose him as lead unanimously.'],
 'ahmed-raza-siyal':[UNI('Civil Engineering','213'),'Mustafa’s close friend. His one condition for joining: if we register, we register to win.'],
 'shahzaib-ali':[UNI('Mechatronics Engineering','24'),'Ghulam Nabi’s classmate, and one of the first three to sign up.'],
 'ghulam-nabi':[UNI('Mechatronics Engineering','23'),'He found Race Pakistan online and told his classmates Mustafa and Shahzaib. That is how NISMO started.'],
 'ahmed-mujtaba':[[['Education','A Level graduate, Blue Jays'],['Ambition','Aspiring mathematician']],'Farhan’s cousin, who joined straight after finishing his A Levels.'],
 'farhan-ahmed':[UNI('Mechatronics Engineering','20'),'Mustafa’s classmate. He joined and brought his cousin Ahmed Mujtaba.']};
const SPOT=['Large logo on the side of the car, and our team name carries yours.','Small logo on the side of the car.','Not on the car. Your logo goes on our event board at the stand.'];
const TYPES={
 photo:{all:()=>N.PICS.map(p=>p[0]),list:k=>{const s=N.shown();return s.includes(k)?s:N.PICS.map(p=>p[0])},back:'Back to the gallery',home:'gallery',noun:'Render'},
 team:{all:()=>N.TEAM.map(t=>t[0]),list:()=>N.TEAM.map(t=>t[0]),back:'Back to the team',home:'team',noun:'Member'},
 package:{all:()=>N.TIERS.map(t=>t[0].toLowerCase()),list:()=>N.TIERS.map(t=>t[0].toLowerCase()),back:'Back to the packages',home:'sponsors',noun:'Package'}};
const parse=(h=location.hash)=>{const m=/^#\/(photo|team|package)\/([\w-]+)$/.exec(h||'');return m&&TYPES[m[1]].all().includes(m[2])?{t:m[1],k:m[2]}:null};

function render(t,k){
 const T=TYPES[t],L=T.list(k),i=L.indexOf(k),prev=L[i-1],next=L[i+1];let h='',title='';
 if(t==='photo'){const p=N.PICS.find(x=>x[0]===k);title=p[1];
  h=`<article class="pg pg-photo"><div class="pg-shot vfw" data-vt="shot"><img src="${A('img/'+k+'.webp')}" alt="${esc(p[1])}" draggable="false"><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i><b class="lbn">${pad(i+1)} / ${pad(L.length)}</b></div>
  <div class="pg-info"><h1 id="pgh" tabindex="-1">${esc(p[1])}</h1><ul class="chips">${N.TAGS[k].split(' ').map(x=>`<li>${TAGNAME[x]}</li>`).join('')}</ul>
  <div class="pg-like"><button class="heart" type="button" data-like aria-pressed="${N.liked(k)}" aria-label="Like: ${esc(p[1])}">${UI.heartHTML()}</button><span>${N.liked(k)?'In your favourites':'Tap the heart to keep it in your favourites'}</span></div>`}
 if(t==='team'){const m=N.TEAM.find(x=>x[0]===k),b=BIO[k];title=m[1];
  h=`<article class="pg pg-mem"><div class="mph" data-vt="shot"><img src="${A('img/'+k+'.webp')}" alt="${esc(m[1])}"></div>
  <div class="pg-info"><h1 id="pgh" tabindex="-1" data-vt="title">${esc(m[1])}</h1><p class="role">${esc(m[2])}</p>
  <dl class="mfacts">${b[0].map(([l,v],n)=>`<div${n===0||b[0].length<4?' class="wide"':''}><dt>${l}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
   <div class="more"><button class="mmore-b" type="button" data-more aria-expanded="false" aria-controls="mmore">More details<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6"/></svg></button><div class="mmore" id="mmore" hidden><h2>How they joined</h2><p>${b[1]}</p></div></div>
  <div class="pg-act">${k==='mustafa-ali'?'<button class="btn hot" type="button" data-ask="0">Talk to Mustafa about sponsoring</button><button class="btn" type="button" data-card>Save team card</button>':'<button class="btn hot" type="button" data-card>Save team card</button>'}</div>`}
 if(t==='package'){const j=N.TIERS.findIndex(x=>x[0].toLowerCase()===k),x=N.TIERS[j];title=x[0]+' package';
  h=`<article class="pg pg-pack"><div class="pk-hero ${k}${x[4]?' taken':''}" data-vt="shot"><h1 id="pgh" tabindex="-1" data-vt="title">${x[0]}</h1><strong data-vt="price">${x[4]?'Taken by '+x[4]:'PKR '+x[1]}</strong><p>${x[4]?'Our title partner for Race Pakistan 2027.':'For one season'+(j===0?'. There is only one title partner.':'.')}</p></div>
  <div class="pk-body"><section><h2>What you get</h2><ul class="ticks">${x[2].map(y=>`<li>${y}</li>`).join('')}</ul></section>
  <section><h2>Where your logo goes</h2><p>${SPOT[j]}</p><div class="pk-mock s${j}" aria-hidden="true"><img src="${A('img/side.webp')}" alt="">${j<2?`<span class="pk-logo">${x[4]?'Blue Jays':'Your logo'}</span>`:'<span class="pk-board">Your logo</span>'}</div></section></div>
  <div class="pg-info" style="padding:24px"><div class="pg-act" style="margin:0">${x[4]?'<a class="btn hot" href="#bluejays" data-home>Meet Blue Jays</a>':`<button class="btn hot" type="button" data-ask="${j}">Ask about ${x[0]}</button>`}<a class="btn" href="${A('docs/NISMO-sponsorship-proposal.pdf')}" data-pdf>Download the proposal</a></div>`}
 h+=`<nav class="pg-nav" aria-label="More">${['Previous','Next'].map((w,d)=>{const to=d?next:prev;return to?`<a class="btn" href="#/${t}/${to}" data-step="${d?1:-1}">${w}</a>`:`<span class="btn" aria-hidden="true" disabled>${w}</span>`}).join('')}</nav></div></article>`;
 pgb.innerHTML=h;back.querySelector('span').textContent=T.back;back.href='#'+T.home;crumb.textContent=`${T.noun} ${i+1} of ${L.length}`;document.title=`${title} | Team NISMO`;
 const lk=pgb.querySelector('[data-like]');if(lk)lk.addEventListener('click',()=>{const on=N.like(k);UI.heartSet(lk,on,!still.matches);lk.nextElementSibling.textContent=on?'In your favourites':'Tap the heart to keep it in your favourites';if(on&&!still.matches)burst(lk)});
 if(t==='photo')swipe(pgb.querySelector('.pg-shot'),prev,next,t)}

/* ---------- which elements morph: the card's picture and title, and the page's ---------- */
function card(t,k){
 if(t==='photo'){const el=document.querySelector(`#gal .tile[data-k="${k}"]`);return el&&!el.hidden?{shot:el.querySelector('.open'),focus:el.querySelector('.open')}:null}
 if(t==='team'){const a=document.querySelector(`#crew a[href="#/team/${k}"]`);return a?{shot:a.querySelector('.ph'),title:a.querySelector('h3'),focus:a}:null}
 const d=document.querySelector(`#tiers .tier[data-k="${k}"]`);return d?{shot:d,title:d.querySelector('h3'),price:d.querySelector('strong'),focus:d.querySelector('.stretch')}:null}
const onPage=()=>({shot:pgb.querySelector('[data-vt=shot]'),title:pgb.querySelector('[data-vt=title]'),price:pgb.querySelector('[data-vt=price]')});
function name(set,t,k){if(!set)return;for(const p of['shot','title','price'])if(set[p]){set[p].style.viewTransitionName=`${t}-${k}${p==='shot'?'':'-'+p}`;set[p].style.viewTransitionClass=p==='price'?'title':p}}
function unname(){document.querySelectorAll('[style*="view-transition"]').forEach(e=>{if(e.id==='nav')return;e.style.viewTransitionName='';e.style.viewTransitionClass=''})}

/* ---------- one transition helper: interruptible, tagged with its direction ---------- */
let vt=null;
function swap(dir,update,from,to){
 if(vt)vt.skipTransition();
 if(!document.startViewTransition){update();return Promise.resolve()}
 const morph=!still.matches&&(dir==='forward'||dir==='back');H.dataset.dir=still.matches?'fade':dir;
 if(morph)from&&from();
 const v=vt=document.startViewTransition(()=>{unname();update();if(morph)to&&to()});
 v.finished.finally(()=>{if(vt===v){vt=null;unname();delete H.dataset.dir}});
 return v.updateCallbackDone}

/* ---------- open, step, close ---------- */
let cur=null,pushed=false;
function showPage(){page.hidden=false;H.classList.add('paged');main.inert=true;foot.inert=true;page.scrollTop=0}
function hidePage(){page.hidden=true;H.classList.remove('paged');main.inert=false;foot.inert=false;pgb.innerHTML='';document.title=baseTitle}
function open(t,k,how={}){
 const was=cur;cur={t,k};
 if(how.push){try{history.pushState({nismo:1},'',`#/${t}/${k}`);pushed=true}catch{}}
 const update=()=>{render(t,k);showPage()};
 const done=was?swap(how.dir||'fade',update):swap('forward',update,()=>name(card(t,k),t,k),()=>name(onPage(),t,k));
 done.then(()=>{const h=$('pgh');h&&h.focus({preventScroll:true});document.dispatchEvent(new CustomEvent('nismo:page',{detail:{t,k}}))})}
function close(how={}){
 if(!cur)return;const{t,k}=cur,c=card(t,k);cur=null;
 if(how.instant){hidePage();return}
 swap('back',hidePage,()=>name(onPage(),t,k),()=>name(c,t,k)).then(()=>{c&&c.focus&&c.focus.focus({preventScroll:true})})}
function leave(){if(pushed&&history.state&&history.state.nismo){history.back();return}try{history.replaceState(null,'',location.pathname+location.search)}catch{}close()}

/* clicks on any card or page link */
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#/"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;const r=parse(a.getAttribute('href'));if(!r)return;e.preventDefault();
 if(!cur)return open(r.t,r.k,{push:true});
 try{history.replaceState({nismo:1},'',`#/${r.t}/${r.k}`)}catch{}open(r.t,r.k,{dir:+(a.dataset.step||1)>0?'next':'prev'})});
/* any other in-page link while a page is open: close it at once, then let the link do its job */
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]:not([href^="#/"])');if(!a||!cur||a===back)return;try{history.replaceState(null,'',location.pathname+location.search)}catch{}close({instant:true})},true);
back.addEventListener('click',e=>{e.preventDefault();leave()});
addEventListener('popstate',()=>{const r=parse();if(r){if(!cur)open(r.t,r.k);else if(r.t!==cur.t||r.k!==cur.k)open(r.t,r.k,{dir:'fade'})}else if(cur)close()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&cur&&!document.querySelector('dialog[open]')){e.preventDefault();leave()}});
pgb.addEventListener('click',e=>{const ask=e.target.closest('[data-ask]');if(ask){N.openSheet(+ask.dataset.ask);return}
  const mb=e.target.closest('[data-more]');if(mb){const box=document.getElementById(mb.getAttribute('aria-controls')),on=mb.getAttribute('aria-expanded')!=='true';mb.setAttribute('aria-expanded',on);box.hidden=!on;box.classList.remove('in');if(on){void box.offsetWidth;box.classList.add('in')}return}
 if(e.target.closest('[data-card]')&&cur&&cur.t==='team'){N.teamCard(N.TEAM.findIndex(x=>x[0]===cur.k));return}
 if(e.target.closest('[data-pdf]')){const a=document.querySelector('a.pdf');if(a){e.preventDefault();a.click()}}});
/* a shared link straight to a page */
{const r=parse();if(r)open(r.t,r.k)}

/* ---------- swipe between renders; past the first or last one it stretches and springs back ---------- */
function swipe(el,prev,next,t){if(!el)return;const img=el.querySelector('img');let s=null;
 el.addEventListener('pointerdown',e=>{if(e.button)return;s={x:e.clientX,dx:0,t:e.timeStamp};img.getAnimations().forEach(a=>a.cancel())});
 el.addEventListener('pointermove',e=>{if(!s)return;let dx=e.clientX-s.x;if((dx>0&&!prev)||(dx<0&&!next))dx=Math.sign(dx)*Math.min(90,Math.pow(Math.abs(dx),.72));s.dx=dx;if(Math.abs(dx)>4)img.style.transform=`translateX(${dx}px) rotate(${(dx*.012).toFixed(2)}deg)`});
 const up=()=>{if(!s)return;const{dx}=s,T=img.style.transform;s=null;const to=dx<-70?next:dx>70?prev:null;
  if(to){img.style.transform='';try{history.replaceState({nismo:1},'',`#/${t}/${to}`)}catch{}open(t,to,{dir:dx<0?'next':'prev'})}
  else if(T){img.style.transform='';if(!still.matches)img.animate([{transform:T},{transform:'translateX(-3px)'},{transform:'none'}],{duration:360,easing:'cubic-bezier(.34,1.32,.64,1)'})}};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('pointerleave',up)}
addEventListener('keydown',e=>{if(!cur||cur.t!=='photo'||document.querySelector('dialog[open]'))return;const a=pgb.querySelector(`[data-step="${e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0}"]`);if(a&&a.tagName==='A')a.click()});

/* ---------- a like sends a small burst of sparks along curved paths ---------- */
function burst(btn){const b=document.createElement('span');b.className='burst';b.setAttribute('aria-hidden','true');
 b.innerHTML=Array.from({length:7},(_,i)=>{const a=-150+i*20,r=38+(i%2)*12;return`<i style="--x:${(Math.cos(a*Math.PI/180)*r).toFixed(0)}px;--y:${(Math.sin(a*Math.PI/180)*r).toFixed(0)}px;--dl:${(i*.012).toFixed(3)}s"></i>`}).join('');
 btn.append(b);setTimeout(()=>b.remove(),700)}

/* ---------- the menu: a glass panel that grows out of the hamburger, and shrinks back into it ---------- */
{const nav=$('nav'),bt=$('burger'),menu=$('menu');
 function origin(){const r=bt.getBoundingClientRect(),cs=getComputedStyle(menu),w=menu.offsetWidth,left=innerWidth-parseFloat(cs.right||0)-w,top=parseFloat(cs.top||0);
  menu.style.transformOrigin=`${Math.round(r.left+r.width/2-left)}px ${Math.round(r.top+r.height/2-top)}px`}
 function set(v){if(v)origin();nav.classList.toggle('open',v);bt.setAttribute('aria-expanded',v);
  if(v)setTimeout(()=>{const a=menu.querySelector('a');a&&a.focus({preventScroll:true})},60);else if(menu.contains(document.activeElement))bt.focus({preventScroll:true})}
 bt.onclick=()=>set(!nav.classList.contains('open'));
 nav.addEventListener('click',e=>{if(e.target===nav&&nav.classList.contains('open'))set(false)});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){set(false)}});
 addEventListener('resize',()=>{if(nav.classList.contains('open'))origin()})}

/* ---------- exaggeration and anticipation on the contact form ---------- */
{const f=$('form');if(f){document.addEventListener('pointerdown',e=>{const b=e.target.closest('#wa,#gm');if(b&&!still.matches){b.classList.remove('windup');void b.offsetWidth;b.classList.add('windup')}});
 document.addEventListener('nismo:invalid',()=>{if(still.matches)return;f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake')});
 f.addEventListener('animationend',()=>f.classList.remove('shake'))}}

/* ---------- share menu in the 3D view: opens from its button, one choice per row ---------- */
{const b=$('share'),p=$('shpop');if(b&&p){const set=v=>{b.setAttribute('aria-expanded',v);p.classList.toggle('open',v);if(v)setTimeout(()=>p.querySelector('button').focus({preventScroll:true}),40)};
 b.addEventListener('click',e=>{e.stopPropagation();set(b.getAttribute('aria-expanded')!=='true')});
 p.addEventListener('click',()=>set(false));document.addEventListener('click',e=>{if(!e.target.closest('.shr'))set(false)});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&b.getAttribute('aria-expanded')==='true'){set(false);b.focus({preventScroll:true})}})}}
}

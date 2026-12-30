{const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)'),Car=window.Stage;
const h2o=s=>s.replace(/CO₂/g,'CO<sub>2</sub>');
const rig=$('home'),stage=$('stage'),nav=$('nav');
/* ---------- content ---------- */
const PAINTS=[['molten','Molten orange','#ff6400'],['pearl','Pearl white','#f7f4f1'],['chrome','Liquid chrome','linear-gradient(160deg,#fdfdfe,#8f959d 48%,#eef0f2 54%,#b9bec5)'],['flame','Flame fade','linear-gradient(100deg,#fbf8f5 30%,#ff6400 70%)']];
const VIEWS=[['hero','3/4'],['front','Front'],['side','Side'],['rear','Rear'],['top','Top'],['under','Under']];
const PARTS=[
 ['nose','Nose and front wing','The low wing and pointed nose guide the air around the front wheels instead of into them.'],
 ['body','Body','Shaped from the official foam block that every team starts with. One smooth curve runs from nose to tail.'],
 ['wheels','Wheels','Four wheels on two axles. They have to roll straight and freely for the whole 20 metres.'],
 ['wing','Rear wing','An arched wing that follows the curve of the body, with a plate at each end to keep the air clean behind the car.'],
 ['power','CO₂ power','A 12 g cartridge sits in the tail. The organisers supply the same cartridge to every team, so the design makes the difference.']];
const POINTS=[['Racing',300,'Three official runs, scored on the average time.'],['Engineering presentation',200,'We defend our design in front of a technical panel.'],['Business presentation',200,'We pitch our strategy and answer the judges.'],['Engineering portfolio',100,'Research, CAD, simulation, making and testing.'],['Business portfolio',100,'Budget, sponsors, promotion and planning.'],['Paddock inspection',50,'Judges look over our stand.']];
const TEAM=[['mustafa-ali','Mustafa Ali','Team Lead and Sponsorship Manager'],['ahmed-mujtaba','Ahmed Mujtaba','Technical Lead and Business Strategist'],['shahzaib-ali','Shahzaib Ali','Media and Marketing Head'],['ahmed-raza-siyal','Ahmed Raza Siyal','Financial Manager'],['ghulam-nabi','Ghulam Nabi','Manufacturing and CAD'],['farhan-ahmed','Farhan Ahmed','Manufacturing and CAD']];
const STORY=[['Finding the race','Ghulam Nabi, a Mechatronics student at MUET, came across Race Pakistan and told his classmates Mustafa and Shahzaib.'],['Setting the goal','Mustafa called Ahmed Raza, who studies Civil Engineering at MUET. His one condition: if we register, we register to win.'],['Completing the team','Classmate Farhan joined and brought his cousin Ahmed Mujtaba, fresh from his A Levels. Six members, each with a role.']];
const TIERS=[
 ['Inferno','90,000',['Title partner: “Team NISMO, powered by” your brand','More posts and mentions than any other sponsor','Larger logo on the team shirt','Logo on our team cars and builds','Dedicated content and feature posts','Top visibility at all events'],b=>'Title partner. We race as Team NISMO, powered by '+b+'.','Blue Jays School System'],
 ['Flame','65,000',['Brand mention in team content','Regular posts and features on our channels','Logo on the team shirt','Small logo on our team cars','Visibility at major events'],b=>b+' on the team shirt, with a small logo on the car.'],
 ['Spark','30,000',['Brand mention in selected posts','Social media shoutouts on a couple of occasions','Logo displayed at events'],b=>b+' displayed at our events and mentioned in selected posts.']];
const PICS=[['g8','All four paint finishes side by side',1],['g2','White car from the side in an orange studio',0,'50% 70%'],['g3','Rear of the orange car with the CO₂ cartridge in place',0,'50% 80%'],['g4','Chrome nose and front wing',0,'50% 62%'],['g7','White-to-orange car from above'],['g10','White car seen head on',0,'50% 56%'],['g5','Orange side panel with the NISMO logo',0,'50% 70%'],['g1','Orange car in front of a glowing sun',1],['g6','Rear wing and back wheel of the white car',0,'50% 60%'],['g9','The orange car at speed between two light strips']];
const TAGS={g8:'orange white',g2:'white',g3:'orange close',g4:'close',g7:'orange white',g10:'white',g5:'orange close',g1:'orange',g6:'white close',g9:'orange'};
const DASH=[['NISMO',1.1,'side-o.webp',1],['Electric hypercar',1.61,'gt.webp'],['Formula 1 car',1.93,'open.webp'],['Usain Bolt',2.89,'']];
const RUNNER='<svg viewBox="0 0 70 100"><g fill="none" stroke="#1c0f08" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M42 34 31 60l16 13-5 22M31 60 22 78 6 82M40 36 24 42l-4 14M42 36l10 13 13-5"/></g><circle cx="47" cy="17" r="9.5" fill="#1c0f08"/></svg>';

$('sw').innerHTML=PAINTS.map((p,i)=>`<button role="radio" aria-checked="${!i}" aria-label="${p[1]}" title="${p[1]}" data-p="${p[0]}"><i style="--c:${p[2]}"></i></button>`).join('');
$('views').innerHTML=VIEWS.map((v,i)=>`<button data-v="${v[0]}" aria-pressed="${!i}">${v[1]}</button>`).join('');
$('parts').innerHTML=PARTS.map((p,i)=>`<div><button data-part="${p[0]}" aria-expanded="${!i}" aria-controls="p-${p[0]}">${h2o(p[1])}</button><section id="p-${p[0]}"><p>${h2o(p[2])}</p></section></div>`).join('');
$('hots').innerHTML=PARTS.map((p,i)=>`<button data-part="${p[0]}" aria-pressed="${!i}" aria-label="Show: ${p[1]}" tabindex="-1"><i></i></button>`).join('');
$('pts').innerHTML=POINTS.map((p,k)=>`<li><span>${p[0]}</span><em>${p[1]}</em><small>${p[2]}</small><u><i style="--w:${p[1]/3}%;--k:${k}"></i></u></li>`).join('');
$('crew').innerHTML=TEAM.map(t=>`<li><a class="mem" href="#/team/${t[0]}"><div class="ph sk"><img src="${A('img/'+t[0]+'.webp')}" alt="" width="560" height="700"></div><h3>${t[1]}</h3><p>${t[2]}</p></a></li>`).join('');
if($('how'))$('how').innerHTML=STORY.map(s=>`<li><b>${s[0]}</b><p>${s[1]}</p></li>`).join('');
$('tiers').innerHTML=TIERS.map((t,i)=>`<div class="tier${t[4]?' taken':''}" style="--i:${i}" data-k="${t[0].toLowerCase()}"><h3><a class="stretch" href="#/package/${t[0].toLowerCase()}">${t[0]}</a></h3><strong>${t[4]?'Taken by '+t[4]:'PKR '+t[1]}</strong><ul>${t[2].map(x=>`<li>${x}</li>`).join('')}</ul>${t[4]?'<a class="btn" href="#bluejays">Meet our title sponsor</a>':`<button class="btn${i===1?' hot':' mag'}" type="button" data-sheet="${i}">Ask about ${t[0]}</button>`}</div>`).join('');
{const open=TIERS.map((t,i)=>i).filter(i=>!TIERS[i][4]);$('pick').lastElementChild.innerHTML=open.map((i,n)=>`<label><input type="radio" name="tier" id="tier-${i}" value="${i}"${n?'':' checked'}>${TIERS[i][0]}</label>`).join('')}
$('lanes').innerHTML=DASH.map(d=>{const t=d[1].toFixed(d[3]?1:2).replace(/(\.\d)0$/,'$1')+' s';return`<li${d[3]?' class="me"':''}><span class="nm">${d[0]}</span><div class="tk"><div class="run"><span class="tr"></span>${d[2]?`<img src="${A('img/'+d[2])}" alt="">`:RUNNER}</div></div><b class="tm" data-t="${t}">${t}</b></li>`}).join('');

/* tap pill glide on every segmented control */
for(const g of[$('views'),$('tabs'),$('gf'),$('pick').lastElementChild,$('topics')])UI.pill(g);

/* number odometers */
const chapOdo=[...document.querySelectorAll('.nums dd')].map(dd=>{const s=document.createElement('span');s.textContent=dd.firstChild.textContent;dd.firstChild.replaceWith(s);return UI.odo(s)});
{const n=new Date(),d=Math.round((new Date(2027,0,30)-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5),e=$('days').firstElementChild;if(d>0){e.textContent=d;$('dl').textContent=d===1?'day to go':'days to go'}else{e.remove();$('dl').textContent=d>=-1?'Race weekend is here':'Race weekend was'}}
const raceOdo=[...document.querySelectorAll('#days .n,#pts em')].map(UI.odo);
new IntersectionObserver((es,io)=>{if(es[0].isIntersecting){raceOdo.forEach(o=>o.go());$('ptsc').classList.add('seen');io.disconnect()}},{threshold:.25}).observe($('race'));

/* ---------- the studio ---------- */
let part='nose',ch=-1,ready=false,paintK='molten',chapDone=false;
const seg=$('views');
function segTo(s,b){for(const x of s.querySelectorAll('button'))x.setAttribute('aria-pressed',x===b);UI.pill(s).upd()}
const viewTo=k=>segTo(seg,k?seg.querySelector(`[data-v=${k}]`):null);
function slots(){return['s0','s1','s2','s3'].map(i=>{const s=$(i).getBoundingClientRect(),p=$(i).closest('section').getBoundingClientRect();return{x:s.left-p.left,y:s.top-p.top,w:s.width,h:s.height}})}
const hot=[...$('hots').children],pz=()=>stage.clientWidth<=500?.7:stage.clientWidth<=860?.54:stage.clientWidth<1120?.82:stage.clientHeight<780?.8:1;
function frame(){if(ch!==3)return;const w=stage.clientWidth;for(const b of hot){const p=Car.project(b.dataset.part),v=p.face>-.12;b.style.transform=`translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`;b.style.opacity=v?1:0;b.style.pointerEvents=v&&p.x>0&&p.x<w?'auto':'none'}}
function pick(k){part=k;for(const b of document.querySelectorAll('[data-part]')){const s=b.dataset.part===k;b.setAttribute(b.parentNode===$('hots')?'aria-pressed':'aria-expanded',s)}ready&&Car.part(k,pz())}
document.addEventListener('click',e=>{const b=e.target.closest('[data-part]');if(b)pick(b.dataset.part)});
/* an orange car would vanish in the orange room, so it is re-sprayed on the way in */
let shown='molten';
function respray(){const k=ch===1&&(paintK==='molten'||paintK==='flame')?'pearl':paintK;if(k!==shown&&ready){shown=k;Car.paint(k)}}
const nosd=!(window.CSS&&CSS.supports('animation-timeline:scroll()'))||still.matches;if(nosd)document.documentElement.classList.add('nosd');
function scroll(){if(nosd)nav.classList.toggle('small',scrollY>100);
 const y=-rig.getBoundingClientRect().top,H=stage.clientHeight||1;if(stage.classList.contains('full'))return;
 const p=Math.min(3,Math.max(0,y/H));if(ready)Car.progress(p);const c=Math.round(p);
 if(c!==ch){ch=c;rig.dataset.ch=c;setSpin(false);respray();if(c===1&&!chapDone){chapDone=true;chapOdo.forEach(o=>o.go())}if(ready){if(c===3)Car.part(part,pz());if(c===0)viewTo('hero')}}
 nav.classList.toggle('solid',y>H*3.02);nav.classList.toggle('onhot',p>.55&&p<1.5)}
addEventListener('scroll',scroll,{passive:true});
function setSpin(v){const t=$('spin');if(t)t.setAttribute('aria-checked',v);ready&&Car.spin(v)}
$('spin').onclick=()=>setSpin($('spin').getAttribute('aria-checked')!=='true');
seg.onclick=e=>{const b=e.target.closest('button');if(b){$('tip').classList.add('off');setSpin(false);segTo(seg,b);ready&&Car.view(b.dataset.v)}};
$('sw').onclick=e=>{const b=e.target.closest('button');if(b)paint(b.dataset.p)};
$('sw').onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const a=[...$('sw').children],n=a[(a.indexOf(document.activeElement)+d+a.length)%a.length];n.focus();paint(n.dataset.p)};
function paint(k){const p=PAINTS.find(x=>x[0]===k)||PAINTS[0];paintK=p[0];for(const b of $('sw').children){const s=b.dataset.p===p[0];b.setAttribute('aria-checked',s);b.tabIndex=s?0:-1}$('paint').textContent=p[1];respray();try{localStorage.setItem('nismo-paint2',p[0])}catch{}}
const tools=$('tools'),homeT=tools.parentNode;let from=null;
function full(v){stage.classList.toggle('full',v);document.documentElement.style.overflow=v?'hidden':'';if(v){from=document.activeElement;stage.append(tools);tools.classList.add('infull');$('close').focus()}else{homeT.append(tools);tools.classList.remove('infull');from&&from.focus()}nav.style.visibility=v?'hidden':'';requestAnimationFrame(()=>{if(ready){Car.full(v);Car.slots(slots())}UI.pill(seg).upd(true);if(!v)scroll()})}
$('full').onclick=()=>full(!stage.classList.contains('full'));$('close').onclick=()=>full(false);
addEventListener('keydown',e=>{if(e.key==='Escape'){if(stage.classList.contains('full'))full(false);else if(nav.classList.contains('open'))menu(false)}
 if(e.key==='Tab'&&stage.classList.contains('full')){const f=[$('view'),$('close'),...tools.querySelectorAll('button')].filter(x=>x.tabIndex>=0),i=f.indexOf(document.activeElement);if(i<0||(!e.shiftKey&&i===f.length-1)||(e.shiftKey&&i===0)){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}}});
new ResizeObserver(()=>{if(ready)Car.slots(slots());scroll()}).observe(stage);
let saved=null;try{saved=localStorage.getItem('nismo-paint2')}catch{}{const q=new URLSearchParams(location.search).get('livery');if(PAINTS.some(p=>p[0]===q))saved=q}if(!PAINTS.some(p=>p[0]===saved))saved='molten';paintK=shown=saved;
/* skeleton handoff: a shimmering outline of the car holds its place until the 3D model is ready */
const ghost=$('ghost'),prog=p=>{$('ldt').textContent='Loading the 3D car, '+Math.round(p*100)+'%'};
const handoff=keep=>{ghost.classList.add('gone');setTimeout(()=>{ghost.remove();if(!keep)stage.classList.remove('flat')},still.matches?0:420);$('ldt').textContent=''};
paint(saved);scroll();
Car.init({canvas:$('view'),stage,slots:slots(),paint:saved,onFrame:frame,onProgress:prog,keep:!!window.__keep,still:!!window.__still,onDrag:()=>{$('tip').classList.add('off');setSpin(false);if(ch===0)viewTo(null)}})
.then(()=>{$('view').classList.add('on');handoff();ready=true;window.__ready=1;scroll();Car.kick();new IntersectionObserver(e=>Car.see(e[0].isIntersecting)).observe(stage)})
.catch(err=>{console.error(err);tools.remove();$('hots').remove();const i=new Image;i.alt='The NISMO race car in orange and white';i.className='still';i.onload=()=>handoff(true);i.src=A('img/still.webp');$('view').replaceWith(i);window.__ready=2});

/* text decode on the motto, once */
{let done=false;const go=()=>{if(!done){done=true;UI.decode($('motto'))}};(document.fonts?document.fonts.ready:Promise.resolve()).then(go);setTimeout(go,1200)}

/* ---------- navigation ---------- */
function menu(v){if(v){const r=$('burger').getBoundingClientRect();nav.style.setProperty('--ox',(r.left+r.width/2).toFixed(0)+'px');nav.style.setProperty('--oy',(r.top+r.height/2).toFixed(0)+'px')}nav.classList.toggle('open',v);$('burger').setAttribute('aria-expanded',v)}
$('burger').onclick=()=>menu(!nav.classList.contains('open'));$('menu').onclick=e=>e.target.closest('a')&&menu(false);nav.querySelector('.btn').addEventListener('click',()=>menu(false));
/* underline sweep: one underline slides to whichever section is on screen */
const uline=document.createElement('span');uline.className='uline';uline.setAttribute('aria-hidden','true');$('menu').append(uline);
const links=[...$('menu').querySelectorAll('a')];let curA=null;
function sweep(a){curA=a;if(!a){uline.classList.remove('on');return}const first=!uline.classList.contains('on');if(first)uline.style.transition='none';uline.style.setProperty('--ux',a.offsetLeft+'px');uline.style.setProperty('--us',(a.offsetWidth/100).toFixed(3));uline.classList.add('on');if(first){void uline.offsetWidth;uline.style.transition=''}}
const MAP={weight:'car','parts-s':'car',bluejays:'sponsors',dash:'car',vote:'gallery',lines:'gallery',faq:'sponsors',contact:'sponsors'},spy=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){const a=links.find(x=>x.hash==='#'+(MAP[e.target.id]||e.target.id))||null;for(const x of links)x===a?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current');sweep(a)}},{rootMargin:'-45% 0px -50%'});
for(const i of['home','car','weight','parts-s','bluejays','dash','arcade','gallery','vote','lines','team','race','sponsors','faq','contact'])spy.observe($(i));
addEventListener('resize',()=>curA&&sweep(curA));document.fonts&&document.fonts.ready.then(()=>curA&&sweep(curA));

/* ---------- 20 metres in real time: hold to fire, the button becomes the progress bar ---------- */
{const rows=[...$('lanes').children],b=$('dashgo'),MAX=Math.max(...DASH.map(d=>d[1]));let on=false;
 const go=()=>{if(on)return;on=true;UI.busy(b,true);const T=[];
  rows.forEach((r,i)=>{const run=r.querySelector('.run'),tr=r.querySelector('.tr'),out=r.querySelector('.tm'),t=DASH[i][1],d=r.querySelector('.tk').clientWidth-run.offsetWidth-8;run.getAnimations().forEach(a=>a.cancel());
   if(still.matches){run.style.transform=`translateX(${d}px)`;return}
   /* velocity tilt: the cars squat back as they launch, then level out */
   const k=i===0?[0,.06,.2,.4,.62,.83,1]:[0,.028,.111,.25,.444,.694,1],tl=i===3?null:i===0?[0,-6,-3.5,-1.5,-.5,0,0]:[0,-3,-1.8,-.8,-.3,0,0];
   run.animate(k.map((v,j)=>({transform:`translateX(${(v*d).toFixed(1)}px)`+(tl?` rotate(${tl[j]}deg)`:'')})),{duration:t*1000,fill:'forwards',easing:'linear'});
   tr.animate([{opacity:0,transform:'scaleX(0)'},{opacity:.9,transform:'scaleX(1)',offset:.5},{opacity:.8,transform:'scaleX(1)',offset:.9},{opacity:0,transform:'scaleX(.3)'}],{duration:t*1000+260,fill:'both'});T.push({out,t,txt:out.dataset.t})});
  if(still.matches){on=false;UI.busy(b,false,'Finished');return}
  const s=performance.now(),f=n=>{const e=(n-s)/1000;b.style.setProperty('--p',Math.min(1,e/MAX).toFixed(3));let live=false;for(const x of T){if(e<x.t){x.out.textContent=e.toFixed(2)+' s';live=true}else x.out.textContent=x.txt}if(live)requestAnimationFrame(f);else{on=false;UI.busy(b,false,'Finished')}};requestAnimationFrame(f)};
 UI.hold(b,{done:go});let auto=false;new IntersectionObserver(es=>{if(es[0].isIntersecting&&!auto){auto=true;go()}},{threshold:.6}).observe($('lanes'))}

/* ---------- games ---------- */
Arcade.init({root:$('box'),keep:!!window.__keep});
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b){segTo($('tabs'),b);Arcade.play(b.dataset.g)}};
{const card=$('box').querySelector('.card');let lvS=null;
 card.addEventListener('click',e=>{const lv=card.querySelector('.lv');if(lv&&lv._pill&&e.target.closest('[data-l]'))lvS=lv._pill.state()},true);
 new MutationObserver(()=>{const lv=card.querySelector('.lv');if(lv&&!lv._pill){const p=UI.pill(lv);if(lvS){p.seed(lvS);requestAnimationFrame(()=>p.upd())}lvS=null}}).observe(card,{childList:true});
 const lv0=card.querySelector('.lv');if(lv0)UI.pill(lv0)}
/* hold to confirm: clearing the saved best times */
{const r=$('reset'),keys=()=>{const o=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^nismo-(grid-|dodge$|pit$)/.test(k))o.push(k)}}catch{}return o};
 const upd=()=>{if(!r.classList.contains('ok'))r.hidden=!keys().length};upd();new MutationObserver(upd).observe($('box'),{attributes:true,attributeFilter:['data-state']});
 UI.hold(r,{done:()=>{keys().forEach(k=>{try{localStorage.removeItem(k)}catch{}});UI.busy(r,false,'Cleared');UI.toast('Best times cleared');if($('box').dataset.state!=='play')Arcade.play($('tabs').querySelector('[aria-pressed=true]').dataset.g);setTimeout(upd,1900)}})}

/* ---------- gallery: filters and liquid hearts; every picture opens its own page (pages.js) ---------- */
{let likes=[];try{likes=JSON.parse(localStorage.getItem('nismo-likes'))||[]}catch{}
 const save=()=>{try{localStorage.setItem('nismo-likes',JSON.stringify(likes))}catch{}};
 $('gal').className='gr';
 $('gal').innerHTML=PICS.map(p=>`<div class="tile${p[2]?' big':''}" data-tags="${TAGS[p[0]]}" data-k="${p[0]}"><a class="open sk" href="#/photo/${p[0]}" aria-label="Open: ${p[1]}"><img src="${A('img/'+p[0]+'.webp')}" alt="${p[1]}"${p[3]?` style="--at:${p[3]}"`:''}></a><button class="heart" type="button" aria-pressed="${likes.includes(p[0])}" aria-label="Like: ${p[1]}">${UI.heartHTML()}</button></div>`).join('');
 const tiles=[...$('gal').children];
 tiles.forEach(t=>UI.skel(t.querySelector('img')));
 const liked=k=>likes.includes(k);
 const like=k=>{const on=!likes.includes(k);likes=on?[...likes,k]:likes.filter(x=>x!==k);save();const t=tiles.find(x=>x.dataset.k===k);if(t)UI.heartSet(t.querySelector('.heart'),on,true);document.dispatchEvent(new CustomEvent('nismo:like',{detail:{k,on}}));return on};
 /* filter reflow: pictures glide to their new places */
 const gf=$('gf'),want=(t,f)=>f==='all'||t.dataset.tags.split(' ').includes(f);
 gf.onclick=e=>{const b=e.target.closest('button');if(!b||b.getAttribute('aria-pressed')==='true')return;segTo(gf,b);const f=b.dataset.f,apply=()=>tiles.forEach(t=>t.hidden=!want(t,f));
  if(!document.startViewTransition||still.matches)return apply();
  document.documentElement.dataset.vt='filter';tiles.forEach(t=>t.style.viewTransitionName='vt-'+t.dataset.k);const vt=document.startViewTransition(apply);vt.finished.finally(()=>{tiles.forEach(t=>t.style.viewTransitionName='');delete document.documentElement.dataset.vt})};
 $('gal').addEventListener('click',e=>{const h=e.target.closest('.heart');if(h)like(h.closest('.tile').dataset.k)});
 window.NISMO=Object.assign(window.NISMO||{},{PICS,TAGS,like,liked,shown:()=>tiles.filter(t=>!t.hidden).map(t=>t.dataset.k)})}

/* ---------- team: reveal stagger, skeleton handoff, velocity tilt ---------- */
{const cards=[...$('crew').children];cards.forEach((li,i)=>{li.style.setProperty('--i',i);UI.skel(li.querySelector('img'));UI.tilt(li,li.querySelector('.ph'))});UI.reveal(cards)}

/* ---------- sponsor preview ---------- */
let sync;
{const inp=$('brand'),fit=(el,size,max)=>{el.setAttribute('font-size',size);const w=el.getComputedTextLength();if(w>max)el.setAttribute('font-size',(size*max/w).toFixed(1))};
 const draw=()=>{const i=+document.querySelector('[name=tier]:checked').value,n=inp.value.trim()||'Your brand';$('bt').textContent=$('st').textContent=n;$('onbody').style.display=i===2?'none':'';$('pw').style.display=i?'none':'';for(const[e,x,y]of[[$('pw'),BX+2,BY-56],[$('bt'),BX,i?BY-18:BY]]){e.setAttribute('x',x);e.setAttribute('y',y)}fit($('bt'),i?38:56,i?330:470);fit($('st'),50,340);$('sign').style.opacity=i===2?1:0;$('sign').style.transform=i===2?'none':'translateY(-70px)';const c=TIERS[i][3](inp.value.trim()||'your brand');$('cap').textContent=c[0].toUpperCase()+c.slice(1)};const BX=352,BY=290;
 inp.addEventListener('input',draw);$('pick').addEventListener('change',draw);draw();document.fonts&&document.fonts.ready.then(draw);
 document.addEventListener('click',e=>{const t=e.target.closest('[data-topic]');if(t){$('t-mentor').checked=true;UI.pill($('topics')).upd();sync()}})}
/* spotlight border and reveal stagger on the packages */
{const tiers=[...$('tiers').children];UI.reveal(tiers);}

/* ---------- contact form ---------- */
const val=i=>$(i).value.trim();
sync=()=>{const topic=document.querySelector('[name=topic]:checked').value,sp=topic==='Sponsorship';$('packl').hidden=!sp;const text='Hi NISMO, I’m '+(val('name')||'…')+(val('org')?' from '+val('org'):'')+'.\nAbout: '+topic+(sp?' ('+$('pack').value+')':'')+'\n\n'+val('msg');
 $('wa').href='https://wa.me/923130242860?text='+encodeURIComponent(text);$('gm').href='https://mail.google.com/mail/?view=cm&fs=1&to=team.nismo.official@gmail.com&su='+encodeURIComponent(topic+(val('org')?' from '+val('org'):val('name')?' from '+val('name'):''))+'&body='+encodeURIComponent(text)};
function bad(i,m){$('e-'+i).textContent=m;$(i).classList.toggle('bad',!!m);$(i).setAttribute('aria-invalid',!!m);return!!m}
$('form').addEventListener('input',e=>{if($('e-'+e.target.id)&&e.target.value.trim())bad(e.target.id,'');sync()});$('form').addEventListener('change',()=>sync());$('form').addEventListener('submit',e=>e.preventDefault());
for(const i of['wa','gm']){const a=$(i);a.target='_blank';a.rel='noopener';a.addEventListener('click',e=>{
 if(a.classList.contains('busy')){e.preventDefault();return}sync();
 const x=bad('name',val('name')?'':'Add your name so we know who’s writing.'),y=bad('msg',val('msg')?'':'Write a short message first.');
 if(x||y){e.preventDefault();$(x?'name':'msg').focus();document.dispatchEvent(new Event('nismo:invalid'));UI.toast(x&&y?'Add your name and a message first.':x?'Add your name first.':'Write a short message first.','err');return}
 const app=i==='wa'?'WhatsApp':'Gmail';UI.toast('Opening '+app+'. Press send there to reach us.');
 /* button to progress, then the checkmark draws in */
 UI.run(a,420,'Opened').then(()=>setTimeout(()=>{$('donep').textContent='Your message is waiting in '+app+'. Press send there, and Team NISMO will get back to you.';$('form').hidden=true;$('done').hidden=false;$('done').focus({preventScroll:true})},still.matches?0:450))})}
$('again').onclick=()=>{$('msg').value='';$('done').hidden=true;$('form').hidden=false;UI.pill($('topics')).upd(true);sync();$('msg').focus()};
/* copying an address fires a toast */
const copy=async s=>{try{await navigator.clipboard.writeText(s);return true}catch{const t=document.createElement('textarea');t.value=s;t.setAttribute('readonly','');t.style.cssText='position:fixed;opacity:0';document.body.append(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();return ok}};
document.addEventListener('click',async e=>{const c=e.target.closest('[data-copy]');if(!c)return;e.preventDefault();UI.toast(await copy(c.dataset.copy)?(c.dataset.what||'Text')+' copied':'Could not copy. Select it and copy it yourself.',undefined)});
sync();

/* ---------- sponsor enquiry: bottom sheet on phones, centred modal on desktop ---------- */
{const sh=$('sheet'),box=$('sh'),fbox=$('fbox'),home=fbox.parentNode;let ph=null;
 const openSheet=i=>{if(sh.open)return;$('t-sponsor').checked=true;if(i!=null){$('pack').value=TIERS[i][0]+', PKR '+TIERS[i][1];const r=$('tier-'+i);r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}))}
  if(val('brand')&&!val('org'))$('org').value=val('brand');
  $('shs').textContent=i!=null?TIERS[i][0]+' package, PKR '+TIERS[i][1]+' for one season':'Tell us about your brand';
  ph=document.createElement('div');ph.style.height=fbox.offsetHeight+'px';home.insertBefore(ph,fbox);$('shb').append(fbox);sync();
  sh.style.setProperty('--dy','0px');if(sh.showModal)sh.showModal();else sh.setAttribute('open','');UI.pill($('topics')).upd(true);document.documentElement.style.overflow='hidden';
  requestAnimationFrame(()=>requestAnimationFrame(()=>sh.classList.add('in')))};
 const closeSheet=()=>{if(!sh.open||sh._c)return;sh._c=1;sh.classList.remove('in');setTimeout(()=>{if(sh.close)sh.close();else sh.removeAttribute('open');sh._c=0;if(ph){ph.replaceWith(fbox);ph=null}UI.pill($('topics')).upd(true);document.documentElement.style.overflow=''},still.matches?0:300)};
 window.NISMO=Object.assign(window.NISMO||{},{openSheet,closeSheet});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-sheet]');if(b){e.preventDefault();openSheet(b.dataset.sheet===''?null:+b.dataset.sheet)}});
 sh.addEventListener('cancel',e=>{e.preventDefault();closeSheet()});
 sh.addEventListener('click',e=>{if(e.target===sh||e.target.closest('[data-close]'))closeSheet()});
 /* drag the sheet down to dismiss it */
 let dr=null;const hh=$('shh');
 hh.addEventListener('pointerdown',e=>{if(innerWidth>720||e.target.closest('button'))return;dr={y:e.clientY,ly:e.clientY,lt:e.timeStamp,v:0};box.classList.add('drag');try{hh.setPointerCapture(e.pointerId)}catch{}});
 hh.addEventListener('pointermove',e=>{if(!dr)return;const dt=Math.max(1,e.timeStamp-dr.lt);dr.v=dr.v*.6+((e.clientY-dr.ly)/dt)*.4;dr.ly=e.clientY;dr.lt=e.timeStamp;sh.style.setProperty('--dy',Math.max(0,e.clientY-dr.y)+'px')});
 const up=e=>{if(!dr)return;const dy=Math.max(0,e.clientY-dr.y),v=dr.v;dr=null;box.classList.remove('drag');if(dy>110||v>.6)closeSheet();else sh.style.setProperty('--dy','0px')};
 hh.addEventListener('pointerup',up);hh.addEventListener('pointercancel',up)}

/* ---------- search expand ---------- */
{const S=$('srch'),q=$('q'),res=$('sres'),sb=$('sbtn');let act=-1,list=[];
 const goTo=(id,fn)=>()=>{$(id).scrollIntoView({behavior:still.matches?'auto':'smooth',block:'start'});if(fn)setTimeout(fn,still.matches?0:650)};
 const flash=i=>{const li=$('crew').children[i];li.classList.remove('flash');void li.offsetWidth;li.classList.add('flash')};
 const IDX=[
  ['The car in 3D','Turn it and change its paint','3d model view rotate paint car',goTo('home')],
  ['Speed','The car','fast speed km/h seconds time 20 metres top speed',goTo('car')],
  ['Weight','The car','grams weight light 50 g',goTo('weight')],
  ...PARTS.map(p=>[p[1],'Part of the car','part design '+p[0],goTo('parts-s',()=>pick(p[0]))]),
  ...PAINTS.map(p=>[p[1],'Paint finish','colour color paint finish',()=>{paint(p[0]);goTo('home')()}]),
  ['20 metre run','Against a hypercar, an F1 car and Usain Bolt','f1 bolt hypercar compare race run',goTo('dash')],
  ...[['grid','Grid race','reaction lights launch rivals gears'],['dodge','Dodge run','barriers canisters turbo steer'],['pit','Pit stop','wheels tyres record pit crew']].map(g=>[g[1],'Game',g[2]+' game play',goTo('arcade',()=>{const b=$('tabs').querySelector(`[data-g=${g[0]}]`);if(b.getAttribute('aria-pressed')!=='true')b.click()})]),
  ['Blue Jays School System','Our title sponsor','blue jays bluejays title sponsor school hyderabad latifabad partner',goTo('bluejays')],
  ['Gallery','Studio pictures of the car','photos pictures renders images gallery favourites',goTo('gallery')],
  ['Colour vote','Vote for the colour of our car','vote poll colour color finish paint livery orange white chrome flame',goTo('vote')],
  ...TEAM.map((t,i)=>[t[1],t[2],'team member student',goTo('team',()=>flash(i))]),
  ['Mentors','Team','mentor coach guide',goTo('mentors')],
  ['Race Pakistan 2027','30 and 31 January 2027, Expo Centre Karachi','competition nuvex karachi expo date venue countdown event',goTo('race')],
  ['How the points are scored','The race','950 points scoring judges presentation portfolio',goTo('race')],
  ...TIERS.map((t,i)=>t[4]?[t[0]+' package','Taken by '+t[4],'sponsor sponsorship title package tier',goTo('bluejays')]:[t[0]+' package','PKR '+t[1],'sponsor sponsorship price package tier',goTo('sponsors',()=>{const r=$('tier-'+i);r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}))})]),
  ['Become a sponsor','Send us an enquiry','sponsor sponsorship enquiry brand partner',()=>window.NISMO.openSheet(null)],
  ['Contact us','Email, WhatsApp and Instagram','email whatsapp phone message instagram contact',goTo('contact')]];
 Object.assign(window.NISMO,{idx:IDX,goTo,segTo,PAINTS,TEAM,TIERS,STORY});
 const SUG=['The car in 3D','Grid race','Gallery','Flame package','Contact us'].map(t=>IDX.find(x=>x[0]===t));
 const norm=s=>s.toLowerCase().replace(/₂/g,'2'),esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const hl=(t,w)=>{const n=norm(t);let i=-1,len=0;for(const x of w){const k=n.indexOf(x);if(k>=0&&x.length>len){i=k;len=x.length}}return(i<0?esc(t):esc(t.slice(0,i))+'<mark>'+esc(t.slice(i,i+len))+'</mark>'+esc(t.slice(i+len))).replace(/₂/g,'<sub>2</sub>')};
 const score=(it,w)=>{const t=norm(it[0]),s=norm(it[1]+' '+it[2]);let sc=0;for(const x of w){if(t.startsWith(x))sc+=4;else if(t.split(/\s+/).some(y=>y.startsWith(x)))sc+=3;else if(t.includes(x))sc+=2;else if(s.includes(x))sc+=1;else return 0}return sc};
 const mark=()=>{res.querySelectorAll('[role=option]').forEach((li,k)=>li.setAttribute('aria-selected',k===act));q.setAttribute('aria-activedescendant',act>=0?'sr'+act:'');const s=res.querySelector('[aria-selected=true]');s&&s.scrollIntoView({block:'nearest'})};
 const render=()=>{const w=norm(q.value).trim().split(/\s+/).filter(Boolean);
  list=w.length?IDX.map(it=>[score(it,w),it]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,7).map(x=>x[1]):SUG;act=list.length?0:-1;
  res.innerHTML=(w.length?'':'<li class="cap" role="presentation">Popular</li>')+(list.length?list.map((it,k)=>`<li role="option" id="sr${k}" aria-selected="${k===act}"><b>${hl(it[0],w)}</b><span>${esc(it[1])}</span></li>`).join(''):'<li class="none" role="presentation">No matches. Try “wing”, “Inferno” or “pit stop”.</li>');mark()};
 const open=()=>{if(S.classList.contains('open'))return;const r=S.getBoundingClientRect(),narrow=innerWidth<=980,hm=document.querySelector('.home').getBoundingClientRect(),wl=nav.querySelector('.wrap').getBoundingClientRect().left;
  S.style.setProperty('--sw',Math.round(narrow?r.right-wl:Math.min(400,r.right-hm.right-24))+'px');menu(false);
  S.classList.add('open');nav.classList.add('sopen');sb.setAttribute('aria-expanded','true');q.setAttribute('aria-expanded','true');q.tabIndex=0;$('sx').tabIndex=0;render();setTimeout(()=>q.focus({preventScroll:true}),still.matches?0:60)};
 const close=back=>{if(!S.classList.contains('open'))return;S.classList.remove('open');nav.classList.remove('sopen');sb.setAttribute('aria-expanded','false');q.setAttribute('aria-expanded','false');q.tabIndex=-1;$('sx').tabIndex=-1;if(back)sb.focus({preventScroll:true})};
 const choose=it=>{close();q.value='';it[3]()};
 sb.onclick=()=>S.classList.contains('open')?close(true):open();$('sx').onclick=()=>close(true);
 q.addEventListener('input',render);
 q.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(list.length){act=(act+(e.key==='ArrowDown'?1:-1)+list.length)%list.length;mark()}}else if(e.key==='Enter'){e.preventDefault();if(list[act])choose(list[act])}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close(true)}});
 res.addEventListener('pointermove',e=>{const li=e.target.closest('[role=option]');if(li){const k=+li.id.slice(2);if(k!==act){act=k;mark()}}});
 res.addEventListener('click',e=>{const li=e.target.closest('[role=option]');if(li)choose(list[+li.id.slice(2)])});
 document.addEventListener('pointerdown',e=>{if(S.classList.contains('open')&&!S.contains(e.target))close()});
 addEventListener('keydown',e=>{const t=e.target;if(t.matches&&t.matches('input,textarea,select,[contenteditable]'))return;if((e.key==='/'||(e.key.toLowerCase()==='k'&&(e.metaKey||e.ctrlKey)))&&!document.querySelector('dialog[open]')){e.preventDefault();open()}})}
}

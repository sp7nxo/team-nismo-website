/* NISMO interaction kit. Every effect is short and sharp (150-400 ms) and falls back to an instant change
   when the visitor asks for reduced motion. Shared timings live in the CSS variables --d1, --d2, --d3 and --e. */
window.UI=(()=>{
const RM=matchMedia('(prefers-reduced-motion:reduce)'),clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),pills=new Set(),EASE='cubic-bezier(.32,.72,0,1)';

/* ---- tap pill glide: the leading edge moves first, the trailing edge catches up ---- */
function pill(g,o={}){
 if(g._pill)return g._pill;
 const p=document.createElement('span');p.className='pl';p.setAttribute('aria-hidden','true');g.prepend(p);g.classList.add('pills');
 const isOn=o.on||(b=>b.getAttribute('aria-pressed')==='true'||b.getAttribute('aria-checked')==='true'||!!(b.querySelector&&b.querySelector('input:checked')));
 let last=null;
 const kids=()=>[...g.children].filter(x=>x!==p&&!x.hidden);
 const place=(b,instant)=>{
  if(!b||!b.offsetWidth){p.style.opacity=0;last=null;return}
  const l=b.offsetLeft,w=b.offsetWidth,W=g.clientWidth,jump=instant||RM.matches||last==null;
  p.dataset.dir=jump?'':l>last+.5?'r':l<last-.5?'l':'';
  const was=jump?null:p.getBoundingClientRect();
  p.style.transition='none';
  Object.assign(p.style,{left:l+'px',right:(W-l-w)+'px',top:b.offsetTop+'px',height:b.offsetHeight+'px',opacity:1,transform:'none'});
  if(was&&was.width){const now=p.getBoundingClientRect();if(now.width&&now.height)p.style.transform=`translate(${(was.left-now.left).toFixed(1)}px,${(was.top-now.top).toFixed(1)}px) scale(${(was.width/now.width).toFixed(3)},${(was.height/now.height).toFixed(3)})`}
  void p.offsetWidth;p.style.transition='';if(was)p.style.transform='none';
  last=l};
 const api={el:p,upd:i=>place(kids().find(isOn),i),
  state:()=>last==null?null:{l:p.style.left,r:p.style.right,t:p.style.top,h:p.style.height},
  seed:s=>{if(!s)return;p.style.transition='none';Object.assign(p.style,{left:s.l,right:s.r,top:s.t,height:s.h,opacity:1});void p.offsetWidth;p.style.transition='';last=parseFloat(s.l)}};
 g._pill=api;pills.add(api);
 g.addEventListener('change',()=>api.upd());
 new ResizeObserver(()=>api.upd(true)).observe(g);
 api.upd(true);return api}
document.fonts&&document.fonts.ready.then(()=>pills.forEach(a=>a.upd(true)));

/* ---- magnetic buttons: they lean towards a mouse pointer and settle back ---- */
const MSEL='.btn.hot:not(.act):not(.busy),.mag:not(.busy)';let mg=null,mr=null;
const rel=b=>{b.classList.remove('mg');b.style.setProperty('--mx','0px');b.style.setProperty('--my','0px')};
addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||RM.matches)return;
 const b=e.target.closest?e.target.closest(MSEL):null;
 if(b!==mg){if(mg)rel(mg);mg=b;if(b){b.classList.add('mg');mr=b.getBoundingClientRect()}}
 if(!mg)return;
 const x=e.clientX-(mr.left+mr.width/2),y=e.clientY-(mr.top+mr.height/2),k=mg.classList.contains('ic')?.3:.24;
 mg.style.setProperty('--mx',clamp(x*k,-9,9).toFixed(1)+'px');mg.style.setProperty('--my',clamp(y*k*1.4,-6,6).toFixed(1)+'px')},{passive:true});
document.addEventListener('pointerleave',()=>{if(mg){rel(mg);mg=null}});

/* ---- toggle squash: the knob stretches as it travels ---- */
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.tog');if(!t||RM.matches)return;t.classList.remove('sq');void t.offsetWidth;t.classList.add('sq');clearTimeout(t._sq);t._sq=setTimeout(()=>t.classList.remove('sq'),400)},true);

/* ---- hold to confirm ---- */
function hold(b,o){
 const ms=+b.dataset.hold||800,f=b.querySelector('.fill'),l=b.querySelector('.lbl');let a=null,on=false,tid=0;
 const base=()=>b.dataset.label;
 const fin=()=>{if(!a)return;if(a.playbackRate<0){a.cancel();a=null;return}a.cancel();a=null;on=false;b.classList.remove('holding');navigator.vibrate&&navigator.vibrate(14);o.done()};
 const go=()=>{if(on||b.classList.contains('busy'))return;if(b.classList.contains('ok')){clearTimeout(b._bt);b.classList.remove('ok');b.style.width=''}on=true;clearTimeout(tid);b.classList.add('holding');l.textContent=o.during||'Keep holding';
  if(a){a.playbackRate=1;a.play()}else{a=f.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:ms,easing:'linear',fill:'both'});a.onfinish=fin}};
 const end=()=>{if(!on)return;on=false;b.classList.remove('holding');const p=a?a.currentTime/ms:0;if(a)a.playbackRate=-4;
  if(p<.4){l.textContent='Press and hold';if(!RM.matches)b.animate([{translate:'0 0'},{translate:'-5px 0'},{translate:'4px 0'},{translate:'-2px 0'},{translate:'0 0'}],{duration:300,easing:EASE});tid=setTimeout(()=>{if(!on)l.textContent=base()},1500)}
  else l.textContent=base()};
 b.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch{}go()});
 for(const ev of['pointerup','pointercancel','lostpointercapture','blur'])b.addEventListener(ev,end);
 b.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)go()}});
 b.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')end()});
 b.addEventListener('click',e=>e.preventDefault());b.addEventListener('contextmenu',e=>e.preventDefault())}

/* ---- button to progress: the button folds into a bar, fills, then comes back with a tick ---- */
function busy(b,on,msg){
 const l=b.querySelector('.lbl');clearTimeout(b._bt);
 if(on){b.style.width=b.offsetWidth+'px';b.classList.remove('ok');b.classList.add('busy');b.setAttribute('aria-busy','true');b.style.setProperty('--p',0);return}
 b.classList.remove('busy');b.removeAttribute('aria-busy');
 if(msg){b.classList.add('ok');l.textContent=msg;b._bt=setTimeout(()=>{b.classList.remove('ok');l.textContent=b.dataset.label;b.style.width=''},1800)}
 else b.style.width=''}
function run(b,ms,msg){busy(b,true);return new Promise(r=>{
 if(RM.matches){busy(b,false,msg);return r()}
 const go=()=>{const s=performance.now(),f=t=>{const k=Math.min(1,(t-s)/ms);b.style.setProperty('--p',(1-Math.pow(1-k,2)).toFixed(3));if(k<1)requestAnimationFrame(f);else setTimeout(()=>{busy(b,false,msg);r()},120)};requestAnimationFrame(f)};
 setTimeout(go,220)})}

/* ---- skeleton handoff: the shimmer hands over to the picture ---- */
function skel(img){const w=img.closest('.sk');if(!w)return;const done=()=>w.classList.add('in');
 if(img.complete&&img.naturalWidth){w.classList.add('in','now');return}
 img.addEventListener('load',()=>{(img.decode?img.decode():Promise.resolve()).catch(()=>{}).then(done)},{once:true});img.addEventListener('error',done,{once:true})}

/* ---- velocity tilt: swings with how fast the pointer moves, then settles ---- */
function tilt(el,t=el,k=10,max=6){let lx=null,lt=0,v=0,r=0,raf=0;
 const loop=()=>{if(raf)return;const f=()=>{const goal=clamp(v*k,-max,max);r+=(goal-r)*.22;v*=.82;t.style.setProperty('--vt',r.toFixed(2)+'deg');if(Math.abs(r)>.03||Math.abs(v)>.002)raf=requestAnimationFrame(f);else{raf=0;r=0;t.style.setProperty('--vt','0deg')}};raf=requestAnimationFrame(f)};
 el.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||RM.matches)return;if(lx!=null){const dt=Math.max(6,e.timeStamp-lt);v=v*.5+((e.clientX-lx)/dt)*.5}lx=e.clientX;lt=e.timeStamp;loop()});
 el.addEventListener('pointerleave',()=>{lx=null})}

/* ---- liquid heart ---- */
const HEART='M16 28.6C9.6 23.8 3 18.5 3 11.7 3 7.5 6.2 4.4 10.1 4.4c2.6 0 4.6 1.4 5.9 3.4 1.3-2 3.3-3.4 5.9-3.4 3.9 0 7.1 3.1 7.1 7.3 0 6.8-6.6 12.1-13 16.9z',WAVE='M0 3Q8 0 16 3T32 3T48 3T64 3T80 3V40H0Z';
const heartHTML=()=>`<svg viewBox="0 0 32 32" aria-hidden="true"><g clip-path="url(#hclip)"><g class="hl"><path class="w2" d="${WAVE}"/><path class="w1" d="${WAVE}"/></g></g><path class="ol" d="${HEART}"/></svg>`+'<i class="dr"></i>'.repeat(8);
function heartSet(b,on,anim){
 b.setAttribute('aria-pressed',on);if(!anim||RM.matches)return;
 b.classList.add('mv');clearTimeout(b._mv);b._mv=setTimeout(()=>b.classList.remove('mv'),900);
 if(!on)return;b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');
 b.querySelectorAll('.dr').forEach((d,i)=>{const a=i/8*Math.PI*2+Math.random()*.5-.25,r=16+Math.random()*10,x=Math.cos(a)*r,y=Math.sin(a)*r;
  d.animate([{opacity:0,transform:'translate(0,0) scale(.4)'},{opacity:1,transform:`translate(${x*.6}px,${y*.6}px) scale(1)`,offset:.35},{opacity:0,transform:`translate(${x}px,${y+6}px) scale(.2)`}],{duration:400,delay:240,easing:EASE})})}

/* ---- toast stack ---- */
const TB=document.getElementById('toasts'),stack=[];
const T_OK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',T_ERR='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/></svg>';
const restack=()=>stack.forEach((x,i)=>{x.style.setProperty('--n',i);x.style.zIndex=10-i});
function dismiss(t){const i=stack.indexOf(t);if(i<0)return;stack.splice(i,1);t.classList.add('out');setTimeout(()=>t.remove(),RM.matches?0:260);restack()}
function toast(msg,kind){if(!TB)return;
 const host=document.querySelector('dialog[open]')||document.body;if(TB.parentNode!==host)host.append(TB);
 const t=document.createElement('div');t.className='toast new'+(kind==='err'?' err':'');t.innerHTML=kind==='err'?T_ERR:T_OK;const s=document.createElement('span');s.textContent=msg;t.append(s);
 TB.prepend(t);stack.unshift(t);restack();requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.remove('new')));
 while(stack.length>3)dismiss(stack[stack.length-1]);
 t.onclick=()=>dismiss(t);setTimeout(()=>dismiss(t),kind==='err'?4200:3000)}

/* ---- number odometer: each digit rolls up on its own wheel ---- */
function odo(el){
 const v=el.textContent.trim(),vis=document.createElement('span');vis.className='odo pre';vis.setAttribute('aria-hidden','true');
 let j=0;for(const c of v){if(/\d/.test(c)){const d=document.createElement('span');d.className='dg';const s=document.createElement('span');s.innerHTML='0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9';s.style.setProperty('--d',c);s.style.setProperty('--j',j++);d.append(s);vis.append(d)}else{const s=document.createElement('span');s.textContent=c;vis.append(s)}}
 const sr=document.createElement('span');sr.className='sr';sr.textContent=v;el.textContent='';el.append(sr,vis);
 return{go:()=>{if(RM.matches){vis.classList.remove('pre');return}requestAnimationFrame(()=>vis.classList.remove('pre'))},reset:()=>vis.classList.add('pre')}}

/* ---- text decode: random characters settle from left to right, once ---- */
function decode(h){
 const show=()=>h.classList.add('go');if(RM.matches||h._dec){show();return}h._dec=1;
 const G='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',cells=[],lines=[...h.querySelectorAll('.ln')],finals=lines.map(l=>l.textContent);
 for(const ln of lines){const t=ln.textContent;ln.textContent='';for(const c of t){if(c===' '){ln.append(' ');continue}const s=document.createElement('span');s.className='ch';s.textContent=c;ln.append(s);cells.push(s)}}
 for(const s of cells){s.dataset.f=s.textContent;s.style.width=s.getBoundingClientRect().width+'px'}
 for(const s of cells)s.textContent=G[Math.random()*G.length|0];
 show();const t0=performance.now();let last=0;
 const f=t=>{const e=t-t0,tick=t-last>45;if(tick)last=t;let left=0;
  cells.forEach((s,i)=>{if(e>=90+i*30){if(s.textContent!==s.dataset.f)s.textContent=s.dataset.f}else{left++;if(tick)s.textContent=G[Math.random()*G.length|0]}});
  if(left)requestAnimationFrame(f);else lines.forEach((l,i)=>l.textContent=finals[i])};
 requestAnimationFrame(f)}

/* ---- spotlight border: a soft glow follows the pointer round the card's edge ---- */
function spot(el){el.classList.add('spot');el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--sx',(e.clientX-r.left).toFixed(0)+'px');el.style.setProperty('--sy',(e.clientY-r.top).toFixed(0)+'px')})}

/* ---- scroll reveal stagger ---- */
function reveal(els){if(RM.matches||!('IntersectionObserver' in window))return;
 const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}},{rootMargin:'0px 0px -6% 0px'});
 els.forEach((el,i)=>{el.classList.add('rv');if(el.style.getPropertyValue('--i')==='')el.style.setProperty('--i',i);io.observe(el)})}

return{RM,EASE,pill,pills,hold,busy,run,skel,tilt,heartHTML,heartSet,toast,odo,decode,spot,reveal,clamp}})();

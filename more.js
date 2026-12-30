/* Team NISMO: features borrowed from the research round.
   Each block names the site its idea came from. Everything runs in the browser; nothing is sent anywhere. */
{
const $=i=>document.getElementById(i),N=window.NISMO,UI=window.UI,still=matchMedia('(prefers-reduced-motion:reduce)');
const coarse=matchMedia('(pointer:coarse)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
const LOGO=window.Nismo&&window.Nismo.LOGO;
const RACE=[new Date(2027,0,30),new Date(2027,0,31)];
const dayDiff=d=>{const t=new Date();t.setHours(0,0,0,0);return Math.round((d-t)/864e5)};
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch{return null}};
const TICK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const WA='https://wa.me/923130242860?text=';
const GAME={grid:'Grid race',dodge:'Dodge run',pit:'Pit stop'};

/* ---------- shared helpers for the pictures people can save ---------- */
const fontsOK=()=>document.fonts?Promise.race([Promise.all([document.fonts.load('640 40px Archivo'),document.fonts.load('500 40px Archivo')]),new Promise(r=>setTimeout(r,1500))]):Promise.resolve();
const img=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
const toBlob=u=>{if(u.startsWith('data:')){const c=u.indexOf(','),bin=atob(u.slice(c+1)),a=new Uint8Array(bin.length);for(let i=0;i<a.length;i++)a[i]=bin.charCodeAt(i);return Promise.resolve(new Blob([a],{type:u.slice(5,u.indexOf(';'))}))}return fetch(u).then(r=>r.blob())};
const dataURL=u=>u.startsWith('data:')?Promise.resolve(u):fetch(u).then(r=>r.blob()).then(b=>new Promise(ok=>{const f=new FileReader();f.onload=()=>ok(f.result);f.readAsDataURL(b)}));
function cvs(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]}
function fnt(x,w,px,wide){x.font=`${w} ${px}px Archivo, Arial, sans-serif`;if('fontStretch' in x)x.fontStretch=wide?'semi-expanded':'normal'}
function logo(x,X,Y,W,col){if(!LOGO)return;const k=W/4793;x.save();x.translate(X,Y);x.scale(k,k);x.translate(-97,-120);x.fillStyle=col;x.fill(new Path2D(LOGO),'evenodd');x.restore()}
function rr(x,X,Y,W,H,r){x.beginPath();if(x.roundRect)x.roundRect(X,Y,W,H,r);else x.rect(X,Y,W,H)}
function wrap(x,t,X,Y,maxW,lh){let line='';for(const w of t.split(' ')){const s=line?line+' '+w:w;if(line&&x.measureText(s).width>maxW){x.fillText(line,X,Y);Y+=lh;line=w}else line=s}x.fillText(line,X,Y);return Y}
function chequer(x,Y,W,h){for(let i=0;i*h<W;i++)for(let j=0;j<2;j++){x.fillStyle=(i+j)%2?'#fff':'#ff5a00';x.fillRect(i*h,Y+j*h/2,h,h/2)}}
/* inside claude.ai a page saves files through the viewer; on a normal website a plain download does it */
let DL;const dlReady=window.claude&&window.claude.use?window.claude.use('downloads').then(n=>DL=n,()=>DL=null):Promise.resolve(DL=null);
async function fileOut(name,blob,title,share){await Promise.race([dlReady,new Promise(r=>setTimeout(r,400))]);
 if(DL){try{await DL.save({filename:name,data:blob});UI.toast('Saved '+name)}catch(e){const c=e&&e.code;if(c==='declined')return;UI.toast(c==='rate_limited'?'Another save is still waiting for an answer':c==='host_unavailable'?'Open this page in a browser to save files':'Saving files is not available here','err')}return}
 if(share&&coarse.matches&&navigator.canShare){const file=new File([blob],name,{type:blob.type});if(navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title});return}catch(e){if(e.name==='AbortError')return}}}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);UI.toast('Downloading '+name)}
async function save(c,name,title){const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob){UI.toast('This browser could not make the picture','err');return}fileOut(name,blob,title,true)}
async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();return ok}}

/* ---------- paddock pass: stamps that unlock levels (Racing Bulls' "0 / 26" garage counter, Awards Racing's stages) ---------- */
const ST=[['turn','Turn the car'],['fire','Fire the 20 m race'],['grid','Finish a Grid race'],['dodge','Finish a Dodge run'],['pit','Finish a pit stop'],['photo','Open a photo'],['brand','Put your brand on the car'],['quiz','Finish the pit quiz']];
const LV=[[8,'World Finals pass'],[6,'National pass'],[3,'Regional pass'],[0,'No pass yet']];
const lvl=n=>LV.find(l=>n>=l[0])[1];
const got=new Set((store('nismo-pass')||[]).filter(k=>ST.some(s=>s[0]===k)));
function drawPass(fresh){const n=got.size;$('pass').innerHTML=`<div><h3>Paddock pass</h3><p class="plv"><b>${lvl(n)}</b>, ${n} of 8 stamps</p><div class="meter" style="--n:${n}"><i></i></div><p class="note" style="margin-top:12px">Collect stamps around the site. Regional at 3, National at 6, World Finals at all 8. Saved in this browser only.</p></div><ul class="stamps">${ST.map(([k,l],i)=>`<li class="${got.has(k)?'got':''}${k===fresh?' new':''}"><span class="st">${got.has(k)?TICK:i+1}</span>${l}</li>`).join('')}</ul>`}
function stamp(k){if(got.has(k)||!ST.some(s=>s[0]===k))return;const before=lvl(got.size);got.add(k);store('nismo-pass',[...got]);drawPass(k);const n=got.size,after=lvl(n);
 UI.toast(`Stamp ${n} of 8: ${ST.find(s=>s[0]===k)[1]}`);if(after!==before)setTimeout(()=>UI.toast(n===8?'World Finals pass. You found every stamp.':after+' unlocked'),900)}
drawPass();
N.stamp=k=>stamp(k);
/* where the stamps come from */
{const v=$('view');if(v){let d=null;v.addEventListener('pointerdown',e=>{d=[e.clientX,e.clientY]});v.addEventListener('pointermove',e=>{if(d&&Math.hypot(e.clientX-d[0],e.clientY-d[1])>14){stamp('turn');d=null}});addEventListener('pointerup',()=>{d=null});v.addEventListener('keydown',e=>{if(e.key.startsWith('Arrow'))stamp('turn')})}
 $('views')&&$('views').addEventListener('click',e=>{if(e.target.closest('button'))stamp('turn')})}
document.addEventListener('nismo:page',e=>{if(e.detail&&e.detail.t==='photo')stamp('photo')});
{let t=0;$('brand').addEventListener('input',e=>{clearTimeout(t);if(e.target.value.trim().length>1)t=setTimeout(()=>stamp('brand'),700)})}

/* ---------- start lights while the 3D car loads (Grand Prix du Canada) ---------- */
{const L=$('lights');if(L){const out=()=>{L.classList.add('out');setTimeout(()=>L.remove(),1300)};const w=()=>window.__ready?out():setTimeout(w,90);w()}}

/* ---------- livery link (Porsche Code, Helmade presets) ---------- */
$('cplink')&&($('cplink').onclick=async()=>{const b=$('sw').querySelector('[aria-checked=true]'),k=b?b.dataset.p:'molten',p=N.PAINTS.find(x=>x[0]===k)||N.PAINTS[0];
 const u=new URL(location.href);u.hash='';u.search='';u.searchParams.set('livery',k);
 if(coarse.matches&&navigator.share){try{await navigator.share({title:'Team NISMO',text:'The NISMO car in '+p[1],url:u.href});return}catch(e){if(e.name==='AbortError')return}}
 UI.toast(await copyText(u.href)?'Link copied. It opens the car in '+p[1]:'Copying is blocked here. Copy the address from your browser instead',undefined)});

/* ---------- save the 3D view as a picture (Audi's wallpapers, Alpine's downloads) ---------- */
$('snap')&&($('snap').onclick=async()=>{await fontsOK();
 const S=window.Stage,src=window.__ready===1&&S&&S.shot?S.shot():await img(A('img/still.webp'));if(!src)return;
 const W=src.width,H=src.height,[c,x]=cvs(W,H);x.fillStyle='#fff';x.fillRect(0,0,W,H);x.drawImage(src,0,0,W,H);
 const m=Math.round(Math.min(W,H)*.06),lw=Math.round(Math.max(220,Math.min(W*.24,H*.42))),lh=lw*1071/4793;
 const d=x.getImageData(m,m,lw,Math.max(1,Math.round(lh))).data;let r=0,g=0,n=0;for(let i=0;i<d.length;i+=64){r+=d[i];g+=d[i+1];n++}
 const hot=r/n>200&&g/n<170,fg=hot?'#ffffff':'#ff5a00',ink=hot?'#ffffff':'#17130f';
 logo(x,m,m,lw,fg);fnt(x,640,Math.round(lw*.13),true);x.fillStyle=ink;x.fillText('Obsession beats talent',m,m+lh+lw*.2);
 fnt(x,500,Math.round(lw*.075));x.globalAlpha=.75;x.fillText('Team NISMO, Race Pakistan 2027',m,H-m);x.globalAlpha=1;
 save(c,'NISMO-car.png','Team NISMO')});

/* ---------- hear the launch (Lamborghini's "Feel the engine") ---------- */
let ac=null;
function launch(v=1){if(!ac)return;const t=ac.currentTime+.02,sr=ac.sampleRate,buf=ac.createBuffer(1,Math.round(sr*1.3),sr),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const crack=ac.createBufferSource(),hp=ac.createBiquadFilter(),g1=ac.createGain();crack.buffer=buf;hp.type='highpass';hp.frequency.value=2600;
 g1.gain.setValueAtTime(.0001,t);g1.gain.exponentialRampToValueAtTime(.8*v,t+.004);g1.gain.exponentialRampToValueAtTime(.0001,t+.07);crack.connect(hp).connect(g1).connect(ac.destination);crack.start(t);crack.stop(t+.09);
 const hiss=ac.createBufferSource(),bp=ac.createBiquadFilter(),g2=ac.createGain();hiss.buffer=buf;bp.type='bandpass';bp.Q.value=.7;bp.frequency.setValueAtTime(5400,t);bp.frequency.exponentialRampToValueAtTime(650,t+1.05);
 g2.gain.setValueAtTime(.0001,t);g2.gain.exponentialRampToValueAtTime(.5*v,t+.025);g2.gain.exponentialRampToValueAtTime(.0001,t+1.15);hiss.connect(bp).connect(g2);
 if(ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.setValueAtTime(-.85,t);p.pan.linearRampToValueAtTime(.9,t+1.05);g2.connect(p).connect(ac.destination)}else g2.connect(ac.destination);hiss.start(t);hiss.stop(t+1.2)}
{const s=$('lsnd'),go=$('dashgo');let mine=false;
 s.onclick=()=>{const on=s.getAttribute('aria-checked')!=='true';s.setAttribute('aria-checked',on);if(on){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();launch(.5)}catch{}}};
 go.addEventListener('pointerdown',()=>{mine=true});go.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter')mine=true});
 let was=false;new MutationObserver(()=>{const b=go.classList.contains('busy');if(b&&!was){if(mine)stamp('fire');if(s.getAttribute('aria-checked')==='true')launch()}if(!b)mine=mine&&!was;was=b}).observe(go,{attributes:true,attributeFilter:['class']})}

/* ---------- walk the 20 metres (24 Hours of Le Mans, turn by turn) ---------- */
{const WALK=[['Start','The car waits in the start box, threaded onto a line that runs the length of the track. When the lights go out, the launch button drives a pin into the CO₂ cartridge.'],
 ['5 metres','By about here most of the gas push is spent, and the car is close to its top speed. A lighter car gets there sooner.'],
 ['10 metres','Halfway. Eyelets under the car keep it on the line, so any rub or wobble costs time.'],
 ['15 metres','Drag and wheel friction slowly bleed speed away. A smooth body and free-spinning wheels lose the least.'],
 ['Finish','A light gate stops the clock at 20 metres, then the car is slowed and caught beyond the line.']];
 const g=document.querySelector('.ruler [role=group]');g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;for(const x of g.children)x.setAttribute('aria-pressed',x===b);const w=WALK[+b.dataset.z];$('walk').innerHTML=`<b>${w[0]}.</b> ${w[1]}`})}

/* ---------- now, next, latest (Mercedes-AMG), with an off-season state ---------- */
{const d=dayDiff(RACE[0]),a=$('nnlnext');a.textContent=d>1?`30 and 31 January, in ${d} days`:d===1?'Racing starts tomorrow':d>=-1?'Racing today':'Race finished. Results soon'}

/* ---------- race days with their own countdowns (FIA WEC) and calendar files (MotoGP, Formula E) ---------- */
{const L=[[RACE[0],'Day 1','Saturday 30 January'],[RACE[1],'Day 2','Sunday 31 January']];
 $('cal').innerHTML=L.map(([d,n,l])=>{const k=dayDiff(d);return`<li><span class="d"><b>${d.getDate()}</b><small>Jan</small></span><p>${n}<span>${l}, Hall 6, Expo Centre Karachi</span></p><em>${k>1?`in ${k} days`:k===1?'tomorrow':k===0?'today':'finished'}</em></li>`}).join('');
 const info='Team NISMO races at Race Pakistan 2027. Details: https://www.racepakistan.com/race-pakistan-27';
 if(dayDiff(RACE[1])<0)document.querySelector('.calb').hidden=true;
 $('gcal').href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Race Pakistan 2027, Team NISMO')+'&dates=20270130/20270201&location='+encodeURIComponent('Hall 6, Expo Centre Karachi')+'&details='+encodeURIComponent(info);
 $('gcal').target='_blank';$('gcal').rel='noopener';
 $('ics').onclick=()=>{const now=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Team NISMO//Race Pakistan 2027//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:race-pakistan-2027@team-nismo','DTSTAMP:'+now,'DTSTART;VALUE=DATE:20270130','DTEND;VALUE=DATE:20270201','SUMMARY:Race Pakistan 2027\\, Team NISMO','LOCATION:Hall 6\\, Expo Centre Karachi','DESCRIPTION:'+info.replace(/,/g,'\\,'),'END:VEVENT','END:VCALENDAR'].join('\r\n');
  fileOut('race-pakistan-2027.ics',new Blob([ics],{type:'text/calendar'}),'Race Pakistan 2027')}}
/* the sponsorship proposal (Ather Strike's sponsor pack, Photonic's prospectus) */
{const a=document.querySelector('a.pdf');if(a)a.addEventListener('click',e=>{if(!(window.claude&&window.claude.use))return;e.preventDefault();toBlob(a.getAttribute('href')).then(b=>fileOut('NISMO-sponsorship-proposal.pdf',b,'Team NISMO sponsorship proposal'))})}

/* ---------- daily challenge (Chrome Pit Crew), set by the date ---------- */
const DAILY=[['grid','Win a Grid race, at any level.',d=>d.place===1],['grid','Launch with a reaction under 0.250 s in a Grid race.',d=>d.react!=null&&d.react<.25],['dodge','Run 150 metres in Dodge run.',d=>d.m>=150],['dodge','Pick up 2 CO₂ canisters in one Dodge run.',d=>d.n>=2],['pit','Finish a pit stop in under 3 seconds.',d=>d.t<3]];
const today=new Date().toDateString();let hh=7;for(const ch of today)hh=(hh*31+ch.charCodeAt(0))>>>0;const DC=DAILY[hh%DAILY.length];
function drawDaily(){const done=store('nismo-daily')===today,el=$('daily');el.className='daily'+(done?' done':'');
 el.innerHTML=`<i class="pulse" aria-hidden="true"></i><p><b>Today’s challenge</b>${done?'Done. A new one arrives tomorrow.':DC[1]}</p>${done?'':`<button class="btn mag" type="button">Play ${GAME[DC[0]]}</button>`}`;
 const b=el.querySelector('button');if(b)b.onclick=()=>{$('tabs').querySelector(`[data-g=${DC[0]}]`).click();$('box').scrollIntoView({behavior:still.matches?'auto':'smooth',block:'center'})}}
drawDaily();

/* ---------- score cards to share (Chrome Pit Crew) ---------- */
async function scoreCard(d){await fontsOK();const W=1080,H=1350,[c,x]=cvs(W,H),m=84;
 x.fillStyle='#fff';x.fillRect(0,0,W,H);
 const g=x.createRadialGradient(W*.8,330,10,W*.8,330,380);g.addColorStop(0,'#ffb13d');g.addColorStop(.62,'#ff5a00');g.addColorStop(.63,'#ff5a0033');g.addColorStop(1,'#ff5a0000');x.fillStyle=g;x.fillRect(0,0,W,H);
 logo(x,m,m,330,'#ff5a00');
 const big=d.g==='dodge'?`${d.m} m`:`${d.t.toFixed(2)} s`;
 const sub=d.g==='grid'?['','First place','Second place','Third place','Fourth place'][d.place]+(d.react!=null?`, reaction ${d.react.toFixed(3)} s`:''):d.g==='dodge'?`${d.n} CO₂ canister${d.n===1?'':'s'} collected`:(d.t<=1.8?'Quicker than the F1 record of 1.80 s':'The F1 record is 1.80 s');
 fnt(x,600,50,true);x.fillStyle='#17130f';x.fillText(GAME[d.g],m,720);
 fnt(x,640,d.g==='dodge'&&d.m>999?170:210,true);x.fillStyle='#ff5a00';x.fillText(big,m-6,920);
 fnt(x,500,42);x.fillStyle='#17130f';wrap(x,sub,m,1000,W-2*m,54);
 if(d.best){fnt(x,600,30);const t='New personal best',w=x.measureText(t).width+48;rr(x,m,1060,w,58,29);x.fillStyle='#ffe8d8';x.fill();x.fillStyle='#b23f00';x.fillText(t,m+24,1099)}
 fnt(x,500,32);x.fillStyle='#5d554e';x.fillText('Played on '+new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),m,H-150);x.fillText('Team NISMO, Race Pakistan 2027',m,H-100);
 chequer(x,H-36,W,36);save(c,`NISMO-${d.g}-score.png`,'My Team NISMO score')}
$('box').addEventListener('result',e=>{const d=e.detail;stamp(d.g);
 if(DC[0]===d.g&&store('nismo-daily')!==today&&DC[2](d)){store('nismo-daily',today);drawDaily();setTimeout(()=>UI.toast('Daily challenge done'),400)}
 const c=$('box').querySelector('.card .cbtn');if(c&&!c.querySelector('[data-card]')){const b=document.createElement('button');b.className='btn';b.type='button';b.dataset.card='';b.textContent='Save score card';b.onclick=()=>scoreCard(d);c.append(b)}});

/* ---------- colour poll: the finish with the most votes goes on the car ---------- */
{/* Paste the StrawPoll link between the quotes. Empty: votes go to the team on WhatsApp. */
 const POLL='';
 const box=$('vote'),cards=[...box.querySelectorAll('.pc')],go=$('pgo'),msg=$('pmsg'),live=$('plive'),NAME={};N.PAINTS.forEach(p=>NAME[p[0]]=p[1]);
 let pick=null;const mine=store('nismo-vote');
 const set=k=>{pick=k;cards.forEach(c=>{const on=c.dataset.p===k;c.setAttribute('aria-checked',on);c.tabIndex=on||(!k&&c===cards[0])?0:-1})};
 const id=(POLL.match(/strawpoll\.com\/(?:polls\/|r\/|embed\/)?([\w-]+)/)||[])[1];
 if(id){
  /* the cards show each finish; the vote and the live results are StrawPoll's */
  $('pfoot').hidden=true;live.hidden=false;
  live.innerHTML='<iframe title="Colour poll, with live results" loading="lazy" allow="clipboard-write" src="https://strawpoll.com/embed/'+encodeURIComponent(id)+'"></iframe><p><span>One vote each. Results update live.</span><a href="https://strawpoll.com/'+encodeURIComponent(id)+'" target="_blank" rel="noopener">Open the poll on its own page</a></p>';
  cards.forEach(c=>c.onclick=()=>{set(c.dataset.p);live.scrollIntoView({behavior:still.matches?'auto':'smooth',block:'center'})});
 }else{
  const ready=()=>{go.disabled=!pick;go.textContent=pick?'Vote for '+NAME[pick]:'Choose a colour first';
   msg.innerHTML=mine&&NAME[mine]?'Your vote: <b>'+NAME[mine]+'</b>. You can change it.':'One vote each. Your vote opens WhatsApp with the message ready to send.'};
  cards.forEach(c=>c.onclick=()=>{set(c.dataset.p);ready()});
  go.onclick=()=>{if(!pick)return;store('nismo-vote',pick);window.open(WA+encodeURIComponent('Hi Team NISMO, my vote for the car colour: '+NAME[pick]),'_blank','noopener');msg.innerHTML='Thanks. Press send in WhatsApp to count your vote for <b>'+NAME[pick]+'</b>.'};
  if(mine&&NAME[mine])set(mine);else set(null);ready()}
 /* arrow keys move between the four finishes, as in any radio group */
 box.querySelector('.pk').addEventListener('keydown',e=>{const i=cards.indexOf(document.activeElement);if(i<0)return;const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const n=cards[(i+d+4)%4];n.focus();n.click()});
}

/* ---------- look under the paint (landonorris.com's cursor reveal, Red Bull Soapbox's sketch to car) ---------- */
{const box=$('under'),cv=$('ucv'),x=cv.getContext('2d'),ring=$('uring'),pt=new Image();pt.src=A('img/paint.webp');
 const LIFE=1350;let W=0,H=0,dpr=1,R=90,pts=[],last=null,raf=0,wipe=0,wTo=0,brush=null;
 function mkBrush(){const s=Math.ceil(R*2*dpr);brush=document.createElement('canvas');brush.width=brush.height=s;const b=brush.getContext('2d'),g=b.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);g.addColorStop(0,'#000');g.addColorStop(.5,'#000e');g.addColorStop(1,'#0000');b.fillStyle=g;b.fillRect(0,0,s,s)}
 function size(){const r=box.getBoundingClientRect();if(!r.width)return;dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);R=Math.max(44,Math.min(W,H)*.16);box.style.setProperty('--ur',Math.round(R*1.3)+'px');mkBrush();draw(performance.now())}
 function draw(now){x.setTransform(dpr,0,0,dpr,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,W,H);
  if(pt.complete&&pt.naturalWidth){const s=Math.max(W/1440,H/800),w=1440*s,h=800*s;x.drawImage(pt,(W-w)/2,(H-h)/2,w,h)}
  x.globalCompositeOperation='destination-out';pts=pts.filter(p=>now-p.t<LIFE);
  for(const p of pts){const a=1-(now-p.t)/LIFE;x.globalAlpha=a*a*(3-2*a);x.drawImage(brush,p.x-R,p.y-R,R*2,R*2)}
  if(wipe>0){x.globalAlpha=1;x.fillStyle='#000';x.beginPath();x.arc(W/2,H/2,wipe*Math.hypot(W,H)*.56,0,7);x.fill()}x.globalAlpha=1}
 function tick(now){if(wipe!==wTo){wipe=still.matches?wTo:Math.abs(wTo-wipe)<.02?wTo:wipe+(wTo-wipe)*.16}draw(now);raf=pts.length||wipe!==wTo?requestAnimationFrame(tick):0}
 const run=()=>{if(!raf)raf=requestAnimationFrame(tick)};
 function add(px,py){const now=performance.now();if(last){const dx=px-last.x,dy=py-last.y,dist=Math.hypot(dx,dy),step=R*.3,n=Math.min(40,Math.floor(dist/step));for(let i=1;i<=n;i++)pts.push({x:last.x+dx*i/(n+1),y:last.y+dy*i/(n+1),t:now})}pts.push({x:px,y:py,t:now});last={x:px,y:py};run()}
 box.addEventListener('pointermove',e=>{const r=box.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;ring.style.transform=`translate(${px}px,${py}px)`;if(e.pointerType!=='mouse'&&!e.isPrimary)return;add(px,py);box.classList.add('used')});
 box.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')box.classList.add('hot')});box.addEventListener('pointerleave',()=>{box.classList.remove('hot');last=null});
 box.addEventListener('pointerup',()=>{last=null});box.addEventListener('pointercancel',()=>{last=null});
 const tg=$('ltog');tg.onclick=()=>{const on=tg.getAttribute('aria-checked')!=='true';tg.setAttribute('aria-checked',on);wTo=on?1:0;box.classList.add('used');run()};
 pt.onload=()=>draw(performance.now());new ResizeObserver(size).observe(box);size();
 /* one slow sweep the first time the picture comes into view, to show what it does */
 const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();if(still.matches)return;const t0=performance.now();last=null;
  const step=now=>{const k=Math.min(1,(now-t0)/1100);if(box.classList.contains('used'))return;add(W*(.18+.64*k),H*(.6-.16*Math.sin(k*Math.PI)));if(k<1)requestAnimationFrame(step);else last=null};setTimeout(()=>requestAnimationFrame(step),350)},{threshold:.6});io.observe(box)}

/* ---------- road to Karachi (NISMO's history page, Ad Astra's track record, Phoenix Drive's progress) ---------- */
{const S=[...N.STORY.map(s=>[s[0],s[1],'done','Done']),
 ['Designing the car','We modelled the car in CAD and rendered it in the four finishes you can try at the top of this page.','done','Done'],
 ['Finding founding partners','We are looking for the brands that will race with us from the very start.','now','Now'],
 ['Building and testing','Making the car, then timing it on a track so measured runs can replace our estimates.','next','Next'],
 ['Race Pakistan 2027','Hall 6, Expo Centre Karachi. Help us write the race-day story.','next','30 and 31 Jan']];
 $('road').innerHTML=S.map((s,i)=>`<li class="${s[2]}"><span class="dt" aria-hidden="true">${s[2]==='done'?TICK:''}</span><h4>${s[0]}<span class="chip">${s[3]}</span></h4><p>${s[1]}</p>${i===S.length-1?'<a class="btn hot mag ask" href="#sponsors">Back the team</a>':''}</li>`).join('');
}

/* ---------- team: collectible cards (Mercedes driver cards, Audi team cards) ---------- */
N.teamCard=i=>teamCard(i);
async function teamCard(i){const[slug,name,role]=N.TEAM[i];await fontsOK();const W=1080,H=1500,[c,x]=cvs(W,H),m=60;
 x.fillStyle='#fff';x.fillRect(0,0,W,H);
 rr(x,m,m,W-2*m,1000,40);x.save();x.clip();const g=x.createRadialGradient(W/2,1080,40,W/2,1080,900);g.addColorStop(0,'#ff8f33');g.addColorStop(.75,'#ff5a00');g.addColorStop(1,'#f04e00');x.fillStyle=g;x.fillRect(m,m,W-2*m,1000);
 try{const p=await img(A(`img/${slug}.webp`)),bw=W-2*m,bh=1000,k=Math.max(bw/p.width,bh/p.height),pw=p.width*k,ph=p.height*k;x.drawImage(p,m+(bw-pw)/2,m+(bh-ph)/2,pw,ph)}catch{}x.restore();
 fnt(x,640,34,true);const lab=`${String(i+1).padStart(2,'0')} / ${String(N.TEAM.length).padStart(2,'0')}`,lw=x.measureText(lab).width+44;rr(x,m+30,m+30,lw,62,31);x.fillStyle='#ffffffeb';x.fill();x.fillStyle='#17130f';x.fillText(lab,m+52,m+73);
 fnt(x,640,name.length>15?68:80,true);x.fillStyle='#17130f';x.fillText(name,m,1160);
 fnt(x,500,38);x.fillStyle='#5d554e';wrap(x,role,m,1226,W-2*m,48);
 logo(x,m,H-170,250,'#ff5a00');fnt(x,600,30);x.fillStyle='#17130f';x.textAlign='right';x.fillText('Race Pakistan 2027',W-m,H-130);x.textAlign='left';
 chequer(x,H-36,W,36);save(c,`NISMO-${slug}-card.png`,name+', Team NISMO')}
document.querySelectorAll('#crew li').forEach((ph,i)=>{const b=document.createElement('button');b.type='button';b.className='save';b.setAttribute('aria-label',`Save ${N.TEAM[i][1]}’s team card`);b.title='Save team card';b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/></svg>';b.onclick=e=>{e.stopPropagation();teamCard(i)};ph.append(b)});

/* ---------- sponsors: a named spot per tier (Perstrix), compare (Ather Strike), help in kind (Ather Strike, Photonic), roles on the wall (Jaguar TCS, Lightning Demons) ---------- */
{const SPOT=['Large logo on the side of the car, and our team name carries yours.','Small logo on the side of the car.','Not on the car. Your logo goes on our event board.'];
 document.querySelectorAll('#tiers .tier').forEach((t,i)=>{if(i===0)t.querySelector('h3').insertAdjacentHTML('beforeend',N.TIERS[0][4]?'<span class="only">Title sponsor</span>':'<span class="only">One spot only</span>');
  t.querySelector('strong').insertAdjacentHTML('afterend',`<div class="lspot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.4"/></svg><span>${SPOT[i]}</span>${N.TIERS[i][4]?'':`<button type="button" data-try="${i}">See it on the mock-up</button>`}</div>`)});
 $('tiers').addEventListener('click',e=>{const b=e.target.closest('[data-try]');if(!b)return;const r=$('tier-'+b.dataset.try);r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('#sponsors .try').scrollIntoView({behavior:still.matches?'auto':'smooth',block:'center'})});
 const Y='<span class="y" aria-hidden="true"></span><span class="sr">Included</span>',NO='<span class="n" aria-hidden="true">–</span><span class="sr">Not included</span>',cell=v=>v===1?Y:v===0?NO:v;
 const ROWS=[['Price for one season','PKR 90,000','PKR 65,000','PKR 30,000'],['Our team name carries your brand',1,0,0],['Logo on the car','Large','Small',0],['Logo on the team shirt','Larger format','Standard',0],['Posts and mentions','The most of any sponsor','Regular posts and features','Selected posts and a couple of shoutouts'],['Dedicated feature posts',1,0,0],['At events','Top visibility at all events','Visibility at major events','Logo displayed at events']];
 $('cmpi').innerHTML=`<table><caption class="sr">The three sponsor packages compared</caption><thead><tr><td></td>${N.TIERS.map(t=>`<th scope="col">${t[0]}${t[4]?' <small>Taken</small>':''}</th>`).join('')}</tr></thead><tbody>${ROWS.map(r=>`<tr><th scope="row">${r[0]}</th>${r.slice(1).map((v,i)=>`<td data-t="${N.TIERS[i][0]}">${cell(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
 const cb=$('cmpb'),cm=$('cmp');cm.inert=true;cb.onclick=()=>{const o=cb.getAttribute('aria-expanded')!=='true';cb.setAttribute('aria-expanded',o);cm.classList.toggle('open',o);cm.inert=!o;cb.textContent=o?'Hide the comparison':'Compare the packages'};
 const KIND=[['Machining and materials','Time on a CNC machine or 3D printer, and the materials for the body and wheels.'],['Software','Licences for design or simulation tools, so we can test ideas before we cut them.'],['Printing and kit','Team shirts, banners and the look of our stand at the Expo Centre.'],['Travel and stay','Getting six people and the car to Karachi for race day.'],['Mentoring','Engineers and business people who will look over our work before the judges do.'],['Media','Photography, video, or a feature on your own channels.']];
 $('kind').innerHTML=KIND.map((k,i)=>`<li><button type="button" data-k="${i}"><b>${k[0]}</b><span>${k[1]}</span><em>Offer this</em></button></li>`).join('');
 $('kind').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=KIND[+b.dataset.k];N.openSheet(null);
  requestAnimationFrame(()=>{const r=$(k[0]==='Mentoring'?'t-mentor':'t-sponsor');r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}));UI.pill($('topics')).upd();const msg=$('msg');msg.value=`We could help with ${k[0].toLowerCase()}: `;msg.dispatchEvent(new Event('input',{bubbles:true}))})})}

/* ---------- save the sponsor mock-up (McLaren's "save your spec", minus the numbers) ---------- */
$('mock').onclick=async()=>{try{await fontsOK();const svg=document.querySelector('#sponsors .try svg'),cl=svg.cloneNode(true),[side,font]=await Promise.all([dataURL(A('img/side.webp')),dataURL(A('fonts/archivo.woff2'))]);
 cl.querySelector('image').setAttribute('href',side);cl.setAttribute('xmlns','http://www.w3.org/2000/svg');cl.setAttribute('width',1600);cl.setAttribute('height',608);
 const st=document.createElementNS('http://www.w3.org/2000/svg','style');st.textContent=`@font-face{font-family:Arch;src:url(${font}) format('woff2');font-weight:100 900;font-stretch:62% 125%}text{font-family:Arch,Arial,sans-serif;font-weight:700;font-stretch:118%;letter-spacing:-.02em}`;cl.prepend(st);
 const car=await img('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(cl)));
 const W=1600,H=1040,[c,x]=cvs(W,H),g=x.createRadialGradient(W/2,H*.42,40,W/2,H*.42,W*.62);g.addColorStop(0,'#ff8c2b');g.addColorStop(1,'#ff5a00');x.fillStyle=g;x.fillRect(0,0,W,H);
 logo(x,90,80,300,'#ffffff');x.drawImage(car,40,190,W-80,(W-80)*608/1600);
 const i=+document.querySelector('[name=tier]:checked').value,t=N.TIERS[i];
 x.fillStyle='#fff';rr(x,60,H-230,W-120,170,26);x.fill();fnt(x,640,44,true);x.fillStyle='#17130f';x.fillText(`${t[0]} package, PKR ${t[1]} for one season`,110,H-155);
 fnt(x,500,32);x.fillStyle='#5d554e';wrap(x,$('cap').textContent,110,H-105,W-220,40);
 save(c,'NISMO-sponsor-mockup.png','Our brand on Team NISMO')}catch(e){console.error(e);UI.toast('This browser could not make the picture','err')}};

/* ---------- new to STEM racing (Savitr's FAQ, formula1.com's "New to F1?") ---------- */
{const QA=[['What is Race Pakistan?','A national STEM racing competition run by NUVEX. Student teams design, build and race miniature cars, then present the engineering and the business behind them. The 2027 event is on 30 and 31 January at Hall 6, Expo Centre Karachi, with more than 90 teams expected.'],
 ['How do the cars move?','A small cartridge of compressed CO₂ pushes each car down a straight 20 metre track. A line through eyelets under the car keeps it on course, and a run lasts about a second.'],
 ['Is it only about speed?','No. Teams are scored out of 950 points. Racing is worth 300. The rest comes from engineering and business presentations, two portfolios and an inspection of the team’s stand.'],
 ['Who is Team NISMO?','Six students, five of them at MUET, sharing engineering, manufacturing, finance, media and strategy. Mustafa Ali leads the team, and Blue Jays School System is our title sponsor. Our mentors are Madan Lal, a Mechatronics student with three years of SOLIDWORKS experience who guides us on car design and aerodynamics, and Mohammed Waleed Bakhsh, a Mechanical Engineering student who guided us through parts of the design and simulation.'],
 ['Why does a student team need sponsors?','Materials, manufacturing, tools, testing, travel, registration and event costs add up quickly. Every rupee from a sponsor goes into the car, our content and race day.'],
 ['Why don’t you publish the car’s exact numbers?','Every team races on the same kind of track. We share estimates and renders now, and keep measured times and dimensions private until race day.'],
 ['Can I watch the race?','The races run at Hall 6, Expo Centre Karachi, on 30 and 31 January 2027. Check the Race Pakistan website for visitor information.']];
 $('qa').innerHTML=QA.map((q,i)=>`<div><h3><button type="button" aria-expanded="false" aria-controls="qa${i}">${q[0]}<i aria-hidden="true"></i></button></h3><div class="ans" id="qa${i}" inert><div><p>${q[1]}</p></div></div></div>`).join('');
 $('qa').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const o=b.getAttribute('aria-expanded')!=='true',w=b.closest('h3').parentNode;b.setAttribute('aria-expanded',o);w.classList.toggle('open',o);w.querySelector('.ans').inert=!o})}

/* ---------- pit quiz (McLaren's heritage quiz) ---------- */
{const QZ=[['How long is the race track?',['10 metres','20 metres','50 metres'],1,'Every run is 20 metres, start to finish.'],
 ['What pushes the car?',['A small electric motor','A cartridge of compressed CO₂','A wound-up rubber band'],1,'A pin pierces a CO₂ cartridge and the gas throws the car forward.'],
 ['How many of the 950 points come from racing?',['300','500','950'],0,'Racing is worth 300. The other 650 come from presentations, portfolios and the stand.'],
 ['What is the lightest a car may be, without its cartridge?',['30 grams','50 grams','80 grams'],1,'The rules set a 50 gram minimum.'],
 ['Where is Race Pakistan 2027?',['Lahore','Islamabad','Karachi'],2,'Hall 6, Expo Centre Karachi, on 30 and 31 January.']];
 const el=$('quiz');let q=0,score=0;
 function show(){const z=QZ[q];el.innerHTML=`<h3>Pit quiz</h3><p class="qn">Question ${q+1} of ${QZ.length}</p><p class="qq">${z[0]}</p><ol>${z[1].map((o,i)=>`<li><button type="button" data-o="${i}">${o}</button></li>`).join('')}</ol><p class="fb"></p>`}
 function end(){stamp('quiz');el.innerHTML=`<h3>Pit quiz</h3><p class="qn">Finished</p><p class="qbig">${score} of ${QZ.length}</p><p class="fb">${score===QZ.length?'Every answer right. You are ready for race day.':score>=3?'Close. One more go and you will have them all.':'Have a look through the answers on the left, then try again.'}</p><div class="qact"><button class="btn hot" type="button" data-again>Try again</button></div>`;el.querySelector('[data-again]').focus({preventScroll:true})}
 el.addEventListener('click',e=>{const o=e.target.closest('[data-o]'),n=e.target.closest('[data-next]'),a=e.target.closest('[data-again]');
  if(o&&!o.disabled){const z=QZ[q],pick=+o.dataset.o,ok=pick===z[2];if(ok)score++;el.querySelectorAll('[data-o]').forEach(b=>{b.disabled=true;const k=+b.dataset.o;if(k===z[2])b.classList.add('right');else if(k===pick)b.classList.add('wrong')});
   el.querySelector('.fb').innerHTML=`<b style="color:var(--ink)">${ok?'Right.':'Not quite.'}</b> ${z[3]}`;el.insertAdjacentHTML('beforeend',`<div class="qact"><button class="btn hot" type="button" data-next>${q===QZ.length-1?'See your score':'Next question'}</button></div>`);el.querySelector('[data-next]').focus({preventScroll:true})}
  if(n){q++;if(q<QZ.length){show();el.querySelector('[data-o]').focus({preventScroll:true})}else end()}
  if(a){q=0;score=0;show();el.querySelector('[data-o]').focus({preventScroll:true})}});
 show()}

/* ---------- scroll speedometer and a chequered finish (Dropbox Dash x McLaren) ---------- */
if(!still.matches&&fine.matches){const s=document.createElement('div');s.className='speedo';s.setAttribute('aria-hidden','true');
 s.innerHTML='<svg viewBox="0 0 86 86"><path d="M17.9 57.5A29 29 0 1 1 68.1 57.5" fill="none" stroke="#ece5df" stroke-width="5" stroke-linecap="round"/><path class="arc" d="M17.9 57.5A29 29 0 1 1 68.1 57.5" fill="none" stroke="#ff5a00" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100"/><line class="ndl" x1="43" y1="43" x2="43" y2="21" stroke="#17130f" stroke-width="2.5" stroke-linecap="round"/><circle cx="43" cy="43" r="3.5" fill="#17130f"/></svg><b>0</b><small>km/h</small>';
 document.body.append(s);const b=s.querySelector('b'),arc=s.querySelector('.arc');let ly=scrollY,lt=performance.now(),v=0,hide=0;
 addEventListener('scroll',()=>{if(document.querySelector('dialog[open]')||document.documentElement.style.overflow==='hidden')return;const now=performance.now(),dt=Math.max(16,now-lt),dy=Math.abs(scrollY-ly);ly=scrollY;lt=now;v=v*.65+dy/dt*1000*.35;
  const k=Math.min(200,Math.round(v/28)),end=scrollY+innerHeight>=document.documentElement.scrollHeight-2;
  s.classList.toggle('fin',end);b.textContent=end?'Finish':k;s.style.setProperty('--a',end?240:k/200*240);arc.setAttribute('stroke-dasharray',`${end?100:k/2} 100`);s.classList.add('on');
  clearTimeout(hide);hide=setTimeout(()=>{s.classList.remove('on');v=0},end?1600:700)},{passive:true})}

/* ---------- the new parts in site search ---------- */
{const G=N.goTo,open=(sel,fn)=>G(sel,fn);
 N.idx.push(['Look under the paint','Wipe the paint off the car','sketch drawing pencil lines reveal paint under',open('lines')],
  ['Paddock pass','Collect 8 stamps around the site','pass stamps badges collect level regional national world',open('arcade',()=>$('pass').scrollIntoView({block:'center'}))],
  ['Today’s challenge',DC[1],'daily challenge today game',open('arcade')],
  ['Add the race to your calendar','30 and 31 January 2027','calendar ics google date add reminder',open('race',()=>$('cal').scrollIntoView({block:'center'}))],
  ['Walk the track','The 20 metres, mark by mark','track walk start finish metres line',open('dash')],
  ['Compare the packages','Inferno, Flame and Spark side by side','compare table packages benefits',open('sponsors',()=>{if($('cmpb').getAttribute('aria-expanded')!=='true')$('cmpb').click();$('cmpb').scrollIntoView({block:'center'})})],
  ['Help in kind','Machining, software, travel or mentoring','in kind help machining software travel mentoring materials printing partner',open('sponsors',()=>$('kind').scrollIntoView({block:'center'}))],
  ['Sponsorship proposal','Download the PDF, 3 pages','pdf proposal download prospectus deck pack',()=>document.querySelector('a.pdf').click()],
  ['New to STEM racing?','Questions and answers','faq questions answers what how why help',open('faq')],
  ['Pit quiz','Five quick questions','quiz test questions trivia',open('faq',()=>$('quiz').scrollIntoView({block:'center'}))],
  ['Our road to Karachi','From finding the race to the start line','timeline journey road story history progress',open('team',()=>$('road').scrollIntoView({block:'center'}))])}
/* ---------- title sponsor: the car drives in once; the map route rests under reduced motion ---------- */
{const bj=$('bluejays');if(bj){if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){bj.classList.add('in');io.disconnect()}},{threshold:.2});io.observe(bj)}else bj.classList.add('in');
 const svg=bj.querySelector('.bj-svg'),rest=()=>{if(!svg||!svg.pauseAnimations)return;if(still.matches){svg.pauseAnimations();svg.setCurrentTime(0)}else svg.unpauseAnimations()};rest();still.addEventListener&&still.addEventListener('change',rest)}}
}

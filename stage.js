/* The studio at the top of the page: one car, one camera, driven by scroll, drag and the buttons. */
window.Stage=(()=>{
const T=window.THREE,N=window.Nismo,D=Math.PI/180,FOV=24,TAN=Math.tan(FOV/2*D),still=matchMedia('(prefers-reduced-motion:reduce)');
/* th: 0 nose to you, 90 side, 180 tail. ph: 0 above, 180 below. heat: 0 white room, 1 orange room. */
const CH=[
 {slot:'s0',th:52,ph:80,z:1,t:[0,1.1,0],heat:0,logo:0,sun:[.655,.435,.272],strip:0,flow:0},
 {slot:'s1',th:112,ph:79,z:1,t:[0,1.1,0],heat:1,logo:0,sun:[.62,.36,.2],strip:0,flow:1},
 {slot:'s2',th:90,ph:9,z:.96,t:[0,.8,-.1],heat:0,logo:0,sun:[.5,.5,0],strip:0,flow:0},
 {slot:'s3',th:34,ph:70,z:1,t:[0,1,.4],heat:0,logo:0,sun:[.3,.40,0],strip:0,flow:0}];
const VIEW={hero:[52,80,1],front:[0,82,1.12],side:[90,86,.9],rear:[180,78,1],top:[90,4,.94],under:[90,175,.96]};
const PART={nose:{v:[30,70,1.5,[0,.9,2.6]],at:[0,.72,4.72],n:[0,.5,1]},body:{v:[64,60,1.08,[0,1.2,-.2]],at:[.35,2.28,-.5],n:[.4,1,0]},wheels:{v:[76,81,1.5,[.6,.95,1.9]],at:[1.79,.8,3.09],n:[1,.1,0]},wing:{v:[140,66,1.45,[0,1.7,-3]],at:[.7,2.75,-4.6],n:[.3,1,-.6]},power:{v:[164,78,1.5,[0,1.4,-3.4]],at:[0,1.72,-4.95],n:[0,.1,-1]}};
let R,S,C,car,mir,sh,bg,light,streak,canvas,stage,W=1,H=1,dpr=1,raf=0,last=0,live=false,vis=true,need=true,P=0,Pc=0,onFrame=()=>{},onDrag=()=>{};
const off={th:0,ph:0,z:1,t:[0,0,0]},cur={th:52,ph:80,z:1,t:[0,1.1,0]},usr={th:0,ph:0,z:1},ptr={x:.3,y:.3,cx:.3,cy:.3};
let over=null,vel=0,spin=false,drag=null,sprayT=1,power=0,intro=1,flow=0,slots=[],roll=0,full=false;
const ss=x=>x<=0?0:x>=1?1:x*x*(3-2*x),mix=(a,b,k)=>a+(b-a)*k,wrap=d=>((d%360)+540)%360-180;

const FRAG=`precision highp float;varying vec3 ray;uniform vec3 ro;uniform vec2 res;uniform vec4 sun;uniform float heat,hy,strip,la,flow,time,dp;uniform vec4 lr;uniform sampler2D lt;
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 ground(vec2 q){float v=q.y/res.y,u=q.x/res.x;vec3 w=mix(vec3(1.),vec3(.976,.971,.966),smoothstep(.35,1.1,length((q-vec2(res.x*.5,res.y*.45))/res.y)*.8));
 vec3 o=mix(vec3(1.,.50,.06),vec3(1.,.29,0.),smoothstep(0.,1.05,length(vec2((u-.62)*1.15,v-.42))*1.25));return mix(w,o,heat);}
float disc(vec2 q,float s){return 1.-smoothstep(-s,s,length(q-sun.xy)-sun.z);}
vec3 wall(vec2 q,float s,float k){vec3 c=ground(q);float d=length(q-sun.xy),r=max(sun.z,1.);float halo=exp(-max(d-r,0.)/(r*mix(.26,.62,heat)))*sun.w*k;
 c=mix(c,mix(vec3(1.,.56,.16),vec3(1.,.82,.5),heat),halo*mix(.5,.55,heat));
 vec3 a=mix(vec3(1.,.66,.12),vec3(1.,.27,0.),smoothstep(-.9,1.,(q.y-sun.y)/r*.75+d/r*.35));vec3 b=mix(vec3(1.),vec3(1.,.9,.74),smoothstep(0.,1.,d/r));
 return mix(c,mix(a,b,heat),disc(q,s)*sun.w*k);}
void main(){vec2 q=vec2(gl_FragCoord.x,res.y*dp-gl_FragCoord.y)/dp;vec3 c=wall(q,1.1,1.);vec3 rd=normalize(ray);
 float fl=smoothstep(hy-1.,hy+res.y*.035,q.y);
 if(fl>0.){vec2 m=vec2(q.x,2.*hy-q.y);float away=(q.y-hy)/res.y;vec3 rf=wall(m,26.+away*170.,1.);rf.g=max(rf.g,mix(.56,0.,heat));rf.b=max(rf.b,mix(.26,0.,heat));c=mix(c,mix(ground(q),rf,.46*exp(-away*2.6)),fl);}
 if(la>0.){vec2 uv=(q-lr.xy)/lr.zw;if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){float a=texture2D(lt,vec2(uv.x,1.-uv.y)).a*la;float in_=disc(q,1.);vec3 ink=mix(mix(vec3(1.,.42,.02),vec3(1.,.27,0.),uv.y),vec3(1.),in_);c=mix(c,ink,a);}}
 if(ro.y>.0&&rd.y<-.001){float t=-ro.y/rd.y;vec3 p=ro+rd*t;float fade=exp(-max(t-34.,0.)*.02);
  if(strip>0.){float x=abs(p.x)-2.75,w=max(fwidth(p.x),.004);float g=abs(x);float ends=smoothstep(26.,12.,abs(p.z));float flick=strip;
   float core=(1.-smoothstep(.035,.035+w*1.4,g))*ends*flick;float gl=(exp(-g*2.1)*.62+exp(-g*.62)*.2)*ends*flick;c=mix(c,vec3(1.,.40,.02),clamp(gl*fade,0.,.92));c=mix(c,vec3(1.,.95,.84),core*fade);}
  if(flow>0.){float k=fract(p.z/7.+time*3.4);float w=max(fwidth(p.x),.004);float dsh=(1.-smoothstep(.09,.09+w*1.5,abs(abs(p.x)-3.1)))*smoothstep(.0,.06,k)*(1.-smoothstep(.5,.62,k));c=mix(c,vec3(1.),dsh*.9*flow*smoothstep(13.,5.,abs(p.z))*smoothstep(5.5,2.5,p.z));}}
 c+=(h1(gl_FragCoord.xy)-.5)/190.;gl_FragColor=vec4(c,1.);}`;

function chap(){const i=Math.min(CH.length-1,Math.floor(Pc)),j=Math.min(CH.length-1,i+1),k=ss((Pc-i-.12)/.76),a=CH[i],b=CH[j],ra=slots[i]||{x:0,y:0,w:W,h:H},rb=slots[j]||ra,q={k};
 for(const f of['ph','z','heat','logo','strip','flow'])q[f]=mix(a[f],b[f],k);q.th=a.th+wrap(b.th-a.th)*k;q.t=a.t.map((v,n)=>mix(v,b.t[n],k));q.sun=a.sun.map((v,n)=>mix(v,b.sun[n],k));
 q.r={x:mix(ra.x,rb.x,k),y:mix(ra.y,rb.y,k),w:mix(ra.w,rb.w,k),h:mix(ra.h,rb.h,k)};return q}

function frame(dt,now){const e=still.matches?1:1-Math.exp(-dt*7),e2=still.matches?1:1-Math.exp(-dt*4.6);let busy=false;
 if(Math.abs(P-Pc)>.0006){Pc+=(P-Pc)*(still.matches?1:1-Math.exp(-dt*9));busy=true}else Pc=P;
 const q=chap();if(full){q.r={x:W*.03,y:H*.1,w:W*.94,h:H*.72}}
 /* target pose: the chapter, or a chosen view or part, plus whatever the visitor dragged */
 let g={th:q.th,ph:q.ph,z:q.z,t:q.t};if(over){const w=over.k=Math.min(1,(over.k||0)+1),v=over.v;g={th:v[0],ph:v[1],z:v[2],t:v[3]||q.t}}
 if(spin&&!drag){usr.th+=dt*24;busy=true}else if(Math.abs(vel)>.03&&!drag){usr.th+=vel*dt;vel*=Math.exp(-dt*3);busy=true}
 const tth=g.th+usr.th,tph=Math.min(179,Math.max(1.5,g.ph+usr.ph)),tz=g.z*usr.z,k=drag?1-Math.exp(-dt*24):over?e2:e;
 const step=(o,key,v,s)=>{const d=v-o[key];if(Math.abs(d)>.0015){o[key]+=d*s;busy=true}else o[key]=v};
 const moving=Math.abs(P-Pc)>.0006;step(cur,'th',tth,moving&&!over?1:k);step(cur,'ph',tph,moving&&!over?1:k);step(cur,'z',tz,k);for(let i=0;i<3;i++)step(cur.t,i,g.t[i],k);
 let carZ=0;if(intro<1){intro=Math.min(1,intro+dt/1.55);const n=1-(1-intro)**4;carZ=-34*(1-n);busy=true}
 if(sprayT<1){sprayT=Math.min(1,sprayT+dt/(still.matches?.01:1.15));const v=1-(1-sprayT)**2;car.spray(v);mir.spray(v);busy=true}
 if(power<1){power=Math.min(1,power+dt/1.1);busy=true}
 flow=q.flow>.02&&!still.matches?q.flow:0;if(flow)busy=true;const run=(intro<1?1-intro:0)*60+flow*46;roll+=run*dt;for(const c of[car,mir])c.wheels.forEach(w=>w.rotation.x=roll);
 /* camera framed on the slot the layout gives it */
 const s=q.r,ppu=Math.min(s.w/10.8,s.h/4.3)*cur.z,dist=H/(2*TAN*ppu),a=cur.th*D,b=cur.ph*D,sp=Math.sin(b);
 C.position.set(cur.t[0]+dist*sp*Math.sin(a),cur.t[1]+dist*Math.cos(b),cur.t[2]+dist*sp*Math.cos(a));C.lookAt(cur.t[0],cur.t[1],cur.t[2]);C.near=Math.max(.5,dist-16);C.far=dist+60;
 C.setViewOffset(W,H,-(s.x+s.w/2-W/2),-(s.y+s.h/2-H/2),W,H);C.updateMatrixWorld();
 for(const c of[car.car,mir.car])c.position.z=carZ;const bob=flow?Math.sin(now*.031)*.012*flow:0;car.car.position.y=bob;
 const above=cur.ph<89;mir.car.visible=above&&cur.ph>30;sh.visible=above;sh.position.z=carZ;sh.material.uniforms.o.value=.62*Math.min(1,(90-cur.ph)/5)*mix(1,.8,q.heat);
 /* background */
 const v=new T.Vector3(0,0,-3).project(C),u=bg.material.uniforms,flat=ss((cur.ph-46)/24)*(above?1:0);u.hy.value=(1-v.y)/2*H;u.ro.value.copy(C.position);
 const m=Math.min(W,H*1.25);ptr.cx+=(ptr.x-ptr.cx)*.08;ptr.cy+=(ptr.y-ptr.cy)*.08;if(Math.abs(ptr.x-ptr.cx)+Math.abs(ptr.y-ptr.cy)>.004)busy=true;
 const nar=W<860;u.sun.value.set((nar?.5:q.sun[0])*W-(ptr.cx-.5)*m*.03,(nar?(q.r.y+q.r.h*.4)/H:q.sun[1])*H-(ptr.cy-.5)*m*.02,Math.max(1,q.sun[2]*m*(nar?1.3:1)*(.55+.45*ss(power))),flat*(q.sun[2]>.01?1:0)*ss(power*1.4));
 u.heat.value=q.heat;u.strip.value=q.strip*ss(power*1.5-.3);u.flow.value=flow;u.time.value=(now/1000)%1000;u.la.value=q.logo*ss(power*1.6);
 const lw=Math.min(W*(W<860?.9:.8),H*1.42),lh=lw*.2256,r0=lr();u.lr.value.set((W-lw)/2,r0+(-q.k*(Pc<1?1:0))*H*.25,lw,lh);
 streak.visible=flow>.01||intro<1;if(streak.visible){streak.material.opacity=Math.max(flow*.5,(1-intro)*.45);streak.material.color.set(q.heat>.5?'#ffffff':'#ff7a1e');for(let i=0;i<60;i++){const d=sd[i];d.z-=dt*d.v;if(d.z<-15)d.z+=19;O.position.set(d.x,d.y,d.z);O.scale.set(1,1,d.l*ss((4-d.z-d.l*.5)/3)*ss((d.z+15)/6)+.001);O.updateMatrix();streak.setMatrixAt(i,O.matrix)}streak.instanceMatrix.needsUpdate=true}
 light.position.set(cur.t[0]+5*Math.sin(a)+ (ptr.cx-.5)*13*Math.cos(a),1.4+(1-ptr.cy)*5,5*Math.cos(a)-(ptr.cx-.5)*13*Math.sin(a));
 R.render(S,C);onFrame(q);return busy}
const O=T?new T.Object3D():null,sd=[];
const lr=()=>W<860?H*.115:H*.125;
function tick(now){raf=0;const dt=Math.min(.05,Math.max(.001,(now-last)/1000||.016));last=now;need=false;if((frame(dt,now)||need)&&live&&vis)kick()}
function kick(){need=true;if(!raf&&live&&vis){if(performance.now()-last>120)last=performance.now()-16;raf=requestAnimationFrame(tick)}}
function size(){W=Math.max(1,stage.clientWidth);H=Math.max(1,stage.clientHeight);dpr=Math.min(devicePixelRatio||1,W*H>1.3e6?1.5:2);R.setPixelRatio(dpr);R.setSize(W,H,false);C.aspect=W/H;bg.material.uniforms.res.value.set(W,H);bg.material.uniforms.dp.value=dpr;kick()}
function input(){const pts=new Map();let pinch=0;const gap=()=>{const[a,b]=[...pts.values()];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)};
 canvas.addEventListener('pointerdown',e=>{if(e.button)return;pts.set(e.pointerId,e);canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,t:e.timeStamp};vel=0;if(pts.size===2)pinch=gap();canvas.classList.add('grab');onDrag();kick()});
 canvas.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId)||!drag)return;pts.set(e.pointerId,e);if(pts.size===2){const g=gap();zoom(g/pinch);pinch=g;return}
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y,k=230/Math.max(340,Math.min(W,950));usr.th-=dx*k;usr.ph-=dy*k;const b=over?over.v[1]:chap().ph;usr.ph=Math.min(178-b,Math.max(2-b,usr.ph));vel=.6*vel+.4*(-dx*k/Math.max(8,e.timeStamp-drag.t)*1000);drag={x:e.clientX,y:e.clientY,t:e.timeStamp};kick()});
 const up=e=>{if(!pts.delete(e.pointerId))return;if(pts.size){const p=[...pts.values()][0];drag={x:p.clientX,y:p.clientY,t:e.timeStamp};vel=0}else{if(drag&&e.timeStamp-drag.t>90||still.matches)vel=0;vel=Math.max(-460,Math.min(460,vel));drag=null;canvas.classList.remove('grab')}kick()};
 canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
 stage.parentNode.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){const r=stage.getBoundingClientRect();ptr.x=(e.clientX-r.left)/W;ptr.y=(e.clientY-r.top)/H;kick()}});
 canvas.addEventListener('keydown',e=>{const m={ArrowLeft:['th',-15],ArrowRight:['th',15],ArrowUp:['ph',-10],ArrowDown:['ph',10]}[e.key];if(m){e.preventDefault();usr[m[0]]+=m[1];onDrag();kick()}else if(e.key==='+'||e.key==='=')zoom(1.15);else if(e.key==='-')zoom(1/1.15)});
 canvas.addEventListener('wheel',e=>{if(full||e.ctrlKey){e.preventDefault();zoom(Math.exp(-e.deltaY*.0016))}},{passive:false})}
function zoom(k){usr.z=Math.min(3.4,Math.max(.7,usr.z*k));kick()}
function calm(){usr.th=wrap(usr.th+cur.th-cur.th);vel=0}
function rest(){/* keep the pose on screen continuous when the target changes */const base=over?over.v:[chap().th];cur.th=base[0]+wrap(cur.th-base[0]);usr.th=usr.ph=0;usr.z=1;vel=0}
function setOver(v){const t=v?v[0]:chap().th;cur.th=t+wrap(cur.th-t);usr.th=usr.ph=0;usr.z=1;vel=0;over=v?{v}:null;kick()}
async function init(o){({canvas,stage}=o);slots=o.slots;onFrame=o.onFrame||onFrame;onDrag=o.onDrag||onDrag;
 R=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:!!o.keep});R.toneMapping=T.NoToneMapping;S=new T.Scene();C=new T.PerspectiveCamera(FOV,1,1,200);
 bg=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{ro:{value:new T.Vector3()},res:{value:new T.Vector2(1,1)},sun:{value:new T.Vector4()},lr:{value:new T.Vector4()},lt:{value:N.logoTex(64)},heat:{value:0},hy:{value:0},strip:{value:0},la:{value:0},flow:{value:0},time:{value:0},dp:{value:1}},
  vertexShader:'varying vec3 ray;void main(){vec4 v=inverse(projectionMatrix)*vec4(position.xy,1.,1.);ray=(inverse(viewMatrix)*vec4(v.xyz/v.w,0.)).xyz;gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:FRAG}));bg.frustumCulled=false;bg.renderOrder=-10;S.add(bg);
 const G=await N.load(o.onProgress);S.environment=N.env(R,.6);car=N.build(G);mir=N.build(G,true);mir.car.scale.y=-1;mir.car.traverse(m=>{if(m.isMesh)m.renderOrder=-4});S.add(car.car,mir.car);sh=N.shadow(G);S.add(sh);
 light=new T.PointLight('#fff3ea',52,0,1.7);S.add(light);
 streak=new T.InstancedMesh(new T.BoxGeometry(.035,.035,1),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:0,depthWrite:false}),60);streak.frustumCulled=false;for(let i=0;i<60;i++){const l=(i%2?1:-1)*(2.5+Math.abs(Math.sin(i*7.3))*2);sd.push({x:l,y:.06+Math.abs(Math.sin(i*3.1))*1.5,z:-15+(i*37%19),v:30+i*17%22,l:1.4+i*13%4})}S.add(streak);
 if(o.paint&&o.paint!=='molten'){car.set(o.paint,true);mir.set(o.paint,true)}
 input();live=true;new ResizeObserver(size).observe(stage);size();document.addEventListener('visibilitychange',()=>{vis=!document.hidden&&seen;kick()});
 power=0;intro=still.matches||o.still?1:0;if(o.still)power=1;kick();return api}
let seen=true;
const api={init,kick,zoom,PART,CH,
 shot(){if(!R)return null;R.render(S,C);return R.domElement},
 progress(p){if(p===P)return;const a=Math.round(P),b=Math.round(p);P=Math.max(0,Math.min(CH.length-1,p));if(a!==b){over=null;usr.th=wrap(usr.th);usr.th=usr.ph=0;usr.z=1;cur.th=chap().th+wrap(cur.th-chap().th)}kick()},
 view(k){setOver(k==='hero'?null:VIEW[k])},part(k,m=1){const v=[...PART[k].v];v[2]*=m;setOver(v)},slots(s){slots=s;kick()},full(v){full=v;kick()},spin(v){spin=v;kick()},see(v){seen=v;vis=v&&!document.hidden;kick()},
 paint(k){if(!car)return;car.set(k,still.matches);mir.set(k,still.matches);sprayT=still.matches?1:0;kick()},
 project(id){const p=PART[id],v=new T.Vector3(...p.at),d=new T.Vector3().subVectors(C.position,v).normalize(),n=new T.Vector3(...p.n).normalize();v.project(C);return{x:(v.x+1)/2*W,y:(1-v.y)/2*H,face:d.dot(n)}},
 test(p,v){/* draw one settled frame */P=Pc=p;over=v?{v}:null;usr.th=usr.ph=0;usr.z=1;intro=power=1;const q=chap(),g=v||[q.th,q.ph,q.z,q.t];cur.th=g[0];cur.ph=g[1];cur.z=g[2];cur.t=[...(g[3]||q.t)];if(sprayT<1){sprayT=1;car.spray(1);mir.spray(1)}for(let i=0;i<3;i++)frame(.016,5000+i*16)},VIEW};
return api})();

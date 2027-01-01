/* The NISMO car: a display shell (no internals, no real-world dimensions), its paint and the studio around it. */
window.Nismo=(()=>{
const LOGO='M1552.1 540.0L1238.3 1187.0L1511.2 1187.0L1834.7 540.0L1552.1 540.0ZM407.9 540.0L92.9 1187.0L398.4 1187.0L602.7 801.6L788.3 1187.0L1146.9 1187.0L1460.7 540.0L1179.2 540.0L997.9 910.1L874.8 540.0L407.9 540.0ZM2554.0 223.0C2369.8 270.9 1913.6 515.7 1822.8 697.9L1790.8 761.9C1744.8 854.3 1827.0 923.0 1919.0 923.0L2206.0 923.0C2247.4 923.0 2243.4 918.0 2267.0 949.0C2254.0 1002.4 2243.6 1008.0 2183.0 1008.0L1708.9 1008.0L1606.5 1187.0L2256.0 1187.0C2366.9 1187.0 2481.2 1119.4 2532.2 1017.1L2564.2 953.1C2620.1 840.8 2527.1 780.0 2424.0 780.0L2137.0 780.0C2097.7 780.0 2100.2 785.1 2077.0 756.0C2101.3 704.7 2108.3 695.0 2172.0 695.0L2762.5 695.0L2506.1 1187.0L2766.1 1187.0L2927.5 859.6L2996.7 1195.7L3335.8 856.8C3385.6 806.9 3389.2 823.1 3365.3 874.7L3220.1 1187.0L3476.8 1187.0L3717.2 642.3C3745.7 577.7 3824.6 549.9 3892.0 558.0C3858.0 589.3 3797.7 642.9 3777.4 685.2L3614.1 1025.6C3567.0 1123.8 3663.9 1187.0 3755.0 1187.0L4176.0 1187.0C4279.6 1187.0 4429.9 1109.6 4475.2 1012.0L4602.3 738.5C4685.6 559.1 4504.5 538.8 4377.0 521.0C4451.4 476.0 4545.1 446.1 4621.0 403.0C4483.4 383.3 4261.4 357.8 4125.0 384.0C3997.7 408.4 3891.0 437.0 3777.0 494.0C3725.6 519.7 3681.4 552.4 3628.0 577.0C3780.9 412.3 4020.7 300.9 4254.0 299.0C4494.4 297.0 4682.1 361.4 4886.0 224.0C4791.8 231.7 4665.7 251.1 4555.0 240.0C4345.2 219.0 4269.7 144.6 4032.0 204.0C3909.5 234.6 3756.4 307.9 3650.0 377.0C3556.4 437.8 3388.3 567.4 3286.0 587.0C3229.5 597.8 3218.8 584.6 3177.0 567.0C3152.3 443.3 3241.5 405.4 3324.0 341.0C3075.8 350.9 2772.1 682.1 2526.0 611.0C2590.5 594.2 2680.0 573.1 2744.0 547.0C2862.9 498.5 2985.9 398.5 3103.0 337.0C3338.0 213.6 3425.8 226.0 3682.0 242.0C3461.0 -11.3 3189.7 209.5 2974.0 330.0C2901.3 370.6 2801.3 420.5 2722.0 443.0C2648.3 463.9 2392.0 481.0 2452.0 337.0C2465.4 304.8 2531.7 245.3 2554.0 223.0ZM4116.0 695.0L4258.0 695.0C4329.8 695.0 4332.3 726.9 4306.0 783.0L4235.6 933.3C4208.5 991.1 4169.4 1020.0 4103.0 1020.0L3984.0 1020.0C3909.1 1020.0 3886.9 1000.5 3917.1 933.6L3983.3 787.2C4008.1 732.3 4053.3 695.0 4116.0 695.0Z';
const T=window.THREE,D=Math.PI/180;
const PAINT={
 molten:{body:'#ff6400',trim:'#f6f4f2',logo:'#ffffff',metal:.7,rough:.14,fade:0},
 pearl:{body:'#f4f2f0',trim:'#ff6400',logo:'#ff5a00',metal:.12,rough:.16,fade:0},
 chrome:{body:'#eef0f3',trim:'#ff6400',logo:'#ff5a00',metal:1,rough:.07,fade:0},
 flame:{body:'#ff6400',trim:'#f6f4f2',logo:'#ffffff',metal:.6,rough:.14,fade:1}};
const lin=h=>new T.Color(h);
let cache=null;
function load(progress=()=>{}){if(cache){cache.then(()=>progress(1));return cache}
 return cache=(async()=>{const src=A('car.json');let raw;
 if(src.startsWith('data:')){progress(1);raw=atob(JSON.parse(atob(src.slice(src.indexOf(',')+1))).shell)}
 else{const r=await fetch(src);if(!r.ok)throw Error('car '+r.status);
 const total=590200,rd=r.body.getReader(),ch=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);n+=value.length;progress(Math.min(1,n/total))}
 raw=atob(JSON.parse(await new Blob(ch).text()).shell)}
 const u=new Uint8Array(raw.length);for(let i=0;i<u.length;i++)u[i]=raw.charCodeAt(i);
 const b=u.buffer,hl=new DataView(b).getUint32(0,true),head=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,hl))),o=4+hl,G={wheels:[]};
 for(const h of head){if(h.g==='shadow'){G.shadow=new Uint8Array(b,o+h.p,h.w*h.h).slice();continue}
  const q=new Int16Array(b,o+h.p,h.n*3),m=new Int8Array(b,o+h.m,h.n*4),ix=new Uint16Array(b,o+h.i,h.t),p=new Float32Array(h.n*3),nn=new Float32Array(h.n*3);
  for(let i=0;i<h.n;i++)for(let k=0;k<3;k++){p[i*3+k]=q[i*3+k]/32767*6;nn[i*3+k]=m[i*4+k]/127}
  if(h.g==='wheel'){for(const[sx,sz]of[[1,1],[-1,1],[1,-1],[-1,-1]]){const P=[],N=[],c=[sx*1.326,.802,sz>0?3.094:-2.933];for(let i=0;i<ix.length;i+=3){const a=ix[i];if(p[a*3]*sx<0||p[a*3+2]*sz<0)continue;for(let k=0;k<3;k++){const v=ix[i+k];for(let j=0;j<3;j++){P.push(p[v*3+j]-c[j]);N.push(nn[v*3+j])}}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(N),3));G.wheels.push({g,c})}continue}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(nn,3));g.setIndex(new T.BufferAttribute(new Uint16Array(ix),1));G[h.g]=g}
 /* decals are projected once and shared */
 const tmp=new T.Mesh(G.body),Q=[],QN=[],QU=[];
 for(const sx of[1,-1]){const g=new T.DecalGeometry(tmp,new T.Vector3(sx*1.25,.86,-.62),new T.Euler(0,sx*77*D,0),new T.Vector3(2.75,.615,1.3)),a=g.attributes;
  for(let i=0;i<a.position.count;i+=3){if(sx*a.normal.getX(i)<.45)continue;for(let j=i;j<i+3;j++){Q.push(a.position.getX(j),a.position.getY(j),a.position.getZ(j));QN.push(a.normal.getX(j),a.normal.getY(j),a.normal.getZ(j));QU.push(a.uv.getX(j),a.uv.getY(j))}}}
 const d=new T.BufferGeometry();d.setAttribute('position',new T.BufferAttribute(new Float32Array(Q),3));d.setAttribute('normal',new T.BufferAttribute(new Float32Array(QN),3));d.setAttribute('uv',new T.BufferAttribute(new Float32Array(QU),2));G.decal=d;
 /* title sponsor: Blue Jays on both sides, ahead of the NISMO logo */
 {const P=[],PN=[],PU=[],BX=window.__bjBox||[1.69,.15,3.1,.8,84];for(const sx of[1,-1]){const g=new T.DecalGeometry(tmp,new T.Vector3(sx,BX[0],BX[1]),new T.Euler(0,sx*BX[4]*D,0),new T.Vector3(BX[2],BX[3],2.6)),a=g.attributes;
  for(let i=0;i<a.position.count;i+=3){if(sx*a.normal.getX(i)<.5||Math.abs(a.normal.getY(i))>.8||a.position.getY(i)+a.position.getY(i+1)+a.position.getY(i+2)<3.9||sx*(a.position.getX(i)+a.position.getX(i+1)+a.position.getX(i+2))>3.9)continue;for(let j=i;j<i+3;j++){P.push(a.position.getX(j),a.position.getY(j),a.position.getZ(j));PN.push(a.normal.getX(j),a.normal.getY(j),a.normal.getZ(j));PU.push(a.uv.getX(j),a.uv.getY(j))}}}
  const e=new T.BufferGeometry();e.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3));e.setAttribute('normal',new T.BufferAttribute(new Float32Array(PN),3));e.setAttribute('uv',new T.BufferAttribute(new Float32Array(PU),2));G.sponsor=e}
 G.gas=new T.LatheGeometry([[0,4.93],[.17,4.93],[.19,4.9],[.19,4.72],[.26,4.6],[.4,4.45],[.455,4.25],[.46,4],[.46,2.4]].map(v=>new T.Vector2(v[0],v[1])),36).rotateX(-Math.PI/2).translate(0,1.735,0);
 return G})()}
/* Title sponsor: POWERED BY over the Blue Jays School System lettering, straight on the paint. */
const BJ_LOGO='img/bluejays-neon.webp';
function sponsorTex(){const c=document.createElement('canvas');c.width=1024;c.height=256;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;let logo=null;
 const rr=(X,Y,W,H,r)=>{x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+W,Y,X+W,Y+H,r);x.arcTo(X+W,Y+H,X,Y+H,r);x.arcTo(X,Y+H,X,Y,r);x.arcTo(X,Y,X+W,Y,r);x.closePath()};
 const draw=()=>{x.clearRect(0,0,1024,256);
  if(window.__bjGrid){x.fillStyle='#fff';x.fillRect(0,0,1024,256);x.fillStyle='#000';x.font='bold 22px sans-serif';for(let i=0;i<=1024;i+=64){x.fillRect(i,0,3,256);x.fillText(i,i+4,22)}for(let j=0;j<=256;j+=32){x.fillRect(0,j,1024,3);x.fillText(j,4,j-4)}t.needsUpdate=true;return}
  /* no plate: just POWERED BY and the Blue Jays lettering on the paint */
  const P=window.__bjPlate||[196,30,736,192],cx=P[0]+P[2]/2;
  x.textAlign='center';x.textBaseline='middle';x.font='800 30px Archivo, sans-serif';try{x.letterSpacing='10px'}catch(e){}
  x.lineJoin='round';x.lineWidth=7;x.strokeStyle='#0b4fb3';x.strokeText('POWERED BY',cx+5,P[1]+22);x.fillStyle='#ffffff';x.fillText('POWERED BY',cx+5,P[1]+22);try{x.letterSpacing='0px'}catch(e){}
  const top=P[1]+46,hh=P[1]+P[3]-top;
  if(logo){const r=Math.min(P[2]/logo.width,hh/logo.height),w=logo.width*r,h=logo.height*r;x.drawImage(logo,cx-w/2,top+hh/2-h/2,w,h)}
  else{x.font='800 84px Archivo, sans-serif';x.fillStyle='#1496d7';x.fillText('BLUE JAYS',cx,top+hh/2)}
  t.needsUpdate=true};
 draw();if(document.fonts&&document.fonts.load)document.fonts.load('800 26px Archivo').then(draw,()=>{});
 if(BJ_LOGO){const im=new Image();im.onload=()=>{logo=im;draw()};im.src=A(BJ_LOGO)}
 return t}
let sharedSponsor=null;
function logoTex(w=1024){const c=document.createElement('canvas');c.width=w;c.height=Math.round(w*.2256);const x=c.getContext('2d'),k=w/4793;x.setTransform(k,0,0,k,-97*k,-120*k);x.fillStyle='#fff';x.fill(new Path2D(LOGO),'evenodd');const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const HEAD='varying vec3 vOP;uniform vec3 cA,cB;uniform vec4 pA,pB;uniform float sw;uniform float on;vec3 fh(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}\n';
/* Paint with a live re-spray: colour B wipes over colour A along the car, with a hot glowing edge. */
function paint(key,mirror){const m=new T.MeshPhysicalMaterial({color:'#fff',metalness:1,roughness:1,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.15});
 const p=PAINT.molten,u=m.userData.u={cA:{value:lin(p[key])},cB:{value:lin(p[key])},pA:{value:new T.Vector4()},pB:{value:new T.Vector4()},sw:{value:9},on:{value:0}};
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vOP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;');
  let f=s.fragmentShader.replace('#include <common>','#include <common>\n'+HEAD)
   .replace('#include <color_fragment>','#include <color_fragment>\nfloat dd=-vOP.z-vOP.y*.55;float kk=smoothstep(-.015,.015,sw-dd);float fz=smoothstep(-.35,1.5,vOP.z+vOP.y*.9);vec4 pp=mix(pA,pB,kk);vec3 base=mix(cA,cB,kk);base=mix(base,vec3(.91,.89,.87),fz*pp.z);diffuseColor.rgb=base;')
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=pp.y;')
   .replace('#include <metalnessmap_fragment>','float metalnessFactor=mix(pp.x,.1,fz*pp.z);')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+(fh(floor(vOP*170.)+400.)-.5)*.01*pp.w+(viewMatrix*vec4(0.,(vOP.y-.75)*.34,vOP.z*.07,0.)).xyz);')
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=on*vec3(3.2,1.05,.12)*exp(-abs(sw-dd)*5.5)+diffuseColor.rgb*.34*smoothstep(.35,.9,diffuseColor.r-diffuseColor.b);');
  f=f.replace('#include <opaque_fragment>','{vec3 L=max(outgoingLight,0.);float sat=mix(mix(.4,1.,smoothstep(.3,.6,metalnessFactor)),1.2,smoothstep(.2,.8,base.r-base.b));L=max(mix(vec3(dot(L,vec3(.2126,.7152,.0722))),L,sat),0.);L=max(L,base*.6*(1.-metalnessFactor));L.g=max(L.g,L.r*.125*smoothstep(.2,.8,base.r-base.b));L*=mix(.60,1.04,smoothstep(-.05,1.3,vOP.y));float mx=max(L.r,max(L.g,L.b));if(mx>1.){float w=smoothstep(1.7,6.5,mx);vec3 q=L/mx;q.g*=1.+.55*min(mx-1.,1.);L=vec3(mix(q.r,1.,w),mix(min(q.g,1.),1.,w),mix(q.b,1.,w*w));}outgoingLight=L;}\n#include <opaque_fragment>');
  if(mirror)f=mir(f,s);s.fragmentShader=f};
 if(mirror)Object.assign(m,{transparent:true,clearcoat:0});return m}
function mir(f,s){s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvWY=(modelMatrix*vec4(transformed,1.)).y;').replace('#include <common>','#include <common>\nvarying float vWY;');
 return f.replace('#include <common>','#include <common>\nvarying float vWY;').replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.a*=.2*exp(vWY*1.5);')}
function tyre(mirror,rc='vec3(1.,.2,0.)'){const m=new T.MeshPhysicalMaterial({color:'#141115',metalness:0,roughness:.46,clearcoat:.35,clearcoatRoughness:.35,envMapIntensity:.8});m.onBeforeCompile=s=>{
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vOP;varying float vF;').replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;vF=abs(normal.x);');
  let f=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vOP;varying float vF;')
   .replace('#include <color_fragment>','#include <color_fragment>\nfloat rr=length(vOP.yz)/.8,face=step(.9,vF),aa=fwidth(rr)*1.2,an=atan(vOP.z,vOP.y);float gap=smoothstep(.05,.09,abs(abs(mod(an,2.0944)-1.0472)));float ring=face*gap*smoothstep(.69-aa,.69+aa,rr)*(1.-smoothstep(.775-aa,.775+aa,rr));float cap=face*(1.-smoothstep(.62-aa,.62+aa,rr));float sp=cap*smoothstep(.2,.24,rr)*(.5+.5*smoothstep(.2,.3,abs(sin(an*5.))));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.05,.045,.05),vec3(.42,.4,.41),sp),cap);diffuseColor.rgb=mix(diffuseColor.rgb,RINGTINT,ring);')
   .replace('#include <metalnessmap_fragment>','float metalnessFactor=cap*.9;').replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness,.24,cap);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=ring*RINGTINT*.35;');
  f=f.split('RINGTINT').join(rc);if(mirror)f=mir(f,s);s.fragmentShader=f};m.customProgramCacheKey=()=>'t'+!!mirror+rc;if(mirror)Object.assign(m,{transparent:true,clearcoat:0});return m}
function flat(o,mirror){const m=new T.MeshStandardMaterial(o);if(mirror){m.transparent=true;m.onBeforeCompile=s=>{s.fragmentShader=mir(s.fragmentShader,s)}}return m}
let sharedLogo=null;
function build(G,mirror){const car=new T.Group(),M={body:paint('body',mirror),trim:paint('trim',mirror),tyre:tyre(mirror),hub:flat({color:'#b9bcc4',metalness:1,roughness:.3},mirror),bore:flat({color:'#0d0709',roughness:.7,envMapIntensity:.3},mirror),gas:flat({color:'#dfe2e6',metalness:1,roughness:.16},mirror)};
 const add=(g,m)=>{const o=new T.Mesh(g,m);car.add(o);return o};add(G.body,M.body);add(G.nose,M.trim);add(G.wing,M.trim);if(!mirror){M.fillB=new T.MeshBasicMaterial({side:T.BackSide});M.fillT=new T.MeshBasicMaterial({side:T.BackSide});add(G.body,M.fillB);add(G.nose,M.fillT);add(G.wing,M.fillT)}add(G.hub,M.hub);add(G.bore,M.bore);add(G.gas,M.gas);
 const wheels=G.wheels.map(w=>{const o=add(w.g,M.tyre);o.position.set(...w.c);return o});
 M.decal=new T.MeshPhysicalMaterial({map:sharedLogo||(sharedLogo=logoTex()),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,roughness:.25,clearcoat:1,envMapIntensity:.6});
 if(mirror)M.decal.onBeforeCompile=s=>{s.fragmentShader=mir(s.fragmentShader,s)};
 const dc=add(G.decal,M.decal);dc.renderOrder=2;
 if(G.sponsor){{const st=sharedSponsor||(sharedSponsor=sponsorTex());M.sponsor=new T.MeshPhysicalMaterial({map:st,emissiveMap:st,emissive:0xffffff,emissiveIntensity:.12,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,roughness:.45,clearcoat:.3,clearcoatRoughness:.3,envMapIntensity:.18})}
  if(mirror)M.sponsor.onBeforeCompile=s=>{s.fragmentShader=mir(s.fragmentShader,s)};const sp=add(G.sponsor,M.sponsor);sp.renderOrder=2}
 const set=(k,instant)=>{const p=PAINT[k];for(const[n,c]of[['body',p.body],['trim',p.trim]]){const u=M[n].userData.u;u.cA.value.copy(u.cB.value);u.pA.value.copy(u.pB.value);u.cB.value.copy(lin(c));n==='body'?u.pB.value.set(p.metal,p.rough,p.fade,1):u.pB.value.set(k==='pearl'||k==='chrome'?.65:.1,.14,0,1);if(instant){u.sw.value=9;u.on.value=0}else{u.sw.value=-7;u.on.value=1}}
  if(instant)M.decal.color.set(p.logo);if(M.fillB){M.fillB.color.set(p.body);M.fillT.color.set(p.trim)}car.userData.logo=lin(p.logo)};
 const spray=v=>{for(const n of['body','trim']){const u=M[n].userData.u;u.sw.value=-7+14*v;u.on.value=v<1?1:0}if(v>.42)M.decal.color.lerp(car.userData.logo,.3);if(v>=1)M.decal.color.copy(car.userData.logo)};
 set('molten',true);M.body.userData.u.pA.value.copy(M.body.userData.u.pB.value);return{car,M,wheels,set,spray}}
/* Softboxes and a big orange light for the paint to reflect */
function env(R,warm=1){const s=new T.Scene(),box=(c,i,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 s.add(new T.Mesh(new T.SphereGeometry(40,32,24),new T.ShaderMaterial({side:T.BackSide,uniforms:{w:{value:warm}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform float w;void main(){float h=p.y;vec3 fl=mix(vec3(.80,.79,.80),vec3(1.2,.52,.1),.2*w)*(.78+.34*sin(p.z*6.5+p.x*2.2));vec3 sk=mix(vec3(.2,.19,.2),vec3(.85),smoothstep(.1,.85,h));vec3 c=mix(fl,vec3(.05,.035,.035),smoothstep(-.07,.01,h));c=mix(c,sk,smoothstep(.05,.16,h));gl_FragColor=vec4(c,1.);}'})));
 box('#fff',8,24,5,0,18,0);box('#fff',3.4,26,4,20,8,3);box('#fff',3.4,26,4,-20,8,-3);box('#fff',1.4,30,2,20,1.4,0);box('#fff',1.4,30,2,-20,1.4,0);box('#fff3ea',2.8,6,12,7,7,24);box('#fff3ea',2.8,6,12,-8,7,-24);box('#ff6a10',3.2*warm,14,9,-17,5,15);box('#ff6a10',3.2*warm,14,9,17,5,-15);
 const pm=new T.PMREMGenerator(R),rt=pm.fromScene(s,.012);pm.dispose();return rt.texture}
function shadow(G){const t=new T.DataTexture(G.shadow,256,128,T.RedFormat);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:t},o:{value:1},c:{value:new T.Color('#3a1204')}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform sampler2D t;uniform float o;uniform vec3 c;void main(){gl_FragColor=vec4(c,texture2D(t,u).r*o);}'}),sh=new T.Mesh(new T.PlaneGeometry(14,7),m);sh.rotation.set(-Math.PI/2,0,-Math.PI/2);sh.position.y=.004;sh.renderOrder=-2;return sh}
return{LOGO,PAINT,load,tyre,build,env,shadow,logoTex}})();

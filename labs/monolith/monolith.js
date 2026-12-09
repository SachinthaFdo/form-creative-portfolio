(()=>{
const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),pad=n=>String(n).padStart(2,'0'),fmt=n=>'$'+n.toLocaleString('en-US');
const P=[
{code:'M_013',name:'Dining_Chair',base:4200,sc:1,about:'Sculpted with bold curvature, the M_013 Dining Chair is carved as one heavy arch carrying a slim, T-shaped back.',
 fin:[{n:'White oak',c:'#B98A5E',w:1,g:.3,s:.12,m:0,d:0},{n:'Smoked walnut',c:'#5E3F2B',w:1,g:.3,s:.2,m:0,d:380},{n:'Bleached ash',c:'#D9C6A5',w:1,g:.25,s:.1,m:0,d:260}],
 spec:[['Dimensions','W 52 × D 56 × H 78 cm'],['Material','Solid timber, hand-finished'],['Weight','14 kg'],['Lead time','10–12 weeks']],
 bd:[['#DCCDB3','#C7B79B'],['#D3D2CD','#C4C3BD'],['#E3D3B8','#CBBC9F']],key:[-.5,.9,.7],kc:'#fff1da',amb:.34},
{code:'M_007',name:'Bridge_Table',base:2950,sc:1.2,about:'A side table formed as a single arch beneath a thin, overhanging top. Stone or timber, always one continuous mass.',
 fin:[{n:'Travertine',c:'#CFC3AB',w:0,g:.8,s:.15,m:0,d:0},{n:'Smoked oak',c:'#5A4636',w:1,g:.3,s:.25,m:0,d:220},{n:'Basalt',c:'#34322F',w:0,g:.6,s:.35,m:0,d:480}],
 spec:[['Dimensions','W 60 × D 38 × H 52 cm'],['Material','Solid stone or timber'],['Weight','31 kg'],['Lead time','8–10 weeks']],
 bd:[['#D8D3C8','#C2BCAE'],['#CFCBC2','#BDB8AC'],['#DDD6C7','#C6BFAE']],key:[.6,.9,.6],kc:'#fff4e2',amb:.32},
{code:'M_019',name:'Column_Lamp',base:3800,sc:.95,about:'A column of solid stone divided by one vertical line of warm light. Quiet in daylight, architectural after dark.',
 fin:[{n:'Travertine',c:'#CFC3AB',w:0,g:.8,s:.15,m:0,d:0},{n:'Basalt',c:'#34322F',w:0,g:.6,s:.35,m:0,d:250},{n:'Bronze',c:'#8C6A45',w:0,g:.1,s:.8,m:1,d:600}],
 spec:[['Dimensions','W 36 × D 36 × H 182 cm'],['Light','2700 K LED, dimmable'],['Weight','46 kg'],['Lead time','10–12 weeks']],
 bd:[['#9B9385','#857E70'],['#8F887B','#7A7468'],['#A39B8B','#8B8374']],key:[.5,.6,.8],kc:'#e9dcc8',amb:.22},
{code:'M_024',name:'Arch_Bench',base:3100,sc:1.15,about:'A long bench cut from one block, with a single wide arch opened beneath. Heavy, calm, made to sit in the middle of a room.',
 fin:[{n:'White oak',c:'#B98A5E',w:1,g:.3,s:.12,m:0,d:0},{n:'Travertine',c:'#CFC3AB',w:0,g:.8,s:.15,m:0,d:260},{n:'Basalt',c:'#34322F',w:0,g:.6,s:.35,m:0,d:520}],
 spec:[['Dimensions','W 160 × D 42 × H 44 cm'],['Material','Solid timber or stone'],['Weight','58 kg'],['Lead time','12–14 weeks']],
 bd:[['#D9C7A9','#C4B08E'],['#D2C4AC','#BFB195'],['#DECDB0','#C8B795']],key:[0,1,.6],kc:'#ffe9c4',amb:.34}];
const unit=(i,f)=>P[i].base+P[i].fin[f].d;
let cur=0,qty=1,tok=0,started=false,fin=[0,0,0,0],bag=[],bagOpen=false;
try{const s=JSON.parse(localStorage.getItem('monolith.bag.v2')||'[]');if(Array.isArray(s))bag=s.filter(l=>l&&P[l.i]&&P[l.i].fin[l.f]&&l.q>0).map(l=>({i:l.i|0,f:l.f|0,q:Math.min(9,l.q|0)}))}catch(e){}
const save=()=>{try{localStorage.setItem('monolith.bag.v2',JSON.stringify(bag))}catch(e){}};

/* ---------- WebGL ---------- */
const canvas=$('#gl');let R=null;
try{if(!window.THREE)throw 0;R=new THREE.WebGLRenderer({canvas,antialias:true})}catch(e){R=null}
if(!R){canvas.hidden=true;$('#fb').hidden=false}
const VS='varying vec3 vN;varying vec3 vP;varying vec3 vL;void main(){vL=position;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.0);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
const FS=`uniform vec3 uColor,uKey,uKeyCol,uEdge;uniform float uAmb,uSpec,uMetal,uGrain,uWood,uReveal,uEmit;varying vec3 vN;varying vec3 vP;varying vec3 vL;
float hs(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,45.164)))*43758.5453);}
void main(){
float n=sin(vP.x*5.0+vP.y*3.0)*sin(vP.z*4.0-vP.y*2.0)*.5+.5;
float t=(vP.y+1.6)/3.4*.7+n*.3;
float lim=uReveal*1.25-.05;
if(t>lim)discard;
vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;
vec3 V=normalize(cameraPosition-vP);vec3 L=normalize(uKey);
float d=max(dot(N,L),0.);vec3 H=normalize(L+V);
float sp=pow(max(dot(N,H),0.),mix(10.,90.,uSpec))*uSpec;
float fr=pow(1.-max(dot(N,V),0.),3.);
float g=hs(floor(vL*70.))-.5;
float st=sin((vL.y*2.4+sin(vL.x*3.1+vL.z*2.3)*.8+vL.x*.5)*16.)*.5+.5;
vec3 base=uColor*(1.+g*uGrain*.2)*(1.-uWood*.16*st);
vec3 col=base*(vec3(uAmb)+uKeyCol*d)+base*.16*(N.y*.5+.5);
vec3 sc=mix(uKeyCol,base,uMetal);
col+=sc*sp*(.35+.65*uMetal)+fr*uKeyCol*.08;
col=mix(col,uColor*1.35,uEmit);
float e=smoothstep(lim-.1,lim,t);
col=mix(col,uEdge,e);
gl_FragColor=vec4(col,1.);}`;
const VS2='varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const FS2='uniform vec3 uCol;uniform float uFold,uBeam,uShade;varying vec2 vUv;void main(){float f=sin(vUv.x*70.)*.5+.5;vec3 c=uCol*(1.-uFold*.14*f);c*=1.-.22*length(vUv-.5)*uShade;float bm=smoothstep(.6,.98,sin((vUv.x*.8+vUv.y*.7)*7.)*.5+.5);c+=vec3(1.,.93,.8)*bm*uBeam*.28;gl_FragColor=vec4(c,1.);}';
let scene,root,G=[],BD=[],cams=[],shadow,SH,lt,tmpK,W=0,H=0,rects=[{w:0},{w:0},{w:0}];
function applyFinish(g,f,now){g.userData.mats.forEach(m=>{if(m.userData.emit)return;m.userData.tc.set(f.c);m.userData.t={s:f.s,m:f.m,g:f.g,w:f.w};if(now){const U=m.uniforms;U.uColor.value.copy(m.userData.tc);U.uSpec.value=f.s;U.uMetal.value=f.m;U.uGrain.value=f.g;U.uWood.value=f.w}})}
if(R){
 scene=new THREE.Scene();root=new THREE.Group();scene.add(root);
 SH={uKey:{value:new THREE.Vector3(-.5,.9,.7)},uKeyCol:{value:new THREE.Color('#fff1da')},uAmb:{value:.3},uEdge:{value:new THREE.Color('#111111')}};
 lt={key:new THREE.Vector3(),kc:new THREE.Color(),amb:.3};tmpK=new THREE.Vector3();
 const mk=emit=>{const m=new THREE.ShaderMaterial({uniforms:Object.assign({uColor:{value:new THREE.Color(emit?'#ffd9a0':'#888888')},uSpec:{value:.3},uMetal:{value:0},uGrain:{value:.4},uWood:{value:0},uReveal:{value:0},uEmit:{value:emit?1:0}},SH),vertexShader:VS,fragmentShader:FS,side:THREE.DoubleSide});m.userData={emit,tc:new THREE.Color(),t:{s:.3,m:0,g:.4,w:0}};return m};
 const ext=(s,d,b)=>{const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:5,curveSegments:32});g.center();return g};
 const rr=(w,h,d,r)=>{const hw=w/2,hh=h/2,s=new THREE.Shape();s.moveTo(-hw+r,-hh);s.lineTo(hw-r,-hh);s.quadraticCurveTo(hw,-hh,hw,-hh+r);s.lineTo(hw,hh-r);s.quadraticCurveTo(hw,hh,hw-r,hh);s.lineTo(-hw+r,hh);s.quadraticCurveTo(-hw,hh,-hw,hh-r);s.lineTo(-hw,-hh+r);s.quadraticCurveTo(-hw,-hh,-hw+r,-hh);return ext(s,Math.max(.02,d-.1),.05)};
 const arch=(w,h,d,nw,nh,r,nr)=>{const hw=w/2,hh=h/2,s=new THREE.Shape();s.moveTo(-hw,-hh);s.lineTo(-nw,-hh);s.lineTo(-nw,-hh+nh-nr);s.quadraticCurveTo(-nw,-hh+nh,-nw+nr,-hh+nh);s.lineTo(nw-nr,-hh+nh);s.quadraticCurveTo(nw,-hh+nh,nw,-hh+nh-nr);s.lineTo(nw,-hh);s.lineTo(hw,-hh);s.lineTo(hw,hh-r);s.quadraticCurveTo(hw,hh,hw-r,hh);s.lineTo(-hw+r,hh);s.quadraticCurveTo(-hw,hh,-hw,hh-r);s.lineTo(-hw,-hh);return ext(s,d-.1,.05)};
 const C=(a,b,h,s)=>new THREE.CylinderGeometry(a,b,h,s||72);
 const defs=[
  [[arch(1.5,1.2,1.4,.4,.85,.3,.28),0,[0,-.8,.1]],[rr(.38,1.1,.38,.12),0,[0,.3,-.55]],[rr(1.5,.4,.4,.14),0,[0,.98,-.55]]],
  [[arch(2,1.9,1.1,.62,1.1,.25,.34),0,[0,-.45,0]],[rr(2.3,.2,1.4,.09),0,[0,.6,0]]],
  [[rr(1.1,.18,1.1,.07),0,[0,-1.31,0]],[rr(.5,2.7,.5,.14),0,[0,.13,0]],[new THREE.BoxGeometry(.06,1.9,.56),1,[0,.2,0]],[rr(.62,.14,.62,.06),0,[0,1.55,0]]],
  [[arch(2.8,1,1,1,.62,.22,.3),0,[0,-.9,0]]]];
 defs.forEach((parts,i)=>{const g=new THREE.Group();g.userData={rv:0,tg:0,mats:[],sh:1};
  parts.forEach(([geo,e,pos,rot])=>{const m=mk(e),me=new THREE.Mesh(geo,m);me.position.set(pos[0],pos[1],pos[2]);if(rot)me.rotation.set(rot[0],rot[1],rot[2]);g.add(me);g.userData.mats.push(m)});
  g.scale.setScalar(P[i].sc);g.position.y=1.4*(P[i].sc-1);g.visible=false;root.add(g);G.push(g);applyFinish(g,P[i].fin[0],true)});
 const bm=(fold,beam)=>new THREE.ShaderMaterial({uniforms:{uCol:{value:new THREE.Color('#ddd')},uFold:{value:fold},uBeam:{value:beam},uShade:{value:1}},vertexShader:VS2,fragmentShader:FS2});
 [[.9,0],[0,0],[1,.9]].forEach(([fo,be],k)=>{const grp=new THREE.Group(),wm=bm(fo,be),fm=bm(0,0);
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(34,14),wm);wall.position.set(0,5.6,-5.5);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(34,34),fm);fl.rotation.x=-Math.PI/2;fl.position.set(0,-1.4,-5);
  grp.add(wall,fl);scene.add(grp);BD.push({grp,wm,fm})});
 [[-.55,7.4,.5,30,.2],[0,6.4,.25,28,.25],[.5,5.4,.7,26,.3]].forEach(([az,dist,h,fov,ty])=>cams.push({cam:new THREE.PerspectiveCamera(fov,1,.1,80),az,dist,h,ty}));
 const cv=document.createElement('canvas');cv.width=cv.height=128;const cx=cv.getContext('2d'),gr=cx.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(0,0,0,.9)');gr.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=gr;cx.fillRect(0,0,128,128);
 shadow=new THREE.Mesh(new THREE.PlaneGeometry(4.6,4.6),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false,opacity:0}));shadow.rotation.x=-Math.PI/2;shadow.position.y=-1.41;root.add(shadow);
}
/* ---------- text choreography ---------- */
const B=[
 {e:$('#tCode'),f:i=>P[i].code},{e:$('#tName'),f:i=>P[i].name},{e:$('#ct'),f:i=>`${pad(i+1)}/${pad(P.length)}`},
 {e:$('#tAbout'),f:i=>P[i].about},{e:$('#tPrice'),f:i=>fmt(unit(i,fin[i])),p:1},
 {e:$('#tSpec'),f:i=>P[i].spec.map(s=>`<div><dt>${s[0]}</dt><dd>${s[1]}</dd></div>`).join('')}];
B.forEach(b=>b.t=0);
function roll(b,html,delay,wait){const m=b.e.firstElementChild;const rect=b.e.getBoundingClientRect();const visible=rect.bottom>0&&rect.top<innerHeight;if(RM||!visible||!b.e.classList.contains('seen')){++b.t;m.innerHTML=html;if(RM){b.e.classList.add('seen');m.style.transform='none'}else if(visible){revealText(b.e)}else{m.style.transition='none';m.style.transform=b.e.classList.contains('seen')?'none':'translateY(110%)'}return}const t=++b.t;
 m.style.transition=`transform .5s cubic-bezier(.7,0,.2,1) ${delay}ms`;m.style.transform='translateY(-110%)';
 setTimeout(()=>{if(t!==b.t)return;m.innerHTML=html;m.style.transition='none';m.style.transform='translateY(110%)';void m.offsetHeight;m.style.transition=`transform .85s cubic-bezier(.2,.7,.1,1) ${delay}ms`;m.style.transform='translateY(0)'},wait+delay)}
function revealText(el){if(el.classList.contains('seen'))return;el.classList.add('seen');const m=el.firstElementChild;m.style.transition='none';m.style.transform='translateY(110%)';requestAnimationFrame(()=>requestAnimationFrame(()=>{m.style.transition='transform .85s cubic-bezier(.2,.7,.1,1)';m.style.transform='translateY(0)'}))}
const textObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){revealText(e.target);textObserver.unobserve(e.target)}}),{threshold:.12});B.forEach(b=>textObserver.observe(b.e));
function setScene(i){const p=P[i];if(!R)return;lt.key.set(p.key[0],p.key[1],p.key[2]);lt.kc.set(p.kc);lt.amb=p.amb;BD.forEach((b,k)=>{b.wt=new THREE.Color(p.bd[k][0]);b.ft=new THREE.Color(p.bd[k][1])})}
const FB=[['16vmin','34vmin','40% 40% 4px 4px/30% 30% 4px 4px'],['30vmin','22vmin','10px'],['8vmin','46vmin','6px'],['44vmin','16vmin','10px']];
const T=P.map(()=>[]);
function thumbStyle(i,f){const u=T[i][f];return u?`background-image:url(${u})`:`background-image:linear-gradient(${P[i].fin[f].c},${P[i].fin[f].c})`}
const pillX=n=>`translateX(calc(${n} * (var(--d) + var(--g))))`;
function renderIdx(){const r=$('#prodRail');if(!r.firstElementChild)r.innerHTML='<span class="pill"><span></span></span>'+P.map((p,i)=>`<button class="t" data-i="${i}" aria-label="${p.code} ${p.name.replace('_',' ')}" aria-pressed="false"></button>`).join('');
 r.querySelectorAll('.t').forEach((b,i)=>{b.setAttribute('aria-pressed',i===cur);b.style.cssText=thumbStyle(i,fin[i])});const pl=r.firstElementChild;pl.style.transform=pillX(cur);pl.firstElementChild.textContent=P[cur].code;$('#idx').innerHTML=P.map((p,i)=>`<li><button type="button" data-index="${i}" aria-current="${i===cur}"><span class="mono">${p.code}</span><span>${p.name.replace('_',' ')}</span><span class="mono mat">${p.fin[fin[i]].n}</span><span>${fmt(unit(i,fin[i]))}</span></button></li>`).join('')}
function renderCfg(){const p=P[cur];const mr=$('#matRail');if(mr.dataset.p!==String(cur)){mr.dataset.p=cur;mr.innerHTML='<span class="pill"></span>'+p.fin.map((f,k)=>`<button class="t" data-f="${k}" aria-label="${f.n}, ${fmt(p.base+f.d)}" aria-pressed="false" style="${thumbStyle(cur,k)}"></button>`).join('');const pl=mr.firstElementChild;pl.style.transition='none';pl.style.transform=pillX(fin[cur]);void pl.offsetHeight;pl.style.transition=''}
 mr.querySelectorAll('.t').forEach((b,k)=>b.setAttribute('aria-pressed',k===fin[cur]));mr.firstElementChild.style.transform=pillX(fin[cur]);$('#matName').textContent=p.fin[fin[cur]].n+' — '+fmt(unit(cur,fin[cur]));
 $('#qv').textContent=qty;$('#qt').textContent=fmt(unit(cur,fin[cur])*qty);
 ['#p0','#p1','#p2'].forEach((s,k)=>$(s).setAttribute('aria-label',['Room view','Front view','Detail view'][k]+' of '+p.name.replace('_',' ')));
 if(!R){const s=FB[cur],fb=$('#fb');fb.style.width=s[0];fb.style.height=s[1];fb.style.borderRadius=s[2];fb.style.background=p.fin[fin[cur]].c}}
function go(i){i=(i+P.length)%P.length;if(started&&i===cur)return;cur=i;qty=1;const t=++tok;started=true;setScene(i);
 G.forEach(g=>g.userData.tg=0);setTimeout(()=>{if(t===tok&&G[cur])G[cur].userData.tg=1},RM?0:380);
 B.forEach((b,n)=>roll(b,b.f(i),n*45,RM?0:520));renderIdx();renderCfg()}
function setFin(k){fin[cur]=k;if(R)applyFinish(G[cur],P[cur].fin[k]);B.filter(b=>b.p).forEach(b=>roll(b,b.f(cur),0,520));renderCfg();renderIdx()}
/* ---------- bag ---------- */
const lines=()=>bag.map(l=>({...l,u:unit(l.i,l.f)}));
function renderBag(enter){const L=lines(),n=L.reduce((a,l)=>a+l.q,0),sum=L.reduce((a,l)=>a+l.u*l.q,0);
 $('#cnt').textContent=n;$('#items').innerHTML=L.length?L.map((l,k)=>{const p=P[l.i],f=p.fin[l.f];return`<li style="--i:${k}" class="${enter?'in':''}"><div class="sw" style="background:${f.c}"></div><div class="li"><b>${p.name}</b><span>${p.code} · ${f.n}</span><div class="q"><button data-a="dec" data-n="${k}" aria-label="Decrease quantity of ${p.name}">−</button><output>${l.q}</output><button data-a="inc" data-n="${k}" aria-label="Increase quantity of ${p.name}">+</button><button class="rm" data-a="rm" data-n="${k}" aria-label="Remove ${p.name}">remove</button></div></div><div><b>${fmt(l.u*l.q)}</b></div></li>`}).join(''):'<li class="empty mono">Your bag is empty. Choose an object to begin.</li>';
 $('#sub').textContent=$('#tot').textContent=$('#tot2').textContent=fmt(sum);$('#chk').disabled=!L.length;
 $('#sum').innerHTML=L.map(l=>`<li><div class="sw" style="background:${P[l.i].fin[l.f].c};height:44px;width:40px"></div><div class="li"><b>${P[l.i].name}</b><span>${P[l.i].fin[l.f].n} × ${l.q}</span></div><div><b>${fmt(l.u*l.q)}</b></div></li>`).join('')}
function view(v){document.querySelectorAll('#bag .v').forEach(e=>e.hidden=e.dataset.v!==v)}
function setInert(){$('#pg').inert=bagOpen;$('#top').inert=bagOpen;document.body.classList.toggle('bag-open',bagOpen)}
let lastFocus=null;
function openBag(){lastFocus=document.activeElement;bagOpen=true;view('bag');renderBag(true);$('#bag').classList.add('open');$('#scrim').classList.add('open');$('#bag').setAttribute('aria-hidden','false');setInert();setTimeout(()=>$('#bag [data-b=close]').focus(),30)}
function closeBag(){bagOpen=false;$('#bag').classList.remove('open');$('#scrim').classList.remove('open');$('#bag').setAttribute('aria-hidden','true');setInert();(lastFocus&&lastFocus.focus?lastFocus:$('#bagBtn')).focus()}
function add(){const i=cur,f=fin[cur],ex=bag.find(l=>l.i===i&&l.f===f);if(ex)ex.q=Math.min(9,ex.q+qty);else bag.push({i,f,q:qty});save();
 const land=()=>{const was=bagOpen;renderBag(!was);if(!RM)$('#bagBtn').animate([{transform:'scale(1)'},{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:480});if(!was)setTimeout(openBag,RM?0:260)};
 if(RM||bagOpen){land();return}
 const a=$('#cfg [data-a=add]').getBoundingClientRect(),b=$('#bagBtn').getBoundingClientRect(),s=Math.min(a.height*.55,220),x0=a.left+a.width/2-s/2,y0=a.top+a.height/2-s/2,x1=b.left+b.width/2-s/2,y1=b.top+b.height/2-s/2,cx=(x0+x1)/2+(x1-x0)*.1,cy=Math.min(y0,y1)-80;
 const im=document.createElement('div');im.style.cssText=`position:fixed;left:0;top:0;width:${s}px;height:${s}px;border-radius:50%;z-index:60;pointer-events:none;border:4px solid #fff;box-shadow:0 8px 24px rgba(17,17,17,.25);background-color:#DDD9D0;background-size:cover;background-position:center;${thumbStyle(i,f)}`;document.body.appendChild(im);
 const kf=[];for(let n=0;n<=16;n++){const t=n/16,u=1-t,x=u*u*x0+2*u*t*cx+t*t*x1,y=u*u*y0+2*u*t*cy+t*t*y1;kf.push({transform:`translate(${x}px,${y}px) scale(${1-.88*t}) rotate(${-18*t}deg)`,opacity:t>.92?0:1})}
 im.animate(kf,{duration:950,easing:'cubic-bezier(.45,0,.35,1)'}).onfinish=()=>{im.remove();land()}}
$('#bagBtn').onclick=openBag;$('#scrim').onclick=closeBag;
$('#bag').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a,n=+b.dataset.n,c=b.dataset.b;
 if(a==='inc')bag[n].q=Math.min(9,bag[n].q+1);if(a==='dec')bag[n].q=Math.max(1,bag[n].q-1);if(a==='rm')bag.splice(n,1);
 if(a){save();renderBag();return}
 if(c==='close')closeBag();if(c==='check'&&bag.length)view('check');if(c==='back')view('bag');
 if(c==='place'){$('#ref').textContent='Reference DEMO-'+Math.random().toString(36).slice(2,8).toUpperCase();bag=[];save();renderBag();view('done')}});
/* ---------- layout, scroll, pointer ---------- */
const vps=[$('#p0'),$('#p1'),$('#p2')],stage=$('#stage');
let ps=0,tx=0,ty=0,px=0,py=0,zt=1,zs=1,yaw=0,vel=0,drag=false,lx=0,last=0,raf=0,docH=1,lastPct=-1,sx=0,sy=0;
function measure(){W=innerWidth;H=innerHeight;vps.forEach((v,k)=>{const r=v.getBoundingClientRect();rects[k]={x:r.left,w:r.width,h:r.height,top:r.top+scrollY}});docH=Math.max(1,document.documentElement.scrollHeight-H);
 if(R){R.setPixelRatio(Math.min(devicePixelRatio||1,W<860?1.75:2));R.setSize(W,H,false)}}
let rz=0;addEventListener('resize',()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(measure)});addEventListener('load',measure);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(measure);
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2},{passive:true});
stage.addEventListener('pointerdown',e=>{if(e.target.closest('#zk'))return;lx=sx=e.clientX;sy=e.clientY;if(e.pointerType==='touch')return;drag=true;vel=0;stage.setPointerCapture(e.pointerId)});
stage.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-lx;lx=e.clientX;yaw+=dx*.009;vel=dx*.009});
stage.addEventListener('pointerup',e=>{drag=false;if(e.pointerType==='touch'){const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)>50&&Math.abs(dy)<45)go(cur+(dx<0?1:-1))}});
stage.addEventListener('pointercancel',()=>{drag=false});
function clock(){try{$('#clock').textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'America/New_York',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date()).replace(':',' ')+' New York, NY'}catch(e){}}
clock();setInterval(clock,30000);
function makeThumbs(){try{const pr=R.getPixelRatio(),S=200/pr,s=Math.round(S*pr),c2=document.createElement('canvas');c2.width=c2.height=200;const cx=c2.getContext('2d'),tc=new THREE.PerspectiveCamera(28,1,.1,80);
 BD.forEach(b=>b.grp.visible=false);shadow.visible=false;root.rotation.y=-.35;root.updateMatrixWorld(true);R.setScissorTest(true);R.setViewport(0,0,S,S);R.setScissor(0,0,S,S);R.setClearColor(0xDDD9D0,1);
 P.forEach((p,i)=>{const g=G[i];G.forEach(o=>o.visible=false);g.visible=true;g.userData.mats.forEach(m=>m.uniforms.uReveal.value=1);
  SH.uKey.value.set(p.key[0],p.key[1],p.key[2]);SH.uKeyCol.value.set(p.kc);SH.uAmb.value=p.amb;
  const bx=new THREE.Box3().setFromObject(g),c=bx.getCenter(new THREE.Vector3()),z=bx.getSize(new THREE.Vector3()),d=Math.max(z.y*1.18,z.x*1.12)/(2*Math.tan(14*Math.PI/180))+z.z*.5;
  tc.position.set(c.x+d*.35,c.y+z.y*.12,c.z+d*.94);tc.lookAt(c);
  p.fin.forEach((f,k)=>{applyFinish(g,f,true);R.clear();R.render(scene,tc);cx.drawImage(canvas,0,canvas.height-s,s,s,0,0,200,200);T[i][k]=c2.toDataURL('image/jpeg',.86)});
  applyFinish(g,p.fin[0],true);g.userData.mats.forEach(m=>m.uniforms.uReveal.value=0)});
 G.forEach(o=>o.visible=false);shadow.visible=true;root.rotation.y=0;R.setScissorTest(false)}catch(e){}}
/* ---------- render ---------- */
function frame(now){raf=requestAnimationFrame(frame);if(document.hidden){last=now;return}
 const dt=Math.min((now-last)/1000||.016,.05);last=now;const k=RM?1:1-Math.exp(-dt*7),kk=RM?1:1-Math.exp(-dt*5);
 const sy=scrollY,pc=Math.round(clamp(sy/docH,0,1)*100);if(pc!==lastPct){lastPct=pc;$('#pct').textContent=pad(pc)+'%'}
 ps+=(clamp(sy/Math.max(1,rects[1].h),0,1)-ps)*k;px+=(tx-px)*k*.6;py+=(ty-py)*k*.6;zs+=(zt-zs)*k;
 if(!drag){yaw+=vel;vel*=.93}
 const rs=RM?9:dt/.9;let sh=0;
 G.forEach(g=>{const u=g.userData;u.rv+=clamp(u.tg-u.rv,-rs,rs);const vis=u.rv>.001;g.visible=vis;if(!vis)return;const e=u.rv*u.rv*(3-2*u.rv);sh=Math.max(sh,e*u.sh);
  u.mats.forEach(m=>{const U=m.uniforms;U.uReveal.value=e;if(m.userData.emit)return;const t=m.userData.t;U.uColor.value.lerp(m.userData.tc,kk);U.uSpec.value+=(t.s-U.uSpec.value)*kk;U.uMetal.value+=(t.m-U.uMetal.value)*kk;U.uGrain.value+=(t.g-U.uGrain.value)*kk;U.uWood.value+=(t.w-U.uWood.value)*kk})});
 shadow.material.opacity=sh*.34;
 BD.forEach(b=>{if(b.wt){b.wm.uniforms.uCol.value.lerp(b.wt,kk*.6);b.fm.uniforms.uCol.value.lerp(b.ft,kk*.6)}});
 tmpK.copy(lt.key);tmpK.x+=px*.7;tmpK.y-=py*.45;SH.uKey.value.lerp(tmpK,kk);SH.uKeyCol.value.lerp(lt.kc,kk);SH.uAmb.value+=(lt.amb-SH.uAmb.value)*kk;
 root.rotation.y=yaw+(RM?0:Math.sin(now*.0004)*.08);
 R.setScissorTest(false);R.setClearColor(0xECEAE5,1);R.clear();R.setScissorTest(true);
 for(let i=0;i<3;i++){const r=rects[i];if(!r.w)continue;const y=r.top-sy;if(y+r.h<=0||y>=H)continue;
  const c=cams[i],cam=c.cam,vy=H-(y+r.h),dir=i===0?-1:i===2?1:0;
  const az=c.az+px*.06+dir*ps*.35,d=c.dist*(1-.26*ps)/zs;
  cam.aspect=r.w/r.h;cam.updateProjectionMatrix();cam.position.set(Math.sin(az)*d,c.h+ps*.3-py*.12,Math.cos(az)*d);cam.lookAt(0,c.ty-.1,0);
  BD.forEach((b,j)=>b.grp.visible=j===i);
  R.setViewport(r.x,vy,r.w,r.h);R.setScissor(r.x,vy,r.w,r.h);R.setClearColor(BD[i].wm.uniforms.uCol.value,1);R.clear();R.render(scene,cam)}}
/* ---------- controls ---------- */
const to=id=>{const el=id==='home'?document.body:document.getElementById(id);if(id==='home')scrollTo({top:0,behavior:RM?'auto':'smooth'});else el.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})};
document.addEventListener('click',e=>{const s=e.target.closest('[data-s]');if(s){to(s.dataset.s);return}
 const row=e.target.closest('[data-index]');if(row){go(+row.dataset.index);to('home');return}const ix=e.target.closest('#prodRail .t');if(ix){go(+ix.dataset.i);return}
 const f=e.target.closest('#matRail .t');if(f){setFin(+f.dataset.f);return}
 const b=e.target.closest('#selrow [data-a],#zk [data-a],#cfg [data-a]');if(!b)return;const a=b.dataset.a;
 if(a==='prev')go(cur-1);if(a==='next')go(cur+1);
 if(a==='dq'){qty=Math.max(1,qty-1);renderCfg()}if(a==='iq'){qty=Math.min(9,qty+1);renderCfg()}
 if(a==='add')add();if(a==='zin')zt=Math.min(1.8,zt+.2);if(a==='zout')zt=Math.max(.8,zt-.2);if(a==='zrs'){zt=1;yaw=0;vel=0}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&bagOpen){closeBag();return}if(bagOpen){if(e.key==='Tab'){const controls=[...$('#bag').querySelectorAll('button:not(:disabled)')].filter(b=>b.getClientRects().length);if(controls.length){const first=controls[0],last=controls[controls.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}return}if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
addEventListener('pagehide',()=>{cancelAnimationFrame(raf);if(R){scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){if(o.material.map)o.material.map.dispose();o.material.dispose()}});R.dispose()}});
renderBag();measure();if(R)makeThumbs();go(0);
if(R){last=performance.now();raf=requestAnimationFrame(frame)}
})();

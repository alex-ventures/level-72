import {film,ZY} from './film.js?v=1796616624';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
/* the Worker that runs the AI, the viewing times and the bookings; empty means a local demo */
const API='https://level72-chat.sandusinchevici.workers.dev';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ss=x=>x*x*(3-2*x);
const mob=()=>innerWidth<=860;
const VIEWS={city:{name:'Downtown',img:'downtown2',f:1,note:'The towers at dusk.'},sea:{name:'The Palm and the sea',img:'palm2',f:1.12,note:'Open water and the island.'},creek:{name:'The Creek',img:'creek2',f:1.05,note:'Calm water and evening light.'}};
const LAYOUTS={
 A:{name:'The One',beds:1,W:10,D:8,area:80,rooms:[['Living','living',0,0,6,5],['Bedroom','bed',6,0,4,5],['Kitchen','kitchen',0,5,4,3],['Entry','entry',4,5,2.5,3],['Bath','bath',6.5,5,3.5,3]],doors:['h5:.4:3.6','h5:4.3:5.7','v6:3.6:4.6','v6.5:6:7','h8:4.8:5.8']},
 B:{name:'The Two',beds:2,W:14,D:9,area:126,rooms:[['Living','living',4.5,0,5.5,6],['Primary','bed',0,0,4.5,5.5],['Bedroom','bed',10,0,4,5.5],['Bath','bath',0,5.5,4.5,3.5],['Kitchen','kitchen',4.5,6,3.5,3],['Entry','entry',8,6,2,3],['Bath','bath',10,5.5,4,3.5]],doors:['h6:4.9:7.8','h6:8.2:9.6','v4.5:4.2:5.2','v10:4.2:5.2','h5.5:1.5:2.5','h5.5:11.5:12.5','h9:8.5:9.5']},
 C:{name:'The Three',beds:3,W:18,D:10,area:180,rooms:[['Living','living',5,0,8,6],['Primary','bed',0,0,5,6],['Bath','bath',0,6,5,4],['Bedroom','bed',13,0,5,5],['Bedroom','bed',13,5,5,5],['Kitchen','kitchen',5,6,4,4],['Entry','entry',9,6,2,4],['Bath','bath',11,6,2,4]],doors:['h6:5.4:8.7','h6:9.2:10.8','v5:4.6:5.6','h6:2:3','v13:3.6:4.6','v13:5.1:5.9','v11:7:8','h10:9.5:10.5']}};
// piece: [kind, x, z, w, d, h, y, material, radius]
function furniture(L,green){const o=[],p=(x,z,w,d,h,y,m,r=.06)=>o.push({x,z,w,d,h,y,m,r}),plant=(x,z,s=1)=>o.push({plant:1,x,z,w:.6*s,d:.6*s,h:1.3*s,y:0});
 for(const[,k,x,z,w,d]of L.rooms){const cx=x+w/2;
  if(k==='living'){const sx=x+Math.min(w*.33,2.7);p(sx,z+2.1,3.4,2.6,.03,0,'rug',.01);p(sx,z+3.1,2.9,.95,.42,.05,'fabric',.14);p(sx,z+3.5,2.9,.28,.82,.05,'fabric',.12);p(sx-1.35,z+3.1,.25,.95,.62,.05,'fabric',.1);p(sx+1.35,z+3.1,.25,.95,.62,.05,'fabric',.1);p(sx-.6,z+3.25,.5,.18,.42,.46,'accent',.08);p(sx+.6,z+3.25,.5,.18,.42,.46,'fabric2',.08);
   p(sx,z+1.75,1.25,.75,.34,.03,'stone',.05);p(sx-.9,z+1.1,0,0,0,0,'x');p(sx-1.2,z+.85,.75,.75,.4,.04,'fabric2',.18);p(sx-1.2,z+.55,.75,.2,.75,.04,'fabric2',.1);p(sx+1.2,z+.85,.75,.75,.4,.04,'fabric2',.18);p(sx+1.2,z+.55,.75,.2,.75,.04,'fabric2',.1);
   const tx=x+w-1.25;p(tx,z+1.9,1,2.2,.06,.72,'stone',.03);p(tx,z+1.9,.35,.9,.72,0,'metal',.03);for(const q of[-.75,0,.75])for(const s of[-1,1]){p(tx+s*.78,z+1.9+q,.46,.46,.45,0,'fabric2',.1);p(tx+s*.98,z+1.9+q,.1,.46,.85,0,'fabric2',.05)}p(tx,z+1.9,.08,1.5,.08,2,'glow',.03);
   plant(x+.45,z+.55,1.25);if(green){plant(x+w-.5,z+.4,1.3);plant(x+w-.5,z+d-1.9,1.1);plant(sx,z+1.75,.3)}}
  if(k==='bed'){const left=x+w/2<L.W/2,s=left?1:-1,wall=left?x:x+w,bz=z+Math.min(d*.42,2.2);p(wall+s*.12,bz,.14,2.5,1.15,0,'fabric2',.05);p(wall+s*1.25,bz,2.1,1.9,.3,.05,'wood',.04);p(wall+s*1.25,bz,2.05,1.85,.24,.33,'white',.11);p(wall+s*1.6,bz,1.35,1.9,.1,.5,'fabric',.05);for(const q of[-.45,.45])p(wall+s*.5,bz+q,.42,.7,.18,.55,'white',.08);for(const q of[-1.25,1.25]){p(wall+s*.35,bz+q,.45,.42,.45,0,'wood',.03);p(wall+s*.35,bz+q,.18,.18,.3,.5,'glow',.06)}p(wall+s*2.6,bz,.5,1.5,.42,0,'fabric2',.1);p(wall+s*1.8,bz,2.9,3,.025,0,'rug',.01);
   p(left?x+w-.3:x+.3,z+1.6,.45,1.6,.72,0,'wood',.03);plant(left?x+w-.45:x+.45,z+.42,.8);if(green){plant(wall+s*.45,z+d-.5,1.1)}}
  if(k==='kitchen'){p(cx,z+d-.4,w-.3,.6,.88,0,'cab',.02);p(cx,z+d-.4,w-.26,.64,.05,.88,'stone',.01);p(cx,z+d-.25,w-.3,.35,.7,1.6,'cab',.02);p(cx,z+d-.46,w-.5,.03,.03,1.57,'glow',.01);p(x+.45,z+d-.45,.75,.7,2.3,0,'cab',.02);p(cx+.1,z+1.15,Math.min(w-1.3,2.4),.85,.88,0,'cab',.03);p(cx+.1,z+1.15,Math.min(w-1.1,2.6),.95,.06,.88,'stone',.02);for(const q of[-.6,.1,.8])p(cx+q,z+.45,.36,.36,.65,0,'fabric2',.1);if(green)plant(cx-.5,z+1.15,.35)}
  if(k==='bath'){const n=w<2.5;p(cx,z+d-.62,n?1.6:1.8,.82,.55,0,'white',.2);p(cx,z+d-.62,n?1.35:1.5,.55,.03,.54,'water',.1);const vx=n?x+w-.3:x+.32;p(vx,z+d*.36,.5,1.15,.45,.4,'wood',.03);p(vx,z+d*.36,.52,1.2,.05,.85,'stone',.02);p(n?x+w-.07:x+.1,z+d*.36,.03,1,.8,1.2,'metal',.01);p(x+w-.4,z+.5,.42,.6,.42,0,'white',.15);if(green||!n)plant(x+w-.4,z+d-.4,.6)}
  if(k==='entry'){p(x+w-.22,z+1.6,.32,1,.8,0,'wood',.03);p(x+w-.06,z+1.6,.03,.7,1,1.1,'metal',.01)}}
 for(let i=0;i<Math.max(2,L.beds+1);i++){const x=1.2+i*(L.W-2.4)/Math.max(1,L.beds);p(x,-1,.7,1.6,.3,0,'fabric2',.1);plant(x+.8,-.5,.7);if(green)plant(x-.75,-1.4,.9)}
 return o.filter(f=>f.plant||f.w>0)}
function walls(L){const lines={};const put=(k,a,b)=>(lines[k]=lines[k]||[]).push([a,b]);
 for(const[,,x,z,w,d]of L.rooms){put('h'+z,x,x+w);put('h'+(z+d),x,x+w);put('v'+x,z,z+d);put('v'+(x+w),z,z+d)}
 const out=[];for(const k in lines){if(k==='h0')continue;const iv=lines[k].sort((a,b)=>a[0]-b[0]),u=[];iv.forEach(([a,b])=>{const l=u[u.length-1];if(l&&a<=l[1]+.001)l[1]=Math.max(l[1],b);else u.push([a,b])});
  const ds=L.doors.filter(d=>d.startsWith(k+':')).map(d=>d.split(':').slice(1).map(Number)).sort((a,b)=>a[0]-b[0]);
  u.forEach(([a,b])=>{let s=a;ds.forEach(([x,y])=>{if(x>=a&&y<=b){if(x>s)out.push([k,s,x]);s=y}});if(b>s)out.push([k,s,b])})}return out}
const STYLES={marble:{name:'Marble',note:'White stone, soft light.',add:800,ph:[['r-living-marble','Living'],['r-kitchen-marble','Kitchen'],['r-bath-marble','Bathroom']]},gold:{name:'Gold',note:'Dark walls, gold details.',add:1300,ph:[['r-living-gold','Living']]},elite:{name:'Elite',note:'Warm wood, calm tones.',add:950,ph:[['r-living-elite','Living']]},cozy:{name:'Cozy Green',note:'Soft fabrics, plants everywhere.',add:450,ph:[['r-living-cozy','Living']]},later:{name:'Decide later',note:'Choose the interior with an advisor.',add:0,plain:1,ph:[['r-living-marble','Living']]},shell:{name:'Unfinished',note:'Buy it empty and finish it yourself.',add:0,plain:1,ph:[['shell2','Living']]}};
let room=0;
/* ---------- state, price, availability ---------- */
const S={layout:'B',floor:54,view:'city',style:'marble',step:-1,inside:false};
try{const q=new URLSearchParams(location.hash.slice(1)),sv=q.get('layout')?Object.fromEntries(q):JSON.parse(localStorage.getItem('l72')||'{}');if(LAYOUTS[sv.layout])S.layout=sv.layout;if(+sv.floor>=32&&+sv.floor<=70)S.floor=+sv.floor|0;if(VIEWS[sv.view])S.view='city';if(STYLES[sv.style])S.style=sv.style}catch(e){}
const free=(f,l=S.layout)=>((f*7+'ABC'.indexOf(l)*13)%5)!==0;
const ppm=(o=S)=>Math.round(((5200+(o.floor-32)*38)*({A:1,B:.98,C:1.05})[o.layout]*VIEWS[o.view].f+STYLES[o.style].add)/10)*10;
const total=(o=S)=>Math.round(ppm(o)*LAYOUTS[o.layout].area/1000)*1000,eur=n=>'€'+n.toLocaleString('en-US');
const sumLine=(o=S)=>`${LAYOUTS[o.layout].name}, ${LAYOUTS[o.layout].beds} bed, ${LAYOUTS[o.layout].area} m², floor ${o.floor}, ${STYLES[o.style].name}`;
/* ---------- picture stage ---------- */
const PA=$('#pA'),PB=$('#pB');let front=PA,shown='';
function photo(src,tf,cap){const k=src;const fc=$('#photo figcaption');fc.textContent=cap||'';fc.hidden=!cap;if(k===shown){front.style.transform=tf||'none';return}shown=k;const nx=front===PA?PB:PA,im=new Image();im.onload=()=>{if(shown!==k)return;nx.src=src;nx.style.transition='none';nx.style.transform='scale(1.06)';nx.offsetWidth;nx.style.transition='';nx.style.transform=tf||'none';nx.classList.add('on');front.classList.remove('on');front=nx};im.src=src}
const liftPos=f=>`translateY(${-(70-f)/38*38}%)`;
function paintPhoto(){const n=S.step;document.body.dataset.step=n;
 $('#plan').classList.toggle('on',n===0);$('#lift').classList.toggle('on',n===1);$('#photo').classList.toggle('on',n>=2);
 if(n===0){const pl=$('#plan');const pf={A:'r-plan-one',B:'r-plan-two',C:'r-plan-three'}[S.layout];pl.classList.add('photo');const i=el('img');i.src=`img/${pf}.jpg?v=3`;i.alt=`3D view of ${LAYOUTS[S.layout].name} from above`;pl.replaceChildren(i)}
 if(n===1){kick()}
 if(n===2){const t=(S.floor-32)/38;photo(`img/${VIEWS[S.view].img}.jpg`,`scale(${1.16-.1*t})`,`${VIEWS[S.view].name}, from floor ${S.floor}`)}
 if(n>=3){const p=STYLES[S.style].ph[room]||STYLES[S.style].ph[0];photo(`img/${p[0]}.jpg`,'none',n===3&&STYLES[S.style].ph.length>1?'':`${STYLES[S.style].name}`)}}
/* ---------- scene: one gesture, one calm move ---------- */
const cut=$('#cut'),fx=film(cut),caps=$$('.cap');
const floorY=f=>1580+(70-f)/38*2400;
/* 0 roof, 1 residences, 2 garden, 3 club, 4 offices, 5 galleria, 6 visit */
const LAST=5,Y=[512,ZY[0]+350,ZY[1]+350,ZY[2]+350,ZY[3]+350];
let cur=0,A={y:512,xr:0,zi:-1,base:0,mall:0,veil:0,zoom:1.05},anims=[],going=false,busy=0,swoosh=false,hoverF=null,rideAx=0;
const inOut=t=>t<.5?16*t**5:1-(-2*t+2)**5/2,out=t=>1-(1-t)**3,soft=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
function to(key,v,ms,ease=soft,delay=0){anims=anims.filter(a=>a.key!==key);if(calm){A[key]=v;loop();return}anims.push({key,from:null,v,ms,ease,t0:performance.now()+delay});loop()}
function loop(){if(!going){going=true;requestAnimationFrame(frame)}}
/* phone and split screen: the tower is full screen, the open floors sit between the header and the text */
function mArea(){const H=innerHeight,top=H<640?58:78,bot=H<640?206:H<760?262:290;return{top,h:Math.max(190,H-top-bot)}}
function cyPx(){if(!mob())return fx.vh/2;const m=mArea();return m.top+m.h/2}
function colS(){return mob()?Math.min(.93*fx.vw/1023,mArea().h/700):Math.max(fx.vh/1024,fx.vw*.5/1023)}
const axis=()=>mob()?.5:.66;
/* floor step: zoomed out so floors 32 to 70 fit on screen; the band glides to the chosen floor */
const FU=2400/38,YC=floorY(51);
function fview(){if(mob()){const t=(innerWidth<560?112:104),pt=$('#panel').getBoundingClientRect().top||innerHeight*.55,hgt=Math.max(160,pt-t-14);return{s:Math.min(hgt/2560,.7*fx.vw/1023),cy:t+hgt/2,ax:.5}}return{s:Math.min(fx.vh*.88/2560,.42*fx.vw/1023),cy:fx.vh/2,ax:.66}}
const floorAt=cy=>{const v=fview(),u=(cy-cut.getBoundingClientRect().top-v.cy)/v.s+YC;return Math.round(70-(u-1580)/FU)};
let hovF=null;
function paint(){if(S.step===1&&!swoosh){const v=fview();if(A.bf==null)A.bf=S.floor;const res=fx.paint({mb:mob(),cy:v.cy,y:YC,s:v.s,ax:v.ax,xr:0,zi:-1,veil:0,clean:1,dim:.3,band:[floorY(A.bf)-FU/2,FU]});placeLift(v);return res}
 const ms=colS()*A.zoom*(mob()?1-.1*clamp((1500-A.y)/900,0,1):1);fx.paint({mb:mob(),cy:cyPx(),y:mob()?Math.max(A.y,cyPx()/ms):A.y,s:ms,ax:axis(),xr:A.xr,zi:A.zi,base:A.base,mall:A.mall,veil:mob()?0:A.veil,band:hoverF!=null&&cur===1&&A.xr>.98?[ZY[0]+hoverF*175,175]:null})}
function frame(now){let live=false;for(const a of anims){if(now<a.t0){live=true;continue}if(a.from===null)a.from=A[a.key];const t=Math.min(1,(now-a.t0)/a.ms);A[a.key]=a.from+(a.v-a.from)*a.ease(t);if(t<1)live=true;else a.done=true}anims=anims.filter(a=>!a.done);
 try{paint();if(mob()&&cur===1)placeRows()}catch(e){console.error('paint',e)}if(live||anims.length)requestAnimationFrame(frame);else going=false}
const tag=$('#tag'),rowFloor=r=>Math.round(70-(r+.5)/4*38);let autoT=null,autoOn=true;
function setRow(r){hoverF=r;loop();placeTag()}
function placeTag(){const on=cur===1&&S.step<0&&hoverF!=null&&A.xr>.98&&performance.now()>busy-200;tag.classList.toggle('on',!!on&&!mob());placeRows();if(!on||mob())return;const s=colS(),r=cut.getBoundingClientRect(),y=r.top+cyPx()+(hoverF*175-350+87)*s;$('b',tag).textContent='Floor '+rowFloor(hoverF);tag.style.top=y+'px';if(mob())tag.style.left='50%';else tag.style.left=(fx.vw*axis()-512*s)+'px'}
const mouse=matchMedia('(hover:hover) and (pointer:fine)').matches,rowsBox=$('#rowsM');for(let i=0;i<4;i++){const b=el('button');b.append(el('b','','Floor '+rowFloor(i)),el('span','','Step inside'));b.onclick=()=>{if(performance.now()<busy||S.step>=0)return;autoOn=false;setRow(i);setTimeout(()=>cur===1&&S.step<0&&enterRow(i),calm||mouse?0:380)};b.onpointerenter=e=>{if(e.pointerType==='mouse'&&cur===1&&S.step<0){autoOn=false;setRow(i)}};b.onfocus=()=>{if(mouse&&cur===1&&S.step<0)setRow(i)};rowsBox.append(b)}
function placeRows(){const on=mob()&&cur===1&&S.step<0&&A.xr>.98;rowsBox.classList.toggle('on',on);if(!on)return;const s=colS();rowsBox.style.left=fx.vw*axis()-511*s+'px';rowsBox.style.width=1022*s+'px';rowsBox.style.top=cyPx()-350*s+'px';rowsBox.style.height=700*s+'px';[...rowsBox.children].forEach((b,i)=>b.classList.toggle('sel',i===hoverF))}
function autoRows(){clearInterval(autoT);if(cur!==1)return;if(mob()&&mouse){autoOn=false;setTimeout(placeRows,900);setTimeout(placeRows,1700);return}autoOn=true;let r=0;const step=()=>{if(cur!==1||!autoOn||S.step>=0)return;setRow(r%4);r++};setTimeout(step,900);autoT=setInterval(step,2300)}
function enterRow(r){const s=colS();swooshAt=fx.vw*axis()+'px '+(cyPx()+(r*175-350+87)*s)+'px';S.floor=clamp(rowFloor(r),32,70);ensureFree();hoverF=null;tag.classList.remove('on');rowsBox.classList.remove('on');go(1)}
function show(i){if(i===1)autoRows();caps.forEach((e,k)=>e.classList.toggle('on',k===i));$$('#lvl button').forEach((b,k)=>b.setAttribute('aria-current',k===i));document.body.dataset.stop=i;document.body.classList.toggle('pick',i===1);caps.forEach((e,k)=>e.inert=k!==i)}
let moveT;
function move(i){i=clamp(i,0,LAST);if(i===cur||S.step>=0)return;const from=cur,now=performance.now();cur=i;hoverF=null;tag.classList.remove('on');rowsBox.classList.remove('on');clearInterval(autoT);caps.forEach(e=>e.classList.remove('on'));clearTimeout(moveT);
 const colA=Math.min(from,4),colB=Math.min(i,4),d=Math.abs(colB-colA);let ms=300;
 if(d){ms=d===1?1150:1000+250*d;if(A.xr>0)to('xr',0,380,soft);to('y',Y[colB],ms,soft,A.xr>0?120:0);ms+=120}
 if(i===5&&from<5){to('base',1,1100,soft,d?ms-380:0);to('mall',1,1100,soft,(d?ms-380:0)+900);ms=(d?ms-380:0)+950}
 if(i<5&&from>=5){to('mall',0,380);to('base',0,1050,soft,0);ms=Math.max(ms,950)}
 const zi=i-1;if(i>=1&&i<=4){setTimeout(()=>{if(cur===i){A.zi=zi;to('xr',1,1000,soft)}},calm?0:Math.max(0,ms-260))}
 if(calm)ms=0;busy=now+ms+150;moveT=setTimeout(()=>cur===i&&show(i),calm?0:Math.max(0,ms-420));
 $$('#lvl button').forEach((b,k)=>b.setAttribute('aria-current',k===i));stage(i)}
const toStop=move;
/* wheel, touch and keys: one step per gesture */
let acc=0,lastW=0,lastD=0;
addEventListener('wheel',e=>{if(S.step>=0||e.target.closest('#chat')||spinOpen)return;e.preventDefault();const n=performance.now(),dy=e.deltaY*(e.deltaMode===1?30:1),ad=Math.abs(dy);if(n-lastW>180)acc=0;const fresh=n-lastW>180||ad>lastD*1.6+6;lastW=n;lastD=ad;if(n<busy||(!fresh&&acc===Infinity))return;if(fresh&&acc===Infinity)acc=0;acc+=dy;if(Math.abs(acc)>24){const dir=Math.sign(acc);acc=Infinity;move(cur+dir)}},{passive:false});
let ty=null;addEventListener('touchstart',e=>{ty=S.step>=0||spinOpen||e.target.closest('#chat')?null:e.touches[0].clientY},{passive:true});addEventListener('touchmove',e=>{if(ty!==null&&e.cancelable)e.preventDefault()},{passive:false});addEventListener('touchend',e=>{if(ty===null)return;const d=ty-e.changedTouches[0].clientY;ty=null;if(Math.abs(d)>42&&performance.now()>busy)move(cur+Math.sign(d))});
addEventListener('keydown',e=>{if(S.step>=0||spinOpen||/INPUT|TEXTAREA/.test(e.target.tagName))return;const k={ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1}[e.key];if(k){e.preventDefault();if(performance.now()>busy)move(cur+k)}if(e.key==='Home')move(0);if(e.key==='End')move(LAST)});
function kick(){hovF=null;if(A.bf==null||calm)A.bf=S.floor;to('bf',S.floor,calm?0:420,out)}
function placeLift(v){const d=$('#lift div'),fl=hovF??S.floor,top=cut.getBoundingClientRect().top+v.cy+(floorY(A.bf)-YC)*v.s,x=mob()?fx.vw*v.ax-512*v.s-12:fx.vw*v.ax+512*v.s+16;d.style.top=top+'px';d.style.left=x+'px';d.classList.toggle('lf',mob());d.style.maxWidth=mob()?Math.max(84,fx.vw*v.ax-512*v.s-22)+'px':'';
 const k=fl+'/'+S.layout+'/'+S.view+'/'+S.style;if(d.dataset.k===k)return;d.dataset.k=k;const ok=free(fl);d.querySelector('b').textContent=fl;d.querySelector('span').textContent=ok?`Available · ${eur(ppm({...S,floor:fl}))} per m²`:'Reserved';d.classList.toggle('no',!ok)}
function fit(){fx.size();loop()}
fx.ontick=()=>loop();
/* ---------- configurator ---------- */
const cfg=$('#cfg'),body=$('#cfgBody'),STEPS=['Layout','Floor','View','Style','Book'];
/* steps keep their numbers (0 layout, 1 floor...), but the floor comes first */
const ORDER=[1,0,3,4];ORDER.forEach(i=>{const b=el('button','',STEPS[i]);b.dataset.i=i;b.onclick=()=>go(i);$('#steps').append(b)});
function planSVG(L,big){const NS='http://www.w3.org/2000/svg',s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',`-.4 -2.3 ${L.W+.8} ${L.D+2.7}`);const a=(t,o)=>{const e=document.createElementNS(NS,t);for(const k in o)e.setAttribute(k,o[k]);s.append(e);return e};
 a('rect',{x:0,y:-2,width:L.W,height:2,class:'bal'});a('rect',{x:0,y:0,width:L.W,height:L.D,class:'fl'});
 furniture(L,false).forEach(f=>{if(f.plant)a('circle',{cx:f.x,cy:f.z,r:.28,class:'pl'});else if(f.m!=='rug'&&f.m!=='glow')a('rect',{x:f.x-f.w/2,y:f.z-f.d/2,width:f.w,height:f.d,rx:.08,class:'fu'})});
 walls(L).forEach(([k,p,q])=>{const n=+k.slice(1);a('path',{d:k[0]==='h'?`M${p} ${n}H${q}`:`M${n} ${p}V${q}`,class:'wa'})});a('path',{d:`M0 0H${L.W}`,class:'gl'});
 /* glass sliding doors to the balcony, and swing doors between rooms */
 L.rooms.forEach(([,k,x,z,w])=>{if(z===0){const c=x+w/2+(k==='bed'?(x+w/2<L.W/2?.9:-.9):0),q=k==='living'?1.3:.9;a('path',{d:`M${c-q} 0H${c+q}`,class:'op'});a('path',{d:`M${c-q} -.07H${c+.12}`,class:'sl'});a('path',{d:`M${c-.12} .07H${c+q}`,class:'sl'});if(big&&k==='living'){const t=a('text',{x:c,y:-.28,class:'ar'});t.textContent='balcony door'}}});
 L.doors.forEach(s=>{const[k,p,r]=s.split(':'),n=+k.slice(1),A0=+p,B0=+r,w=B0-A0;if(w>1.3)return;k[0]==='h'?(a('path',{d:`M${A0} ${n}V${n-w}`,class:'dr'}),a('path',{d:`M${A0} ${n-w}A${w} ${w} 0 0 1 ${B0} ${n}`,class:'da'})):(a('path',{d:`M${n} ${A0}H${n+w}`,class:'dr'}),a('path',{d:`M${n+w} ${A0}A${w} ${w} 0 0 1 ${n} ${B0}`,class:'da'}))});if(big)L.rooms.forEach(([n,k,x,z,w,d])=>{const ly=k==='living'?z+d-1.15:k==='bed'?z+d-1.5:k==='kitchen'?z+d*.6:k==='bath'?z+d*.5:z+d*.62,lx=k==='bed'?x+w/2+(x+w/2<L.W/2?-.3:.2):x+w/2;const t=a('text',{x:lx,y:ly-.1});t.textContent=n;const u=a('text',{x:lx,y:ly+.36,class:'ar'});u.textContent=(w*d).toFixed(0)+' m²'});s.setAttribute('aria-hidden','true');return s}
let lastFocus,goT,swooshAt='66% 50%';
/* every step is a browser history entry, so Back (ours or the browser's) goes one step at a time */
let popping=false,toRoof=false;const depth=()=>history.state?.d||0;history.replaceState(null,'');
addEventListener('popstate',e=>{popping=true;go(e.state?.d?e.state.step:-1);popping=false;if(toRoof&&S.step<0){toRoof=false;setTimeout(()=>move(0),Math.max(60,busy-performance.now()+60))}});
function go(n){if(n===2)n=3;const prev=S.step;if(!popping){if(n<0&&depth()){history.go(-depth());return}if(n>=0&&n!==prev)history.pushState({step:n,d:depth()+1},'')}$('#back span').textContent=n===1&&depth()<2?'Residences':'Back';clearTimeout(goT);if(n>=0&&prev<0)lastFocus=document.activeElement;S.step=n;if(n!==3)room=0;clearTimeout(nt);document.body.classList.toggle('cfg',n>=0);cfg.inert=n<0;
 if(n<0){document.body.classList.remove('booking');mi=0;setTimeout(tell,50);autoOn=true;swoosh=false;cfg.style.opacity='';document.body.classList.remove('flash');cut.style.transition='none';cut.style.transform='';loop();lastFocus&&lastFocus.focus({preventScroll:true});return}
 if(prev<0&&!calm){marks(0);priceBar();body.replaceChildren();cfg.style.opacity=0;$('#plan').classList.remove('on');$('#photo').classList.remove('on');$('#lift').classList.remove('on');swoosh=true;cut.style.transition='transform .95s cubic-bezier(.6,0,.75,.2)';cut.style.transformOrigin=swooshAt;cut.style.transform='scale(3.4)';document.body.classList.add('flash');goT=setTimeout(()=>{if(S.step!==n)return;swoosh=false;cut.style.transition='none';cut.style.transform='';paintPhoto();render();cfg.style.opacity='';loop();setTimeout(()=>document.body.classList.remove('flash'),60)},980);return}
 swoosh=false;cfg.style.opacity='';document.body.classList.remove('flash');paintPhoto();render()}
function marks(n){$$('#steps button').forEach(b=>{b.setAttribute('aria-current',+b.dataset.i===n?'step':'false')})}
function priceBar(){$('#price b').textContent=eur(total());$('#price span').textContent=`${eur(ppm())} per m², indicative`}
function opt(title,sub,on,fn,extra){const b=el('button','opt');b.setAttribute('aria-pressed',on);if(extra)b.append(extra);const d=el('div');d.append(el('b','',title),el('span','',sub));b.append(d);b.onclick=fn;return b}
function next(label,n,dis){const b=el('button','btn',label);b.disabled=!!dis;b.onclick=()=>go(n);return b}
function ensureFree(){if(free(S.floor))return;for(let d=1;d<39;d++)for(const f of[S.floor+d,S.floor-d])if(f>=32&&f<=70&&free(f)){S.floor=f;return}}
function render(){const n=S.step;document.body.classList.toggle('booking',n===4);mi=0;tell();marks(n);priceBar();body.replaceChildren();persist();
 const h=(a,b)=>body.append(el('h2','',a),el('p','',b));
 if(n===0){h('Choose your layout','Three layouts, seen from above.');const w=el('div','opts plans');for(const k in LAYOUTS){const L=LAYOUTS[k];w.append(opt(L.name,`${L.beds} bed, ${L.area} m²`,S.layout===k,()=>{S.layout=k;ensureFree();paintPhoto();render();nudge('layout')},(()=>{const i=el('img');i.src=`img/${{A:'r-plan-one',B:'r-plan-two',C:'r-plan-three'}[k]}.jpg?v=3`;i.alt='';i.className='pthumb';return i})()))}body.append(w,next('Choose a style',3))}
 if(n===1){h('Choose your floor','Apartments sit on floors 32 to 70.');const big=el('div','big',S.floor),st=el('p','stat'),r=el('input');Object.assign(r,{type:'range',min:32,max:70,value:S.floor});r.setAttribute('aria-label','Floor');const nx=next('Choose a layout',0),alt=el('button','link','');
  const up=()=>{S.floor=+r.value;paintPhoto();big.textContent=S.floor;const f=free(S.floor);st.textContent=f?`Available, ${eur(ppm())} per m²`:'Reserved on this floor';st.classList.toggle('no',!f);nx.disabled=!f;let g=S.floor;if(!f){g=null;for(let d=1;d<39&&!g;d++)for(const x of[S.floor+d,S.floor-d])if(x>=32&&x<=70&&free(x)){g=x;break}}alt.hidden=f;alt.textContent=`Go to floor ${g}, available`;alt.onclick=()=>{r.value=g;up()};priceBar();persist()};r.oninput=up;r.onchange=()=>nudge('floor');const a=$$('i',body);body.append(big,r,st,alt,nx);up();
  const q=el('p','small',`${Array.from({length:39},(_,i)=>i+32).filter(f=>free(f)).length} of 39 floors still have ${LAYOUTS[S.layout].name} available (sample data).`);body.append(q,el('p','hint',mob()?'Tap or drag along the tower.':'Point at the tower to choose a floor.'))}
 if(n===2){h('Choose your view','Which side of Dubai do you want to wake up to?');const w=el('div','opts');for(const k in VIEWS){const i=el('img');i.src=`img/${VIEWS[k].img}.jpg`;i.alt='';w.append(opt(VIEWS[k].name,VIEWS[k].note,S.view===k,()=>{S.view=k;paintPhoto();render();nudge('view')},i))}body.append(w,next('See my apartment',3))}
 const rm=$('#rooms');rm.replaceChildren();rm.classList.toggle('on',n===3&&STYLES[S.style].ph.length>1);
 if(n===3){h('Make it yours',`${LAYOUTS[S.layout].name}, floor ${S.floor}. Pick a style, then look through the rooms on the photo.`);STYLES[S.style].ph.forEach((p,i)=>{const b=el('button','',p[1]);b.setAttribute('aria-pressed',i===room);b.onclick=()=>{room=i;paintPhoto();render()};rm.append(b)});const w=el('div','opts styles');for(const k in STYLES){if(k==='later')w.append(el('p','or','Not ready to choose?'));const i=el('img');i.src=`img/${STYLES[k].ph[0][0]}-m.jpg`;i.alt='';const b=opt(STYLES[k].name,STYLES[k].note,S.style===k,()=>{S.style=k;room=0;const st=$('.styles'),sl=st.scrollLeft,bt=body.scrollTop;paintPhoto();render();body.scrollTop=bt;const s2=$('.styles');if(s2)s2.scrollLeft=sl},i);if(STYLES[k].plain)b.classList.add('pl');w.append(b)}
  const row=el('div','row'),sv=el('button','btn','Save my dream residence');sv.onclick=()=>{save();go(4)};row.append(sv);body.append(w,row)}
 if(n===4){book();if(API&&!SL)loadSlots()}
 if(n<4&&n>=0){const f=$('h2',body);f.tabIndex=-1}}
function persist(){try{localStorage.setItem('l72',JSON.stringify({layout:S.layout,floor:S.floor,view:S.view,style:S.style}))}catch(e){}}
function save(){persist();history.replaceState(history.state,'','#'+new URLSearchParams({layout:S.layout,floor:S.floor,view:S.view,style:S.style}));nudge('saved')}
/* ---------- booking ---------- */
const SLOTS=['10:00','11:30','14:00','16:00','18:30'],iso=n=>new Date(Date.now()+4*36e5+n*864e5).toISOString().slice(0,10),nice=s=>new Date(s+'T12:00:00Z').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});
const taken=(d,t)=>(d.charCodeAt(9)*3+SLOTS.indexOf(t)*5)%4===0,okTel=v=>/^[+\d][\d\s().-]{6,19}$/.test(v)&&v.replace(/\D/g,'').length>=7,okMail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const WAYS={visit:{name:'Come to the tower',tagl:'In person',txt:'We send a car for you, anywhere in Dubai, and drive you back.',price:'Free',days:[1,2,3,4,5,6,7,8],slots:['10:00','11:30','14:00','16:00','18:30'],cta:'Reserve my visit',done:'Your car and your host will be ready.'},
vr:{name:'We come to you',tagl:'VR at home',txt:'A host brings a VR headset to your door, anywhere in Dubai. You walk through your residence as if you were there.',price:'€150',days:[2,3,5,6,8,9],slots:['09:30','12:00','15:00','19:00'],cta:'Reserve VR at home',done:'Your host will arrive with the headset.'},
video:{name:'A film of your residence',tagl:'By email',txt:'We prepare a video of the exact residence you chose. No day or time needed.',price:'Free',cta:'Request my film',done:'Your film will be prepared for you.'}};
const BK={way:'visit',day:null,time:null,name:'',tel:'',mail:'',addr:''};
let SL=null;async function loadSlots(){if(!API)return;try{const d=await(await fetch(API+'/slots')).json();if(d.ok){SL=d;if(S.step===4&&!$('.thanks')){const t=body.scrollTop;keepBK();render();body.scrollTop=t}}}catch(e){console.warn('slots',e)}}
function keepBK(){$$('.bk form input').forEach(i=>BK[i.name]=i.value)}
async function api(path,d){const c=new AbortController(),t=setTimeout(()=>c.abort(),45000);try{const q=await fetch(API+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d),signal:c.signal});return await q.json()}finally{clearTimeout(t)}}
const cfgNow=()=>({layout:S.layout,floor:S.floor,view:S.view,style:S.style,at:['layout','floor','view','style','book'][S.step]||'tower'});
function book(){const w=WAYS[BK.way],box=el('div','bk');box.append(el('h2','','Your private viewing'),el('p','sub',sumLine()+'. '+(STYLES[S.style].plain?'From ':'')+eur(total())+'.'));
 const ways=el('div','ways');for(const k in WAYS){const o=WAYS[k],b=el('button','way');b.type='button';b.setAttribute('aria-pressed',BK.way===k);b.append(el('i','',o.tagl),el('b','',o.name),el('span','',o.txt),el('em','',o.price));b.onclick=()=>{keep();BK.way=k;BK.day=BK.time=null;render()};ways.append(b)}box.append(ways);
 const f=el('form');f.noValidate=true;const keep=()=>$$('input',f).forEach(i=>BK[i.name]=i.value),again=()=>{keep();const t=body.scrollTop;render();body.scrollTop=t};
 const chips=(lab,arr,cur,set,dis)=>{const fs=el('fieldset');fs.append(el('legend','',lab));const c=el('div','chips');arr.forEach(([v,t])=>{const b=el('button','chip',t||v);b.type='button';b.disabled=dis?dis(v):false;b.setAttribute('aria-pressed',cur===v);b.onclick=()=>{set(v);again()};c.append(b)});fs.append(c);f.append(fs)};
 const live=SL&&SL[BK.way];if(w.days&&API&&!SL){f.append(el('p','small','Loading free times'))}else if(w.days){if(live&&BK.day&&!live[BK.day])BK.day=BK.time=null;chips('Day',(live?Object.keys(live).slice(0,10):w.days.map(iso)).map(d=>{return[d,new Date(d+'T12:00Z').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'})]}),BK.day,v=>{BK.day=v;BK.time=null});if(BK.day)chips('Time in Dubai',(live?live[BK.day]:w.slots).map(s=>[s]),BK.time,v=>BK.time=v,v=>!live&&(BK.day.charCodeAt(9)*3+w.slots.indexOf(v)*5)%4===0)}
 const g=el('div','fields');[['name','Your name','name','text'],['tel','Phone or WhatsApp','tel','tel'],['mail','Email','email','email']].concat(w.days?[['addr',BK.way==='vr'?'Address in Dubai':'Where should the car come?','street-address','text']]:[]).forEach(([n,l,ac,t])=>{const lb=el('label','',l),i=el('input');i.name=n;i.type=t;i.autocomplete=ac;if(t==='tel'){i.inputMode='tel';i.oninput=()=>{const c=i.value.replace(/[^\d+\s().-]/g,'');if(c!==i.value)i.value=c}}if(t==='email')i.inputMode='email';i.maxLength=120;i.value=BK[n]||'';lb.append(i);g.append(lb)});f.append(g);
 const err=el('p','err');err.setAttribute('role','alert');const b=el('button','btn',w.cta);f.append(err,b,el('p','small',(BK.way==='vr'?'The €150 is paid on the day. ':'')+(API?'Portfolio demo, the building is fictional. Nothing is charged.':'Demo. Nothing is sent or charged.')));
 f.onsubmit=async e=>{e.preventDefault();if(b.disabled)return;keep();const v=n=>(BK[n]||'').trim(),bad=w.days&&!BK.day?['','Please choose a day.']:w.days&&!BK.time?['','Please choose a time.']:v('name').length<2?['name','Please enter your name.']:!okTel(v('tel'))?['tel','Please enter a phone number with country code.']:!okMail(v('mail'))?['mail','Please enter a valid email.']:w.days&&v('addr').length<5?['addr','Please enter an address.']:null;$$('input',f).forEach(i=>i.setAttribute('aria-invalid',!!bad&&i.name===bad[0]));if(bad){err.textContent=bad[1];bad[0]&&f.elements[bad[0]].focus();return}
  if(API){b.disabled=true;b.textContent='One moment';err.textContent='';let q;try{q=await api('/book',{way:BK.way,start:w.days?BK.day+'T'+BK.time:'',name:v('name'),phone:v('tel'),email:v('mail'),address:w.days?v('addr'):'',website:'',state:cfgNow()})}catch(x){q={}}
   if(!q.ok){b.disabled=false;b.textContent=w.cta;if(q.error==='slot_taken'){BK.time=null;again();$('.bk .err').textContent='Someone just took that time. Please choose another.';SL=null;loadSlots().then(()=>{const e2=$('.bk .err');if(e2)e2.textContent='Someone just took that time. Please choose another.'});return}err.textContent={phone:'Please check the phone number.',email:'Please check the email.',name:'Please check your name.',address:'Please check the address.',too_many:'Too many requests right now. Please try again later.'}[q.error]||'We could not send it. Please try again in a minute.';return}SL=null;if(S.step!==4)return}
  const d=el('div','bk thanks');d.append(el('h2','',`Thank you, ${v('name').split(' ')[0]}.`),el('p','lead','It was a pleasure to have you with us. We hope your new home will make every day a little more beautiful.'),el('p','sub',(w.days?`${w.name}, ${nice(BK.day)} at ${BK.time}. `:'')+w.done+' '+sumLine()+'.'));const r=el('div','row');
  if(w.days){const st=new Date(`${BK.day}T${BK.time}:00+04:00`),z=d=>d.toISOString().replace(/[-:]|\.\d{3}/g,''),ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Level72 demo//EN','BEGIN:VEVENT',`UID:${+st}@level72.demo`,`DTSTAMP:${z(new Date())}`,`DTSTART:${z(st)}`,`DTEND:${z(new Date(+st+36e5))}`,`SUMMARY:Level 72 (demo): ${w.name}`,`DESCRIPTION:${sumLine().replace(/,/g,'\\,')}`,'END:VEVENT','END:VCALENDAR'].join('\r\n');const c=el('a','btn','Add to my calendar');c.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(ics);c.download='level-72-viewing.ics';r.append(c)}
  const b2=el('button','lk','Back to site');b2.onclick=()=>$('#close').click();r.append(b2);d.append(r,el('p','small',API?'We confirm by email. Portfolio demo of a fictional building.':'This is a demo, so nothing was really booked.'));body.replaceChildren(d);body.scrollTop=0};
 box.append(f);body.append(box)}
/* ---------- assistant ---------- */
const chat=$('#chat'),log=$('#log'),NU={0:'Ask the concierge',1:'Ask what is available',2:'Ask about the garden',3:'Ask about the club',4:'Ask about the offices',5:'Ask about the galleria',6:'Ask the concierge',
 layout:()=>'Ask about this layout',floor:()=>'Ask about this floor',view:()=>'Compare the views',style:()=>'Compare the styles',saved:()=>'Ask about payment',booked:()=>'Ask what to bring'};
const MSG=[['I can help you choose a home.','Let me know how I can help.'],['I can find one for your budget.','Not sure about the floor?','Ask me what is still free.'],['Ask me who can use the garden.','Is it good for children?'],['Ask me about opening hours.','Ask me what is included.'],['Need an office and a home?','I can explain the entrances.'],['Ask me what is open downstairs.','I can arrange your visit.','Any question left? I am here.']],
CM=[['I can help you pick the rooms.','Ask me the price of this layout.'],['How does the floor change the price?','I can find the highest free floor.'],['I can compare the three views.','Ask me which view is quietest.'],['I can compare the styles for you.','You can also decide this later.'],['I can help you choose a visit.','Ask me about the payment plan.']];
let nt,stg=-1,mi=0,mt;function nudge(k){if(typeof k==='number'){mi=0;tell()}}
let tp=null;function tell(){tp&&tp()}
function stage(i){stg=i;mi=0;tell()}
const say=(t,c='b')=>{log.append(el('p',c,t));log.scrollTop=1e7};
function chips(a){const w=$('#quick');w.replaceChildren();a.forEach(t=>{const b=el('button','chip',t);b.onclick=()=>send(t);w.append(b)});requestAnimationFrame(()=>log.scrollTop=1e7)}
const ctxChips=()=>S.step<0?['Find one for €900k','What is in the building?','Price per m²','Payment plan']:[['Compare layouts','Price per m²','Cheapest 3 bed'],['Highest free floor','Price per m²','Cheapest free floor'],['Compare views','Show me the sea','Price per m²'],['Compare styles','Make it cozy','Payment plan'],['Payment plan','What to bring?','Change style to gold']][S.step]||[];
function all(){const o=[];for(const layout in LAYOUTS)for(const view in VIEWS)for(const style in STYLES)if(!STYLES[style].plain)for(let floor=32;floor<=70;floor++)if(free(floor,layout))o.push({layout,view,style,floor});return o}
function parse(t){const r={};let m;if(/\bone[- ]?bed|\b1[- ]?(bed|br)|the one\b/.test(t))r.layout='A';if(/\btwo[- ]?bed|\b2[- ]?(bed|br)|the two\b/.test(t))r.layout='B';if(/\bthree[- ]?bed|\b3[- ]?(bed|br)|the three\b/.test(t))r.layout='C';
 if(/\b(sea|palm|ocean|beach)\b/.test(t))r.view='sea';else if(/\bcreek|sunset/.test(t))r.view='creek';else if(/\bcity|downtown|burj/.test(t))r.view='city';
 if(/marble/.test(t))r.style='marble';else if(/gold/.test(t))r.style='gold';else if(/elite|walnut/.test(t))r.style='elite';else if(/cozy|cosy|green style|plants/.test(t))r.style='cozy';
 if(m=t.match(/(?:floor|level)\s*(\d{2})|(\d{2})(?:th|st|nd|rd)\s*floor/))r.floor=+(m[1]||m[2]);
 if(m=t.match(/(?:€|eur|euro)?\s*(\d+(?:[.,]\d+)*)\s*(k|thousand|m\b|mln|million)/)){const n=parseFloat(m[1].replace(',','.'));r.budget=n*(/^k|th/.test(m[2])?1e3:1e6)}else if(m=t.match(/\d{1,3}(?:[ ,.]\d{3})+|\d{6,8}/))r.budget=+m[0].replace(/\D/g,'');return r}
function apply(o,step=3){if(step===2)step=3;Object.assign(S,{layout:o.layout,view:o.view,style:o.style,floor:o.floor});if(S.step<0)go(step);else if(S.step!==step)go(step);else{paintPhoto();render()}persist()}
function reply(q){const t=q.toLowerCase(),p=parse(t),L=LAYOUTS[S.layout];
 if(/payment|instal|mortgage|deposit/.test(t)){const x=total();return`Sample plan for ${eur(x)}: 20% now (${eur(x*.2)}), 40% over 24 months (${eur(Math.round(x*.4/24))} a month), 40% at handover (${eur(x*.4)}). An agent would confirm the final terms.`}
 if(/compare.*layout|which layout/.test(t))return Object.entries(LAYOUTS).map(([k,l])=>`${l.name}: ${l.beds} bed, ${l.area} m², ${eur(total({...S,layout:k}))}`).join('\n')+`\n\nSame view and style, floor ${S.floor}.`;
 if(/compare.*view|view.*(price|cost|change)/.test(t))return Object.entries(VIEWS).map(([k,v])=>`${v.name}: ${eur(total({...S,view:k}))}`).join('\n')+'\n\nThe sea side costs the most because the view stays open.';
 if(/compare.*style|which style/.test(t))return Object.entries(STYLES).map(([k,v])=>`${v.name}: ${eur(total({...S,style:k}))} (${v.note.replace(/\.$/,'').toLowerCase()})`).join('\n');
 if(/next ten|ten floors|10 floors/.test(t)){const f=Math.min(70,S.floor+10);return`Floor ${f} would be ${eur(total({...S,floor:f}))}, which is ${eur(total({...S,floor:f})-total())} more than floor ${S.floor}.`}
 const cond=o=>(!p.layout||o.layout===p.layout)&&(!p.view||o.view===p.view)&&(!p.style||o.style===p.style)&&(!p.floor||o.floor===p.floor);
 if(p.budget){const c=all().filter(o=>cond(o)&&total(o)<=p.budget).sort((a,b)=>LAYOUTS[b.layout].area-LAYOUTS[a.layout].area||total(b)-total(a));if(!c.length){const mn=all().filter(cond).sort((a,b)=>total(a)-total(b))[0];return mn?`Nothing fits under ${eur(p.budget)} with those wishes. The closest is ${sumLine(mn)} at ${eur(total(mn))}.`:'That exact combination is reserved. Try another floor.'}apply(c[0]);return`The largest that fits ${eur(p.budget)}: ${sumLine(c[0])}, ${eur(total(c[0]))}. I have set it up for you.`}
 if(/cheap|lowest price|afford/.test(t)){if(/floor/.test(t)&&S.step>=0){const c=all().filter(o=>o.layout===S.layout&&o.view===S.view&&o.style===S.style).sort((a,b)=>total(a)-total(b))[0];apply(c,1);return`Floor ${c.floor} is the lowest price for your choices: ${eur(total(c))}.`}const c=all().filter(cond).sort((a,b)=>total(a)-total(b))[0];if(c){apply(c);return`The lowest price is ${sumLine(c)}: ${eur(total(c))}. It is on screen now.`}}
 if(/highest|top floor/.test(t)){const f=[...Array(39)].map((_,i)=>70-i).find(f=>free(f));apply({...S,floor:f},1);return`Floor ${f} is the highest free one for ${L.name}: ${eur(total())}.`}
 if(/book|visit|viewing|presentation|appointment/.test(t)&&!/bring/.test(t)){go(4);return'Opening your booking. Choose a visit or an online presentation.'}
 if(Object.keys(p).some(k=>k!=='budget')){const o={...S,...p};if(p.floor&&(p.floor<32||p.floor>70))return'Apartments are on floors 32 to 70. Which one would you like?';if(p.floor&&!free(p.floor,o.layout))return`${LAYOUTS[o.layout].name} on floor ${p.floor} is reserved. Try floor ${p.floor<70?p.floor+1:p.floor-1}.`;if(!free(o.floor,o.layout)){const d=[1,-1,2,-2,3,-3].find(d=>o.floor+d>=32&&o.floor+d<=70&&free(o.floor+d,o.layout));o.floor+=d}apply(o,p.view&&!p.style&&!p.layout?2:3);return`Done: ${sumLine()}. That is ${eur(total())}, or ${eur(ppm())} per m².`}
 if(/price|cost|how much|m²|m2|square/.test(t))return`Your current choice is ${eur(ppm())} per m², ${eur(total())} in total. It depends on the floor, layout, view and style. All prices here are sample figures.`;
 if(/bring/.test(t))return'A passport or ID is enough for a viewing. For the online presentation you only need a browser.';
 if(/pool|gym|spa|wellness|hour/.test(t))return'Floors 23 to 27: a 25 m pool, gym, yoga rooms and spa. Residents can use them from 6:00 to 23:00.';
 if(/garden|park|green/.test(t))return'Floors 28 to 31 are an open sky garden with trees, quiet seating, a playground and a running loop.';
 if(/mall|shop|restaurant|food|eat/.test(t))return'Floors 1 to 6: shops, a food hall, restaurants and a grocery store.';
 if(/office|work/.test(t))return'Floors 7 to 22 are offices and co-working, with a separate entrance and lifts.';
 if(/building|inside|floors|what is in/.test(t))return'1 to 6 mall and restaurants\n7 to 22 offices\n23 to 27 pool, gym and spa\n28 to 31 sky garden\n32 to 70 apartments\n72 rooftop pool';
 if(/park(ing)?|car/.test(t))return'Each apartment comes with parking, and EV charging is on every parking level.';
 if(/^(hi|hello|hey|salut|buna)/.test(t))return'Hello. Tell me your budget, how many bedrooms and which view you like, and I will set it up.';
 return'I can find an apartment for a budget, compare layouts, views and styles, explain prices, or book a viewing. Try: 2 bedroom, sea view, under €1.1M.'}
const H=[];let thinking=false,seen='';
function keypad(t){const i=$('#ask input'),q=(t.split(/[.!]\s/).pop()||t).toLowerCase(),k=/phone|telefon|whatsapp|number|num[aă]r/.test(q)?'tel':/e-?mail/.test(q)?'email':'text';i.inputMode=k==='tel'?'tel':k==='email'?'email':'text';i.type=k==='email'?'email':k==='tel'?'tel':'text';i.autocomplete=k==='tel'?'tel':k==='email'?'email':'off';i.placeholder=k==='tel'?'+971 50 123 4567':k==='email'?'name@email.com':'Write a message'}
const shot=()=>JSON.stringify([S.layout,S.floor,S.view,S.style]);
async function send(t){if(!API)return local(t);if(thinking)return;thinking=true;say(t,'u');$('#quick').replaceChildren();const w=el('p','b dots','…');log.append(w);log.scrollTop=1e7;H.push({role:'user',content:t.slice(0,600)});while(H.length>25)H.splice(0,2);
 try{const d=await api('/',{messages:H,state:cfgNow()});if(!d.reply)throw Error(d.error||'empty');w.remove();say(d.reply);keypad(d.reply);$('#askM').textContent='Continue chat';H.push({role:'assistant',content:(d.reply+(d.note?' [System: '+d.note+']':'')).slice(0,2900)});if(d.apply)apply(d.apply,d.apply.step);if(d.booked)SL=null;chips(d.options||[]);if(d.apply&&mob()){const b=el('button','chip','See it');b.onclick=()=>toggle(false);$('#quick').prepend(b)}}
 catch(e){console.warn('assistant',e);H.pop();w.remove();say('Sorry, I could not answer just now. Please try again in a moment.');chips([t.slice(0,60)])}thinking=false}
function local(t){say(t,'u');$('#quick').replaceChildren();const w=el('p','b dots','…');setTimeout(()=>{log.append(w);log.scrollTop=1e7},150);setTimeout(()=>{w.remove();let r;try{r=reply(t)}catch(e){console.error(e);r='Sorry, I did not get that. Could you say it another way?'}say(r);chips(ctxChips())},calm?160:750)}
function toggle(o){if(!o&&chat.classList.contains('on'))seen=shot();if(o&&API&&H.length&&seen&&seen!==shot()&&!thinking){say(`I see you changed it yourself. On screen now: ${sumLine()}, ${STYLES[S.style].plain?'from ':''}${eur(total())}. Shall we continue from here?`);keypad('');var back=['Arrange a viewing','Payment plan','Compare it']}if(o)seen='';chat.classList.toggle('on',o);chat.inert=!o;$('#assist').hidden=o;clearTimeout(mt);if(!o)tell();if(o){if(!log.children.length)say('Hello, I am your personal assistant. Tell me your budget, bedrooms and view, and I will build the apartment on screen.');chips(typeof back!=='undefined'&&back?back:ctxChips());if(!mob())$('#ask input').focus({preventScroll:true})}else if(!mob())$('#fabIn').focus({preventScroll:true})}

{const f=$('#fab'),i=$('#fabIn'),ph=$('#ph');i.oninput=()=>f.classList.toggle('has',!!i.value);f.onsubmit=e=>{e.preventDefault();const v=i.value.trim();i.value='';f.classList.remove('has');toggle(true);if(v)send(v)};i.addEventListener('pointerdown',e=>{if(mob()){e.preventDefault();toggle(true)}});
let t=0,n=0,d=1,timer,T=[],first=true,key='';const list=()=>{const l=[...(S.step>=0?CM[S.step]:MSG[Math.min(cur,5)])];if(first){first=false;l.unshift('Ask your personal assistant')}return l};
const st=()=>{const s=T[t%T.length];n+=d;ph.textContent=s.slice(0,n);let w=d>0?44:15;if(d>0&&n>=s.length){d=-1;w=2600}else if(d<0&&n<=0){d=1;t++;w=350}timer=setTimeout(st,w)};
tp=()=>{const k=S.step+'/'+cur;if(k===key&&timer)return;key=k;clearTimeout(timer);T=list();t=0;n=0;d=1;ph.textContent=calm?T[0]:'';if(!calm)timer=setTimeout(st,900)};tp()}$('#chat .x').onclick=()=>toggle(false);$('#ask').onsubmit=e=>{e.preventDefault();const i=$('#ask input'),v=i.value.trim();if(v){i.value='';send(v)}};
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(spinOpen){closeSpin();return}if(chat.classList.contains('on'))toggle(false);else if(S.step>=0)$('#back').click()});
if(window.visualViewport){const fitChat=()=>{const v=visualViewport,kb=innerHeight-v.height;if(innerWidth<=860&&kb>120){Object.assign(chat.style,{top:v.offsetTop+8+'px',bottom:'auto',height:v.height-16+'px'})}else chat.style.top=chat.style.bottom=chat.style.height='';log.scrollTop=1e7};visualViewport.addEventListener('resize',fitChat);visualViewport.addEventListener('scroll',fitChat)}
/* ---------- turn the tower: frames from a drone orbit, dragged like a turntable ---------- */
var spinOpen=false;const SPN=80,spinEl=$('#spin'),sfg=$('.fg',spinEl),sbg=$('.bg',spinEl),sdot=$('.sp-track i',spinEl),sauto=$('.sp-auto',spinEl),frames=[];let sf=0,sv=0,sraf=0,sdrag=null,sdir=1,sauto0=false,slast=0;
const sload=i=>{if(frames[i])return frames[i];const im=new Image();im.decoding='async';im.src=`spin/t${String(i).padStart(3,'0')}.jpg`;frames[i]=im;return im};
function sshow(){const i=clamp(Math.round(sf),0,SPN-1),im=sload(i);if(im.complete&&im.naturalWidth){if(sfg.src!==im.src){sfg.src=im.src;if(i%6===0)sbg.src=im.src}}sdot.style.left=(i/(SPN-1)*100)+'%'}
function stick(t){const dt=Math.min(50,t-(slast||t));slast=t;if(sauto0&&!sdrag){sf+=sdir*dt*.018;if(sf>=SPN-1){sf=SPN-1;sdir=-1}if(sf<=0){sf=0;sdir=1}}else if(!sdrag&&Math.abs(sv)>.01){sf=clamp(sf+sv*dt,0,SPN-1);sv*=.92}sshow();if(spinOpen)sraf=requestAnimationFrame(stick)}
function openSpin(){spinOpen=true;spinEl.hidden=false;for(let i=0;i<SPN;i+=4)sload(i);setTimeout(()=>{for(let i=0;i<SPN;i++)sload(i)},300);sf=0;sv=0;sauto0=!calm;sauto.setAttribute('aria-pressed',sauto0);sshow();requestAnimationFrame(()=>spinEl.classList.add('on'));slast=0;cancelAnimationFrame(sraf);sraf=requestAnimationFrame(stick);$('.sp-x',spinEl).focus({preventScroll:true})}
function closeSpin(){spinOpen=false;spinEl.classList.remove('on');cancelAnimationFrame(sraf);setTimeout(()=>{if(!spinOpen)spinEl.hidden=true},500)}
spinEl.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;sdrag={x:e.clientX,f:sf,t:performance.now(),lx:e.clientX};sauto0=false;sauto.setAttribute('aria-pressed',false);try{spinEl.setPointerCapture(e.pointerId)}catch(x){}});
spinEl.addEventListener('pointermove',e=>{if(!sdrag)return;const per=mob()?6:9,n=performance.now();sf=clamp(sdrag.f-(e.clientX-sdrag.x)/per,0,SPN-1);sv=-(e.clientX-sdrag.lx)/per/Math.max(8,n-sdrag.t);sdrag.lx=e.clientX;sdrag.t=n});
const sup=()=>{sdrag=null};spinEl.addEventListener('pointerup',sup);spinEl.addEventListener('pointercancel',sup);
spinEl.addEventListener('wheel',e=>{e.preventDefault();sauto0=false;sauto.setAttribute('aria-pressed',false);sf=clamp(sf+(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)/12,0,SPN-1)},{passive:false});
spinEl.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){sauto0=false;sf=clamp(sf+(e.key==='ArrowRight'?3:-3),0,SPN-1)}});
sauto.onclick=()=>{sauto0=!sauto0;sauto.setAttribute('aria-pressed',sauto0)};$('.sp-x',spinEl).onclick=closeSpin;$$('[data-spin]').forEach(b=>b.onclick=openSpin);
/* ---------- boot ---------- */
function choose(){if(cur===1){swooshAt=hoverF!=null?swooshAt:'66% 50%';hoverF!=null?enterRow(hoverF):go(1)}else move(1)}
$$('[data-go]').forEach(b=>b.onclick=choose);$$('[data-book2]').forEach(b=>b.onclick=()=>{swooshAt='50% 40%';go(4)});$$('[data-book]').forEach(b=>b.onclick=()=>{swooshAt='50% 40%';go(4)});$$('[data-to]').forEach(b=>b.onclick=()=>performance.now()>busy&&move(+b.dataset.to));$('#askM').onclick=()=>toggle(true);$('#back').onclick=()=>depth()?history.back():go(-1);$('#close').onclick=()=>{toRoof=true;go(-1)};cfg.inert=true;chat.inert=true;
const rowAt=e=>{const r=cut.getBoundingClientRect(),s=colS(),x=(e.clientX-r.left-fx.vw*axis())/s,y=(e.clientY-r.top-cyPx())/s+350;return Math.abs(x)<511&&y>0&&y<700?Math.floor(y/175):null};
cut.addEventListener('pointermove',e=>{if(cur!==1||S.step>=0||e.pointerType==='touch')return;const h=rowAt(e);cut.style.cursor=h!=null?'pointer':'';if(h!=null){autoOn=false;if(h!==hoverF)setRow(h)}});cut.addEventListener('pointerleave',()=>{if(cur===1&&!autoOn){autoOn=true}});
let lastType='mouse';cut.addEventListener('pointerup',e=>lastType=e.pointerType);
cut.addEventListener('click',e=>{if(cur!==1||S.step>=0||performance.now()<busy)return;const h=rowAt(e);if(h==null)return;if(lastType==='touch'&&(autoOn||hoverF!==h)){autoOn=false;setRow(h);return}enterRow(h)});
{let down=false,moved=false,y0=0;const setF=f=>{const q=$('input[type=range]',body);if(!q)return;f=clamp(Math.round(f),32,70);if(+q.value!==f){q.value=f;q.oninput()}};
cut.addEventListener('pointerdown',e=>{if(S.step!==1)return;down=true;moved=false;y0=e.clientY;try{cut.setPointerCapture(e.pointerId)}catch(x){}if(e.pointerType!=='mouse')setF(floorAt(e.clientY))});
cut.addEventListener('pointermove',e=>{if(S.step!==1)return;const f=clamp(floorAt(e.clientY),32,70);cut.style.cursor='pointer';if(down){if(Math.abs(e.clientY-y0)>4)moved=true;if(moved||e.pointerType!=='mouse')setF(f);hovF=null}else if(e.pointerType==='mouse'&&f!==hovF){hovF=f;to('bf',f,260,out)}});
const end=e=>{if(!down)return;down=false;if(S.step===1&&e.type==='pointerup'&&!moved)setF(floorAt(e.clientY))};cut.addEventListener('pointerup',end);cut.addEventListener('pointercancel',end);
cut.addEventListener('pointerleave',()=>{if(hovF!=null&&S.step===1){hovF=null;to('bf',S.floor,420,out)}});
let wa=0;cut.addEventListener('wheel',e=>{if(S.step!==1)return;wa+=e.deltaY;if(Math.abs(wa)>26){setF(S.floor-Math.sign(wa));wa=0}},{passive:true})}
tag.onclick=()=>{if(hoverF!=null)enterRow(hoverF)};
/* phone: the text sits in the middle of the space between the open floors and the chat */
function placeCaps(){if(!mob())return;const s=colS(),top=cyPx()+350*s,ch=$('#assist').getBoundingClientRect(),bot=innerHeight-(ch.top>0?ch.top:innerHeight-70);document.body.style.setProperty('--ct',Math.round(top+10)+'px');document.body.style.setProperty('--cb',Math.round(bot+10)+'px')}
addEventListener('resize',()=>{fit();placeTag();placeCaps()});setTimeout(placeCaps,0);setTimeout(placeCaps,1500);fit();show(0);caps.forEach(e=>e.classList.remove('on'));
fx.ready.then(()=>{document.body.classList.add('in');to('zoom',1,2600,out);to('veil',1,1600);setTimeout(()=>cur===0&&show(0),calm?0:700)});
window.L72={S,go,send,total,move,get cur(){return cur},A,jump(i){cur=i;tag.classList.remove('on');Object.assign(A,{y:Y[Math.min(i,4)],xr:i>=1&&i<=4?1:0,zi:i>=1&&i<=4?i-1:-1,base:i>=5?1:0,mall:i>=5?1:0,veil:1,zoom:1});anims=[];show(i);paint()}};

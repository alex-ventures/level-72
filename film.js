/* Level 72 scene. Close frames are 1536 x 1024 and share the same sky, skyline and tower edges. */
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=x=>{x=clamp(x);return x*x*(3-2*x)};
const EL=262,ER=1285,MID=773,F3A=218,F3B=929,XA=218,XB=908,RH=962,BH=700,BLOCKS=8;
export const ZN=['apt','gar','well','off'];
export const blockY=i=>RH+i*BH;
export const ZY=ZN.map((_,i)=>blockY(i*2+1));
export function film(cv){const c=cv.getContext('2d',{alpha:false}),im={};let vw=0,vh=0,d=1,roofCut=null,tick=()=>{};
 const ext=innerWidth<=860?'-m':'';
 const get=n=>new Promise(ok=>{const i=new Image();i.onload=()=>Promise.race([i.decode?i.decode().catch(()=>{}):0,new Promise(r=>setTimeout(r,700))]).then(()=>Promise.race([createImageBitmap(i).catch(()=>i),new Promise(r=>setTimeout(()=>r(i),900))])).then(b=>{im[n]=b;if(n==='roof')cutRoof(b);tick(n);ok()});i.onerror=ok;i.src=`scene/${n}${n==='base'||n==='mall'?'':ext}.jpg`});
 function cutRoof(i){const W=i.width,k=W/1536,o=document.createElement('canvas');o.width=W;o.height=i.height;const x=o.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='destination-out';x.fillRect(0,600*k,(EL+2)*k,o.height);x.fillRect((ER-1)*k,600*k,W,o.height);
  for(const[a,b]of[[EL-40,EL+70],[ER+40,ER-70]]){const q=x.createLinearGradient(a*k,0,b*k,0);q.addColorStop(0,'#000');q.addColorStop(1,'#0000');x.fillStyle=q;x.fillRect(Math.min(a,b)*k,0,110*k,600*k)}x.fillStyle='#000';x.fillRect(0,0,(EL-40)*k,600*k);x.fillRect((ER+40)*k,0,W,600*k);roofCut=o}
 const city=new Image();city.onload=()=>{im.city=city;tick('city')};city.src=`img/downtown2${ext}.jpg`;
 const ready=get('roof');ready.then(()=>get('facade')).then(()=>get('apt')).then(()=>Promise.all(['gar','well','off','base','mall'].map(get)));
 /* a frame with mirrored continuations, so the sky runs to both edges of the screen */
 function wide(i,X,Y,s,al=1){if(!i||al<=.003)return;const w=1536*s,h=1024*s,k=i.width/1536,S0=246;c.globalAlpha=al;c.drawImage(i,X,Y,w,h);
  for(const dir of[-1,1]){let x=dir<0?X:X+w,n=0;while(dir<0?x>0:x<vw){const flip=n%2===0,sx=dir<0?3:1536-S0,sw=Math.round(S0*s*d)/d,nx=Math.round((dir<0?x-sw:x)*d)/d;c.save();if(flip){c.translate(nx+sw,Y);c.scale(-1,1)}else c.translate(nx,Y);c.drawImage(i,sx*k,0,(S0-3)*k,i.height,0,0,sw+.4,h);c.restore();x=dir<0?x-sw:x+sw;n++}}c.globalAlpha=1}
 const cut=(i,sx,sy,sw,sh,x,y,w,h)=>{const k=i.width/1536;c.drawImage(i,sx*k,sy*k,sw*k,sh*k,x,y,w,h)};
 function column(st){const{y,s,ax,xr,zi}=st,X=ax*vw,top=(st.cy??vh/2)-y*s,w=(ER-EL)*s,x=X-(MID-EL)*s;
  if(roofCut&&top+RH*s>0)c.drawImage(roofCut,0,0,roofCut.width,roofCut.height*RH/1024,X-MID*s,top,1536*s,RH*s+.7);
  const f=im.facade;for(let b=0;b<BLOCKS+4;b++){const by=top+blockY(b)*s,bh=BH*s;if(by>vh||by+bh<0)continue;if(f)cut(f,EL,F3A,ER-EL,F3B-F3A,x,by,w,bh+.7);
   const k=(b-1)/2,o=b%2===1&&im[ZN[k]];if(o&&zi===k&&xr>.002){const rh=bh/4,mx=x+w/2;for(let q=0;q<4;q++){const p=ss((xr-q*.11)/.67);if(p<=.001)continue;const ry=by+q*rh,hw=w/2*(.04+.96*p);
     c.save();c.globalAlpha=Math.min(1,.15+p*1.1);c.beginPath();c.rect(mx-hw,ry,hw*2,rh+.7);c.clip();cut(o,EL,XA,ER-EL,XB-XA,x,by,w,bh+.7);c.restore();
     if(p<.995){const a=Math.sin(Math.PI*p)*.85,gw=Math.max(10,46*s);for(const sx of[-1,1]){const ex=mx+sx*hw,g=c.createLinearGradient(ex-sx*gw,0,ex,0);g.addColorStop(0,'rgba(255,236,206,0)');g.addColorStop(1,`rgba(255,240,216,${a})`);c.fillStyle=g;c.fillRect(Math.min(ex,ex-sx*gw),ry,gw,rh)}}}}}
  if(zi>=0&&xr>.01){const a=.34*ss(xr),y0=top+ZY[zi]*s,y1=y0+BH*s;c.fillStyle=`rgba(24,18,12,${a})`;if(y0>0)c.fillRect(x,0,w,y0);if(y1<vh)c.fillRect(x,y1,w,vh-y1)}
  if(st.hover){const m=top+st.hover[0]*s,h=st.hover[1]*s;c.fillStyle='rgba(255,244,224,.12)';c.fillRect(x,m,w,h);c.fillStyle='rgba(255,240,214,.45)';c.fillRect(x,m,w,1);c.fillRect(x,m+h-1,w,1)}
  if(st.dim){c.fillStyle=`rgba(20,15,10,${st.dim})`;const m=top+st.band[0]*s,h=st.band[1]*s;c.fillRect(x,0,w,Math.max(0,m));c.fillRect(x,m+h,w,vh)}
  if(st.band){const m=top+st.band[0]*s,h=st.band[1]*s;c.fillStyle='rgba(255,244,224,.22)';c.fillRect(x,m,w,h);c.fillStyle='rgba(255,240,214,.98)';c.fillRect(x-6,m,w+12,1.5);c.fillRect(x-6,m+h-1.5,w+12,1.5)}}
 /* phone and split screen: sky and city only, mirrored around the tower, so there is no seam */
 function sky(i,mid,s,Y,al){if(!i||al<=.003)return;const k=i.width/1536,S0=232,sw=Math.round(S0*s*d)/d,h=1024*s;mid=Math.round(mid*d)/d;c.globalAlpha=al;for(const dir of[-1,1])for(let x=0,n=0;x<vw;x+=sw,n++){c.save();c.translate(mid,Y);c.scale(dir,1);if(n%2===0){c.translate(x+sw,0);c.scale(-1,1)}else c.translate(x,0);c.drawImage(i,2*k,0,(S0-2)*k,i.height,0,0,sw,h);c.restore()}c.globalAlpha=1}
 /* whole tower photo for choosing a floor: tower body x 430..600, roof pool y 292 (floor 72), podium top y 1276 (floor 7) in a 1024x1536 photo */
 const TP=new Image();TP.onload=()=>{im.tp=TP;tick('tp')};TP.src='img/tower-full.jpg';
 function towerPhoto(st){const i=im.tp;c.setTransform(d,0,0,d,0,0);c.fillStyle='#e9e3d9';c.fillRect(0,0,vw,vh);if(!i)return null;const s=st.h/1536,w=1024*s,X=Math.round((st.cx-w/2)*d)/d,Y=st.top!=null?st.top:st.cy-st.h/2;
  const ins=4*i.width/1024,sw=i.width-2*ins;c.drawImage(i,X,Y,w,st.h);for(const dir of[-1,1])for(let n=1;n<=4;n++){const xx=Math.round((dir<0?X-n*w:X+n*w)*d)/d;if(xx>vw||xx+w<0)continue;c.save();if(n%2){c.translate(xx+w,Y);c.scale(-1,1)}else c.translate(xx,Y);c.drawImage(i,ins,0,sw,i.height,-1,0,w+2,st.h);c.restore()}c.drawImage(i,X,Y,w,st.h);
  const g=c.createLinearGradient(0,0,vw,0);g.addColorStop(0,'rgba(23,17,12,.42)');g.addColorStop(Math.max(0,(X-20)/vw),'rgba(23,17,12,.12)');g.addColorStop(Math.min(1,(X+w+20)/vw),'rgba(23,17,12,.12)');g.addColorStop(1,'rgba(23,17,12,.42)');c.fillStyle=g;c.fillRect(0,0,vw,vh);
  const fy=fl=>Y+(292+(72-fl)*15.14)*s,x0=X+425*s,x1=X+603*s;
  if(st.band!=null){const y=fy(st.band+.5),hh=15.14*s;c.fillStyle='rgba(255,244,224,.35)';c.fillRect(x0,y,x1-x0,hh);c.fillStyle='rgba(255,240,214,.98)';c.fillRect(x0-8,y-1,x1-x0+16,1.5);c.fillRect(x0-8,y+hh-.5,x1-x0+16,1.5)}
  return{fy,x1,x0,s}}
 return{towerPhoto,set ontick(f){tick=f},im,ready,size(){vw=cv.clientWidth;vh=cv.clientHeight;d=Math.min(devicePixelRatio||1,2);cv.width=Math.round(vw*d);cv.height=Math.round(vh*d)},get vw(){return vw},get vh(){return vh},
  paint(st){c.setTransform(d,0,0,d,0,0);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.fillStyle='#e9e3d9';c.fillRect(0,0,vw,vh);const r=st.base||0;
   if(r<.999){c.save();if(r>0)c.translate(0,-r*vh*.16);const bs=Math.max(st.s,vh/1022),X=st.ax*vw-MID*bs,Y=vh/2-512*bs,b=clamp((st.y-560)/700);
    if(st.clean&&im.city){const i=im.city,cs=Math.max(vw/i.width,vh/i.height)*1.06,w=i.width*cs,hh=i.height*cs;c.drawImage(i,(vw-w)/2,(vh-hh)*.62,w,hh);c.fillStyle='rgba(23,17,12,.22)';c.fillRect(0,0,vw,vh)}else if(st.mb||st.clean){const q=vh/1022;if(b<1)sky(im.roof,st.ax*vw,q,0,1);sky(im.facade,st.ax*vw,q,0,ss(b))}else{if(b<1)wide(im.roof,X,Y,bs);wide(im.facade,X,Y,bs,ss(b))}
    if(st.clean&&!st.mb&&im.facade){/* sky and city only, continued behind the tower */const i=im.facade,k=i.width/1536,S0=246,sw=S0*bs,h=1024*bs,mid=st.ax*vw;for(const dir of[1,-1]){let x=dir>0?X+sw:X+1536*bs-sw,n=0;while(dir>0?x<mid:x>mid){const nx=dir>0?x:x-sw,sx=dir>0?0:1536-S0;c.save();if(n%2===0){c.translate(nx+sw,Y);c.scale(-1,1)}else c.translate(nx,Y);c.drawImage(i,sx*k,0,S0*k,i.height,-.5,0,sw+1,h);c.restore();x=dir>0?x+sw:x-sw;n++}}}
    if(st.veil){const e=st.ax*vw-(MID-EL)*st.s;const g=c.createLinearGradient(0,0,Math.max(60,e),0);g.addColorStop(0,`rgba(246,240,231,${.93*st.veil})`);g.addColorStop(.55,`rgba(246,240,231,${.72*st.veil})`);g.addColorStop(1,'rgba(246,240,231,0)');c.fillStyle=g;c.fillRect(0,0,Math.max(60,e),vh)}
    column(st);c.restore();if(r>0){c.fillStyle=`rgba(20,15,10,${.45*r})`;c.fillRect(0,0,vw,vh)}}
   if(r>0&&im.base){const y=vh*(1-r);c.save();c.beginPath();c.rect(0,y,vw,vh-y);c.clip();const s=Math.max(vw/1536,vh/1024)*(1.08-.08*r)*(st.mb?1.14:1),mu=st.mb?vh*.27:0,bx=vw/2-768.5*s,by=vh*(innerWidth>860?.56:.5)-vh/2+(vh-1024*s)/2+(1-r)*vh*.3,yy=(st.mb?-mu:Math.min(0,Math.max(vh-1024*s,by-(1-r)*vh*.3)))+(1-r)*vh*.3;if(st.mb){c.fillStyle='#17110c';c.fillRect(0,0,vw,vh)}
    c.drawImage(im.base,bx,yy,1536*s,1024*s);if(st.mall>0&&im.mall){const w=vw*.5*ss(st.mall);c.save();c.beginPath();c.rect(vw/2-w,0,w*2,vh);c.clip();c.drawImage(im.mall,bx,yy,1536*s,1024*s);c.restore()}
    if(st.veil){c.save();c.scale(1,.8);const g=c.createRadialGradient(vw*.06,vh*.34,0,vw*.06,vh*.34,vw*.5);g.addColorStop(0,`rgba(246,240,231,${.95*st.veil})`);g.addColorStop(.45,`rgba(246,240,231,${.6*st.veil})`);g.addColorStop(1,'rgba(246,240,231,0)');c.fillStyle=g;c.fillRect(0,0,vw,vh*1.25);c.restore()}
    c.restore()}}}}

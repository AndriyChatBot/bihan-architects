(function(){const {clamp,mix,io}=M,HP=4.4,HT=13.4,N=62,X0=-18.5,X1=18.5;
const fy=x=>x<-4?0:Math.pow((x+4)/22.5,1.9)*16,fx=i=>mix(X0,X1,i/N);
const Q=[];// {f:грань,u:порядок,p:[4 точки],c:колір}
const add=(f,u,p,c)=>Q.push({f,u,p,c});
for(let i=0;i<N;i++){const a=fx(i),b=fx(i+1),u=i/N,q=(z0,z1,c,s=0,e=1)=>{const l=mix(a,b,s),r=mix(a,b,e);add('p',u,[[l,fy(l),z0],[r,fy(r),z0],[r,fy(r),z1],[l,fy(l),z1]],c)},en=(i>=12&&i<20)||(i>=49&&i<53);
 if(en){q(0,HP-.5,'glass');q(HP-.5,HP,'dark');q(1.9,2.05,'wall');q(0,HP-.5,'wall',0,.12);continue}
 q(0,HP,'wall');if(i%7!==3)q(.15,1.55,'glass',.06,.94);const k=[1,0,1,1,0,0,1,0,1,0,1,1,0][i%13];if(k)q([1.75,2.5,1.75,2.1][i%4],HP,'dark',.04,.96);else if(i%3)q(2.2,3.5,'glass',.2,.8)}
const T={x0:-4,x1:11,y0:7,y1:17};
const face=(f,A,B,n,solid)=>{const q=(s,e,z0,z1,c,u)=>{const P=(t,z)=>[mix(A[0],B[0],t),mix(A[1],B[1],t),z];add(f,.25+.5*u,[P(s,z0),P(e,z0),P(e,z1),P(s,z1)],c)};q(0,1,HP,HT,'wall',0);
 for(let c=0;c<n;c++){const s=c/n,e=(c+1)/n;if(c===solid){q(s,e,HP,HT+.35,'dark',s);continue}for(let r=0;r<8;r++){const z=HP+.25+r*1.1,m=(e-s);if(c%3===1){q(s+m*.08,e-m*.08,z+.05,z+.85,'glass',s);q(s-m*.04,e+m*.04,z-.02,z+.34,'wall',s)}else q(s+m*.28,s+m*.66,z+.12,z+.82,'glass',s);if(c%3===2&&(r+c)%2)q(s+m*.72,s+m*.94,z-.1,z+.98,'dark',s)}}};
face('l',[T.x0,T.y1],[T.x0,T.y0],6,5);face('f',[T.x0,T.y0],[T.x1,T.y0],10,3);face('r',[T.x1,T.y0],[T.x1,T.y1],7,0);
const roof=[];for(let i=0;i<=N;i++)roof.push([fx(i),fy(fx(i)),HP]);roof.push([X1,21,HP],[X0,21,HP]);
const walk=[];for(let i=0;i<=30;i++){const x=mix(X0-2,X1+3,i/30);walk.push([x,fy(Math.min(x,X1))-2.6,0])}walk.push([X1+3,23,0],[X0-2,23,0]);
const ring=(x,y,r)=>Array.from({length:40},(_,i)=>[x+Math.cos(i/40*6.2832)*r,y+Math.sin(i/40*6.2832)*r,0]);
const road=[[-27,-3.4,0],[-14,-7,0],[-7,-17,0],[5,-19,0],[11,-12,0],[17,0,0],[27,15,0],[24,18,0],[14,6,0],[2,-2.4,0],[-20,-2.4,0]];
const trees=[-17,-14,-5,-2,1.5,5,8.5,12,15].map(x=>[x,fy(x)-1.7]);
const box=(z)=>[[T.x0,T.y0,z],[T.x1,T.y0,z],[T.x1,T.y1,z],[T.x0,T.y1,z]];
const PW=372,PH=263,PX=4,PY=4;// розмір візуалізації в одиницях моделі (1116×789 px / 3) і зсув моделі відносно неї
const lerpC=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
window.Build=class{constructor(cv,o){this.cv=cv;this.c=cv.getContext('2d');this.o=o;this.im=new Image();this.im.onload=()=>{this.ok=1;this.key=''};this.ready=o.still&&innerWidth<=700;// телефон бере вже готове двотонне зображення: без обробки пікселів
  this.im.src=this.ready?'img/3-duo.webp':'img/3-viz.webp';
  if(o.still){this.el=new Image();this.el.alt='';this.el.className='viz';this.el.src='img/3-duo.webp';cv.after(this.el)}
  const R=seeded(5);this.bars=[];let x=0;while(x<1){const w=.012+R()*.03;this.bars.push([x,Math.min(w,1-x)+.001,R()]);x+=w}}
 photo(W,H,D){const k=Math.max(W/PW,H/PH),ox=(W-PW*k)/2,oy=(H-PH*k)*.3;this.map={k,ox,oy};const w=Math.round(W*D),h=Math.round(H*D),a=document.createElement('canvas');a.width=w;a.height=h;const x=a.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(this.im,ox*D,oy*D,PW*k*D,PH*k*D);if(this.ready){this.ph=a;return}const I=x.getImageData(0,0,w,h),d=I.data,[A,B,C]=this.o.photo.map(rgb),R=seeded(3),cell=2.6*D,LUT=Array.from({length:1025},(_,i)=>{const l=i/1024;return l<.5?lerpC(A,B,l*2):lerpC(B,C,l*2-1)});
  for(let j=0,p=0;j<h;j++)for(let i=0;i<w;i++,p+=4){let l=(d[p]*.3+d[p+1]*.59+d[p+2]*.11)/255;l=clamp((l-.1)/.74);l=l*l*(3-2*l)*.6+l*.4;l+=(Math.sin((i+j)/cell*3.1416)*Math.sin((i-j)/cell*3.1416))*.045*(1-Math.abs(l-.5))+(R()-.5)*.035;l=clamp(l);const q=LUT[Math.round(l*1024)];d[p]=q[0];d[p+1]=q[1];d[p+2]=q[2]}
  x.putImageData(I,0,0);this.ph=a;if(this.el)a.toBlob(b=>{if(!b)return;const u=URL.createObjectURL(b),e=this.el;e.onload=()=>URL.revokeObjectURL(u);e.src=u},'image/jpeg',.94)}
 draw(t){const {cv,c,o}=this,D=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;const key=W+'x'+H+(this.ok||'');if(key!==this.key){this.key=key;this.last=-1;cv.width=Math.round(W*D);cv.height=Math.round(H*D);if(this.ok)this.photo(W,H,D)}
  t=Math.min(t,10);if(t===this.last)return;this.last=t;c.setTransform(D,0,0,D,0,0);c.globalAlpha=1;c.fillStyle=o.bg;c.fillRect(0,0,W,H);
  const a=io(clamp((t-2.7)/2.3)),b=io(clamp((t-5.7)/2.3)),m=this.map||{k:Math.max(W/PW,H/PH),ox:0,oy:0};
  const E={tx:0,ty:0,tz:HT/2,yaw:0,pit:0,D:900,S:Math.min(W/43,H*.8/HT),cx:W/2,cy:H*.53},G={tx:0,ty:6,tz:4,yaw:.5,pit:.5,D:75,S:Math.min(W/50,H/25),cx:W*.5,cy:H*.56},V={tx:-9,ty:0,tz:.8,yaw:-.13,pit:0,D:14,S:21*m.k,cx:m.ox+(178-PX)*m.k,cy:m.oy+(174-PY)*m.k};
  const K={};for(const k in E){const l=k==='S'||k==='D',f=(p,q,s)=>l?Math.exp(mix(Math.log(p),Math.log(q),s)):mix(p,q,s);K[k]=f(f(E[k],G[k],a),V[k],b)}if(a>0&&b<1)K.yaw+=Math.sin((t-2.7)*.5)*.05*a*(1-b);
  const cs=Math.cos(K.yaw),sn=Math.sin(K.yaw),cp=Math.cos(K.pit),sp=Math.sin(K.pit);let bad=0;const P=p=>{const X=p[0]-K.tx,Y=p[1]-K.ty,Z=p[2]-K.tz,x=X*cs+Y*sn,d=-X*sn+Y*cs,w=K.D+d*cp-Z*sp;if(w<1.5)bad=1;const f=K.D/Math.max(w,1.5);return[K.cx+x*K.S*f,K.cy-(d*sp+Z*cp)*K.S*f]};
  const pl=(pts,f,al,st,lw=.8)=>{bad=0;const s=pts.map(P);if(bad)return;c.beginPath();s.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(f){c.globalAlpha=al;c.fillStyle=f;c.fill()}if(st){c.globalAlpha=st;c.strokeStyle=o.ink;c.lineWidth=lw;c.stroke()}};
  const wipe=clamp((t-7.5)/1.9);
  if(wipe<1){c.lineJoin='round';
   const g=a;if(g>.02){pl(road,o.ground,g,g*.5);pl(walk,o.bg,g,g*.6);if(b<.6){pl(ring(-1,-11,4.6),o.bg,g,g*.6);pl(ring(-1,-11,3.4),o.green,g,g*.6)}}
   const fill=clamp((t-1.7)/1.2),line=1-b*.75;
   const quad=q=>{bad=0;const s=q.p.map(P);if(bad)return;const ar=(s[1][0]-s[0][0])*(s[3][1]-s[0][1])-(s[1][1]-s[0][1])*(s[3][0]-s[0][0]);if(ar>-.02)return;const pr=clamp((t-.15-q.u*1.3)/.7);if(pr<=0)return;const fl=clamp(fill*1.6-q.u*.6);
    if(fl>0){c.beginPath();s.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.globalAlpha=fl;c.fillStyle=o[q.c];c.fill()}
    c.globalAlpha=line*(q.c==='wall'?.55:.8);c.strokeStyle=o.ink;c.lineWidth=.8;const r=io(pr)*4;c.beginPath();c.moveTo(s[0][0],s[0][1]);for(let i=0;i<4&&r>i;i++){const e=s[(i+1)%4],k=Math.min(1,r-i);c.lineTo(mix(s[i][0],e[0],k),mix(s[i][1],e[1],k))}c.stroke()};
   const tower=()=>{for(const q of Q)if(q.f!=='p')quad(q);if(a>.02&&K.tz+K.D*Math.sin(K.pit)>HT+1){pl(box(HT),o.roof,a,a*.8);if(K.pit>.08){const q=[[1,10],[6,10],[6,14],[1,14]];pl(q.map(p=>[p[0],p[1],HT]),o.wall,a,a*.8);pl(q.map(p=>[p[0],p[1],HT+1.1]),o.roof,a,a*.8);pl([[1,10,HT],[6,10,HT],[6,10,HT+1.1],[1,10,HT+1.1]],o.dark,a,a*.8);pl([[6,10,HT],[6,14,HT],[6,14,HT+1.1],[6,10,HT+1.1]],o.wall,a,a*.8)}}},pod=()=>{for(const q of Q)if(q.f==='p')quad(q)};
   const above=K.tz+K.D*Math.sin(K.pit)>HP;if(above){pod();if(a>.02)pl(roof,o.roof,a,a*.9);tower()}else{tower();pod()}
   if(a>.3&&b<.95)for(const [x,y] of trees){bad=0;const p=P([x,y,0]),q=P([x,y,1.5]);if(bad)continue;const r=Math.abs(p[1]-q[1])*.5+K.S*.1;c.globalAlpha=(a-.3)/.7*(1-b);c.strokeStyle=o.ink;c.lineWidth=.9;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke();c.beginPath();c.arc(q[0],q[1],r,0,7);c.fillStyle=o.green;c.fill();c.stroke()}
   const dr=io(clamp(t/1.3)),ax=1-clamp(a*2.5);if(ax>0){c.globalAlpha=ax;c.strokeStyle=o.ink;c.lineWidth=1.6;const y=P([0,0,0])[1];c.beginPath();c.moveTo(0,y);c.lineTo(W*dr,y);c.stroke();c.lineWidth=.8;for(const [x,z] of [[X0-.6,HP],[T.x0-.6,HT],[X1+2.2,HP]]){const q=P([x,0,z]);c.globalAlpha=ax*clamp((t-1)/.6);c.beginPath();c.moveTo(q[0]-K.S*1.4,q[1]);c.lineTo(q[0],q[1]);c.moveTo(q[0]-K.S*.9,q[1]);c.lineTo(q[0]-K.S*1.15,q[1]-K.S*.35);c.lineTo(q[0]-K.S*.65,q[1]-K.S*.35);c.closePath();c.stroke()}}}
  if(wipe>0&&this.ph){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;const w=cv.width,h=cv.height;for(const [x,bw,r] of this.bars){const e=io(clamp((wipe*1.7-x*.55-r*.15)));if(e<=0)continue;const X=Math.floor(x*w),B=Math.min(w-X,Math.ceil(bw*w)+1),Y=Math.floor(h*(1-e));if(B>0&&h-Y>0)c.drawImage(this.ph,X,Y,B,h-Y,X,Y,B,h-Y)}}
  c.globalAlpha=1}
 run(host){const s=this,v=this.ready?1.9:+this.cv.dataset.speed||1;let t0=this.el?Infinity:performance.now(),dead=false;
  this.play=now=>{t0=now||REDUCED?-1e9:performance.now()};
  this.cv.addEventListener('click',()=>{if(!s.el||matchMedia('(hover:hover)').matches)s.play()});
  (function f(now){requestAnimationFrame(f);if(!visible(host))return;let t=Math.max(0,(now-t0)/1000*v);if(!s.ok&&t>5.6&&t<1e4&&!dead){t=5.6;t0=now-t/v*1000}
   if(!dead)try{s.draw(t)}catch(e){dead=true}host.classList.toggle('fin',!!s.el&&(t>=10||dead)&&s.el.complete&&s.el.naturalWidth>0)})(performance.now());return this}}})();

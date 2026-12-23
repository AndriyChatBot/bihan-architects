(function(){const {clamp,mix,io}=M,mob=()=>innerWidth<=(window.BP||900),sc=()=>window.BP&&!mob()?Math.max(.55,Math.min(1,innerWidth/1440)):1,WG=300,TAU=6.28319;
const HOME=[[50,8],[81,20],[85,74],[16,78],[18,22]],HOME_M=window.BP?[[29,6],[71,13],[77,71],[35,87],[30,28]]:[[50,6],[77,14],[80,84],[26,91],[25,15]];
const CH=[...new Set(DIRS.flatMap(d=>d.words.flatMap(w=>[...w[0]])))].filter(g=>g!==' '),IX=new Map(CH.map((g,i)=>[g,i]));
window.mountRings=(sec,o={})=>{const disc=()=>o.disc&&mob();sec.classList.add('rg');
 sec.innerHTML=`<div class="dh">${sec.innerHTML}</div><div class="stage"><canvas aria-hidden="true"></canvas>${DIRS.map((d,i)=>`<a class="tag" href="${dirUrl(d.id)}" data-n="${i}" style="--c:${d.color};--k:${d.ink}"><i></i><span>${d.name}</span></a>`).join('')}<div class="mid"><h3 aria-live="polite"></h3><p></p><a class="b acc" data-dir="">Детальніше</a></div><i class="seed"></i></div>`;
 const stage=$('.stage',sec),cv=$('canvas',stage),c=cv.getContext('2d'),seed=$('.seed',stage),mid=$('.mid',stage),h=$('h3',mid),lead=$('p',mid),go=$('.b',mid),tags=$$('.tag',stage);
 let W=0,H=0,D=1,SET=[],BOX=[],R0=0,R1=1,wait=o.reveal&&!REDUCED,at={},act=-1,conv=0,last=0,px=-1e4,py=-1e4,vx=0,vy=0,vr=0,ready=false;
 if(wait)stage.classList.add('wt');tags.forEach((e,i)=>e.style.setProperty('--o',i));
 const atlas=col=>{if(at[col])return at[col];const size=Math.round(20*D),s=Math.ceil(size*1.5),a=document.createElement('canvas');a.width=s*CH.length;a.height=s;const x=a.getContext('2d');x.fillStyle=col;x.font=`${WG} ${size}px Manrope`;x.textAlign='center';x.textBaseline='middle';CH.forEach((g,i)=>x.fillText(g,s*(i+.5),s*.53));return at[col]={a,s,size}};
 function build(){const r=stage.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;at={};
  const m=mob(),K=sc(),step=m?19:25*K;R0=m?Math.min(W*.42,H*.25):Math.min(H*.33,270);R1=Math.hypot(W,H)/2+10;const dk=disc(),ku=dk?Math.min(W/378,H/500):1,out=dk?Math.min(W/2-10*ku,H/2-70*ku):0;let stp=step;if(dk){stp=17.5*ku;R0=out-3*stp}stage.classList.toggle('disc',!!dk);
  const x=document.createElement('canvas').getContext('2d');x.font=`${WG} 100px Manrope`;const cw={};[...CH,' '].forEach(g=>cw[g]=x.measureText(g).width/100+.055);
  SET=DIRS.map((d,di)=>{const R=seeded(di*97+5),f=[R()*TAU,R()*TAU,R()*TAU],L=[];
   const wave=(a,k)=>Math.sin(a+f[0]+k*.13)+.7*Math.sin(2*a+f[1]-k*.31)+.55*Math.sin(3*a+f[2]+k*.5);
   for(let rr=dk?R0:R0-step*Math.floor((R0-30)/step),k=0;rr<R1;rr+=stp,k++){const inner=dk?rr>out+1:rr<R0-1,q=clamp((rr-R0)/(R1-R0)),fs=dk?mix(12.5,14,clamp(k/3))*ku:m?mix(12,15,q):mix(14,18.5,q)*K,C=rr*TAU,g=[];
    if(inner){const n=Math.round(C/15);for(let j=0;j<n;j++)g.push([j/n*TAU,-1,R(),0,0])}
    else{const ws=[];let sum=0,n=(k*5+di*3)%d.words.length;for(;;){const w=d.words[n%d.words.length][0],l=[...w].reduce((s,t)=>s+cw[t]*fs,0)+fs*.95;if(sum+l>C)break;ws.push([w,l]);sum+=l;n++}
     const ex=(C-sum)/ws.length;let p=0;ws.forEach(([w,l])=>{const mid=(p+l/2)/rr,mg=wave(mid,k)+(R()-.5)*.5+(dk?1.15:.42),torn=R()<(dk?0:.08),hot=R()<.035;for(const t of w){const a=cw[t]*fs;g.push([(p+a/2)/rr,t===' '||mg<-.45||(torn&&R()<.35)?-1:IX.get(t),R(),hot?1:0,mg]);p+=a}
      const gap=l+ex-[...w].reduce((s,t)=>s+cw[t]*fs,0),nn=Math.max(1,Math.round(gap/(fs*.8)));for(let j=0;j<nn;j++)g.push([(p+gap*(j+.5)/nn)/rr,-1,R(),0,0]);p+=gap})}
    L.push({rr,fs,g,v:(m&&window.BP?.024:.0125)*(.88+R()*.24),q:clamp(rr/R1)})}
   return{L,w:0,t:-1e9,off:-1e9}});ready=true}
 const word=(t,still)=>{h.setAttribute('aria-label',t);if(still){h.textContent=t;return}h.innerHTML=[...t].map((g,i)=>`<span aria-hidden="true" style="animation-delay:${.28+i*.035}s">${g}</span>`).join('')};
 function set(i,user){if(i===act||conv)return;const first=act<0;SET[i].sl=1;if(!first)SET[act].off=performance.now();act=i;const d=DIRS[i],now=performance.now();SET[i].t=now;tags.forEach((e,j)=>{e.classList.toggle('on',j===i);e.tabIndex=j===i?-1:0;e.setAttribute('aria-current',j===i)});
  mid.classList.add('sw');clearTimeout(set.tm);const put=()=>{word(d.name,first&&o.ready);lead.textContent=d.lead;go.href=dirUrl(d.id);go.dataset.dir=d.id;go.setAttribute('aria-label','Детальніше: '+d.name);mid.classList.remove('sw')};if(first||REDUCED)put();else set.tm=setTimeout(put,300);
  if(o.flood){stage.style.setProperty('--bg',d.color);stage.style.setProperty('--tx',d.ink)}if(user)stage.classList.add('open')}
 let tm;tags.forEach((e,i)=>{e.addEventListener('pointerenter',v=>{if(v.pointerType==='touch')return;clearTimeout(tm);tm=setTimeout(()=>set(i,1),130)});e.addEventListener('pointerleave',()=>clearTimeout(tm));
  e.addEventListener('click',v=>{if(v.metaKey||v.ctrlKey||v.shiftKey)return;v.preventDefault();clearTimeout(tm);set(i,1);if(v.detail===0)go.focus()})});
 mid.addEventListener('pointerenter',()=>stage.classList.add('open'));
 stage.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&window.BP)return;const r=stage.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top});const off=()=>px=py=-1e4;stage.addEventListener('pointerleave',off);stage.addEventListener('pointerup',e=>{if(e.pointerType==='touch')off()});stage.addEventListener('pointercancel',off);
 window.converge=id=>{if(REDUCED||conv)return goDir(id,seed);conv=performance.now();stage.classList.add('conv');goDir(id,seed,620)};
 function layer(i,now,dt){const S=SET[i],cur=i===act,ink=o.flood?DIRS[i].ink:'#FFFFFF',A=atlas(ink),B=o.flood?A:atlas('#F0641A');
  S.w+=((cur?1:0)-S.w)*(REDUCED?1:1-Math.exp(-dt*(cur?2.2:3)));if(!cur&&S.w<.012){S.w=0;return}
  const age=(now-S.t)/1000,ce=conv?io(clamp((now-conv)/620)):0,T=REDUCED?0:now/1000,gone=(now-S.off)/1000,K=sc(),m=mob(),ex=m?W*.4:Math.min(W*.24,310),ey=m?95:120*K,br=m&&window.BP?0:.1,dots=[],cx=W/2,cy=H/2;
  for(const l of S.L){const rr=l.rr*(1-ce*.97),rot=T*l.v+ce*1.1,z=l.fs*D/A.size*(1-ce*.6);
   for(const e of l.g){const a=rot-e[0],ca=Math.cos(a),sa=Math.sin(a),X=cx+ca*rr,Y=cy+sa*rr;if(X<-14||Y<-14||X>W+14||Y>H+14)continue;
    let k=0;if(e[1]>=0&&e[4]+(e[2]-.5)*.28+br*Math.sin(T*(.25+e[2]*.35)+e[2]*40)>0){
     k=REDUCED?+cur:cur?+(age>(.2+l.q*.7+e[2]*.45)*(S.sl||1)):+(gone<l.q*.45+e[2]*.35);
     if(k){const dx=X-vx,dy=Y-vy,rd=vr*(.74+e[2]*.42);if(dx*dx+dy*dy<rd*rd)k=0;else for(const b of BOX)if(b[4]!==act&&X>b[0]&&X<b[1]&&Y>b[2]&&Y<b[3]){k=0;break}}}
    if(k){const s=e[3]?B:A;c.globalAlpha=1-ce*.3;c.setTransform(sa*z,-ca*z,ca*z,sa*z,X*D,Y*D);c.drawImage(s.a,e[1]*s.s,0,s.s,s.s,-s.s/2,-s.s/2,s.s,s.s)}
    if(!k){const ux=(X-cx)/ex,uy=(Y-cy-14)/ey;if(ux*ux+uy*uy>1)dots.push(X,Y)}}}
  c.setTransform(1,0,0,1,0,0);c.fillStyle=ink;c.globalAlpha=.42*S.w*(1-ce);const s=Math.max(1,Math.round(1.1*D));for(let j=0;j<dots.length;j+=2)c.fillRect(dots[j]*D-s/2,dots[j+1]*D-s/2,s,s)}
 function paint(now){const dt=Math.min(.05,(now-last)/1000);last=now;
  const inside=px>-1e3,full=mob()?80:145*sc();if(inside){if(vr<4){vx=px;vy=py}const f=REDUCED?1:1-Math.exp(-dt*11);vx+=(px-vx)*f;vy+=(py-vy)*f}
  vr+=((inside?full:0)-vr)*(REDUCED?1:1-Math.exp(-dt*(inside?9:14)));if(!inside&&vr<4)vr=0;
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);SET.forEach((s,i)=>{if(i===act||s.w>0)layer(i,now,dt)});c.globalAlpha=1}
 const place=()=>{const P=mob()?10:16;if(disc()){const w=tags.map(e=>e.offsetWidth),u=H/500,m=16*u,mid=(m+w[4]+W-m-w[2])/2,XY=[[m+w[0]/2,38*u],[W-m-w[1]/2,38*u],[W-m-w[2]/2,H-38*u],[mid,H-38*u],[m+w[4]/2,H-38*u]];tags.forEach((e,i)=>{e.style.left=XY[i][0]+'px';e.style.top=XY[i][1]+'px'});BOX=[];return}BOX=tags.map((e,i)=>{const [x,y]=(mob()?HOME_M:HOME)[i],X=x/100*W,Y=y/100*H,w=e.offsetWidth/2,hh=e.offsetHeight/2;e.style.left=x+'%';e.style.top=y+'%';e.style.setProperty('--dx',W/2-X+'px');e.style.setProperty('--dy',H/2-Y+'px');return[X-w-P,X+w+P,Y-hh-P,Y+hh+P,i]})};
 document.fonts.load(WG+' 20px Manrope','Архітектура AI').then(()=>{build();place();set(0);const now0=()=>{if(!o.ready)return;SET[act].w=1;SET[act].t=-1e9;paint(performance.now())};now0();new ResizeObserver(()=>{const r=stage.getBoundingClientRect();if(Math.abs(r.width-W)>1||Math.abs(r.height-H)>1){build();place();SET[act].t=performance.now();now0()}}).observe(stage)});
 addEventListener('pageshow',e=>{if(e.persisted){conv=0;stage.classList.remove('conv')}});let seen=false;
 (function f(now){requestAnimationFrame(f);if(!ready||act<0||(window.BP&&mob()&&now-last<30)||!visible(stage))return;if(!seen){if(wait){const b=stage.getBoundingClientRect(),V=innerHeight;SET[act].t=now;if(Math.min(b.bottom,V)-Math.max(b.top,0)>=(window.BP&&mob()?.2:.6)*Math.min(H,V)){seen=true;SET[act].sl=window.BP&&mob()?.7:2.2;word(DIRS[act].name);stage.classList.remove('wt');stage.classList.add('intro');setTimeout(()=>stage.classList.remove('intro'),3600)}}else{seen=true;if(!o.ready)SET[act].t=now}}paint(now)})(performance.now())}})();

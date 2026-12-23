(function(){
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), mix=(a,b,t)=>a+(b-a)*t, sm=t=>{t=clamp(t);return t*t*(3-2*t)};
const io=t=>{t=clamp(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
window.M={clamp,mix,sm,io};
window.REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);

const B=[],L=[];           // B: бокси, L: лінії
const box=(x0,y0,z0,x1,y1,z1,f,o,k)=>B.push({x0,y0,z0,x1,y1,z1,f,o,k});
const line=(a,b,f,o,w)=>L.push({a,b,f,o,w:w||.6});
const T=.32, wall=(x0,z0,x1,z1,o)=>box(Math.min(x0,x1)-T/2,0,Math.min(z0,z1)-T/2,Math.max(x0,x1)+T/2,3,Math.max(z0,z1)+T/2,0,o,'wall');
box(-12,-.9,-7,12,0,7,0,0,'plinth');
for(let i=0;i<5;i++) box(-4,-.9,7+i*.5,1,-.18*(i+1),7.5+i*.5,0,.02,'plinth');
wall(-9,-5,8,-5,.02);wall(-9,-5,-9,4,.04);wall(8,-5,8,1,.06);wall(-9,4,-5,4,.08);wall(4,1,8,1,.1);wall(4,1,4,4,.12);
wall(-4,-5,-4,-.6,.1);wall(-9,-.6,-5.6,-.6,.12);wall(1.5,-5,1.5,-1.4,.14);wall(1.5,-1.4,4.6,-1.4,.16);wall(-1.6,-5,-1.6,-2.6,.15);
box(-5,0,3.95,4,3,4.05,0,.16,'glass');
[[6.2,4],[10,4],[10,-4.4]].forEach(([x,z])=>box(x-.2,0,z-.2,x+.2,3,z+.2,0,.14,'wall'));
box(-9.6,3,-5.6,10.6,3.4,4.8,1,.3,'slab');
box(-9.6,3.4,-5.2,-2,6.4,2.6,1,.38,'wall');
box(-2,3.4,-5,5,6.4,1.6,1,.42,'glass');
box(5,3.4,-3,10.6,6.9,5.8,1,.48,'accent');
box(-10.1,6.4,-5.6,5,6.8,3.3,2,.58,'slab');
box(-7,6.8,-4.6,0,9.2,.6,2,.66,'glass');
box(2,6.8,-4.6,3.7,10.6,-2.9,2,.7,'wall');
box(-7.6,9.2,-5.2,1.1,9.55,1.5,3,.78,'slab');
const e=.03;
for(let x=-4;x<4;x++) line([x,0,4.05+e],[x,3,4.05+e],0,.2);
for(let x=-1;x<5;x++) line([x,3.4,1.6+e],[x,6.4,1.6+e],1,.46);
line([-2,5.6,1.6+e],[5,5.6,1.6+e],1,.46);
for(let x=-6;x<0;x++) line([x,6.8,.6+e],[x,9.2,.6+e],2,.7);
for(let z=-4;z<.6;z++) line([e,6.8,z],[e,9.2,z],2,.7);
const win=(x0,y0,x1,y1,z,f,o)=>{line([x0,y0,z],[x1,y0,z],f,o,1);line([x1,y0,z],[x1,y1,z],f,o,1);line([x1,y1,z],[x0,y1,z],f,o,1);line([x0,y1,z],[x0,y0,z],f,o,1)};
win(-8.8,4.1,-7.2,5.9,2.6+e,1,.44);win(-6.6,4.1,-5,5.9,2.6+e,1,.44);win(-4.4,3.6,-2.8,5.9,2.6+e,1,.44);win(5.7,4,9.9,6.3,5.8+e,1,.54);line([7.8,4,5.8+e],[7.8,6.3,5.8+e],1,.54);
line([10.6+e,4,-2],[10.6+e,4,4.8],1,.54,1);line([10.6+e,4,4.8],[10.6+e,6.3,4.8],1,.54,1);line([10.6+e,6.3,4.8],[10.6+e,6.3,-2],1,.54,1);line([10.6+e,6.3,-2],[10.6+e,4,-2],1,.54,1);
line([-2,4.3,4.7],[5,4.3,4.7],1,.46,1);for(let x=-2;x<=5;x+=.7) line([x,3.4,4.7],[x,4.3,4.7],1,.46,.5);
const AX=[];[-9,-4,1.5,8].forEach(x=>AX.push([[x,0,-9.5],[x,0,10.5]]));[-5,-.6,4].forEach(z=>AX.push([[-14.5,0,z],[14.5,0,z]]));
const CIR=[];const circ=(x,z,r)=>{for(let i=0;i<24;i++){const a=i/24*6.2832,b=(i+1)/24*6.2832;CIR.push([[x+r*Math.cos(a),0,z+r*Math.sin(a)],[x+r*Math.cos(b),0,z+r*Math.sin(b)]])}};
[-9,-4,1.5,8].forEach(x=>circ(x,-10.2,.7));[-5,-.6,4].forEach(z=>circ(-15.2,z,.7));
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;window.seeded=s=>{seed=s;return rnd};
const TR=[];const branch=(p,dir,len,d,o)=>{const q=[p[0]+dir[0]*len,p[1]+dir[1]*len,p[2]+dir[2]*len];TR.push({a:p,b:q,d,o});if(d>5)return;
 const n=d<1?5:d<3?3:2;for(let i=0;i<n;i++){const a=rnd()*6.283,s=.55+rnd()*.35;let v=[dir[0]+Math.cos(a)*s,dir[1]*.9+.1,dir[2]+Math.sin(a)*s];const m=Math.hypot(...v);branch(q,v.map(c=>c/m),len*(.62+rnd()*.2),d+1,o)}};
[[-14.2,3.5,2.3],[14.6,-3.4,2.6],[-11,-8.6,2.1]].forEach(([x,z,l])=>branch([x,-.9,z],[0,1,0],l,0,0));

const VS='attribute vec3 p;attribute vec4 c;attribute float h;varying vec4 vc;varying float vh;void main(){gl_Position=vec4(p,1.);vc=c;vh=h;}';
const FS='precision mediump float;varying vec4 vc;varying float vh;uniform float dpr;void main(){vec3 k=vc.rgb;if(vh>0.){float m=mod((gl_FragCoord.x+gl_FragCoord.y)/dpr,5.);k=mix(k,vec3(.086),(1.-smoothstep(.35,1.15,abs(m-2.5)))*vh);}gl_FragColor=vec4(k*vc.a,vc.a);}';

window.House=function(cv,o={}){
 const gl=cv.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:!!o.keep});
 const s=this.s=Object.assign({draw:1,grow:1,explode:0,yaw:-.62,pitch:.42,zoom:1,cx:.5,cy:.55,axes:0,glass:0,trees:1,hatch:.5,fade:1},o);
 this.cv=cv;if(!gl){this.render=()=>{};this.resize=()=>{};return}
 const sh=(t,src)=>{const x=gl.createShader(t);gl.shaderSource(x,src);gl.compileShader(x);return x};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 [['p',3,0],['c',4,12],['h',1,28]].forEach(([n,c,of])=>{const l=gl.getAttribLocation(pr,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,c,gl.FLOAT,false,32,of)});
 const uD=gl.getUniformLocation(pr,'dpr');gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthFunc(gl.LEQUAL);
 let W=1,H=1,D=1;
 this.resize=()=>{const r=cv.getBoundingClientRect();D=o.dpr||Math.min(2,devicePixelRatio||1);W=Math.max(1,r.width);H=Math.max(1,r.height);cv.width=W*D;cv.height=H*D};
 const F=[],N=[];
 this.render=()=>{
  F.length=0;N.length=0;
  const sy=Math.sin(s.yaw),cy=Math.cos(s.yaw),sp=Math.sin(s.pitch),cp=Math.cos(s.pitch);
  const S=Math.min(W/33,H/(o.fitH||23))*s.zoom, ox=W*s.cx, oy=H*s.cy;
  const P=(x,y,z,f)=>{y+=f*s.explode;const a=x*cy+z*sy,b=-x*sy+z*cy;return[ox+a*S,oy-((y-3.6*s.grow)*cp-b*sp)*S,y*sp+b*cp]};
  const X=v=>v/W*2-1,Y=v=>1-v/H*2,Zd=d=>-d/70;
  const tri=(p,c,a,h)=>F.push(X(p[0]),Y(p[1]),Zd(p[2]),c[0],c[1],c[2],a,h);
  const ln=(p,q,w,c,a)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);if(l<.05||a<=0)return;const nx=-dy/l*w/2,ny=dx/l*w/2,z1=Zd(p[2]+.09),z2=Zd(q[2]+.09);
   const v=(x,y,z)=>N.push(X(x),Y(y),z,c[0],c[1],c[2],a,0);
   v(p[0]+nx,p[1]+ny,z1);v(p[0]-nx,p[1]-ny,z1);v(q[0]+nx,q[1]+ny,z2);v(q[0]+nx,q[1]+ny,z2);v(p[0]-nx,p[1]-ny,z1);v(q[0]-nx,q[1]-ny,z2)};
  const ink=hex(s.ink||'#161616'),g=s.grow,al=s.fade;
  const loc=o=>clamp((g*1.25-o)/.25);
  const nrm=[[0,1,0,'t'],[0,0,1,'f'],[0,0,-1,'f'],[1,0,0,'s'],[-1,0,0,'s']];
  for(const b of B){
   const k=b.f===0?sm(loc(b.o)):sm(loc(b.o));if(b.f>0&&k<=0)continue;
   const y1=b.y0+(b.y1-b.y0)*k;
   const c=[P(b.x0,b.y0,b.z0,b.f),P(b.x1,b.y0,b.z0,b.f),P(b.x1,b.y0,b.z1,b.f),P(b.x0,b.y0,b.z1,b.f),P(b.x0,y1,b.z0,b.f),P(b.x1,y1,b.z0,b.f),P(b.x1,y1,b.z1,b.f),P(b.x0,y1,b.z1,b.f)];
   const base=b.k==='accent'&&!s.glass?hex(s.accent||'#E95201'):[1,1,1];
   const faces=[[4,5,6,7],[3,2,6,7],[0,1,5,4],[1,2,6,5],[0,3,7,4]];
   const pd=b.f===0?clamp((s.draw*1.5-b.o*2.6)/.5):1;
   nrm.forEach(([nx,ny,nz,kind],i)=>{
    if(ny*sp+(-nx*sy+nz*cy)*cp<=.001)return;
    let col=base,h=0,a=al;
    if(s.glass){a=al*(b.k==='accent'?.92:b.k==='slab'?.5:b.k==='plinth'?.3:.2);if(kind==='s')a*=.62}
    else if(b.k==='accent'){const m=kind==='t'?1.12:kind==='s'?.8:1;col=base.map(v=>Math.min(1,v*m))}
    else{const m=kind==='t'?1:kind==='f'?.96:.86;col=[m,m,m];if(b.k==='glass')col=kind==='t'?[1,1,1]:kind==='f'?[.84,.86,.87]:[.62,.64,.66];else if(kind==='s')h=s.hatch*k;
      if(s.tone){const q=b.k==='glass'?(kind==='t'?1:kind==='f'?.22:.08):kind==='t'?1:kind==='f'?.86:.56;col=[q,q,q]}
      if(b.k==='wall'&&b.f===0&&kind==='t'){const v=mix(.086,1,k);col=[v,v,v];a=al*pd}}
    if(b.k==='plinth'&&!s.glass)a=al*sm(g*3);
    if(a<=.003)return;const q=faces[i];[0,1,2,0,2,3].forEach(j=>tri(c[q[j]],col,a,h));
   });
   [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([i,j])=>{const p=c[i],q=c[j],t=pd;ln(p,[mix(p[0],q[0],t),mix(p[1],q[1],t),mix(p[2],q[2],t)],s.tone?.8:b.k==='glass'?.7:1.15,ink,al*(s.glass?.85:1))});
  }
  for(const l of L){const k=sm(loc(l.o));if(k<=0)continue;const p=P(...l.a,l.f),q=P(...l.b,l.f);ln(p,[mix(p[0],q[0],k),mix(p[1],q[1],k),mix(p[2],q[2],k)],l.w,ink,al*.85)}
  if(s.axes>0){const ac=hex(s.accent||'#E95201');AX.forEach(([a,b],i)=>{const k=sm(s.draw*2-i*.1),p=P(...a,0),q=P(...b,0);ln(p,[mix(p[0],q[0],k),mix(p[1],q[1],k),mix(p[2],q[2],k)],.8,ac,al*s.axes*.75)});CIR.forEach(([a,b],i)=>{if(i/CIR.length<s.draw*1.6-.3)ln(P(...a,0),P(...b,0),.9,ac,al*s.axes)})}
  if(s.trees>0)for(const t of TR){const k=sm((s.draw*8-t.d)/2);if(k<=0)continue;const f=y=>-.9+(y+.9)*mix(.02,1,sm(g*1.3));const p=P(t.a[0],f(t.a[1]),t.a[2],0),q=P(t.b[0],f(t.b[1]),t.b[2],0);ln(p,[mix(p[0],q[0],k),mix(p[1],q[1],k),mix(p[2],q[2],k)],Math.max(.45,1.7-t.d*.3),ink,al*s.trees*(1-t.d*.1))}
  gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform1f(uD,D);
  if(s.glass)gl.disable(gl.DEPTH_TEST);else gl.enable(gl.DEPTH_TEST);
  const dr=A=>{if(!A.length)return;gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(A),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,A.length/8)};dr(F);dr(N);
 };
 this.resize();
};

const ring=(fn,n)=>{const r=[];for(let i=0;i<=n;i++)r.push(fn(i/n*6.28318));return r};
const sq=(s,y,r=0)=>ring(a=>{const q=Math.round(a/1.5708)*1.5708+.7854+r;return[Math.cos(q)*s*1.414,y,Math.sin(q)*s*1.414]},4);
const SH={
 arch(){const r=[];for(let i=0;i<9;i++)r.push(sq(.72-(i>5?.24:i>2?.1:0),-.85+i*.21));[0,1,2,3].forEach(i=>{const a=.7854+i*1.5708;r.push([[Math.cos(a)*1.018,-.85,Math.sin(a)*1.018],[Math.cos(a)*1.018,-.43,Math.sin(a)*1.018]])});return r},
 design(){const r=[];for(let i=0;i<11;i++)r.push(sq(.18+i*.062,-.62+i*.124,i*.157));return r},
 ai(){const r=[];for(let i=1;i<12;i++){const p=i/12*3.1416;r.push(ring(a=>[Math.sin(p)*Math.cos(a)*.95,Math.cos(p)*.95,Math.sin(p)*Math.sin(a)*.95],40))}for(let i=0;i<4;i++){const q=i*.785;r.push(ring(a=>[Math.sin(a)*Math.cos(q)*.95,Math.cos(a)*.95,Math.sin(a)*Math.sin(q)*.95],40))}return r},
 mkt(){const r=[];for(let i=0;i<12;i++){const t=i/11;r.push(ring(a=>[Math.cos(a)*(.12+.85*t*t),-.8+t*1.6,Math.sin(a)*(.12+.85*t*t)],36))}return r},
 cons(){const r=[];for(let i=0;i<22;i++){const u=i/22*6.28318;r.push(ring(a=>{const R=.66+.28*Math.cos(a);return[Math.cos(u)*R,.28*Math.sin(a)*1.5,Math.sin(u)*R]},18))}return r}
};
window.Sign=function(cv,id,color){
 const c=cv.getContext('2d'),paths=SH[id]();this.a=.5;this.color=color||'#161616';this.t=1;
 this.draw=()=>{const r=cv.clientWidth,h=cv.clientHeight,D=Math.min(2,devicePixelRatio||1);if(!r)return;if(cv.width!==Math.round(r*D)||cv.height!==Math.round(h*D)){cv.width=Math.round(r*D);cv.height=Math.round(h*D)}
  c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,r,h);const S=Math.min(r,h)*.42,ca=Math.cos(this.a),sa=Math.sin(this.a),cp=Math.cos(.46),sp=Math.sin(.46);c.strokeStyle=this.color;c.lineWidth=Math.max(.8,S/170);c.lineJoin='round';
  const n=Math.ceil(paths.length*this.t);for(let i=0;i<n;i++){c.beginPath();paths[i].forEach((p,j)=>{const x=p[0]*ca+p[2]*sa,z=-p[0]*sa+p[2]*ca,y=p[1]*cp-z*sp;c[j?'lineTo':'moveTo'](r/2+x*S,h/2-y*S)});c.globalAlpha=.85;c.stroke()}};
};
})();

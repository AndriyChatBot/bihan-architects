(function(){
const BOX=[[-5,0,-3.2,5,.22,3.2],[-3.5,.22,-2,1.2,1.9,1.8],[-1.5,2.08,-1.4,5.2,3.6,2.4],[-4.3,1.9,-2.6,1.8,2.08,2.5],[-1.9,3.6,-1.8,5.7,3.76,2.9],[-2.9,.22,-1.3,-1.8,5.1,-.1],[4.5,.22,1.9,4.72,2.08,2.12],[4.5,.22,-1.2,4.72,2.08,-.98],[-9.5,0,1.6,-3.5,1.15,1.8],[1.7,0,3.2,3.7,.16,3.7],[1.7,0,3.7,3.7,.1,4.2],[-9.5,0,-3.4,-9.3,.7,1.6]];
const N=BOX.length;
const FS=`precision highp float;uniform vec2 R,off;uniform float tone,line,relief,fov,gs,furrow;uniform vec3 cp,ct,sun,deep,light,sky;uniform vec3 A[${N}],B[${N}];
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float H(vec2 p){float f=smoothstep(6.5,24.,length(p*vec2(.72,1.)));if(f<=0.)return 0.;float w=ns(p*.055+3.1);float a=abs(sin(p.x*.085+p.y*.13+w*3.6));float d=1.-a;return relief*f*(d*d*3.6+d*1.6+w*3.4+smoothstep(14.,80.,-p.y)*7.)-.03;}
vec3 nrm(vec2 p,float e){float h=H(p);return normalize(vec3(h-H(p+vec2(e,0)),e,h-H(p+vec2(0,e))));}
float boxes(vec3 ro,vec3 rd,out vec3 n,out int id){float best=1e5;n=vec3(0);id=-1;vec3 iv=1./rd;for(int i=0;i<${N};i++){vec3 a=(A[i]-ro)*iv,b=(B[i]-ro)*iv,mn=min(a,b),mx=max(a,b);float t0=max(max(mn.x,mn.y),mn.z),t1=min(min(mx.x,mx.y),mx.z);if(t0<t1&&t0>.002&&t0<best){best=t0;id=i;n=-sign(rd)*step(mn.yzx,mn.xyz)*step(mn.zxy,mn.xyz);}}return best;}
float shade(vec3 p){vec3 n;int i;if(boxes(p,sun,n,i)<1e4)return 0.;float t=.25,s=1.;for(int k=0;k<22;k++){vec3 q=p+sun*t;float d=q.y-H(q.xz);s=min(s,9.*d/t);if(s<.02||q.y>17.)break;t+=max(.22,d*.8);}return clamp(s,0.,1.);}
void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y-off;vec3 f=normalize(ct-cp),r=normalize(cross(f,vec3(0,1,0))),up=cross(r,f),rd=normalize(f+(u.x*r+u.y*up)*fov);
 float gr=h2(floor(gl_FragCoord.xy/gs))-.5;vec3 n;int id;float tb=boxes(cp,rd,n,id),t=max(0.,(cp.y-17.)/max(.001,-rd.y));if(rd.y>=0.)t=0.;bool hit=false;float pt=t;
 for(int k=0;k<110;k++){vec3 p=cp+rd*t;float d=p.y-H(p.xz);if(d<.0012*t){hit=true;break;}pt=t;t+=d*.5;if(t>150.||t>tb)break;}
 if(!hit&&t<150.&&t<tb){hit=true;pt=t;}
 if(hit){float a=pt,b=t;if(cp.y+rd.y*b-H(cp.xz+rd.xz*b)>0.)b+=.004*t;for(int k=0;k<7;k++){float c=.5*(a+b);if(cp.y+rd.y*c-H(cp.xz+rd.xz*c)>0.)a=c;else b=c;}t=b;}
 float px=fov/R.y;vec3 ink=vec3(.086),col,dr;float m;
 if(tb<1e4&&(!hit||tb<t)){vec3 p=cp+rd*tb;float w=tb*px*1.5/max(.25,abs(dot(rd,n)));vec3 a=vec3(0),b=vec3(1);for(int i=0;i<${N};i++)if(i==id){a=A[i];b=B[i];}
  vec3 e=min(p-a,b-p)+abs(n)*1e3;float d=min(e.x,min(e.y,e.z));float ln=1.-smoothstep(w*.4,w,d);
  bool gl=false;if((id==1||id==2)&&abs(n.y)<.5&&b.y-a.y>.5){vec2 q=abs(n.z)>.5?vec2(p.x-a.x,p.y-a.y):vec2(p.z-a.z,p.y-a.y);vec2 s=abs(n.z)>.5?vec2(b.x-a.x,b.y-a.y):vec2(b.z-a.z,b.y-a.y);vec2 g=min(q,s-q);if(g.x>.28&&g.y>.18){gl=true;float mu=(s.x-.56)/floor((s.x-.56)/.78);float c=abs(fract((q.x-.28)/mu+.5)-.5)*mu;float k=min(c,min(g.x-.28,g.y-.18));if(k<.035)gl=false;ln=max(ln,1.-smoothstep(w*.3,w*.8,k));}}
  dr=mix(vec3(1),ink,ln);float l=max(0.,dot(n,sun))*shade(p+n*.01);
  vec3 lit=n.y>.5?vec3(1.):mix(light,vec3(1),.55);col=mix(mix(deep,light,.12+gr*.16),lit+gr*.05,smoothstep(.1,.34,l));if(gl)col=mix(ink,light,.04+.12*step(.62,fract((p.x+p.y*.7+p.z)*.24))+gr*.05);
  m=clamp(tone*190.-length(p.xz),0.,1.);
 }else if(hit){vec3 p=cp+rd*t;vec3 q=nrm(p.xz,.03+t*.0025);float g=length(q.xz)/q.y,h=p.y;
  float w=t*px*1.3/max(.12,dot(q,-rd));float c=abs(fract(h*1.6+.5)-.5)/1.6/max(g,.02);float ln=(1.-smoothstep(w*.35,w,c))*step(.012,g)*(1.-smoothstep(55.,100.,t));
  dr=mix(vec3(1),ink,ln*.62);
  float fw=h*7.+ns(p.xz*.5)*.5;float fr=sin(fw*6.283)*smoothstep(.34,.08,g*7.*w)*step(.012,g);
  float l=max(0.,dot(q,sun)+fr*furrow)*shade(p+q*.06);float v=smoothstep(.2,.72,l)+gr*mix(.5,.3,smoothstep(20.,80.,t));col=mix(deep,light,clamp(v,0.,1.));
  m=clamp((tone*190.-length(p.xz)+(ns(p.xz*.22)-.5)*14.)*.8,0.,1.);
 }else{dr=vec3(1);col=sky+gr*.025;m=smoothstep(.62,.95,tone);}
 col=mix(col,ink,(dr.x<1.&&tone>.99)?(1.-dr.x)*line:0.);
 gl_FragColor=vec4(mix(dr,col,m),1);}`;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
window.hexRGB=hex;window.mixHex=(a,b,k)=>{a=hex(a);b=hex(b);return a.map((v,i)=>v+(b[i]-v)*k)};
window.Scene=function(cv,o){const g=cv.getContext('webgl',{antialias:false,alpha:false});this.ok=false;if(!g){cv.style.background=o.css;this.render=()=>{};this.s={};return}
 const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x};
 const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)){console.error(g.getProgramInfoLog(p));cv.style.background=o.css;this.render=()=>{};this.s={};return}
 g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'a');g.vertexAttribPointer(g.getAttribLocation(p,'a'),2,g.FLOAT,false,0,0);
 const L={},U=n=>L[n]||(L[n]=g.getUniformLocation(p,n));this.ok=true;
 const s=this.s={grow:1,tone:1,line:.0,relief:1,yaw:-.5,pitch:.2,dist:24,fov:.8,tx:0,ty:1.6,tz:0,ox:0,oy:0,sunA:2.35,sunH:.5,furrow:.16};
 this.render=hq=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const D=Math.min(2,devicePixelRatio||1),k=hq?D:Math.min(D,Math.max(.6,Math.sqrt(8e5/(w*h))));const W=Math.round(w*k),Hh=Math.round(h*k);if(cv.width!==W||cv.height!==Hh){cv.width=W;cv.height=Hh}g.viewport(0,0,W,Hh);
  const a=[],b=[];BOX.forEach((q,i)=>{const e=M.io(M.clamp((s.grow*1.7-i*.055)));const y=v=>v*e+.012*i*(1-e);a.push(q[0],y(q[1]),q[2]);b.push(q[3],Math.max(y(q[4]),y(q[1])+.01),q[5])});g.uniform3fv(U('A[0]'),a);g.uniform3fv(U('B[0]'),b);
  const c=Math.cos(s.pitch);g.uniform3f(U('ct'),s.tx,s.ty,s.tz);g.uniform3f(U('cp'),s.tx+Math.sin(s.yaw)*c*s.dist,s.ty+Math.sin(s.pitch)*s.dist,s.tz+Math.cos(s.yaw)*c*s.dist);
  const sc=Math.cos(s.sunH);g.uniform3f(U('sun'),Math.cos(s.sunA)*sc,Math.sin(s.sunH),Math.sin(s.sunA)*sc);
  g.uniform2f(U('R'),W,Hh);g.uniform2f(U('off'),s.ox*w/h,s.oy);g.uniform1f(U('gs'),Math.max(1,k*.9));['tone','line','relief','fov','furrow'].forEach(n=>g.uniform1f(U(n),s[n]));
  g.uniform3fv(U('deep'),o.deep);g.uniform3fv(U('light'),o.light);g.uniform3fv(U('sky'),o.sky);g.drawArrays(g.TRIANGLES,0,3)};
 let key='',idle=0,hqd=false;this.tick=()=>{const K=JSON.stringify(s)+cv.clientWidth+'x'+cv.clientHeight;if(K!==key){key=K;idle=0;hqd=false;this.render(false)}else if(!hqd&&++idle>14){hqd=true;this.render(true)}};
};
})();

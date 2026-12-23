(function(){
window.startPage=done=>{const L=$('#ld0'),root=document.documentElement,W=$$('b',L);
 const viz=new Image();viz.src='img/3-viz.webp';const font=document.fonts.load('500 40px Manrope','Bihan').catch(()=>{});
 const job=[font,viz.decode(),new Promise(k=>document.readyState==='complete'?k():addEventListener('load',k)),...[...document.images].filter(i=>i.getAttribute('src')&&i.loading!=='lazy').map(i=>i.complete?0:new Promise(k=>{i.onload=i.onerror=k}))].map(j=>Promise.resolve(j).catch(()=>{}));
 let ok=0,p=0,over=false,ready=false;job.forEach(j=>j.then(()=>ok++));
 const open=()=>{root.classList.remove('wait');L.classList.add('out');done();setTimeout(()=>L.remove(),REDUCED?0:1300)};
 const lay=()=>{const a=W[0].offsetWidth,b=W[1].offsetWidth,g=parseFloat(getComputedStyle(W[0]).fontSize)*.26*p,x=(innerWidth-a-b-g)/2;W[0].style.transform=`translateX(${x}px)`;W[1].style.transform=`translateX(${x+a+g-innerWidth/2}px)`};
 const full=c=>c.style.width=c.dataset.w+'px';
 const end=()=>{if(over)return;over=true;if(REDUCED||!ready)return open();p=1;W.forEach(w=>[...w.children].forEach(full));
  setTimeout(()=>{lay();L.classList.add('go');const m=parseFloat(getComputedStyle(L).paddingLeft);W[0].style.transform=`translateX(${m}px)`;W[1].style.transform=`translateX(${innerWidth/2-m-W[1].offsetWidth}px)`;setTimeout(open,1050)},650)};
 setTimeout(end,8000);if(REDUCED){Promise.all(job).then(end);return}
 font.then(()=>{if(over)return;W.forEach(w=>{const t=w.textContent;w.textContent='';[...t].forEach(ch=>{const s=document.createElement('span');s.textContent=ch;w.append(s)});const cs=[...w.children];cs.forEach(c=>c.dataset.w=c.getBoundingClientRect().width);cs.forEach((c,i)=>i?c.style.width='0px':full(c))});
  ready=true;lay();L.classList.add('on');const t0=performance.now();let last=t0;
  (function f(now){if(L.classList.contains('go'))return;const dt=Math.min(250,Math.max(0,now-last))/1000;last=now;
   if(!over){p=Math.min(1,ok/job.length,M.clamp((now-t0-350)/1150),p+dt*1.4);W.forEach(w=>{const n=w.children.length;[...w.children].forEach((c,i)=>{if(i&&p>=i/n)full(c)})});if(p>=1)end()}
   lay();requestAnimationFrame(f)})(t0)})};
if(REDUCED)return;
const split=(e,rise)=>{let n=0;const walk=x=>[...x.childNodes].forEach(c=>{if(c.nodeType===1)return walk(c);if(c.nodeType!==3)return;const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w))return f.append(w);const s=document.createElement('span');s.className=rise?'wu':'wd';if(rise){const i=document.createElement('span');i.textContent=w;i.style.transitionDelay=n*.07+'s';s.append(i)}else s.textContent=w;n++;f.append(s)});c.replaceWith(f)});walk(e)};
const once=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){once.unobserve(e.target);e.target.classList.add('up')}}),{rootMargin:'0px 0px -12% 0px'});
$$('.dh h2,.hd h2,.nm h3,.ask p').forEach(e=>{split(e,1);once.observe(e)});
$$('.hd .no,.dh .no,.nums li,.now p,.fq details').forEach(e=>{e.classList.add('rv');once.observe(e)});
$$('.nums li,.fq details,.now p').forEach(e=>e.style.setProperty('--w',Math.min(3,[...e.parentNode.children].indexOf(e))*.08+'s'));
const way=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){way.unobserve(e.target);e.target.classList.add('up')}}),{rootMargin:'0px 0px -22% 0px'});$$('.way').forEach(e=>way.observe(e));
const SC=$$('.q .l p,#istorii .cap,.pq blockquote,.sum,.ab .us'),ph=innerWidth<=700;
if(ph)SC.forEach(e=>{e.classList.add('rv');once.observe(e)});
const scrub=(ph?[]:SC).map(e=>{split(e);return{e,w:$$('.wd',e),p:0}});
(function f(){requestAnimationFrame(f);const V=innerHeight;for(const s of scrub){if(s.p>=1)continue;const r=s.e.getBoundingClientRect();if(r.top>V&&!s.p)continue;const t=M.clamp((V*.92-r.top)/(r.height*.6+V*.34));if(t<=s.p&&s.p)continue;s.p=Math.max(s.p,t);const n=s.w.length;s.w.forEach((w,i)=>w.style.opacity=.13+.87*M.clamp(s.p*(n+6)/6-i/6))}})();
})();

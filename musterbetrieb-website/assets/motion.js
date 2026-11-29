/* =====================================================================
   motion.js: the small behaviours behind motion.css. No dependencies.
   Every helper respects prefers-reduced-motion (it jumps to the end state).
   Usage: <script src="motion.js"></script> then Motion.reveal(); etc.
   ===================================================================== */
(function(g){
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$=(s,root=document)=>typeof s==='string'?[...root.querySelectorAll(s)]:s instanceof Element?[s]:[...s];
const easeOut=t=>1-Math.pow(1-t,3), easeInOut=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

/* Run fn once when el scrolls into view. */
function once(el,fn,threshold=.2){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();fn(e.target)}}),{threshold});o.observe(el);return o}

/* 1. Reveal: adds .in to [data-m-reveal], .m-line, .m-accent, .m-fill, .m-stagger … and fires a 'revealed' event. */
function reveal(sel='[data-m-reveal],.m-line,.m-accent,.m-fill,.m-stagger,.m-mark,.m-draw-root',opts={}){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);e.target.dispatchEvent(new CustomEvent('revealed'))}}),{threshold:opts.threshold??.15,rootMargin:opts.rootMargin??'0px 0px -5% 0px'});
  $$(sel).forEach(el=>io.observe(el));return io}

/* Replay a class-based animation (for demo buttons). */
function replay(sel,cls='in'){$$(sel).forEach(el=>{el.classList.remove(cls);void el.offsetWidth;requestAnimationFrame(()=>el.classList.add(cls))})}

/* 2. Count / roll a number. format(v) decides how it reads; remembers the last value so changes roll from old to new. */
function count(el,to,{duration=600,format=v=>Math.round(v).toLocaleString(),from}={}){
  const start=from??el._mVal??to;el._mVal=to;if(reduce()||start===to){el.textContent=format(to);return}
  const t0=performance.now();const st=n=>{const k=Math.max(0,Math.min(1,(n-t0)/duration));el.textContent=format(start+(to-start)*easeOut(k));if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}

/* 3. Tick: set a new value and flash it (live numbers, prices). */
function tick(el,text,dir){if(el.textContent===text)return;el.textContent=text;const c=dir==='up'?'m-flash-up':dir==='down'?'m-flash-down':'m-tick';el.classList.remove('m-tick','m-flash-up','m-flash-down');void el.offsetWidth;el.classList.add(c)}

/* 4. Auto-advance: cycles through items while visible, shows a progress line,
   pauses on hover, and STOPS for good on a real click.
   Motion.auto({root, items, onStep(i), step:5000}) -> {go(i), stop()} */
function auto({root,items,onStep,step=5000,startInView=true}){
  root=$$(root)[0];items=$$(items,root);let i=0,user=false,over=false,seen=!startInView;
  root.style.setProperty('--m-step',step+'ms');
  items.forEach(it=>{if(!it.querySelector(':scope>.m-progress')){if(getComputedStyle(it).position==='static')it.style.position='relative';it.insertAdjacentHTML('beforeend','<span class="m-progress" aria-hidden="true"></span>')}});
  const go=n=>{i=n;items.forEach((it,k)=>{it.classList.toggle('on',k===n);it.setAttribute('aria-selected',k===n)});onStep&&onStep(n)};
  items.forEach((it,k)=>it.addEventListener('click',e=>{if(e.isTrusted){user=true;root.classList.remove('m-auto')}go(k)}));
  const sync=()=>root.classList.toggle('m-hold',over||!seen);
  root.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){over=true;sync()}});root.addEventListener('pointerleave',()=>{over=false;sync()});
  root.addEventListener('animationend',e=>{if(e.animationName==='m-progress'&&!user)go((i+1)%items.length)});
  new IntersectionObserver(es=>es.forEach(e=>{seen=e.isIntersecting;sync()}),{threshold:.3}).observe(root);
  go(0);if(!reduce())root.classList.add('m-auto');sync();
  return{go,stop(){user=true;root.classList.remove('m-auto')}}}

/* 5. Typing: question, three dots, then the answer. */
function typing(box,question,answer,{wait=1900}={}){box=$$(box)[0];
  box.innerHTML=question?`<div class="m-in m-me">${question}</div>`:'';
  if(reduce()){box.insertAdjacentHTML('beforeend',`<div class="m-in m-us">${answer}</div>`);return}
  setTimeout(()=>box.insertAdjacentHTML('beforeend','<div class="m-in m-us m-typing"><i></i><i></i><i></i></div>'),600);
  setTimeout(()=>{box.querySelector('.m-typing')?.remove();box.insertAdjacentHTML('beforeend',`<div class="m-in m-us">${answer}</div>`)},600+wait)}

/* 6. Marquee: duplicates the track and scrolls it ONLY when it overflows. speed in px/s. */
function marquee(view,{speed=40}={}){view=$$(view)[0];const tr=view.querySelector('.m-track');const html=tr.innerHTML;
  const build=()=>{tr.classList.remove('run');tr.innerHTML=html;if(!reduce()&&tr.scrollWidth>view.clientWidth+2){tr.innerHTML=html+html;tr.classList.add('run');tr.style.setProperty('--m-dur',Math.round(tr.scrollWidth/2/speed)+'s')}};
  build();let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(build,200)});document.fonts&&document.fonts.ready.then(build)}

/* 7. Dot morph: one set of dots re-forms into a new shape per step.
   Motion.dots(canvas,{count:240, shapes:[(W,H,s)=>[{x,y,r,c:'#hex'},…], …], labels:[(W,H,s)=>[{h,x,y,a}],…], labelLayer})
   Each shape must return exactly `count` dots. s is a scale (about 1 for a 420×380 box). Returns {go(i), step}. */
function dots(canvas,{count=240,shapes,labels,labelLayer,duration=950}){
  const ctx=canvas.getContext('2d'),hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));let W=0,H=0,s=1,k=-1,vis=false,run=false,started=false;
  const D=[...Array(count)].map(()=>({x:0,y:0,r:0,c:[218,221,234],ph:Math.random()*6.28,f:null,t:null,t0:0}));
  const size=()=>{const r=canvas.getBoundingClientRect();W=r.width;H=r.height;s=Math.min(W/420,H/380);const d=Math.min(2,devicePixelRatio||1);
    canvas.width=Math.round(W*d);canvas.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0);if(!started)D.forEach(p=>{p.x=Math.random()*W;p.y=Math.random()*H});if(k>=0)go(k,true)};
  function go(n,instant){k=n;const T=shapes[n](W,H,s),now=performance.now();
    D.forEach((p,i)=>{const t=T[i]||T[T.length-1];p.f={x:p.x,y:p.y,r:p.r,c:p.c.slice()};p.t={x:t.x,y:t.y,r:t.r,c:hex(t.c)};p.t0=instant||reduce()?now-1e4:now+(i*37%64)*7});
    if(labelLayer&&labels){labelLayer.style.opacity=0;clearTimeout(go.t);go.t=setTimeout(()=>{labelLayer.innerHTML=labels[n](W,H,s).map(l=>`<div class="m-lbl ${l.a||''}" style="left:${l.x}px;top:${l.y}px">${l.h}</div>`).join('');labelLayer.style.opacity=1},instant||reduce()?0:560)}
    if(!run)draw()}
  function draw(){run=true;const now=performance.now();ctx.clearRect(0,0,W,H);
    for(const p of D){if(p.t){const e=easeInOut(Math.min(1,Math.max(0,(now-p.t0)/duration)));p.x=p.f.x+(p.t.x-p.f.x)*e;p.y=p.f.y+(p.t.y-p.f.y)*e;p.r=p.f.r+(p.t.r-p.f.r)*e;for(let j=0;j<3;j++)p.c[j]=p.f.c[j]+(p.t.c[j]-p.f.c[j])*e}
      const w=reduce()?0:Math.sin(now/1100+p.ph)*.8*s;if(p.r>.2){ctx.fillStyle=`rgb(${p.c[0]|0},${p.c[1]|0},${p.c[2]|0})`;ctx.beginPath();ctx.arc(p.x,p.y+w,p.r,0,6.2832);ctx.fill()}}
    if(vis&&!reduce())requestAnimationFrame(draw);else run=false}
  new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;if(vis){if(!started){size();started=true;go(Math.max(0,k))}if(!run)draw()}}),{threshold:0}).observe(canvas);
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>started&&size(),150)});
  return{go:n=>go(n),get step(){return k}}}

/* 8. Scroll steps: map scroll progress through a tall section to step indexes (pinned stories).
   Motion.scrollSteps(section,{steps:4,onStep(i),onProgress(i,f)}) */
function scrollSteps(sec,{steps,onStep,onProgress}){sec=$$(sec)[0];let cur=-1;
  const f=()=>{const r=sec.getBoundingClientRect(),span=sec.offsetHeight-innerHeight;if(span<=0)return;const p=Math.min(.9999,Math.max(0,-r.top/span)),n=Math.floor(p*steps);
    onProgress&&onProgress(n,p*steps-n);if(n!==cur){cur=n;onStep&&onStep(n)}};addEventListener('scroll',f,{passive:true});f();
  return{goTo(i){const span=sec.offsetHeight-innerHeight;scrollTo({top:sec.getBoundingClientRect().top+scrollY+span*(i+.5)/steps,behavior:reduce()?'auto':'smooth'})}}}

g.Motion={reveal,replay,count,tick,auto,typing,marquee,dots,scrollSteps,once,reduce};
})(window);

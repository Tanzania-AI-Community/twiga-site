import { TZMAP } from "./tz-map";

/* conditions section: map, pinned conditions, charts, indicator */
export function initConditions(){
  initMapAndSteps();
  initTracker();
  initFooters();
}

function initMapAndSteps(){
const S=document.getElementById('ch02'),MAP=TZMAP;if(!S||!MAP||!document.getElementById('cn-svg'))return;const L=S.dataset;
const V={'Dar es Salaam':844,'Mwanza':691,'Geita':617,'Pwani':578,'Rukwa':561,'Morogoro':553,'Shinyanga':552,'Mara':551,'Arusha':549,'Kagera':541,'Mbeya':532,'Katavi':518,'Dodoma':507,'Singida':504,'Kigoma':498,'Simiyu':484,'Tabora':483,'Manyara':478,'Iringa':467,'Tanga':465,'Songwe':438,'Njombe':426,'Mtwara':401,'Kilimanjaro':391,'Ruvuma':385,'Lindi':358};
const PT={'Katavi':94,'Geita':82,'Shinyanga':78,'Kigoma':77,'Simiyu':75,'Singida':74,'Tabora':73,'Dodoma':72,'Rukwa':70,'Mara':70,'Kagera':66,'Mwanza':64,'Songwe':62,'Tanga':58,'Ruvuma':58,'Morogoro':58,'Dar es Salaam':57,'Manyara':55,'Pwani':54,'Mtwara':54,'Lindi':53,'Mbeya':51,'Arusha':51,'Iringa':50,'Njombe':43,'Kilimanjaro':37};
const LO=358,HI=844,col=v=>`color-mix(in oklab, var(--lake) ${Math.round(20+(v-LO)/(HI-LO)*80)}%, var(--page))`;
const svg=document.getElementById('cn-svg'),NS='http://www.w3.org/2000/svg',fig=document.getElementById('cn-cmap');
svg.setAttribute('viewBox',`0 0 ${MAP.w} ${MAP.h}`);
const g=document.createElementNS(NS,'g');svg.appendChild(g);
for(const [n,r] of Object.entries(MAP.r)){
  const p=document.createElementNS(NS,'path');p.setAttribute('d',r.d);p.dataset.n=n;
  if(n in V)p.style.fill=col(V[n]);else{p.classList.add('nd');p.dataset.z=1}
  g.appendChild(p);
}
const dar=MAP.r['Dar es Salaam'].c,pin=document.createElementNS(NS,'g');pin.setAttribute('class','pin');
pin.innerHTML=`<line x1="${dar[0]+16}" y1="${dar[1]}" x2="${MAP.w+30}" y2="${dar[1]}"/><circle class="ring" cx="${dar[0]}" cy="${dar[1]}" r="16"/><circle class="dot" cx="${dar[0]}" cy="${dar[1]}" r="7"/>`;
svg.appendChild(pin);
const call=document.getElementById('cn-call');
const place=()=>{const b=svg.getBoundingClientRect(),s=Math.min(b.width/MAP.w,b.height/MAP.h),ox=(b.width-MAP.w*s)/2,oy=(b.height-MAP.h*s)/2;call.style.left=(ox+(MAP.w+30)*s+10)+'px';call.style.top=(oy+dar[1]*s)+'px';call.style.transform='translateY(-1.2em)'};
place();addEventListener('resize',place);
const tip=document.getElementById('cn-tip');
g.addEventListener('pointermove',e=>{const p=e.target;if(!p.dataset.n)return;
  g.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));p.classList.add('on');const n=p.dataset.n;
  tip.innerHTML=p.dataset.z?`<b>${n}</b><span>${L.tipNone}</span>`:`<b>${n}</b><span><em>${V[n]}</em> ${L.tipS}</span><span><em>${PT[n]}</em> ${L.tipP}</span>`;
  const fr=fig.getBoundingClientRect();tip.style.left=(e.clientX-fr.left)+'px';tip.style.top=(e.clientY-fr.top)+'px';tip.classList.add('show')});
g.addEventListener('pointerleave',()=>{tip.classList.remove('show');g.querySelectorAll('.on').forEach(x=>x.classList.remove('on'))});

/* pinning: the sizes of the headline and the line set where the conditions rest */
const sec=document.getElementById('ch02'),ha=document.getElementById('cn-ha'),hb=document.getElementById('cn-hb'),cl=document.getElementById('cn-cl'),h2=ha.firstElementChild;
const textW=el=>{const r=document.createRange();r.selectNodeContents(el);let m=0;for(const b of r.getClientRects())m=Math.max(m,b.right);return m-el.getBoundingClientRect().left};
const size=()=>{
  /* the headline keeps the site's line break when there is room; otherwise it breaks earlier so it never runs into the map */
  h2.style.maxWidth='';const pad=cl.getBoundingClientRect().left;
  if(innerWidth>860&&innerWidth-2*pad-textW(h2)-48<560)h2.style.maxWidth='9em';
  const pt=parseFloat(getComputedStyle(ha).paddingTop),txt=ha.offsetHeight-pt+hb.offsetHeight;
  sec.style.setProperty('--ha',ha.offsetHeight+'px');sec.style.setProperty('--hb',hb.offsetHeight+'px');
  sec.style.setProperty('--hw',textW(h2)+'px');
  if(!sec.classList.contains('docked'))sec.style.setProperty('--lift',Math.max(0,(innerHeight-txt)/2-pt)+'px');
  sec.style.setProperty('--lw',(cl.clientWidth)+'px');
  sec.style.setProperty('--rx',document.getElementById('cn-stage').getBoundingClientRect().left+'px');
  if(typeof fit==='function')fit();place()};
/* the conditions: copies of the step sentences, placed on the pinned layer (phones read the steps themselves) */
const sts=[...document.querySelectorAll('.cn__st')],ptsEl=document.getElementById('cn-pts');
const pts=[null,...sts.map(s=>{const p=s.firstElementChild.cloneNode(true);p.className='gaps__s cn__pt';ptsEl.appendChild(p);return p})];
const figs=[...document.querySelectorAll('.cn__r>[data-i]')].sort((a,b)=>a.dataset.i-b.dataset.i);
const still=matchMedia('(prefers-reduced-motion: reduce)');
/* every change, both columns, the same way: the old one leaves quickly in the scroll's direction,
   then the new one comes in from the other side and settles. Never two at once. */
const OUT={duration:170,easing:'cubic-bezier(.5,0,1,1)',fill:'forwards'};
const IN={duration:620,delay:140,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'};
const swap=(list,k,dir,dy)=>list.forEach((el,i)=>{if(!el)return;
  const op=+getComputedStyle(el).opacity;
  el.getAnimations().forEach(a=>{a.commitStyles();a.cancel()});
  const fast=still.matches||dir===0;
  if(i===k){
    if(fast){el.style.opacity=1;el.style.transform='none';return}
    if(op<.05){el.style.opacity=0;el.style.transform=`translateY(${dir*dy}px)`}
    el.animate([{opacity:1,transform:'none'}],op<.05?IN:{...IN,delay:0});
  }else if(op>.01&&!fast){
    el.animate([{opacity:0,transform:`translateY(${-dir*dy*.6}px)`}],OUT);
  }else{el.style.opacity=0;el.style.transform='none'}
});
const marks=[...document.querySelectorAll('#cn-ind i')];
let cur=-1;
const show=(k,dir)=>{cur=k;
  swap(pts,k,dir,36);swap(figs,k,dir,24);
  sec.classList.toggle('docked',k>0);
  figs.forEach((f,i)=>{f.classList.toggle('on',i===k);f.inert=innerWidth>860&&i!==k});
  marks.forEach((m,i)=>{m.classList.toggle('on',i+1===k);m.classList.toggle('done',i+1<k)});
  if(k===0)place();
  fit();clearTimeout(sizeT);sizeT=setTimeout(size,900)};
let sizeT=0;
/* every chart fits between the line it starts on and the indicator: a chart that would reach the indicator is set slightly smaller (never under 85%) */
const ind=document.getElementById('cn-ind');
const fit=()=>{if(innerWidth<=860){figs.forEach(f=>{f.style.scale='';f.style.marginTop=''});pts.forEach(p=>p&&(p.style.marginBottom=''));return}
  const stop=ind.offsetTop-20;
  figs.forEach((f,i)=>{if(!i)return;f.style.marginTop='';const s=Math.max(.85,Math.min(1,(stop-f.offsetTop)/f.offsetHeight));f.style.scale=s<.999?s:''});
  /* one fixed line for every condition: the tallest chart sets it; every chart ends on it and every condition sits on it */
  let line=0;figs.forEach((f,i)=>{if(!i)return;f.style.marginTop='';line=Math.max(line,f.offsetTop+f.offsetHeight*(+f.style.scale||1))});
  figs.forEach((f,i)=>{if(!i)return;f.style.marginTop=(line-f.offsetHeight*(+f.style.scale||1))+'px'});
  pts.forEach(p=>{if(p)p.style.marginBottom=Math.max(0,innerHeight-line)+'px'});
  const f=figs[cur];ind.classList.toggle('off',!!f&&cur>0&&f.offsetTop+f.offsetHeight*(+f.style.scale||1)>stop+4)};
/* scroll picks the condition: a line every half screen once the headline has docked; going back needs a little more, so stopping on a line does not flicker */
const pick=()=>{
  if(innerWidth<=860)return;
  const y=scrollY,start=cl.getBoundingClientRect().top+scrollY+parseFloat(getComputedStyle(sec).getPropertyValue('--lift')),step=sts[0].offsetHeight;
  const line=i=>start+innerHeight*.06+(i-1)*step;
  let down=0,up=0;for(let i=1;i<pts.length;i++){if(y>=line(i))down=i;if(y>=line(i)-60)up=i}
  let k=cur<0?down:cur;if(down>k)k=down;else if(up<k)k=up;
  if(k===cur)return;
  show(k,cur<0?0:Math.sign(k-cur));
};
let tick=0;
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;pick()})},{passive:true});
addEventListener('resize',()=>{size();pick()});
new ResizeObserver(size).observe(hb);new ResizeObserver(size).observe(ha);
/* the headline's padding also eases when it docks; measure again once it has settled */
ha.addEventListener('transitionend',size);
size();pick();
}

/* the bubblegum tracker (springs, drag, click, keys) and resistive wheel scroll, desktop */
function initTracker(){
 if(!matchMedia('(min-width:861px)').matches)return;
 const ind=document.getElementById('cn-ind'),cl=document.getElementById('cn-cl'),sec=document.getElementById('ch02'),stage=document.getElementById('cn-stage');
 if(!ind||!cl)return;
 const marks=[...ind.querySelectorAll('i')],sts=[...document.querySelectorAll('.cn__st')];
 const RM=matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.contains('rm');
 const B=28,BH=6;                                   // the drop at rest: 28 x 6
 const blob=document.createElement('b');blob.className='ib';ind.appendChild(blob);
 const active=()=>marks.findIndex(m=>m.classList.contains('on'));   // 0-based, -1 on the map
 const cx=i=>{const m=marks[i],r=ind.getBoundingClientRect(),q=m.getBoundingClientRect();return q.left-r.left+q.width/2};
 // continuous position along the steps, the same lines the site's script uses (1..5)
 const pos=()=>{const start=cl.getBoundingClientRect().top+scrollY+parseFloat(getComputedStyle(sec).getPropertyValue('--lift')||0),step=sts[0].offsetHeight;return (scrollY-(start+innerHeight*.06))/step+1};
 let dropping=null,last=-2,changed=0,py=scrollY,sd=1;
 const set=(left,w,h,o)=>{blob.style.width=w+'px';blob.style.height=h+'px';blob.style.transform=`translate(${left}px,${-h/2}px)`;blob.style.opacity=o};
 const rest=k=>{if(k<0){set(cx(0)-B/2,B,BH,0);return}set(cx(k)-B/2,B,BH,1)};
 // full navigation on the tracker: drag the drop to any condition, click a mark, or use the arrow keys
 let drag=null;
 const goTo=i=>{const start=cl.getBoundingClientRect().top+scrollY+parseFloat(getComputedStyle(sec).getPropertyValue('--lift')||0),st=sts[0].offsetHeight;
  scrollTo({top:start+innerHeight*.06+(i-1)*st+st*.42,behavior:RM?'auto':'smooth'})};          // lands mid-step, where the drop rests
 const near=x=>{let b=0,bd=1e9;marks.forEach((m,i)=>{const d=Math.abs(cx(i)-x);if(d<bd){bd=d;b=i}});return b};
 const lx=e=>e.clientX-ind.getBoundingClientRect().left;
 ind.removeAttribute('aria-hidden');ind.setAttribute('role','slider');ind.tabIndex=0;ind.setAttribute('aria-label',ind.dataset.label||'');ind.setAttribute('aria-valuemin',1);ind.setAttribute('aria-valuemax',marks.length);
 ind.addEventListener('pointerdown',e=>{e.preventDefault();ind.setPointerCapture(e.pointerId);drag={x:lx(e),x0:lx(e),dir:0};ind.classList.add('drag')});
 ind.addEventListener('pointermove',e=>{if(!drag)return;const x=lx(e);drag.dir=Math.sign(x-drag.x)||drag.dir;drag.x=x});
 const end=e=>{if(!drag)return;const i=near(drag.x);drag=null;ind.classList.remove('drag');goTo(i+1)};
 ind.addEventListener('pointerup',end);ind.addEventListener('pointercancel',end);
 ind.addEventListener('keydown',e=>{const k=Math.max(0,active());if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();goTo(Math.min(marks.length,k+2))}else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();goTo(Math.max(1,k))}});
 // spring physics: each edge of the drop chases its target on its own spring. The edge leading the move is stiff and
 // quick, the trailing edge softer, so it lags (the gum stretches), then overshoots (the squash) and settles (the bounce).
 // Height always follows width so the drop keeps its volume: long means thin, short means fat.
 const S={L:{x:0,v:0},R:{x:0,v:0}};let init=false,lead=1;
 const FAST={k:520,c:24},SOFT={k:210,c:11};
 const step=(s,t,p,dt)=>{const a=-p.k*(s.x-t)-p.c*s.v;s.v+=a*dt;s.x+=s.v*dt};
 let prevT=performance.now();
 const frame=()=>{
  const now=performance.now(),dt=Math.min(.032,(now-prevT)/1000);prevT=now;
  const k=active();
  if(k!==last){if(last>=0&&k>=0)lead=Math.sign(k-last);last=k;changed=now}
  if(k<0){blob.style.opacity=0;init=false;return}
  const c=cx(k);let tL=c-B/2,tR=c+B/2;
  if(!RM){
   if(scrollY!==py){sd=Math.sign(scrollY-py);py=scrollY}
   const u=pos()-(k+1),d=sd>0&&u>.5?(u-.5)/.5:sd<0&&u<.35?-(.35-u)/.35:0,n=k+Math.sign(d);
   if(d&&n>=0&&n<marks.length){const m=Math.min(1,Math.abs(d)),e=m*m*(3-2*m),reach=e*Math.abs(cx(n)-c)*.7;
    if(d>0){tR+=reach;lead=1}else{tL-=reach;lead=-1}}
  }
  if(drag){const c2=Math.max(cx(0),Math.min(cx(marks.length-1),drag.x));tL=c2-B/2;tR=c2+B/2;if(drag.dir)lead=drag.dir}   // the drop follows the pointer
  ind.setAttribute('aria-valuenow',k+1);
  if(!init||RM){S.L.x=tL;S.R.x=tR;S.L.v=S.R.v=0;init=true}
  else{const sub=4;for(let i=0;i<sub;i++){step(S.L,tL,lead<0?FAST:SOFT,dt/sub);step(S.R,tR,lead>0?FAST:SOFT,dt/sub)}}
  const w=Math.max(10,S.R.x-S.L.x),h=Math.max(2.5,Math.min(BH*1.6,BH*Math.sqrt(B/w)));
  blob.style.opacity=1;blob.style.width=w+'px';blob.style.height=h+'px';blob.style.transform=`translate(${S.L.x}px,${-h/2}px)`;
 };
 const tick=()=>{frame();requestAnimationFrame(tick)};requestAnimationFrame(tick);

 // resistive scroll: right after a step changes, wheel scrolling inside the pinned section is damped, easing back to normal
 // over 0.7s, so a fast flick lands on the next condition instead of skipping it
 addEventListener('wheel',e=>{
  if(e.ctrlKey)return;
  const t=stage.getBoundingClientRect().top;if(Math.abs(t)>2)return;          // only while the section is pinned
  const since=performance.now()-changed;if(since>700)return;
  const f=Math.max(.15,Math.min(1,since/700))**1.5;
  e.preventDefault();
  const dy=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);
  scrollBy(0,dy*f);
 },{passive:false});
}

/* right-side footer below the sentences' level */
function initFooters(){
 if(!matchMedia('(min-width:861px)').matches)return;
 const figs=[...document.querySelectorAll('#cn-stage > figure.ch')];
 figs.forEach(f=>{const ft=document.createElement('div');ft.className='ch__ft';f.querySelectorAll(':scope > .ch__c, :scope > .ch__tw').forEach(e=>ft.appendChild(e));f.appendChild(ft)});
 const place=()=>{
  const pts=[...document.querySelectorAll('.cn__pt')];if(!pts.length)return;
  const r=document.getElementById('cn-stage').getBoundingClientRect();
  const bottom=Math.max(...pts.map(p=>p.getBoundingClientRect().bottom))-r.top;   // the stage is pinned, so this holds while it is
  const fy=Math.ceil((bottom+24)/8)*8;
  figs.forEach(f=>{const t=f.offsetTop;f.style.setProperty('--fy',(fy-t)+'px')});
 };
 const run=()=>{const st=document.getElementById('cn-stage'),top=st.getBoundingClientRect().top;if(Math.abs(top)<2)place()};
 addEventListener('scroll',run,{passive:true});addEventListener('resize',()=>requestAnimationFrame(run));run();
}

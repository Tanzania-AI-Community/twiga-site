import { ScrollTrigger } from "gsap/ScrollTrigger";
import { $$ } from "../shared/dom";

/** Chapter rail: the chapter in view is marked as the page scrolls. */
export function initRailChapters(){
  var rail=$$('.rail>a'), plinks=$$('.rail__pop a');
  function setCh(n){n=Math.max(1,n);[rail,plinks].forEach(function(l){l.forEach(function(a,i){a.classList.toggle('on',i===n-1)})})}
  $$('[data-ch]').forEach(function(s){ScrollTrigger.create({trigger:s,start:'top 50%',end:'bottom 50%',onToggle:function(st){if(st.isActive)setCh(+s.dataset.ch)}})});
  setCh(1);
}

/* ---------- chapter rail: the power passes between dots. No separate drop: the dot that holds the power IS the indicator,
   a gold pill. Scrolling toward the next chapter stretches it toward that dot (which leans in, anticipating); past halfway
   the power jumps, the new dot springs up into the pill with a small overshoot, the old one springs back to a circle.
   Every dot runs its own springs, so nothing can fall out of step. Drag moves the power with the pointer. ---------- */
export function initRailDrop(){
 const rail=document.querySelector('.rail');if(!rail)return;
 const as=[...rail.querySelectorAll(':scope > a')],dots=as.map(a=>a.firstElementChild);if(!dots.length)return;
 const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const D=5,PL=16,PW=6;                                   // a dot at rest; the pill
 const st=dots.map(()=>({L:{x:D,v:0},W:{x:D,v:0},O:{x:0,v:0},G:{x:0,v:0}}));
 const GAIN={k:420,c:17},LOSE={k:260,c:15},COL={k:120,c:20};
 const sp=(s,t,p,dt)=>{s.v+=(-p.k*(s.x-t)-p.c*s.v)*dt;s.x+=s.v*dt};
 const cy=i=>{const a=as[i];return a.offsetTop+a.offsetHeight/2};
 const starts=()=>as.map((_,i)=>{const e=document.querySelector(`[data-ch="${i+1}"]`);return e?e.getBoundingClientRect().top+scrollY:Infinity});
 let P=0,sP=null,drag=null,py=scrollY,sd=1,prev=performance.now(),init=false;
 const target=()=>{                                       // the power's continuous position along the rail (0..4)
  if(drag){const y=drag.y;let i=0;while(i<as.length-1&&y>cy(i+1))i++;if(i>=as.length-1)return as.length-1;const f=(y-cy(i))/(cy(i+1)-cy(i));return i+Math.max(0,Math.min(1,f))}
  const k=Math.max(0,as.findIndex(a=>a.classList.contains('on')));
  if(scrollY!==py){sd=Math.sign(scrollY-py);py=scrollY}
  const s=starts(),mid=scrollY+innerHeight/2,a=s[k],b=s[k+1],f=b<Infinity?(mid-a)/(b-a):0;
  if(sd>0&&f>.55&&k<as.length-1)return k+Math.min(.49,(f-.55)/.45*.49);   // leaning forward, short of the hand-over
  if(sd<0&&f<.3&&k>0)return k-Math.min(.49,(.3-f)/.3*.49);
  return k;
 };
 const frame=()=>{
  const now=performance.now(),dt=Math.min(.032,(now-prev)/1000);prev=now;
  const t=target();sP=sP===null||RM?t:sP+(t-sP)*(1-Math.exp(-dt*(drag?28:12)));P=sP;
  const own=Math.round(P),lean=P-own,n=own+Math.sign(lean),e=Math.min(1,Math.abs(lean)/.49),ee=e*e*(3-2*e);
  dots.forEach((d,i)=>{
   const gap=i===own&&n!==own&&n>=0&&n<as.length?Math.abs(cy(n)-cy(own)):0;
   let L=D,W=D,O=0,G=0,p=LOSE;
   if(i===own){p=GAIN;G=1;W=PW;L=PL+ee*gap*.75;O=Math.sign(lean)*ee*gap*.375;W=Math.max(4,PW*Math.sqrt(PL/L))}   // stretches toward the next dot, thinning
   else if(i===n){L=D+ee*5;W=D-ee;G=ee*.45;O=-Math.sign(lean)*ee*2}                                                // the next dot leans in
   const s=st[i];
   if(!init||RM){s.L.x=L;s.W.x=W;s.O.x=O;s.G.x=G;s.L.v=s.W.v=s.O.v=s.G.v=0}
   else for(let j=0;j<4;j++){sp(s.L,L,p,dt/4);sp(s.W,W,p,dt/4);sp(s.O,O,p,dt/4);sp(s.G,G,COL,dt/4)}
   const g=Math.max(0,Math.min(1,s.G.x));
   d.style.width=Math.max(2,s.W.x).toFixed(2)+'px';d.style.height=Math.max(2,s.L.x).toFixed(2)+'px';
   d.style.transform=`translate3d(0,${s.O.x.toFixed(2)}px,0)`;
   d.style.background=`color-mix(in srgb,var(--acacia) ${(g*100).toFixed(1)}%,currentColor)`;
   d.style.opacity=(.35+g*.65).toFixed(3);
   // the water-drop head: as the pill leans, its leading end swells into a round head, then shrinks back as it lands
   const q=i===own&&!RM?ee:0;   // a teardrop, not a knob: the leading end swells and rounds, the trailing end tapers
   const lead=(50-q*22).toFixed(1)+'%',tail=(50+q*22).toFixed(1)+'%';
   d.style.borderRadius=lean>0?`50% 50% 50% 50% / ${tail} ${tail} ${lead} ${lead}`:lean<0?`50% 50% 50% 50% / ${lead} ${lead} ${tail} ${tail}`:'999px';
   if(q)d.style.width=(Math.max(2,s.W.x)+q*2).toFixed(2)+'px';
  });
  init=true;requestAnimationFrame(frame);
 };requestAnimationFrame(frame);
 // drag: a press that moves more than 4px becomes a drag; the power follows the pointer; release scrolls to that chapter
 let press=null;const ly=e=>e.clientY-rail.getBoundingClientRect().top;
 rail.addEventListener('pointerdown',e=>{if(e.button)return;press={y:ly(e),id:e.pointerId}});
 rail.addEventListener('pointermove',e=>{if(!press)return;const y=ly(e);if(!drag&&Math.abs(y-press.y)>4){drag={y};rail.setPointerCapture(press.id);rail.classList.add('drag')}if(drag)drag.y=y});
 const end=()=>{if(drag){const i=Math.round(target());drag=null;rail.classList.remove('drag');const t=document.querySelector(as[i].getAttribute('href'));if(t)t.scrollIntoView({behavior:RM?'auto':'smooth'});
   rail.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation()},{capture:true,once:true})}press=null};
 rail.addEventListener('pointerup',end);rail.addEventListener('pointercancel',end);
}

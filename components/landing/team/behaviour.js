/* team marquee: one row drifting left forever; each photo grows as it nears the centre and shrinks on the way out.
   Every change of speed starts from the current speed, so the motion never jumps:
   - start: a small wind-up to the right, then a slow, heavy build to cruise (smooth curves, about 1.7s);
   - hover: the row glides to rest and stays there (it never runs backwards), so a person can be picked;
   - pointer in the right-hand fifth: the row hurries on instead, faster nearer the edge (up to 5x).
   Phones get a still grid instead (see the CSS).
   Squash and stretch: photos stretch along the acceleration (at most 3%, area kept) and settle once speed is steady.
   Positions are measured once (and on resize), never read during a frame. */
function tmTrack(run){
  var ul=run&&run.querySelector('.tm');
  if(!ul) return;
  if(matchMedia('(max-width:760px)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // if the main track fits across the page, hold them still and centred; the marquee only plays when they overflow
  var one=[].slice.call(ul.children).filter(function(li){return !li.hasAttribute('aria-hidden')}),
      wOne=one.reduce(function(w,li){var cs=getComputedStyle(li);return w+li.offsetWidth+parseFloat(cs.marginRight)},0);
  if(wOne<=run.clientWidth){run.classList.add('is-still');return}
  var CRUISE=-44, WIND=14, items=[].slice.call(ul.children).filter(function(li){return !li.classList.contains('tm__more')}), imgs=items.map(function(li){return li.querySelector('.tm__p')});
  var cx=[], half=0, W=0, slot=1, ks=items.map(function(){return 1});
  function measure(){ cx=items.map(function(li){return li.offsetLeft+li.offsetWidth/2}); half=ul.scrollWidth/2; W=run.clientWidth; slot=(cx[1]-cx[0])||1 }
  function sm(u){ u=u<0?0:u>1?1:u; return u*u*u*(u*(u*6-15)+10) } // smootherstep: starts and ends with no jolt
  var x=0, v=0, vPrev=0, s=0, sOut=0, last=0, raf=0, onScreen=false;
  var mode='start', t0=0, v0=0, T=1, boostV=CRUISE;
  function begin(m,now){ mode=m; t0=now; v0=v }
  function frame(now){
    raf=0; if(!onScreen) return;
    if(!half) measure();
    var dt=Math.min(.05,last?(now-last)/1000:0); last=now;
    var e=(now-t0)/1000;
    if(mode==='start'){        // fade out whatever speed it had, push back a little, then build up slowly
      var wind=e<.5?Math.pow(Math.sin(Math.PI*e/.5),2):0;
      v=v0*(1-sm(e/.5))+WIND*wind+CRUISE*sm((e-.15)/1.55);
      if(e>=1.7){ mode='run'; v=CRUISE }
    } else if(mode==='run') v=CRUISE;
    else if(mode==='stop'){    // glide to rest: speed eases away to nothing, always forwards
      v=v0*(1-sm(e/T)); if(e>=T){ v=0; mode='held' }
    } else if(mode==='boost') v+=(boostV-v)*(1-Math.exp(-dt*3));
    else v=0;
    x+=v*dt; if(half){ while(x<=-half) x+=half; while(x>0) x-=half }
    var a=dt?(v-vPrev)/dt:0; vPrev=v;
    s+=(Math.min(.03,Math.abs(a)/1800)-s)*(1-Math.exp(-dt*12));
    ul.style.transform='translate3d('+x.toFixed(2)+'px,0,0)';
    if(Math.abs(s-sOut)>.0005||(s<.0005&&sOut)){ sOut=s<.0005?0:s; ul.style.setProperty('--tm-sx',(1+sOut).toFixed(4)); ul.style.setProperty('--tm-sy',(1/(1+sOut)).toFixed(4)) }
    var mid=W/2-x, R=slot*1.5;
    for(var i=0;i<items.length;i++){
      var d=Math.abs(cx[i]-mid), k=d<R?1+.3*(1+Math.cos(Math.PI*d/R))/2:1;
      if(Math.abs(k-ks[i])>.002||(k===1&&ks[i]!==1)){ ks[i]=k; items[i].style.setProperty('--k',k.toFixed(3)) }
    }
    raf=requestAnimationFrame(frame);
  }
  function go(){ if(!raf){ last=0; raf=requestAnimationFrame(frame) } }
  addEventListener('resize',function(){ half=0 });
  new IntersectionObserver(function(es){
    onScreen=es[0].isIntersecting;
    if(onScreen){ if(mode!=='held'&&mode!=='stop'){ v=0; begin('start',performance.now()) } go() }
  },{threshold:.2}).observe(run);
  function hold(){ if(mode!=='held'&&mode!=='stop'){ begin('stop',performance.now()); T=.9+Math.abs(v)/300 } }
  function release(){ if(mode!=='start'&&mode!=='run') begin('start',performance.now()) }
  function aim(ev){
    var r=run.getBoundingClientRect(), f=(ev.clientX-r.left)/r.width, fast=f>.8;
    run.classList.toggle('is-boost',fast); // the speed zone: no hover effects on the people passing under the pointer
    if(fast){ boostV=CRUISE*(1+4*Math.min(1,(f-.8)/.17)); if(mode!=='boost') begin('boost',performance.now()) } else hold();
  }
  run.addEventListener('pointerenter',aim); run.addEventListener('pointermove',aim);
  run.addEventListener('pointerleave',function(){ run.classList.remove('is-boost'); release() });
  run.addEventListener('focusin',hold);
  run.addEventListener('focusout',function(ev){ if(!run.contains(ev.relatedTarget)) release() });
}
/* two tracks: the main team, and everyone. "Show more" swaps to everyone (which plays as a marquee), "Show less" swaps back.
   Each track sets itself up the first time it is shown, so it can measure whether it fits. */
export function initTeam(){
  var main=document.querySelector('.tm-run--main'),all=document.querySelector('.tm-run--all'),b=document.querySelector('.tm-x__b');
  if(!main) return; tmTrack(main);
  if(!all||!b) return; var ready=false;
  b.addEventListener('click',function(){
    var open=b.getAttribute('aria-expanded')!=='true';
    main.hidden=open; all.hidden=!open; b.setAttribute('aria-expanded',String(open));
    b.querySelector('.tm-x__l').textContent=open?b.dataset.less:b.dataset.more;
    b.querySelector('.tm-x__c').textContent=open?'':b.dataset.count;
    if(open&&!ready){ready=true;tmTrack(all)}
  });
}

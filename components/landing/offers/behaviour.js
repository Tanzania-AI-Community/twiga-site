import { GUIDE } from "./chats";

/* what Twiga offers: the guide's chat engine in a carousel (ported from proto/features). Chats in chats.js. */
export function initOffers(){
  initCarousel();
  initStop();
}

function initCarousel(){
/* ---------- maths, from remotion/shared/visuals.ts and motion.ts ---------- */
function clamp01(x){return x<0?0:x>1?1:x}
function lerp(a,b,t){return a+(b-a)*t}
function easeInOut(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
function bezier(x1,y1,x2,y2){ // cubic-bezier, as Remotion's Easing.bezier
  function A(a,b){return 1-3*b+3*a} function B(a,b){return 3*b-6*a} function C(a){return 3*a}
  function calc(t,a,b){return((A(a,b)*t+B(a,b))*t+C(a))*t} function slope(t,a,b){return 3*A(a,b)*t*t+2*B(a,b)*t+C(a)}
  return function(x){
    if(x<=0) return 0; if(x>=1) return 1;
    var lo=0,hi=1,t=x,i;
    for(i=0;i<8;i++){var s=slope(t,x1,x2); if(Math.abs(s)<1e-6) break; t-=(calc(t,x1,x2)-x)/s}
    if(!(t>=0&&t<=1)||Math.abs(calc(t,x1,x2)-x)>1e-5){t=x; for(i=0;i<40;i++){var v=calc(t,x1,x2); if(Math.abs(v-x)<1e-6) break; if(v<x) lo=t; else hi=t; t=(lo+hi)/2}}
    return calc(t,y1,y2);
  };
}
var CURVE={entrance:bezier(.23,1,.32,1),exit:bezier(.3,0,.8,.15),effects:bezier(.05,.7,.1,1)};
function curveAt(t,at,dur,c){return c(clamp01((t-at)/dur))}
function layoutProgress(t,at,dur){var c=clamp01((t-at)/dur);return 1-Math.pow(1-c,3)}

var sec=document.querySelector('.fx'); if(!sec) return;
var SLIDES=JSON.parse(sec.getAttribute('data-slides')), LBL=JSON.parse(sec.getAttribute('data-l'));
var PHONE=matchMedia('(max-width:760px)').matches; if(PHONE) sec.classList.add('fx--phone'); // larger chat text on phones, set before bubbles are measured
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches, SQUASH=!RM;

/* squash and stretch on arrival: the bubble stretches up to 4% as it rises, squashes 2.5% as it lands, area kept */
function squash(u){
  if(u<=0||u>=.9) return 0;
  return u<.45 ? .04*Math.sin(Math.PI*u/.45) : -.025*Math.sin(Math.PI*(u-.45)/.45);
}
/* motion.ts track(), minus blur */
function track(t,inn,out){
  var pIn=curveAt(t,inn.at,inn.dur,CURVE.entrance), pOut=out?curveAt(t,out.at,out.dur,CURVE.exit):0;
  var aIn=inn.dur*.55, aOut=out?out.dur*.6:0;
  var alphaIn=curveAt(t,inn.at,aIn,CURVE.effects), alphaOut=out?curveAt(t,out.at+(out.dur-aOut),aOut,CURVE.effects):0;
  var y=lerp(inn.from.y,0,pIn)+(out?lerp(0,out.to.y,pOut):0);
  var s=lerp(inn.from.scale,1,pIn)*(out?lerp(1,out.to.scale,pOut):1);
  var k=SQUASH?squash((t-inn.at)/inn.dur):0, sy=s*(1+k), sx=s/(1+k);
  return {o:+(alphaIn*(1-alphaOut)).toFixed(4), tf:'translateY('+y.toFixed(2)+'px) scale('+sx.toFixed(4)+','+sy.toFixed(4)+')'};
}

/* ---------- rich text, as remotion/shared/richText.tsx ---------- */
var BOUND=' \t\n.,;:!?()"\'[]{}<>/\\-';
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function inline(s){
  var TAG={'*':'b','_':'i','~':'s'}, out='', i=0;
  while(i<s.length){
    var c=s[i], done=false;
    if(TAG[c]&&(i===0||BOUND.indexOf(s[i-1])>=0)&&s[i+1]&&!/\s/.test(s[i+1])&&s[i+1]!==c){
      for(var j=i+1;j<s.length;j++){
        if(s[j]==='\n') break;
        if(s[j]===c&&s[j-1]!==c&&s[j+1]!==c&&!/\s/.test(s[j-1])&&(j+1>=s.length||BOUND.indexOf(s[j+1])>=0)){
          if(j>i+1){out+='<'+TAG[c]+'>'+esc(s.slice(i+1,j))+'</'+TAG[c]+'>'; i=j+1; done=true}
          break;
        }
      }
    }
    if(!done){out+=esc(c); i++}
  }
  return out;
}
function rich(text){
  var lines=text.split('\n');
  if(!lines.some(function(l){return /^> /.test(l)})) return inline(text);
  var out='', q=[];
  function flush(){if(q.length){out+='<span class="qt">'+q.join('')+'</span>';q=[]}}
  lines.forEach(function(l){
    if(/^> ?/.test(l)){var b=l.replace(/^> ?/,''); q.push('<span class="bl">'+(b?inline(b):'&nbsp;')+'</span>')}
    else{flush(); out+='<span class="bl">'+(l?inline(l):'&nbsp;')+'</span>'}
  });
  flush(); return out;
}
function hash(n){var x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)}
function docCard(c){
  var rows='', n=c.rows||5, prose=c.layout==='prose';
  for(var i=0;i<n;i++){
    if(c.lines&&c.lines[i]){rows+='<div class="doc__row doc__row--q"><div class="doc__lab"><b>'+esc(c.lines[i][0])+'</b></div><div class="doc__txt"><p>'+esc(c.lines[i][1])+'</p></div></div>';continue}
    var la=50+Math.round(hash(i*3+1)*24), a=78+Math.round(hash(i*3+2)*16), b=46+Math.round(hash(i*3+3)*26);
    rows+='<div class="doc__row">'+(prose?'':'<div class="doc__lab"><i style="width:'+la+'%"></i></div>')+'<div class="doc__txt"><i style="width:'+a+'%"></i><i style="width:'+b+'%"></i></div></div>';
  }
  return '<div class="doc'+(prose?' doc--prose':'')+'"><div class="doc__h"><div><div class="doc__t">'+esc(c.title)+'</div><div class="doc__s">'+esc(c.subtitle)+'</div></div>'+(c.badge?'<div class="doc__b">'+esc(c.badge)+'</div>':'')+'</div><div class="doc__body">'+rows+'</div></div>';
}
function bubbleHTML(m){
  var side=' bb--'+m.side;
  if(m.kind==='card') return '<div class="bb bb--card'+side+'">'+docCard(m.card)+'</div>';
  var long=m.fontSize==='21px'?' bb--long':'';
  return '<div class="bb'+side+long+'">'+rich(m.text)+'</div>';
}
function tsHTML(m){return m.time?'<div class="ts">'+m.time+'</div>':''}

/* ---------- one scene: ChatScene.tsx ---------- */
var ENTER_DUR=.5, VISIBLE=2, ROW_GAP=30, CENTER_Y=540, MAX_H=900;
function Scene(slide){
  var msgs=GUIDE.chats[slide.slug], n=msgs.length, sched=[], cur=GUIDE.schedule.DEFAULT_INTRO;
  msgs.forEach(function(m){var ts=cur, bs=ts+m.typingDur; cur=bs+m.dwell; sched.push({ts:ts,bs:bs})});
  this.dur=sched[n-1].bs+msgs[n-1].dwell+GUIDE.schedule.DEFAULT_TAIL;
  this.poster=sched[slide.poster].bs+1;
  this.msgs=msgs; this.sched=sched;
  var el=document.createElement('div'); el.className='sc';
  var dots='<div class="dots"><span></span><span></span><span></span></div>';
  var h='<div class="sc__fit"><div class="sc__cam"><div class="sc__rig"><div class="sc__col">';
  msgs.forEach(function(m){
    h+='<div class="sc__r sc__r--'+m.side+' sc__ty"><div class="bb bb--type bb--'+m.side+'">'+dots+'</div></div>';
    h+='<div class="sc__r sc__r--'+m.side+' sc__msg">'+bubbleHTML(m)+tsHTML(m)+'</div>';
  });
  h+='</div></div></div></div><div class="sc__ov"></div><div class="sc__m">';
  msgs.forEach(function(m){h+='<div class="sc__r--'+m.side+'">'+bubbleHTML(m)+tsHTML(m)+'</div>'});
  h+='<div class="sc__r--left"><div class="bb bb--type bb--left">'+dots+'</div></div></div>';
  el.innerHTML=h;
  this.el=el;
  this.cam=el.querySelector('.sc__cam'); this.rig=el.querySelector('.sc__rig'); this.col=el.querySelector('.sc__col'); this.ov=el.querySelector('.sc__ov');
  var ty=el.querySelectorAll('.sc__ty'), ms=el.querySelectorAll('.sc__msg');
  this.rows=msgs.map(function(m,i){
    return {ty:ty[i], pill:ty[i].firstChild, dots:[].slice.call(ty[i].querySelectorAll('.dots span')),
            row:ms[i], bub:ms[i].firstChild, ts:ms[i].querySelector('.ts')};
  });
  this.heights=null; this.typingH=70; this.t=0; this.leave=null;
}
Scene.prototype.measure=function(){
  var m=this.el.querySelector('.sc__m').children, hs=[];
  for(var i=0;i<this.msgs.length;i++) hs.push(m[i].offsetHeight||80);
  this.heights=hs; this.typingH=m[this.msgs.length].firstChild.offsetHeight||70;
};
Scene.prototype.render=function(t,ov){
  var msgs=this.msgs, sched=this.sched, n=msgs.length, H=this.heights||msgs.map(function(){return 90});
  var meta=msgs.map(function(m,i){
    var s=sched[i], tAppear=clamp01((t-s.ts)/.22), tCollapse=clamp01((t-s.bs)/.3);
    var exitAt=i+VISIBLE<n?sched[i+VISIBLE].bs:null;
    return {tAppear:tAppear, reveal:tAppear*(1-tCollapse), enterL:layoutProgress(t,s.bs,ENTER_DUR),
            exitL:exitAt===null?0:layoutProgress(t,exitAt,ENTER_DUR), exitAt:exitAt};
  });
  var colH=0;
  for(var i=0;i<n;i++){
    var M=meta[i], R=this.rows[i], m=msgs[i], s=sched[i], depth=0;
    for(var j=i+1;j<n;j++) depth+=meta[j].enterL;
    var restZ=-depth*30, entryZ=(1-M.enterL)*52;
    var tyH=(this.typingH+ROW_GAP)*M.reveal, rowH=(H[i]+ROW_GAP)*M.enterL*(1-M.exitL);
    colH+=rowH+tyH;
    // typing pill. Anticipation: in its last 0.18s it squashes a little, then gives way to the bubble
    R.ty.style.height=tyH.toFixed(2)+'px';
    R.ty.style.transform='translateZ('+restZ.toFixed(1)+'px)';
    var a=clamp01((t-(s.bs-.18))/.18), k=SQUASH&&t<s.bs?-.06*Math.sin(Math.PI*a):0, ps=.86+.14*M.tAppear;
    R.pill.style.opacity=M.reveal.toFixed(3);
    R.pill.style.transform='translateY('+((1-M.tAppear)*14).toFixed(2)+'px) scale('+(ps/(1+k)).toFixed(4)+','+(ps*(1+k)).toFixed(4)+')';
    R.pill.style.transformOrigin=m.side==='right'?'bottom right':'bottom left';
    if(M.reveal>0) for(var d=0;d<3;d++) R.dots[d].style.transform='translateY('+(-10*Math.max(0,Math.sin(t*6.5-d*.9))).toFixed(2)+'px)';
    // the message
    R.row.style.height=rowH.toFixed(2)+'px';
    R.row.style.transform='translateZ('+(restZ+entryZ).toFixed(1)+'px)';
    var mo=track(t,{at:s.bs,dur:ENTER_DUR,from:{y:26,scale:.9}},M.exitAt===null?null:{at:M.exitAt,dur:ENTER_DUR,to:{y:-52,scale:.9}});
    R.bub.style.opacity=mo.o; R.bub.style.transform=mo.tf;
    R.bub.style.transformOrigin=m.side==='right'?'bottom right':'bottom left';
    if(R.ts) R.ts.style.opacity=mo.o;
  }
  var lim=this.maxH||MAX_H, cs=Math.max(.4,Math.min(1,lim/Math.max(colH,1))), scrollY=colH/2-CENTER_Y;
  if(PHONE&&colH>lim){cs=1; scrollY=colH-CENTER_Y-lim/2} // phones: text keeps one size; the newest message stays whole and the older one leaves at the top
  this.col.style.transform='translateY('+(-scrollY).toFixed(2)+'px) scale('+cs.toFixed(4)+')';
  // the camera: one curve over the whole chat, plus the guide's slow sway
  var pe=easeInOut(clamp01(t/this.dur)), zoom=1+.12*pe;
  var rotY=lerp(11,3.5,pe)+Math.sin(t*.5)*.6, rotX=lerp(6.5,2.4,pe);
  var panX=lerp(-22,16,pe)+Math.sin(t*.4)*5, panY=lerp(10,-16,pe);
  this.cam.style.transform='translate('+panX.toFixed(2)+'px,'+panY.toFixed(2)+'px) scale('+zoom.toFixed(4)+')';
  this.rig.style.transform='rotateY('+rotY.toFixed(2)+'deg) rotateX('+rotX.toFixed(2)+'deg)';
  if(ov===undefined) ov=1-Math.min(clamp01(t/.5),clamp01((this.dur-t)/.7)); // the guide's fade at each end
  this.ov.style.opacity=ov.toFixed(3);
};

/* ---------- the carousel ---------- */
var car=sec.querySelector('.fx__car'), head=sec.querySelector('.fx__t'),
    bar=sec.querySelector('.fx__bar'), cap=sec.querySelector('.fx__cap'), prog=sec.querySelector('.fx__prog');
var N=SLIDES.length, scenes=[], slides=[], cur=0, P=0, vel=0, tween=null, G={}, K=0, Kt=0;
var state='rest', stateT=0, visible=false, last=0, paused=false, drag=null;
var PLAY='<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11l9.5-5.5z"/></svg>', PAUSE='<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="2.5" y="1.5" width="3.2" height="11" rx="1"/><rect x="8.3" y="1.5" width="3.2" height="11" rx="1"/></svg>';
function clock(t){t=Math.max(0,Math.floor(t)); return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}

/* ---------- seek bar: one segment per message, as the guide's player ---------- */
function seekBar(sc,title){
  var el=document.createElement('div'); el.className='sk';
  var segs='', starts=sc.sched.map(function(x,i){return i?x.ts:0});
  starts.forEach(function(a,i){var b=i+1<starts.length?starts[i+1]:sc.dur; segs+='<i style="flex:'+(b-a).toFixed(2)+' 0 0"><b></b></i>'});
  el.innerHTML='<button class="sk__pp" type="button" aria-label="'+LBL.pause+'">'+PAUSE+'</button><div class="sk__tr" role="slider" tabindex="0" aria-label="'+LBL.seek+': '+title+'" aria-valuemin="0" aria-valuemax="'+Math.round(sc.dur)+'">'+segs+'</div><span class="sk__tm">0:00 <span>/ '+clock(sc.dur)+'</span></span>';
  sc.sk={el:el,pp:el.firstChild,tr:el.children[1],fills:[].slice.call(el.querySelectorAll('.sk__tr b')),tm:el.lastChild,starts:starts};
  return el;
}
function skShow(sc,t){
  var k=sc.sk; if(!k) return;
  k.fills.forEach(function(f,i){var a=k.starts[i], b=i+1<k.starts.length?k.starts[i+1]:sc.dur; f.style.transform='scaleX('+clamp01((t-a)/(b-a)).toFixed(4)+')'});
  k.tm.firstChild.nodeValue=clock(t)+' ';
  k.tr.setAttribute('aria-valuenow',Math.round(t)); k.tr.setAttribute('aria-valuetext',clock(t)+' of '+clock(sc.dur));
}
function setPaused(v){paused=v; var k=scenes[cur].sk; k.pp.innerHTML=v?PLAY:PAUSE; k.pp.setAttribute('aria-label',v?LBL.play:LBL.pause)}
function seek(t){ // jump the chat in focus to t; it plays on from there (or stays paused)
  var sc=scenes[cur]; sc.leave=null;
  sc.t=Math.max(0,Math.min(sc.dur-.05,t));
  if(state!=='play') setState('play');
  sc.render(sc.t); skShow(sc,sc.t); bars(clamp01(sc.t/sc.dur));
}
function seekAt(sc,x){var r=sc.sk.tr.getBoundingClientRect(); return clamp01((x-r.left)/r.width)*sc.dur}

/* The move, as one continuous gesture (squash-stretch, anticipation and follow-through skills):
   a smootherstep travel, plus a small pull back at the start and a small pass beyond the mark at the end, each a sin^4 pulse.
   Every piece has zero speed and zero acceleration at its edges, so the sum never jerks: no stops between phases,
   only two smooth reversals (the wind-up and the settle). Pull back 2.9%, overshoot 2.7%, peak speed 2.5x the average. */
function smoother(s){return s<=0?0:s>=1?1:s*s*s*(s*(6*s-15)+10)}
function pulse(u,a,b){return u<=a||u>=b?0:Math.pow(Math.sin(Math.PI*(u-a)/(b-a)),4)}
function travel(u){return u<=0?0:u>=1?1:smoother((u-.1)/.76)-.04*pulse(u,0,.4)+.03*pulse(u,.6,1)}
/* the stretch follows the same gesture: one smooth stretch along the travel, then a light squash as it settles */
function stretchAt(u){return .018*Math.pow(Math.sin(Math.PI*Math.max(0,Math.min(1,(u-.1)/.76))),2)-.008*pulse(u,.8,1)}
function wrapD(d){d=((d%N)+N)%N; return d>N/2?d-N:d}

function geometry(){
  var vw=car.clientWidth, phone=vw<760, pad=parseFloat(getComputedStyle(head).paddingLeft);
  var ratio=phone?.66:16/9, rest=phone?.66:4/3; // phones: a tall frame, so long replies keep a readable size
  var room=innerHeight-head.offsetHeight-bar.offsetHeight-prog.parentNode.offsetHeight-parseFloat(getComputedStyle(prog.parentNode).marginTop)-parseFloat(getComputedStyle(head).marginBottom)-24-2*40;
  var H=Math.max(260,Math.min(room,(phone?vw-2*pad:Math.min(1040,vw*.62))/ratio)), h=H*(phone?.88:.74);
  G={vw:vw,phone:phone,H:H,A:H*ratio,h:h,w:h*rest,gap:24};
  car.style.height=H+'px';
}
function place(){
  var k=SQUASH?K:0, sx=1+k, sy=1/(1+k); // stretch along the travel, area kept
  slides.forEach(function(s,i){
    // focus follows a cosine of the distance, smooth through the centre and at each neighbour.
    // Places use the matching sum, so two neighbours' half widths always add up and slides never overlap or part.
    var d=wrapD(i-P), cd=Math.max(-1,Math.min(1,d)), a=(1+Math.cos(Math.PI*cd))/2;
    var w=G.w+(G.A-G.w)*a, h=G.h+(G.H-G.h)*a;
    var F=(d<0?-1:1)*(1-a)/2, X=d*(G.w+G.gap)+F*(G.A-G.w), left=G.vw/2+X-w/2;
    var off=left>G.vw+40||left+w<-40;
    s.style.visibility=off?'hidden':'visible';
    if(off) return;
    s.style.width=w.toFixed(2)+'px'; s.style.height=h.toFixed(2)+'px';
    s.style.transform='translate3d('+left.toFixed(2)+'px,'+((G.H-h)/2).toFixed(2)+'px,0) scale('+sx.toFixed(4)+','+sy.toFixed(4)+')';
    var f=G.phone?w/860:Math.max(w/1920,h/1080);
    scenes[i].el.style.transform='translate(-50%,-50%) scale('+f.toFixed(5)+')';
    if(G.phone) scenes[i].maxH=Math.min(1500,G.H/(G.A/860)-140); // the column never grows past what the phone frame shows
    scenes[i].el.style.opacity=(.5+.5*a).toFixed(3);
  });
}

function caption(){
  var c=SLIDES[cur]; cap.classList.add('is-swap');
  setTimeout(function(){cap.querySelector('.fx__ct').textContent=c.title; cap.classList.remove('is-swap')},RM?0:300);
}
function bars(fill){[].forEach.call(prog.children,function(p,i){p.firstChild.style.transform='scaleX('+(i<cur?1:i===cur?fill:0)+')'})}

/* the slide in focus moves through:
   travel  : the row moves (no chat yet)
   wait    : a short beat once it lands
   cover   : its poster fades under the panel colour (0.4s); the chat then starts at t=0, under the guide's own fade in
   play    : the guide's timeline runs
   uncover : at the end the poster comes back up (0.4s), holds 1s, then the row moves on */
function setState(s){state=s; stateT=0}
function go(i){
  var sc=scenes[cur];
  var ov=parseFloat(sc.ov.style.opacity)||0;
  // the chat being left keeps the frame it was on (no blink while it moves); any panel cover lifts gently
  if(state==='play'||ov>0) sc.leave={t:0,from:ov,frozen:state==='play'?sc.t:sc.poster};
  cur=((i%N)+N)%N;
  if(paused) setPaused(false);
  slides.forEach(function(s,k){s.classList.toggle('is-on',k===cur); s.setAttribute('aria-current',k===cur?'true':'false')});
  var d=wrapD(cur-P);
  caption(); bars(0);
  if(RM){P=cur; place(); setState('rest'); return}
  // a new move while one is running carries its speed and skips the pull back, so a quick second click never stops dead
  tween=tween?{from:P,to:P+d,t:0,dur:1.1+.3*(Math.abs(d)-1),v0:vel}:{from:P,to:P+d,t:0,dur:1.4+.3*(Math.abs(d)-1)};
  setState('travel');
}

function frame(now){
  var dt=Math.min(.05,(now-(last||now))/1000); last=now;
  var moved=!!tween;
  if(tween){
    tween.t+=dt; var x=clamp01(tween.t/tween.dur), prev=P;
    if(tween.v0===undefined){P=tween.from+(tween.to-tween.from)*travel(x); Kt=stretchAt(x)}
    else{ // a second click mid-move: cubic Hermite from the current speed to rest at the target, no new wind-up
      var x2=x*x, x3=x2*x, m0=tween.v0*tween.dur;
      P=tween.from*(2*x3-3*x2+1)+m0*(x3-2*x2+x)+tween.to*(-2*x3+3*x2);
      Kt=.018*Math.sin(Math.PI*x);
    }
    vel=dt>0?(P-prev)/dt:0;
    if(x>=1){P=((Math.round(tween.to)%N)+N)%N; tween=null; vel=0; Kt=0}
  }
  if(moved||Math.abs(K)>1e-4){
    K+=(Kt-K)*(1-Math.exp(-dt*14)); // the stretch eases toward its target, so a retarget never pops it
    if(!tween&&Math.abs(K)<=1e-4) K=0;
    place();
  }
  scenes.forEach(function(sc){
    if(!sc.leave) return; var L=sc.leave; L.t+=dt;
    var e=clamp01(L.t/.5); e=e*e*(3-2*e);
    sc.render(L.frozen,L.from*(1-e)); if(e>=1) sc.leave=null;
  });
  var sc=scenes[cur];
  if(visible&&!RM){
    stateT+=dt;
    if(state==='rest') setState('cover');
    else if(state==='travel'&&!tween) setState('wait');
    else if(state==='wait'&&stateT>.25&&!sc.leave) setState('cover');
    if(state==='cover'){sc.render(sc.poster,clamp01(stateT/.4)); if(stateT>=.4){sc.t=0; setState('play')}}
    else if(state==='play'){
      if(!paused&&!drag){sc.t+=dt; sc.render(sc.t)} bars(clamp01(sc.t/sc.dur));
      if(sc.t>=sc.dur){sc.render(sc.poster,1); setState('uncover')}
    }
    else if(state==='uncover'){
      sc.render(sc.poster,1-clamp01(stateT/.4));
      if(stateT>=1.4) go(cur+1);
    }
  }
  skShow(sc,state==='play'?sc.t:state==='uncover'?sc.dur:0);
  requestAnimationFrame(frame);
}

function build(){
  SLIDES.forEach(function(c,i){
    var s=document.createElement('div'); s.className='fx__s'; s.tabIndex=0; s.setAttribute('role','button'); s.setAttribute('aria-label',c.title);
    var sc=new Scene(c); s.appendChild(sc.el); s.appendChild(seekBar(sc,c.title));
    var hd=document.createElement('div'); hd.className='hd'; hd.innerHTML='<span class="hd__mk" aria-hidden="true"><svg viewBox="0 0 1080 1080"><use href="#twiga-mark"/></svg></span><span class="hd__t">'+c.name+'</span>'; s.appendChild(hd);
    var k=sc.sk;
    k.el.addEventListener('click',function(e){e.stopPropagation()});
    k.pp.addEventListener('click',function(){if(i===cur) setPaused(!paused)});
    k.tr.addEventListener('pointerdown',function(e){
      if(i!==cur) return; e.preventDefault(); try{k.tr.setPointerCapture(e.pointerId)}catch(_){} drag=e.pointerId; k.el.classList.add('is-drag'); seek(seekAt(sc,e.clientX));
    });
    k.tr.addEventListener('pointermove',function(e){if(drag===e.pointerId) seek(seekAt(sc,e.clientX))});
    function up(e){if(drag===e.pointerId){drag=null; k.el.classList.remove('is-drag')}}
    k.tr.addEventListener('pointerup',up); k.tr.addEventListener('pointercancel',up);
    k.tr.addEventListener('keydown',function(e){
      if(i!==cur) return;
      var step={ArrowLeft:-2,ArrowRight:2,Home:-1e9,End:1e9}[e.key]; if(step===undefined) return;
      e.preventDefault(); e.stopPropagation(); seek((state==='play'?sc.t:0)+step);
    });
    s.addEventListener('click',function(){if(i!==cur) go(i)});
    s.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&i!==cur){e.preventDefault();go(i)}});
    car.appendChild(s); slides.push(s); scenes.push(sc);
    var p=document.createElement('i'); p.appendChild(document.createElement('b')); p.addEventListener('click',function(){if(i!==cur) go(i)}); prog.appendChild(p);
  });
}

build();
slides[0].classList.add('is-on');

var fonts=document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve();
fonts.then(function(){
  scenes.forEach(function(sc){sc.measure(); sc.render(sc.poster,0)});
  geometry(); place(); caption();
  if(G.phone){ // one text size for every chat: the largest at which the tallest message still fits the frame
    var lim=scenes[0].maxH, k=1;
    for(var pass=0;pass<4;pass++){
      var tall=Math.max.apply(null,scenes.map(function(sc){return Math.max.apply(null,sc.heights)+30}));
      if(tall<=lim) break;
      k*=Math.max(.6,lim/tall); sec.style.setProperty('--fxk',k.toFixed(3));
      scenes.forEach(function(sc){sc.measure()});
    }
    scenes.forEach(function(sc){sc.render(sc.poster,0)});
  }
  [].forEach.call(sec.querySelectorAll('.fx__btn--prev'),function(b){b.addEventListener('click',function(){go(cur-1)})});
  [].forEach.call(sec.querySelectorAll('.fx__btn--next'),function(b){b.addEventListener('click',function(){go(cur+1)})});
  addEventListener('resize',function(){geometry(); place()});
  // swipe, for phones where the arrows are hidden
  var sx0=null, sy0=0;
  car.addEventListener('touchstart',function(e){if(e.target.closest('.sk')){sx0=null;return} sx0=e.touches[0].clientX; sy0=e.touches[0].clientY},{passive:true});
  car.addEventListener('touchend',function(e){
    if(sx0===null) return; var dx=e.changedTouches[0].clientX-sx0, dy=e.changedTouches[0].clientY-sy0; sx0=null;
    if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)) go(cur+(dx<0?1:-1));
  },{passive:true});
  new IntersectionObserver(function(es){visible=es[0].isIntersecting},{threshold:.5}).observe(car);
  requestAnimationFrame(frame);
});
}

/* how Twiga helps you teach: the stop. Asked for explicitly, so the section cannot be skipped:
   on wider screens, a scroll by the reader (wheel, trackpad or keys) that crosses the section's top is caught there.
   The page settles onto the section (follow-through: a short ease that passes the mark by a few px and comes back),
   then holds while that gesture's momentum runs out. The next gesture scrolls on as normal. Links and buttons that scroll are never caught. */
function initStop(){
  var sec=document.querySelector('.fx'); if(!sec) return;
  var html=document.documentElement, wide=matchMedia('(min-width:861px)'), rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // arrival: a cue as it nears, the full arrival once a third is in view (once per visit)
  if('IntersectionObserver' in window) new IntersectionObserver(function(es,o){
    var e=es[0]; if(!e.isIntersecting) return;
    sec.classList.add('fx--near');
    if(e.intersectionRatio>=.3){sec.classList.add('fx--in'); o.disconnect()}
  },{threshold:[0,.05,.3]}).observe(sec);
  else sec.classList.add('fx--in');

  var lastInput=-1e9, lastWheel=-1e9, locked=false, lockAt=0, anim=null, prevY=scrollY;
  var KEYS={' ':1,PageDown:1,PageUp:1,ArrowDown:1,ArrowUp:1,Home:1,End:1};
  function now(){return performance.now()}
  function top(){return Math.round(sec.getBoundingClientRect().top+scrollY)}
  function settle(x){var c=.5,c3=c+1;return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2)} // ease out, passes the mark a little, comes back
  addEventListener('wheel',function(e){lastInput=lastWheel=now(); if(locked) e.preventDefault()},{passive:false});
  addEventListener('touchmove',function(e){lastInput=lastWheel=now(); if(locked) e.preventDefault()},{passive:false});
  addEventListener('keydown',function(e){
    if(!KEYS[e.key]||/input|textarea|select/i.test(e.target.tagName)) return;
    lastInput=lastWheel=now(); if(locked) e.preventDefault();
  });
  function release(){locked=false; html.style.scrollSnapType=''; prevY=scrollY}
  function catchAt(from,to){
    locked=true; lockAt=now(); html.style.scrollSnapType='none'; sec.classList.add('fx--near','fx--in');
    var t0=now(), dur=rm?0:Math.min(900,450+Math.abs(from-to)*.4);
    (function step(){
      var x=dur?Math.min(1,(now()-t0)/dur):1;
      scrollTo(0,Math.round(from+(to-from)*settle(x)));
      if(x<1) return requestAnimationFrame(step);
      // hold until this gesture's momentum has run out (no input for 350ms), at most 2.2s
      (function hold(){ if(now()-lastWheel>350||now()-lockAt>2200){scrollTo(0,to); release()} else requestAnimationFrame(hold) })();
    })();
  }
  addEventListener('scroll',function(){
    var y=scrollY; if(locked){return}
    var t=top();
    if(wide.matches&&now()-lastInput<900&&((prevY<t-2&&y>=t-2)||(prevY>t+2&&y<=t+2))){catchAt(y,t); return}
    prevY=y;
  },{passive:true});
}

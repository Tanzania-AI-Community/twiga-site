import { gsap } from "gsap";
import { $, $$, EASE } from "../shared/dom";

/* ---------- hero: one unit.
   The video is clipped by one outline: the frame, its rounded corners and the notch cut into its bottom right
   corner. Nothing is painted over the video, so the notch and the frame cannot drift apart.
   Every moving part is a number in S; render() is the only thing that touches the page.
   Two drivers write S: the load timeline (plays once) and the scroll position (scrubbed, both ways). ---------- */
export function initHero(){
    var sec=$('.hero'), stage=$('.hero__stage'), vid=$('.hero__video'), clip=$('video',vid), head=$('.hero__head'),
        bel=$('.hero__belief'), lines=$$('.hero__t .ln>span'), cta=$('.hero__cta');
    if(!sec||!stage||!vid) return;
    var watch=cta&&$('.hero__watch',cta), wa=cta&&$$('.btn',cta)[1], line=cta&&$('.hero__line path',cta);
    var RAD=10, PAD=14;
    /* load state: br = frame's bottom right corner (1 round, 0 square), grow = notch to watch width,
       watch/waOp = opacities, nr = notch corners (0 square, 1 round), push = WhatsApp in, line = drawn */
    var S={br:1,grow:0,watch:0,nr:0,push:0,wa:0,line:0};
    var G=null, P=0, introDone=false, intro=null;

    function seg(p,a,b){return Math.min(1,Math.max(0,(p-a)/(b-a)))}
    function smooth(t){return t*t*(3-2*t)}
    function f2(n){return Math.round(n*100)/100}

    function measure(){
      var cs=getComputedStyle(stage);
      G={W:stage.clientWidth,H:stage.clientHeight,ft:parseFloat(cs.paddingTop),fs:parseFloat(cs.paddingLeft)};
      if(cta&&watch&&wa){
        var gap=wa.offsetLeft-(watch.offsetLeft+watch.offsetWidth);
        G.full=cta.offsetWidth; G.shift=wa.offsetWidth+gap; G.first=G.full-G.shift; G.nh=cta.offsetHeight;
        /* the S line: down the watch button's left, along its bottom, up the gap, along WhatsApp's top, down its right */
        var o=5, rr=6+o, A=' A'+rr+' '+rr+' 0 0 ';
        var aL=watch.offsetLeft-o, aT=watch.offsetTop-o, aR=watch.offsetLeft+watch.offsetWidth+o, aB=watch.offsetTop+watch.offsetHeight+o;
        var bL=wa.offsetLeft-o, bT=wa.offsetTop-o, bR=wa.offsetLeft+wa.offsetWidth+o, bB=wa.offsetTop+wa.offsetHeight+o, m=(aR+bL)/2;
        line.setAttribute('d','M'+aL+' '+(aT+rr)+' V'+(aB-rr)+A+'0 '+(aL+rr)+' '+aB+' H'+(m-rr)+A+'0 '+m+' '+(aB-rr)+
          ' V'+(bT+rr)+A+'1 '+(m+rr)+' '+bT+' H'+(bR-rr)+A+'1 '+bR+' '+(bT+rr)+' V'+(bB-rr));
        G.len=line.getTotalLength();
        line.style.strokeDasharray=G.len;
      }
    }

    /* the exit, as a pure function of scroll: line retracts, WhatsApp pushes out, watch fades,
       notch closes (keeping its round corners), then the frame corner rounds again */
    function exitState(e){
      return {line:1-seg(e,0,.25),push:1-seg(e,.27,.5),wa:1-seg(e,.27,.35),watch:1-seg(e,.5,.64),
              grow:1-seg(e,.62,.86),nr:1,br:seg(e,.88,1)};
    }

    function outline(k,st){
      var W=G.W,H=G.H,f=G.fs*(1-k),t=G.ft*(1-k),R=RAD*(1-k),x0=f,y0=t,x1=W-f,y1=H-f;
      var nw=G.full?(G.first*st.grow+G.shift*st.push):0, nh=G.nh||0;
      var d='M'+f2(x0+R)+' '+f2(y0)+' H'+f2(x1-R)+' A'+R+' '+R+' 0 0 1 '+f2(x1)+' '+f2(y0+R);
      if(nw>.5){
        var r=Math.min(RAD*st.nr*(1-k),nw/2,nh/2);
        d+=' V'+f2(y1-nh-r)+' A'+f2(r)+' '+f2(r)+' 0 0 1 '+f2(x1-r)+' '+f2(y1-nh)+
           ' H'+f2(x1-nw+r)+' A'+f2(r)+' '+f2(r)+' 0 0 0 '+f2(x1-nw)+' '+f2(y1-nh+r)+
           ' V'+f2(y1-r)+' A'+f2(r)+' '+f2(r)+' 0 0 1 '+f2(x1-nw-r)+' '+f2(y1);
      }else{
        var rb=R*st.br;
        d+=' V'+f2(y1-rb)+' A'+f2(rb)+' '+f2(rb)+' 0 0 1 '+f2(x1-rb)+' '+f2(y1);
      }
      return d+' H'+f2(x0+R)+' A'+R+' '+R+' 0 0 1 '+f2(x0)+' '+f2(y1-R)+' V'+f2(y0+R)+' A'+R+' '+R+' 0 0 1 '+f2(x0+R)+' '+f2(y0)+' Z';
    }

    function render(){
      if(!G) return;
      var p=P, k=smooth(seg(p,.02,.45)), e=seg(p,.01,.3);
      var st=(introDone&&e>0)?exitState(e):S;
      vid.style.clipPath="path('"+outline(k,st)+"')";
      if(cta&&G.full){
        var dx=G.fs*k;
        cta.style.transform='translate('+f2(dx)+'px,'+f2(dx)+'px)';
        watch.style.opacity=st.watch; watch.style.transform='translateX('+f2(G.shift*(1-st.push))+'px)';
        wa.style.opacity=st.wa; wa.style.transform='translateX('+f2(24*(1-st.push))+'px)';
        line.style.strokeDashoffset=f2(G.len*(1-st.line));
        cta.style.pointerEvents=(st.push===1&&st.watch===1)?'auto':'none';
      }
      /* the headline wipes out line by line, last line first, finishing as the last button disappears */
      var hp=seg(p,.01,.01+.64*.29);
      for(var i=0;i<lines.length;i++){
        var j=lines.length-1-i, w=smooth(seg(hp,j*.25,j*.25+.5));
        lines[i].style.clipPath=w>0?'inset(-20% '+f2(100*w)+'% -20% -20%)':'';
      }
      if(clip) clip.style.transform='scale('+(1.12-.12*smooth(seg(p,0,.6))).toFixed(4)+')';
      vid.style.setProperty('--dim',seg(p,.5,.62));
      var b=seg(p,.56,.7); bel.style.opacity=b; bel.style.transform='translateY('+f2(24*(1-b))+'px)';
    }

    /* driver 1: page load */
    gsap.set(lines,{opacity:0});
    function load(){
      measure(); render();
      intro=gsap.timeline({delay:.2,onUpdate:render,onComplete:function(){introDone=true;render()}});
      intro.to(lines,{opacity:1,duration:.7,ease:EASE,stagger:.08});
      if(cta&&G.full){
        intro.to(S,{br:0,duration:.45,ease:'power2.inOut'},'+=.15')
          .to(S,{grow:1,duration:.65,ease:EASE},'+=.1')
          .to(S,{watch:1,duration:.45,ease:'power1.out'})
          .to(S,{nr:1,duration:.55,ease:'power2.inOut'})
          .to(S,{push:1,duration:.75,ease:'power2.inOut'},'+=.15')
          .to(S,{wa:1,duration:.45,ease:'power1.out'},'<.35')
          .to(S,{line:1,duration:1.6,ease:'power1.inOut'},'+=.3');
      }
    }
    (document.fonts&&document.fonts.load?document.fonts.load('600 1em '+getComputedStyle(document.body).fontFamily):Promise.resolve()).then(load,load);

    /* driver 2: scroll. Scrolling before the load sequence ends finishes it first, so the drivers never fight. */
    var pr={p:0};
    gsap.to(pr,{p:1,ease:'none',scrollTrigger:{trigger:sec,start:'top top',end:'bottom bottom',scrub:.8,
      onRefresh:function(){measure();render()}},
      onUpdate:function(){P=pr.p; if(P>.005&&intro&&!introDone) intro.progress(1); render()}});
}

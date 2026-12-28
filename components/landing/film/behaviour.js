import { $, play } from "../shared/dom";

/* film: minimal controls (play, seek, time, speed, sound, full screen); labels come from the page's language */
export function initFilm(){
  var html=document.documentElement, rm=html.classList.contains('rm'), IO='IntersectionObserver' in window;
  var film=$('.film'), fv=$('.film__v'), fb=$('.film__play');
  if(film&&fv&&fb){
    var L=film.dataset, fr=$('.film__frame'), pp=$('.fc__pp'), bar=$('.fc__bar'), fill=$('.fc__fill'), buf=$('.fc__buf'), tc=$('.fc__t'), td=$('.fc__d'), spd=$('.fc__sp'), mu=$('.fc__mute'), fsb=$('.fc__fs');
    var RATES=[1,1.25,1.5,2], ri=0, hideT, drag=false;
    /* one source of truth: wanted = the viewer wants it playing; seen = it is on screen in a visible tab. Only sync() ever plays or pauses */
    var wanted=false, seen=true, ours=false, goLabel=fb.getAttribute('aria-label');
    /* eased sound: pausing lowers the volume first, then pauses (the card then fades in); playing starts silent and raises it while the card fades out */
    var ramp=0, fading=false;
    var vol=function(to,ms,done){var id=++ramp,from=fv.volume,t0=performance.now();ms=rm?0:ms;
      (function step(now){if(id!==ramp)return;var k=ms?Math.min(1,(now-t0)/ms):1,e=1-Math.pow(1-k,3);fv.volume=from+(to-from)*e;
        if(k<1)requestAnimationFrame(step);else if(done)done()})(t0)};
    var sync=function(){var go=wanted&&seen&&!document.hidden;
      if(go&&(fv.paused||fading)){fading=false;if(fv.paused){fv.volume=0;ours=true;play(fv)}vol(1,450)}
      else if(!go&&!fv.paused&&!fading){fading=true;vol(0,300,function(){fading=false;ours=true;fv.pause()})}};
    fv.controls=false;
    var fmt=function(t){t=Math.max(0,t|0);return (t/60|0)+':'+('0'+t%60).slice(-2)};
    var toggle=function(){wanted=fv.paused;sync()};
    var ui=function(){film.classList.add('ui');clearTimeout(hideT);if(!fv.paused&&!drag)hideT=setTimeout(function(){film.classList.remove('ui')},2200)};
    var draw=function(){var d=fv.duration||1;fill.style.width=(fv.currentTime/d*100)+'%';tc.textContent=fmt(fv.currentTime);bar.setAttribute('aria-valuenow',fv.currentTime|0)};
    var seek=function(e){var r=bar.getBoundingClientRect(),k=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width));if(fv.duration){fv.currentTime=k*fv.duration;draw()}};
    fb.addEventListener('click',function(){film.classList.add('is-playing');wanted=true;sync();fr.focus({preventScroll:true})});
    fv.addEventListener('click',toggle); pp.addEventListener('click',toggle);
    fv.addEventListener('play',function(){if(!ours)wanted=true;ours=false;film.classList.add('is-playing');film.classList.remove('is-paused');pp.setAttribute('aria-label',L.lPause);ui()});
    fv.addEventListener('pause',function(){if(!ours&&seen)wanted=false;ours=false;film.classList.add('is-paused');if(!fv.ended)fb.setAttribute('aria-label',L.lResume);pp.setAttribute('aria-label',L.lPlay);ui()});
    fv.addEventListener('loadedmetadata',function(){td.textContent=fmt(fv.duration);bar.setAttribute('aria-valuemax',fv.duration|0)});
    fv.addEventListener('timeupdate',draw);
    fv.addEventListener('progress',function(){var b=fv.buffered;if(b.length&&fv.duration)buf.style.width=(b.end(b.length-1)/fv.duration*100)+'%'});
    fv.addEventListener('ended',function(){wanted=false;film.classList.remove('is-playing');fb.setAttribute('aria-label',goLabel);film.classList.add('ui')});
    bar.addEventListener('pointerdown',function(e){drag=true;bar.classList.add('drag');bar.setPointerCapture(e.pointerId);seek(e);ui()});
    bar.addEventListener('pointermove',function(e){if(drag)seek(e)});
    bar.addEventListener('pointerup',function(){drag=false;bar.classList.remove('drag');ui()});
    bar.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();fv.currentTime+=e.key==='ArrowRight'?5:-5;draw();ui()}});
    spd.addEventListener('click',function(){ri=(ri+1)%RATES.length;fv.playbackRate=RATES[ri];spd.textContent=RATES[ri]+'×';ui()});
    mu.addEventListener('click',function(){fv.muted=!fv.muted;film.classList.toggle('is-muted',fv.muted);mu.setAttribute('aria-label',fv.muted?L.lUnmute:L.lMute);ui()});
    /* subtitles: drawn in our own box above the controls (the browser's own stay hidden); on by default, in the page's language */
    var ccb=$('.fc__cc'), ccx=$('.film__cc'), trk=null, ccOn=true, ccLang=html.lang==='sw'?'sw':'en';
    for(var ti=0;ti<fv.textTracks.length;ti++){var tt=fv.textTracks[ti];if(tt.language===ccLang){trk=tt;tt.mode='hidden'}else tt.mode='disabled'}
    var cue=function(){var a=ccOn&&trk&&trk.activeCues,t=a&&a.length?a[0].text:'';if(ccx.textContent===t)return;ccx.textContent='';
      if(t){var sp=document.createElement('span');sp.textContent=t;ccx.appendChild(sp)}};
    if(trk&&ccb&&ccx){
      trk.addEventListener('cuechange',cue); fv.addEventListener('seeked',cue);
      ccb.addEventListener('click',function(){ccOn=!ccOn;film.classList.toggle('cc-off',!ccOn);ccb.setAttribute('aria-label',ccOn?L.lCcoff:L.lCcon);cue();ui()});
      /* iPhone full screen shows the browser's own subtitles instead */
      fv.addEventListener('webkitbeginfullscreen',function(){if(ccOn)trk.mode='showing'});
      fv.addEventListener('webkitendfullscreen',function(){trk.mode='hidden'});
    } else if(ccb) ccb.hidden=true;
    fsb.addEventListener('click',function(){var d=document;
      if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d)}
      else if(fr.requestFullscreen)fr.requestFullscreen(); else if(fr.webkitRequestFullscreen)fr.webkitRequestFullscreen(); else if(fv.webkitEnterFullscreen)fv.webkitEnterFullscreen()});
    fr.addEventListener('pointermove',ui);
    fr.addEventListener('keydown',function(e){var k=e.key;
      if(e.target.tagName==='BUTTON'&&(k===' '||k==='Enter'))return;
      if(k===' '||k==='k'){e.preventDefault();toggle()}
      else if(k==='ArrowRight'||k==='ArrowLeft'){e.preventDefault();fv.currentTime+=k==='ArrowRight'?5:-5;draw();ui()}
      else if(k==='m')mu.click(); else if(k==='f')fsb.click()});
    /* leaving (up or down) pauses; coming back plays again, only if the viewer had it playing */
    /* the first time the film comes into view it starts by itself, muted; a "sound on" button at the top right unmutes it.
       Reduced motion: no autoplay. A viewer who pauses it is never overridden. */
    var auto=false, snd=document.createElement('button');
    snd.type='button'; snd.className='film__snd'; snd.setAttribute('aria-label',L.lUnmute);
    snd.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9l5 6M21 9l-5 6"/></svg><span>'+L.lUnmute+'</span>';
    fr.appendChild(snd);
    var unmuted=function(){film.classList.remove('is-muted','is-auto');mu.setAttribute('aria-label',L.lMute)};
    snd.addEventListener('click',function(){fv.muted=false;fv.volume=1;unmuted();ui()});
    fv.addEventListener('volumechange',function(){if(!fv.muted)unmuted()});
    if(IO) new IntersectionObserver(function(es){seen=es[0].intersectionRatio>=.25;
      if(seen&&!auto&&!rm&&!wanted&&fv.currentTime===0){auto=true;fv.muted=true;film.classList.add('is-muted','is-auto','is-playing');mu.setAttribute('aria-label',L.lUnmute);wanted=true}
      sync()},{threshold:[0,.25,.5]}).observe(fv);
    document.addEventListener('visibilitychange',sync);
    /* large screens: the card's centred position; the browser's own scroll snap (CSS) settles it there */
    var stick=$('.film__stick'), wide=matchMedia('(min-width:861px)');
    if(stick){
      var place=function(){html.style.setProperty('--film-top',wide.matches?Math.max(0,(innerHeight-stick.offsetHeight)/2)+'px':'')};
      place(); addEventListener('resize',place);
    }
  }
}

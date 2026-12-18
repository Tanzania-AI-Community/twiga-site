import { $$, play } from "./dom";

/** Videos load and play only while on screen; the source "i" opens on tap on touch screens. */
export function initMedia(){
  var html=document.documentElement, rm=html.classList.contains('rm'), IO='IntersectionObserver' in window;
  function lazyVideo(v,eager){
    function load(){
      if(v.dataset.loaded) return; v.dataset.loaded='1';
      if(v.dataset.src) v.src=v.dataset.src;
      $$('source[data-src]',v).forEach(function(s){s.src=s.dataset.src}); v.load();
    }
    if(eager&&!rm) load();
    if(!IO){load();return}
    new IntersectionObserver(function(es){
      if(es[0].isIntersecting){load(); if(!rm) play(v)} else if(!v.paused) v.pause();
    },{rootMargin:'200px 0px'}).observe(v);
  }
  $$('.hero__video video').forEach(function(v){lazyVideo(v,true)});
  $$('video[data-src], video.js-bgvid').forEach(function(v){lazyVideo(v,false)});

  /* ---------- source i: tap to open on touch screens, tap elsewhere to close ---------- */
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('.srci__b');
    $$('.srci.open').forEach(function(x){if(!b||x!==b.parentNode)x.classList.remove('open')});
    if(b) b.parentNode.classList.toggle('open');
  });
}

/** Still paper grain on the page and moving film grain over the videos. */
export function initGrain(){
  var html=document.documentElement, rm=html.classList.contains('rm'), IO='IntersectionObserver' in window;
  var $=function(s){return document.querySelector(s)};
  return (function(){
    function tile(r,g,b,T,grey){var c=document.createElement('canvas');c.width=c.height=T;var x=c.getContext('2d');if(!x) return '';var d=x.createImageData(T,T);
      for(var i=0;i<d.data.length;i+=4){var v=Math.random()*255|0;d.data[i]=grey?v:r;d.data[i+1]=grey?v:g;d.data[i+2]=grey?v:b;d.data[i+3]=grey?255:v}x.putImageData(d,0,0);return 'url('+c.toDataURL()+')'}
    if($('.grain')){html.style.setProperty('--grain-l',tile(43,45,47,256));html.style.setProperty('--grain-d',tile(244,248,251,256))}
    var hosts=$$('.hero__video,.film__play'); if(!hosts.length) return;
    html.style.setProperty('--grain-v',tile(0,0,0,200,true));
    hosts.forEach(function(h){var g=document.createElement('i');g.className='vgrain';g.setAttribute('aria-hidden','true');h.appendChild(g)});
  })();
}

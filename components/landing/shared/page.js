import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { $, $$, EASE } from "./dom";
import { closeMenu } from "../header/behaviour";

/** In-page links scroll natively; the header and rail turn light over dark sections; the brand hides while reading. */
export function initPageScroll(){
  var html=document.documentElement, rm=html.classList.contains('rm');
  gsap.registerPlugin(ScrollTrigger);
  $$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var h=a.getAttribute('href'); if(h.length<2)return; var t=$(h); if(!t)return; e.preventDefault(); closeMenu(); t.scrollIntoView({behavior:rm?'auto':'smooth'})})});
  if(!$('.hero')) html.classList.add('past-hero');
  if($('.hero__mark')) ScrollTrigger.create({trigger:'.hero__mark',start:'top 80%',end:'max',onToggle:function(s){html.classList.toggle('past-hero',s.isActive||s.progress>0)}});

  /* header and rail turn light over evergreen surfaces: the most recently entered dark section wins */
  var act=[];
  $$('[data-tone="dark"]').forEach(function(s){ScrollTrigger.create({trigger:s,start:s.dataset.ts||'top 55%',end:s.dataset.te||'bottom 45%',onToggle:function(st){
    var i=act.indexOf(s); if(st.isActive){if(i<0)act.push(s)}else if(i>=0)act.splice(i,1);
    html.classList.toggle('tone-dark',act.length>0)}})});
  ScrollTrigger.create({start:0,end:'max',onUpdate:function(st){html.classList.toggle('brand-off',st.scroll()>innerHeight*.6&&st.direction===1)}});
}

/** Arrivals: rise 24px and fade in, once. Then every trigger is measured again as images and fonts land. */
export function initReveals(){
  ScrollTrigger.batch('[data-reveal]',{start:'top 88%',once:true,onEnter:function(b){gsap.to(b,{opacity:1,y:0,duration:.7,ease:EASE,stagger:.08,overwrite:true})}});
  var qLines=$$('.quote__t .ln>span');
  gsap.to(qLines,{opacity:1,y:0,duration:.7,ease:EASE,stagger:.08,scrollTrigger:{trigger:'.quote',start:'top 60%',once:true}});

  ScrollTrigger.sort(); ScrollTrigger.refresh();
  addEventListener('load',function(){ScrollTrigger.refresh()});
  var rt; function debRefresh(){clearTimeout(rt);rt=setTimeout(function(){ScrollTrigger.refresh()},250)}
  $$('img[loading="lazy"]').forEach(function(im){if(!im.complete)im.addEventListener('load',debRefresh,{once:true})});
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(debRefresh);
}

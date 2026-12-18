/* support form: no server; sending opens the visitor's email app, addressed to the team, with their message and email filled in */
export function initSupport(){
  var f=document.querySelector('.sup__f'); if(!f) return;
  f.addEventListener('submit',function(e){
    e.preventDefault(); if(!f.reportValidity()) return;
    var from=f.email.value.trim(), msg=f.message.value.trim(), k=Array.prototype.map.call(f.querySelectorAll('input[name=kind]:checked'),function(i){return i.value}).join(', ');
    location.href='mailto:'+f.dataset.to+'?subject='+encodeURIComponent(f.dataset.subject+(k?': '+k:''))+'&body='+encodeURIComponent(msg+'\n\n'+from);
  });

  /* partner choices (several allowed, at least one): squash and stretch the icon when it is ticked (pop) and unticked (drop) */
  var ks=f.querySelectorAll('input[name=kind]'),need=f.dataset.need;
  var check=function(){var any=f.querySelector('input[name=kind]:checked');ks[0].setCustomValidity(any?'':need)};check();
  var play=function(el,c){el.classList.remove('pop','drop');void el.offsetWidth;el.classList.add(c)};
  f.addEventListener('change',function(e){
    if(e.target.name!=='kind')return;
    play(e.target.closest('.sup__o').querySelector('.sup__ic'),e.target.checked?'pop':'drop');check();
  });
  f.addEventListener('animationend',function(e){e.target.classList.remove('pop','drop')});

  /* "Bring Twiga to your school" in the footer fills the support form for a school: ticks School partner, starts the
     message with the details the team needs, scrolls to the form and puts the cursor in the email field, ready to send */
  document.querySelectorAll('a[data-fill=school]').forEach(function(a){
    a.addEventListener('click',function(e){
      e.preventDefault();
      var box=f.querySelectorAll('input[name=kind]')[2];
      if(box&&!box.checked){box.checked=true;box.dispatchEvent(new Event('change',{bubbles:true}))}
      if(!f.message.value.trim())f.message.value=f.dataset.school;
      f.querySelectorAll('[data-reveal]').forEach(function(el){el.style.opacity=1});
      f.closest('section').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});
      setTimeout(function(){f.email.focus({preventScroll:true})},700);
    });
  });
}

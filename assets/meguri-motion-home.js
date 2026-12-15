
/* MEGURI Motion System v1.1 — viewport-height trigger; once per page load. */
(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(reduced.matches)return;
 const mapping=[
  ['#about .section-head, #process .section-head, #formats .section-head h2, #global-inspiration .section-head, #guides-home .section-head, #faq .section-head, #enquiry h2','up'],
  ['#about .pillar-card','right',100],
  ['#why-meguri .section-head','up'],
  ['#why-meguri .why-grid','right'],
  ['#process .process-photo, #process .process-step','up'],
  ['#global-inspiration .p2-gi-card','up',100],
  ['#guides-home .guides-home-list, #faq .p3-faq-grid, #faq .p3-faq-cta, #enquiry .form-card','fade'],
  ['#enquiry .enquiry-copy > :not(h2)','fade']
 ];
 for(const [selector,type,stagger] of mapping) {
  document.querySelectorAll(selector).forEach((el,i)=>{
   el.dataset.mgReveal=type;
   if(stagger) el.style.setProperty('--mg-delay',Math.min(i*stagger,240)+'ms');
  });
 }
 const targets=[...document.querySelectorAll('[data-mg-reveal]')];
 const pending=new Set(); let frame=0;
 const viewport=()=>window.visualViewport ? window.visualViewport.height : window.innerHeight;
 const clear=el=>{pending.delete(el);el.classList.remove('mg-pending','mg-entering');};
 const reveal=(el,animate)=>{clear(el);if(!animate||reduced.matches)return;el.classList.add('mg-entering');const finish=()=>el.classList.remove('mg-entering');el.addEventListener('animationend',finish,{once:true});setTimeout(finish,3000);};
 const check=()=>{frame=0;const edge=viewport()*.8;for(const el of pending){const r=el.getBoundingClientRect();if(r.top<=edge)reveal(el,r.bottom>0);}};
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(check);};
 try {
  for(const el of targets){if(el.getBoundingClientRect().top>viewport()*.8){pending.add(el);el.classList.add('mg-pending');}}
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule,{passive:true});
  if(window.visualViewport){window.visualViewport.addEventListener('resize',schedule,{passive:true});window.visualViewport.addEventListener('scroll',schedule,{passive:true});}
  document.addEventListener('focusin',e=>{const el=e.target.closest('[data-mg-reveal]');if(el)clear(el);});
  const change=()=>{if(reduced.matches)targets.forEach(clear);};
  if(reduced.addEventListener)reduced.addEventListener('change',change);else if(reduced.addListener)reduced.addListener(change);
  window.addEventListener('pageshow',schedule);window.addEventListener('load',schedule);schedule();
 }catch(error){targets.forEach(clear);}
})();

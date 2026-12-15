
(function(){
 const stage=document.getElementById('panorama-stage');
 if(!stage) return;
 const slides=Array.from(stage.querySelectorAll('.panorama-frame'));
 const dots=Array.from(stage.querySelectorAll('.panorama-dot'));
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 let index=0, timer;
 function show(n){index=(n+slides.length)%slides.length;stage.dataset.activeSlide=String(index);slides.forEach((slide,i)=>{const active=i===index;slide.classList.toggle('is-active',active);if(active)slide.classList.add('hero-motion-seen');slide.setAttribute('aria-hidden',String(!active));});dots.forEach((dot,i)=>{dot.classList.toggle('is-active',i===index);if(i===index)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');});}
 function stop(){if(timer){clearInterval(timer);timer=null;}}
 function start(){stop();if(!reduced.matches && !document.hidden)timer=setInterval(()=>show(index+1),8000);}
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>{show(i);start();}));
 let touchX=null;stage.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX;},{passive:true});stage.addEventListener('touchend',e=>{if(touchX===null)return;const delta=e.changedTouches[0].clientX-touchX;if(Math.abs(delta)>48){show(index+(delta<0?1:-1));start();}touchX=null;},{passive:true});
 stage.addEventListener('mouseenter',stop);stage.addEventListener('mouseleave',start);stage.addEventListener('focusin',stop);stage.addEventListener('focusout',start);
 document.addEventListener('visibilitychange',start);reduced.addEventListener('change',start);
 show(0);start();
})();

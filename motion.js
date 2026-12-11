'use strict';
(() => {
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const root=document.documentElement,header=document.querySelector('.header'),hero=document.querySelector('.hero'),cinema=document.querySelector('.cinema');
 const scenes=[...document.querySelectorAll('.cinema-scene')],chapters=[...document.querySelectorAll('[data-chapter]')];
 const lead=document.querySelector('.intro-copy>p:first-child');
 const originalText=lead?lead.textContent:'';
 if(lead)lead.replaceChildren(...originalText.split(' ').flatMap((word,index)=>{const span=document.createElement('span');span.className='scrub-word';span.textContent=word;return index?[document.createTextNode(' '),span]:[span];}));
 const words=lead?[...lead.querySelectorAll('.scrub-word')]:[];
 const revealElements=[...document.querySelectorAll('.statement,.intro-note,.space-tile,.intro-heading,.intro-copy,.home-facts>div,.section-heading,.space-tabs,.space-layout,.reviews-top,.highlights,.review,.amenity-grid>div,.comforts>.text-link,.location>div,.good-to-know>div,.closing>.eyebrow,.closing>h2,.closing>.button,.footer-top')];
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -25px 0px'});
 revealElements.forEach((el,index)=>{el.dataset.reveal='';if(el.parentElement.classList.contains('amenity-grid')||el.parentElement.classList.contains('home-facts'))el.style.setProperty('--reveal-delay',(index%4)*75+'ms');observer.observe(el);});
 const clamp=(n,min=0,max=1)=>Math.min(max,Math.max(min,n));let scheduled=false,activeScene=-1;
 function draw(){scheduled=false;const y=scrollY,vh=innerHeight;
  header.classList.toggle('scrolled',y>hero.offsetHeight-110);
  root.style.setProperty('--read-progress',clamp(y/(document.documentElement.scrollHeight-vh||1)));
  if(media.matches){scenes.forEach(s=>s.removeAttribute('aria-hidden'));return;}
  const heroRect=hero.getBoundingClientRect();
  if(heroRect.bottom>0){const passed=clamp(-heroRect.top,0,heroRect.height);hero.style.setProperty('--hero-drift',passed*.16+'px');hero.style.setProperty('--hero-text-drift',passed*.11+'px');hero.style.setProperty('--hero-opacity',String(1-clamp(passed/heroRect.height)*.75));}
  if(lead){const leadRect=lead.getBoundingClientRect(),wordProgress=clamp((vh*.85-leadRect.top)/(vh*.45));
  words.forEach((w,i)=>w.classList.toggle('lit',i<Math.ceil(wordProgress*words.length)));}
  if(!cinema)return;
  const r=cinema.getBoundingClientRect(),stickyTop=header.offsetHeight;
  const progress=clamp((stickyTop-r.top)/(r.height-(vh-stickyTop)));
  const scene=Math.min(2,Math.floor(progress*3));
  if(scene!==activeScene){activeScene=scene;scenes.forEach((s,i)=>{s.classList.toggle('active',i===scene);s.setAttribute('aria-hidden',String(i!==scene));});chapters.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===scene)));}
 }
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(draw);}}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});media.addEventListener('change',()=>{activeScene=-1;draw();});
 chapters.forEach((button,index)=>button.addEventListener('click',()=>{if(!cinema)return;const top=cinema.getBoundingClientRect().top+scrollY-header.offsetHeight;const runway=cinema.offsetHeight-(innerHeight-header.offsetHeight);scrollTo({top:top+runway*(index===0?.05:index===1?.5:.95),behavior:media.matches?'instant':'smooth'});}));
 document.querySelectorAll('[data-space]').forEach(button=>button.addEventListener('click',()=>{if(media.matches)return;document.querySelector('.space-copy').animate([{opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,easing:'cubic-bezier(.16,1,.3,1)'});}));
 for(const selector of ['#space-image','#gallery-image']){const img=document.querySelector(selector);if(img)img.addEventListener('load',()=>{if(!media.matches)img.animate([{opacity:0,transform:'scale(1.035)'},{opacity:1,transform:'scale(1)'}],{duration:800,easing:'cubic-bezier(.16,1,.3,1)'});});}
 document.body.classList.add('motion-ready');draw();
})();

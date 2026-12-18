import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
if(!reduce){const lenis=new Lenis({duration:1.15,smoothWheel:true});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);}
// Preloader
const pre=$('.preloader');
if(pre){let p=0;const pct=$('.pct',pre),bar=$('.bar',pre),phrases=['Humanos decidem.','Máquinas aceleram.','Produto nasce.'];const phrase=$('p',pre);const timer=setInterval(()=>{p=Math.min(100,p+Math.ceil(Math.random()*13));pct.textContent=p+'%';bar.style.width=p+'%';phrase.textContent=phrases[Math.min(2,Math.floor(p/38))];if(p>=100){clearInterval(timer);setTimeout(()=>pre.classList.add('done'),180);}},95);}
// Cursor
const dot=$('.cursor-dot');let mx=-30,my=-30,dx=-30,dy=-30;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;},{passive:true});
(function cursor(){dx+=(mx-dx)*.17;dy+=(my-dy)*.17;if(dot){dot.style.left=dx+'px';dot.style.top=dy+'px';}requestAnimationFrame(cursor);})();
// Header theme + menu
const header=$('#site-header');
function headerState(){header?.classList.toggle('scrolled',scrollY>30);const y=scrollY+120;let light=false;$$('[data-theme]').forEach(sec=>{const r=sec.getBoundingClientRect();if(r.top<=120&&r.bottom>120)light=sec.dataset.theme==='light';});header?.classList.toggle('light',light);}
addEventListener('scroll',headerState,{passive:true});headerState();
const menu=$('#menu-button'),mobile=$('#mobile-menu');
menu?.addEventListener('click',()=>{const open=mobile.classList.toggle('open');menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰';});
// Reveals
$$('.reveal').forEach(el=>{if(reduce){el.style.opacity=1;el.style.transform='none';return;}gsap.to(el,{opacity:1,y:0,duration:.95,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 86%'}});});
gsap.from('.hero h1, .hero-sub',{y:54,opacity:0,duration:1.05,stagger:.12,ease:'power3.out',delay:reduce?0:1.05});
// Ring 3D
const ring=$('#ring'),wrap=$('#ring-wrap');
if(ring&&wrap){const cards=$$('.ring-card',ring);let angle=0,velocity=reduce?0:.045,dragging=false,lastX=0;
 function layout(){const radius=Math.min(610,Math.max(250,wrap.clientWidth*.43));cards.forEach((card,i)=>card.style.transform=`rotateY(${i*(360/cards.length)}deg) translateZ(${radius}px)`);}layout();addEventListener('resize',layout);function draw(){ring.style.transform=`rotateX(-8deg) rotateY(${angle}deg)`;cards.forEach((card,i)=>{const a=(i*(360/cards.length)+angle)*Math.PI/180;const depth=(Math.cos(a)+1)/2;card.style.filter=`brightness(${.34+depth*.76})`;card.style.opacity=.55+depth*.45;});}
 function tick(){if(!dragging){angle+=velocity;velocity+=(.045-velocity)*.018;}draw();requestAnimationFrame(tick);}tick();
 wrap.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;wrap.setPointerCapture(e.pointerId);});
 wrap.addEventListener('pointermove',e=>{if(!dragging)return;const delta=e.clientX-lastX;lastX=e.clientX;angle+=delta*.22;velocity=delta*.22;});
 ['pointerup','pointercancel'].forEach(ev=>wrap.addEventListener(ev,()=>dragging=false));}
// Tilt + words
const tilt=$('.tilt-card');if(tilt&&!reduce)gsap.to(tilt,{rotation:0,rotationY:0,ease:'none',scrollTrigger:{trigger:tilt,start:'top 92%',end:'top 38%',scrub:1}});
$$('.word-reveal span').forEach((word,i)=>{if(reduce){word.style.opacity=1;return;}gsap.to(word,{opacity:1,ease:'none',scrollTrigger:{trigger:word.parentElement,start:'top 82%',end:'bottom 48%',scrub:1}});});
// Services accordion
const panels=$$('.service-panel');
function setPanel(i){panels.forEach((p,n)=>{p.classList.toggle('active',n===i);p.setAttribute('aria-expanded',n===i);});}
panels.forEach((p,i)=>p.addEventListener('click',()=>setPanel(i)));
const services=$('.services-pin');
if(services&&panels.length&&innerWidth>1100&&!reduce){ScrollTrigger.create({trigger:services,start:'top top',end:'bottom bottom',onUpdate:self=>setPanel(Math.min(panels.length-1,Math.floor(self.progress*panels.length)))});}
// Chips parallax + stack scale
$$('.chip').forEach((chip,i)=>{if(!reduce)gsap.to(chip,{y:(i+1)*-46,ease:'none',scrollTrigger:{trigger:chip.parentElement,start:'top bottom',end:'bottom top',scrub:1}});});
$$('.stack-card').forEach((card,i,cards)=>{if(i===cards.length-1||reduce)return;gsap.to(card,{scale:.96,filter:'brightness(.72)',ease:'none',scrollTrigger:{trigger:cards[i+1],start:'top bottom',end:'top top+=120',scrub:1}});});
$$('.stack-image img').forEach(img=>{if(!reduce)gsap.fromTo(img,{y:-34},{y:34,ease:'none',scrollTrigger:{trigger:img.parentElement,start:'top bottom',end:'bottom top',scrub:1}});});
// Journey orbit
const stages=$$('.stage'),orbit=$('#orbit-ring'),labels=$$('.orbit-label'),strip=$('.progress-strip');
const colors=['#29B6FF','#35D07F','#FFE45C','#FF9F43','#FF7AB6','#7C5CFF','#3B82F6','#22D3EE'];
function setStage(i){stages.forEach((s,n)=>s.classList.toggle('active',n===i));labels.forEach((l,n)=>l.classList.toggle('active',n===i));if(orbit)orbit.style.transform=`rotate(${-i*45}deg)`;if(strip)strip.style.background=colors[i];}
if(stages.length){setStage(0);const journey=$('.journey');if(innerWidth>1100&&!reduce)ScrollTrigger.create({trigger:journey,start:'top top',end:'bottom bottom',onUpdate:self=>setStage(Math.min(stages.length-1,Math.floor(self.progress*stages.length)))});else{let i=0;setInterval(()=>{i=(i+1)%stages.length;setStage(i);},4200);}}
// Tabs
$$('.price-card').forEach(card=>{const buttons=$$('.tabs button',card),panels=$$('.tab-panel',card),indicator=$('.tab-indicator',card);buttons.forEach((btn,i)=>btn.addEventListener('click',()=>{buttons.forEach((b,n)=>b.classList.toggle('active',n===i));panels.forEach((p,n)=>p.classList.toggle('active',n===i));if(indicator)indicator.style.transform=`translateX(${i*100}%)`;}));});
// FAQ
$$('.faq-item button').forEach(btn=>btn.addEventListener('click',()=>{const item=btn.parentElement;const open=item.classList.toggle('open');btn.setAttribute('aria-expanded',open);}));
// Globe canvas
const globe=$('#globe');
if(globe){const ctx=globe.getContext('2d');const cities=[['Manaus',-3,-60],['São Paulo',-23,-46],['Lisboa',38,-9],['Nova York',40,-74],['Berlim',52,13],['Singapura',1,103],['Tóquio',35,139],['Sydney',-33,151]];let rot=0;
 function project(lat,lon,R,cx,cy){const phi=(90-lat)*Math.PI/180,theta=(lon+rot)*Math.PI/180;const x=R*Math.sin(phi)*Math.sin(theta),y=R*Math.cos(phi),z=R*Math.sin(phi)*Math.cos(theta);return[cx+x,cy-y,z];}
 function drawGlobe(){const w=globe.width,h=globe.height,cx=w/2,cy=h/2,R=Math.min(w,h)*.46;ctx.clearRect(0,0,w,h);ctx.strokeStyle='rgba(90,90,90,.42)';ctx.lineWidth=1;
  for(let lat=-60;lat<=60;lat+=20){ctx.beginPath();for(let lon=-180;lon<=180;lon+=4){const[x,y,z]=project(lat,lon,R,cx,cy);if(z>=-R*.08)ctx.lineTo(x,y);else ctx.moveTo(x,y);}ctx.stroke();}
  for(let lon=-180;lon<180;lon+=20){ctx.beginPath();for(let lat=-90;lat<=90;lat+=4){const[x,y,z]=project(lat,lon,R,cx,cy);if(z>=-R*.08)ctx.lineTo(x,y);else ctx.moveTo(x,y);}ctx.stroke();}
  ctx.fillStyle='#3B82F6';ctx.font='11px JetBrains Mono';cities.forEach(([name,lat,lon])=>{const[x,y,z]=project(lat,lon,R,cx,cy);if(z>0){ctx.globalAlpha=.35+.65*(z/R);ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();ctx.fillText(name.toUpperCase(),x+9,y-7);}});ctx.globalAlpha=1;rot+=reduce?0:.045;requestAnimationFrame(drawGlobe);}drawGlobe();}
// Contact
const form=$('#contact-form');form?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const body=`Nome: ${d.get('nome')}\nEmpresa: ${d.get('empresa')}\nE-mail: ${d.get('email')}\nInteresse: ${d.get('interesse')}\nBrief: ${d.get('brief')}`;location.href=`mailto:ariastecnologias@gmail.com?subject=${encodeURIComponent('Teste gratuito - KORA Systems')}&body=${encodeURIComponent(body)}`;$('#form-success')?.classList.remove('hidden');});
// Terminals typewriter
$$('[data-terminal]').forEach(term=>{const lines=$$('span',term);const io=new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)return;lines.forEach((line,i)=>setTimeout(()=>line.classList.add('typed'),i*420));io.disconnect();},{threshold:.35});io.observe(term);});
// Modals + brief + quiz
function openModal(id){$('#modal-'+id)?.classList.add('open');document.body.style.overflow='hidden';}
function closeModals(){$$('.modal').forEach(m=>m.classList.remove('open'));document.body.style.overflow='';}
$$('[data-open-modal]').forEach(btn=>btn.addEventListener('click',()=>openModal(btn.dataset.openModal)));
$$('[data-close-modal]').forEach(btn=>btn.addEventListener('click',closeModals));
addEventListener('keydown',e=>{if(e.key==='Escape')closeModals();});
$$('.chip-select button').forEach(btn=>btn.addEventListener('click',()=>{$$('.chip-select button').forEach(b=>b.classList.remove('selected'));btn.classList.add('selected');}));
const briefForm=$('#brief-form');briefForm?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(briefForm);const need=$('.chip-select .selected')?.textContent||'Software';location.href=`mailto:ariastecnologias@gmail.com?subject=${encodeURIComponent('Brief KORA - '+need)}&body=${encodeURIComponent(`Nome: ${d.get('nome')}\nE-mail: ${d.get('email')}\nPreciso de: ${need}\nBrief: ${d.get('brief')}`)}`;});
const quiz=[['O que mais trava hoje?',['Processo manual','Produto sem validação','Atendimento lento','Dados espalhados']],['Você já tem produto no ar?',['Ainda não','Protótipo','Sim, precisa evoluir','Sim, precisa escalar']],['Quem decide?',['Eu','Sócios','Diretoria','Time de produto']],['Qual resultado vem primeiro?',['Validar','Vender','Automatizar','Organizar']],['IA entra onde?',['Atendimento','Operação','Análise','Ainda não sei']],['Prazo ideal?',['Esta semana','Este mês','Este trimestre','Sem pressa definida']],['Como prefere começar?',['Diagnóstico','Protótipo','Sprint','Parceria']]];
let qi=0;const qEl=$('#quiz-question'),oEl=$('#quiz-options'),cEl=$('#quiz-count'),bEl=$('#quiz-bar'),rEl=$('#quiz-result');
function renderQuiz(){if(!qEl)return;if(qi>=quiz.length){qEl.textContent='Caminho recomendado';oEl.innerHTML='';cEl.textContent='07 / 07';bEl.style.width='100%';rEl.textContent='Comece por um diagnóstico curto e uma primeira entrega testável. Envie um brief para a KORA desenhar o caminho.';rEl.classList.remove('hidden');return;}const[q,opts]=quiz[qi];qEl.textContent=q;cEl.textContent=`${String(qi+1).padStart(2,'0')} / 07`;bEl.style.width=((qi+1)/7*100)+'%';oEl.innerHTML='';opts.forEach(opt=>{const btn=document.createElement('button');btn.textContent=opt;btn.onclick=()=>{qi++;const term=$('#match-terminal');if(term)term.textContent='$ resposta: '+opt;renderQuiz();};oEl.appendChild(btn);});}
renderQuiz();

// Transição suave entre páginas internas (preloader só na home)
const transition=$('.page-transition');
if(sessionStorage.getItem('kora-transition')==='1'){sessionStorage.removeItem('kora-transition');const preEl=$('.preloader');if(preEl)preEl.style.display='none';}
$$('a[href^="/"]').forEach(link=>link.addEventListener('click',e=>{const href=link.getAttribute('href');if(!href||href.startsWith('/#')||link.target==='_blank'||e.metaKey||e.ctrlKey||reduce)return;if(href===location.pathname)return;e.preventDefault();sessionStorage.setItem('kora-transition','1');if(transition){transition.classList.add('leaving');requestAnimationFrame(()=>transition.classList.add('active'));setTimeout(()=>location.href=href,400);}else location.href=href;}));

// Upgrade sênior: imagens interativas no scrolling (clip + parallax) e reveals com blur
try{
 const els=document.querySelectorAll('img, .card, .panel, figure');
 els.forEach(el=>{el.style.willChange='transform,clip-path'});
 if(window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);
  document.querySelectorAll('main img, .hero img, section img').forEach(img=>{
   gsap.fromTo(img,{clipPath:'inset(10% 5% 10% 5%)',scale:1.14},{clipPath:'inset(0% 0% 0% 0%)',scale:1,ease:'none',scrollTrigger:{trigger:img,start:'top 96%',end:'top 42%',scrub:1}});});
  document.querySelectorAll('h1,h2').forEach(h=>gsap.fromTo(h,{y:64,opacity:0,filter:'blur(10px)'},{y:0,opacity:1,filter:'blur(0px)',duration:1.15,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 92%'}}));
 }
}catch(e){}

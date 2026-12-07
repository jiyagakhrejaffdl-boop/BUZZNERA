(function(){
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const hdr=$('header'),burger=$('.burger'),menu=$('nav ul');
addEventListener('scroll',()=>hdr.classList.toggle('solid',scrollY>30));
burger&&burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(window.gsap&&window.ScrollTrigger&&!calm){
 gsap.registerPlugin(ScrollTrigger);
 const tl=gsap.timeline({defaults:{ease:'power4.out'}});
 if($('.hero')){
  tl.from('.hero h1 .line span',{yPercent:110,duration:1,stagger:.15})
    .from('.hero .lead,.hero .row',{y:30,opacity:0,duration:.8,stagger:.15},'-=.5')
    .from('.mark img',{scale:.3,rotate:-25,opacity:0,duration:1.2,ease:'elastic.out(1,.6)'},0.2);
  gsap.to('.mark img',{y:-18,duration:2.4,yoyo:true,repeat:-1,ease:'sine.inOut'});
 } else {
  tl.from('.page-hero h1',{y:60,opacity:0,duration:1}).from('.page-hero p',{y:30,opacity:0,duration:.8},'-=.6');
 }
 $$('[data-speed]').forEach(el=>{
  const sp=parseFloat(el.dataset.speed);
  gsap.to(el,{y:sp*300,ease:'none',scrollTrigger:{trigger:el.closest('section,.hero,.page-hero')||el,start:'top bottom',end:'bottom top',scrub:true}});
 });
 $$('.page-hero .shape').forEach(el=>gsap.to(el,{rotate:90,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}}));
 $$('.marquee div').forEach(d=>{gsap.to(d.parentElement,{x:-d.scrollWidth,duration:22,ease:'none',repeat:-1})});
 $$('.grid').forEach(g=>gsap.from($$('.card',g),{y:70,opacity:0,rotate:2,duration:.8,stagger:.12,ease:'back.out(1.4)',scrollTrigger:{trigger:g,start:'top 82%'}}));
 $$('.step').forEach(s=>gsap.from(s,{x:-60,opacity:0,duration:.7,scrollTrigger:{trigger:s,start:'top 88%'}}));
 $$('.funnel div').forEach((f,i)=>gsap.from(f,{scaleX:.2,opacity:0,duration:.7,delay:i*.1,scrollTrigger:{trigger:'.funnel',start:'top 85%'}}));
 $$('.reveal').forEach(r=>gsap.from(r,{y:50,opacity:0,duration:.9,scrollTrigger:{trigger:r,start:'top 88%'}}));
 $$('.parallax-img .layer').forEach((l,i)=>gsap.to(l,{y:(i+1)*-60,ease:'none',scrollTrigger:{trigger:'.parallax-img',start:'top bottom',end:'bottom top',scrub:true}}));
}
const form=$('#enquiry');
if(form){
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const d=Object.fromEntries(new FormData(form));
  if(!/^[0-9+\-\s]{10,15}$/.test(d.phone)){alert('Please enter a valid phone number (10 digits).');return}
  const enc=v=>encodeURIComponent(v||'-');
  const msg=`Hi Buznera! New enquiry%0A%0AName: ${enc(d.name)}%0APhone: ${enc(d.phone)}%0AEmail: ${enc(d.email)}%0AAddress: ${enc(d.address)}%0ABusiness: ${enc(d.business)}%0AService: ${enc(d.service)}%0ABudget: ${enc(d.budget)}%0APreferred contact: ${enc(d.contactvia)}%0AMessage: ${enc(d.message)}`;
  const ok=$('#ok');ok.style.display='block';ok.textContent='Thanks '+d.name+'! Opening WhatsApp so you can send your enquiry to us.';
  if(window.gsap&&!calm)gsap.from(ok,{scale:.8,opacity:0,duration:.5,ease:'back.out(2)'});
  setTimeout(()=>window.open('https://wa.me/919829210605?text='+msg,'_blank'),900);
  form.reset();
 });
}
})();

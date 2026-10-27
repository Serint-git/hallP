'use strict';
const CONFIG={whatsappNumber:'523310725759',placeName:'Ganaderos 5066, Jardines de Guadalupe, Zapopan, Jalisco',googleMapsUrl:'https://www.google.com/maps/search/?api=1&query=Ganaderos%205066%2C%20Jardines%20de%20Guadalupe%2C%20Zapopan%2C%20Jalisco'};
const placeDescription=document.getElementById('placeDescription');
const mapLink=document.getElementById('mapLink');
if(placeDescription&&CONFIG.placeName.trim()) placeDescription.textContent=CONFIG.placeName.trim();
if(mapLink&&/^https:\/\//i.test(CONFIG.googleMapsUrl.trim())){mapLink.href=CONFIG.googleMapsUrl.trim();mapLink.hidden=false;}

const prank=document.getElementById('prank');
const noCostume=document.getElementById('noCostume');
const closePrank=document.getElementById('closePrank');
const retryCostume=document.getElementById('retryCostume');
const prankMessage=document.getElementById('prankMessage');
const prankPanel=document.getElementById('prankPanel');
const jumpScare=document.querySelector('.jump-scare');
const ghostPass=document.querySelector('.ghost-pass');
const warnings=[
  'La casa te ha visto… y no aprueba que llegues sin disfraz.',
  'Se detectó una presencia sospechosa. Motivo: demasiado normal para esta noche.',
  'Ni los fantasmas se presentan así. Vuelve con algo más aterrador.',
  'Acceso denegado. El terror exige un mínimo de compromiso estético.',
  'Último aviso: ponte un disfraz o acepta las consecuencias.'
];
let lastWarning=-1;
function lightningBurst(times=2, interval=120){
  let count=0;
  const burst=()=>{
    document.body.classList.add('flash');
    setTimeout(()=>document.body.classList.remove('flash'),85);
    count+=1;
    if(count<times) setTimeout(burst, interval);
  };
  burst();
}
function triggerGhost(){
  if(!ghostPass) return;
  ghostPass.classList.remove('is-seen');
  void ghostPass.offsetWidth;
  ghostPass.classList.add('is-seen');
}
function scarePulse(){
  jumpScare.classList.add('active');
  prankPanel.classList.remove('shake');
  void prankPanel.offsetWidth;
  prankPanel.classList.add('shake');
  setTimeout(()=>jumpScare.classList.remove('active'),220);
}
function openPrank(){
  let index;
  do{index=Math.floor(Math.random()*warnings.length);}while(warnings.length>1&&index===lastWarning);
  lastWarning=index;
  prankMessage.textContent=warnings[index];
  lightningBurst(3,110);
  scarePulse();
  prank.classList.add('is-open');
  prank.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  closePrank.focus();
}
function closeModal(){
  prank.classList.remove('is-open');
  prank.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
  noCostume.focus();
}
if(noCostume) noCostume.addEventListener('click',openPrank);
if(closePrank) closePrank.addEventListener('click',closeModal);
if(retryCostume) retryCostume.addEventListener('click',closeModal);
if(prank){const overlay=prank.querySelector('[data-close]'); if(overlay) overlay.addEventListener('click',closeModal);}
document.addEventListener('keydown',(event)=>{if(event.key==='Escape'&&prank&&prank.classList.contains('is-open')) closeModal();});

const form=document.getElementById('rsvp');
const error=document.getElementById('formError');
const guestNameInput=document.getElementById('guestName');
const declineTease=document.getElementById('declineTease');
const declineChoice=form?.querySelector('input[name="asistencia"][value="no"]');
const yesChoice=form?.querySelector('input[name="asistencia"][value="si"]');
if (declineChoice && declineTease) declineChoice.addEventListener('change', () => {
  if (declineChoice.checked) {
    declineTease.hidden=false;
    lightningBurst(2,170);
  }
});
if (yesChoice && declineTease) yesChoice.addEventListener('change', () => { declineTease.hidden=true; });
if(form){form.addEventListener('submit',(event)=>{
  event.preventDefault(); error.hidden=true;
  const guestName=guestNameInput.value.trim();
  const answer=form.querySelector('input[name="asistencia"]:checked');
  if(!guestName||!answer){error.textContent='Escribe tu nombre y elige una opción para continuar.'; error.hidden=false; return;}
  const attendanceText=answer.value==='si'?'Sí voy. Ahí estaré con disfraz 🎭':'No podré ir esta vez... sí, soy culo 😭👻';
  const message=`¡Hola! Soy ${guestName}. Confirmo para la fiesta de Halloween de este sábado a partir de las 8:00 PM: ${attendanceText} También sé que debo llevar bebida y botana a gusto propio.`;
  const sanitizedPhone=CONFIG.whatsappNumber.replace(/\D/g,'');
  const url=sanitizedPhone?`https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`:`https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
  window.open(url,'_blank','noopener,noreferrer');
});}

function ambientLightning(){
  const delay=6500+Math.random()*8500;
  setTimeout(()=>{
    lightningBurst(Math.random()>.55?2:1,130);
    if(Math.random()>.6) triggerGhost();
    ambientLightning();
  },delay);
}
ambientLightning();
setTimeout(triggerGhost,4200);

'use strict';

// Completa estos valores antes de publicar si quieres un destinatario y mapa directos.
const CONFIG = {
  whatsappNumber: '', // Ejemplo: 523312345678 (sin + ni espacios). Vacío = WhatsApp permite elegir contacto.
  placeName: '',      // Ejemplo: Casa de Dani o Terraza X.
  googleMapsUrl: ''   // Liga EXACTA del lugar. Si está vacía, el botón no se muestra.
};

const placeDescription = document.getElementById('placeDescription');
const mapLink = document.getElementById('mapLink');

if (placeDescription && CONFIG.placeName.trim()) {
  placeDescription.textContent = CONFIG.placeName.trim();
}

if (mapLink && /^https:\/\//i.test(CONFIG.googleMapsUrl.trim())) {
  mapLink.href = CONFIG.googleMapsUrl.trim();
  mapLink.hidden = false;
}

const prank = document.getElementById('prank');
const noCostume = document.getElementById('noCostume');
const closePrank = document.getElementById('closePrank');
const retryCostume = document.getElementById('retryCostume');
const prankMessage = document.getElementById('prankMessage');

const warnings = [
  'El sistema de seguridad ha detectado algo perturbador: vienes sin disfraz.',
  'En las cámaras apareces sin disfraz. Eso es lo más aterrador de todo.',
  'La puerta no se abrirá hasta que te pongas un disfraz.',
  'ACCESO DENEGADO. Motivo: pareces un invitado a una comida familiar.',
  'Última advertencia: consigue un disfraz y vuelve a intentarlo.'
];

let lastWarning = -1;

function openPrank() {
  let index;
  do {
    index = Math.floor(Math.random() * warnings.length);
  } while (warnings.length > 1 && index === lastWarning);

  lastWarning = index;
  prankMessage.textContent = warnings[index];
  prank.classList.add('is-open');
  prank.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  closePrank.focus();
}

function closeModal() {
  prank.classList.remove('is-open');
  prank.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  noCostume.focus();
}

if (noCostume) noCostume.addEventListener('click', openPrank);
if (closePrank) closePrank.addEventListener('click', closeModal);
if (retryCostume) retryCostume.addEventListener('click', closeModal);
if (prank) {
  const overlay = prank.querySelector('[data-close]');
  if (overlay) overlay.addEventListener('click', closeModal);
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && prank && prank.classList.contains('is-open')) {
    closeModal();
  }
});

const form = document.getElementById('rsvp');
const error = document.getElementById('formError');
const guestNameInput = document.getElementById('guestName');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    error.hidden = true;

    const guestName = guestNameInput.value.trim();
    const answer = form.querySelector('input[name="asistencia"]:checked');

    if (!guestName || !answer) {
      error.textContent = 'Escribe tu nombre y elige una opción para continuar.';
      error.hidden = false;
      return;
    }

    const attendanceText = answer.value === 'si'
      ? 'Sí voy. Ahí estaré con disfraz 🎭'
      : 'No podré ir esta vez.';

    const message = `¡Hola! Soy ${guestName}. Confirmo para la fiesta de Halloween de este sábado a partir de las 8:00 PM: ${attendanceText} También sé que debo llevar bebida y botana a gusto propio.`;

    const sanitizedPhone = CONFIG.whatsappNumber.replace(/\D/g, '');
    const url = sanitizedPhone
      ? `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`
      : `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

/* ═══════════════════════════════════════════
   IDAE – Instituto de Danza y Artes Eureka
   script.js
═══════════════════════════════════════════ */

/* ── Navbar scroll ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

/* ── Burger menu ── */
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const open = navLinks.classList.contains('open');
  burger.querySelector('span:nth-child(1)').style.transform = open ? 'rotate(45deg) translate(5px, 5px)' : '';
  burger.querySelector('span:nth-child(2)').style.opacity  = open ? '0' : '1';
  burger.querySelector('span:nth-child(3)').style.transform = open ? 'rotate(-45deg) translate(5px,-5px)' : '';
});
// Cerrar menú al hacer click en un link
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ── Reveal on scroll ── */
const revealEls = document.querySelectorAll(
  '.inst-card, .prog-card, .mvv-card, .porqué__item, .anuncio-card, .dato, .cert-badge'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

/* ── Formulario de clase muestra ── */
function submitForm() {
  const nombre   = document.getElementById('nombre').value.trim();
  const edad     = document.getElementById('edad').value.trim();
  const clase    = document.getElementById('clase').value;
  const telefono = document.getElementById('telefono').value.trim();

  if (!nombre || !edad || !clase || !telefono) {
    showToast('Por favor completa todos los campos.', 'error');
    return;
  }

  // Animación del botón
  const btn = document.getElementById('submitBtn');
  btn.textContent = 'Enviando...';
  btn.disabled = true;

  setTimeout(() => {
    document.getElementById('formCard').style.display = 'none';
    document.getElementById('formSuccess').classList.add('show');
    document.getElementById('formSuccess').style.display = 'block';
  }, 1200);
}

/* ── Toast notifications ── */
function showToast(msg, type = 'info') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  toast.style.cssText = `
    position: fixed; bottom: 5rem; left: 50%; transform: translateX(-50%);
    background: ${type === 'error' ? '#D94F8A' : '#8E7DBE'};
    color: white; padding: .75rem 1.75rem; border-radius: 100px;
    font-family: 'DM Sans', sans-serif; font-size: .88rem; font-weight: 600;
    box-shadow: 0 8px 24px rgba(0,0,0,.18); z-index: 9999;
    animation: toastIn .3s ease; white-space: nowrap;
  `;

  const style = document.createElement('style');
  style.textContent = `@keyframes toastIn { from { opacity:0; transform: translateX(-50%) translateY(10px); } to { opacity:1; transform: translateX(-50%) translateY(0); } }`;
  document.head.appendChild(style);

  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

/* ── Chat con IA ── */
const respuestas = {
  programas: {
    keywords: ['programa', 'clase', 'disciplina', 'curso', 'ballet', 'danza', 'música', 'yoga', 'arte'],
    respuesta: `En IDAE ofrecemos los siguientes programas 🎭:\n• Ballet (desde 3 años)\n• Danza Contemporánea (desde 6 años)\n• Música: teclado, guitarra y canto\n• Danza Urbana (desde 8 años)\n• Yoga y Activación Física (todas las edades)\n• Artes y Expresión (desde 4 años)\n\n¿Cuál te interesa más? 😊`
  },
  agenda: {
    keywords: ['agend', 'inscrib', 'clase muestra', 'gratis', 'cómo', 'como', 'empez'],
    respuesta: `¡Agendar tu clase muestra es muy sencillo! 🎉\n\nSólo sube un poco en la página y llena el formulario con:\n• Tu nombre completo\n• Edad del alumno\n• Clase de interés\n• Teléfono / WhatsApp\n\n¡La clase muestra es completamente GRATIS! 🎁`
  },
  direccion: {
    keywords: ['dirección', 'donde', 'dónde', 'ubicacion', 'lugar', 'plaza', 'cómo llegar'],
    respuesta: `📍 Nos encontramos en:\n\nPlaza Tepozán #351, local "12"\nCarretera Pachuca-Tulancingo,\nMineral de la Reforma, Hgo.\n\n¡Estamos esperándote! 🏫`
  },
  horarios: {
    keywords: ['horario', 'hora', 'cuándo', 'cuando', 'disponib'],
    respuesta: `Para conocer los horarios disponibles te recomendamos contactarnos directamente:\n\n📞 771 195 0761\n✉️ idaeinstitutodedanzayartes@gmail.com\n💬 WhatsApp: 771 195 0761\n\n¡Te ayudamos a encontrar el horario perfecto para ti! ⏰`
  },
  precio: {
    keywords: ['precio', 'costo', 'cuánto', 'cuanto', 'mensualidad', 'pago', 'tarifa'],
    respuesta: `Para información sobre precios y mensualidades, te invitamos a contactarnos:\n\n📞 771 195 0761\n💬 WhatsApp: 771 195 0761\n\nTambién puedes agendar tu clase muestra GRATIS sin compromiso para conocernos primero 🎁`
  },
  default: `¡Hola! Gracias por tu pregunta 😊\n\nPuedo ayudarte con información sobre nuestros programas, cómo agendar tu clase muestra, nuestra dirección y más.\n\nTambién puedes contactarnos directamente:\n📞 771 195 0761\n✉️ idaeinstitutodedanzayartes@gmail.com`
};

function obtenerRespuesta(input) {
  const lower = input.toLowerCase();
  for (const key in respuestas) {
    if (key === 'default') continue;
    const { keywords, respuesta } = respuestas[key];
    if (keywords.some(kw => lower.includes(kw))) return respuesta;
  }
  return respuestas.default;
}

function chatPregunta(texto) {
  agregarMensaje(texto, 'user');
  document.querySelector('.chat-preguntas').style.display = 'none';
  setTimeout(() => {
    const respuesta = obtenerRespuesta(texto);
    agregarMensaje(respuesta, 'bot');
  }, 600);
}

function agregarMensaje(texto, tipo) {
  const messages = document.getElementById('chatMessages');
  const msg = document.createElement('div');
  msg.className = `chat-msg chat-msg--${tipo}`;

  const lines = texto.split('\n').filter(l => l.trim());
  const formatted = lines.map(l => `<span>${l}</span>`).join('<br>');
  msg.innerHTML = `<p>${formatted}</p>`;

  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;
}

function chatEnviar() {
  const input = document.getElementById('chatInput');
  const texto = input.value.trim();
  if (!texto) return;

  input.value = '';
  agregarMensaje(texto, 'user');

  setTimeout(() => {
    const respuesta = obtenerRespuesta(texto);
    agregarMensaje(respuesta, 'bot');
  }, 700);
}

function chatKeyPress(e) {
  if (e.key === 'Enter') chatEnviar();
}

/* ── Smooth active nav link ── */
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav__links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinkEls.forEach(a => a.style.color = '');
      const active = document.querySelector(`.nav__links a[href="#${entry.target.id}"]`);
      if (active) active.style.color = 'var(--rosa-fuerte)';
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));
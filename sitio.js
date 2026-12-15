const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('principal');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('expanded', open);
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('expanded')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
// Cierra el menú cuando el foco del teclado sale de él
nav.addEventListener('focusout', event => {
  if (nav.classList.contains('expanded') && !nav.contains(event.relatedTarget) && event.relatedTarget !== menu) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('expanded')) {
    toggleMenu(false);
    menu.focus();
  }
});

const banner = document.getElementById('banner');
const closing = document.querySelector('.closing');
const bar = document.querySelector('.booking-bar');
let pastBanner = false;
let finalVisible = false;
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.target === banner) pastBanner = entry.boundingClientRect.bottom <= 0;
    if (entry.target === closing) finalVisible = entry.isIntersecting;
  }
  bar.hidden = !pastBanner || finalVisible;
});
observer.observe(banner);
observer.observe(closing);

const slider = document.querySelector('[data-slider]');
if (slider) {
  const pause = slider.querySelector('.pause');
  pause.addEventListener('click', () => {
    const paused = slider.classList.toggle('paused');
    pause.setAttribute('aria-pressed', String(paused));
  });
}

const dialog = document.querySelector('dialog');
if (dialog) {
  const player = dialog.querySelector('.player');
  const close = dialog.querySelector('button');
  let opener;
  for (const card of document.querySelectorAll('[data-video]')) {
    card.addEventListener('click', () => {
      opener = card;
      const title = card.querySelector('b').textContent;
      const topic = card.querySelector('b + span').textContent.replace(/^Video · /, '');
      dialog.querySelector('#video-title').textContent = title;
      dialog.querySelector('.video-topic').textContent = 'Testimonio · ' + topic;
      const frame = document.createElement('iframe');
      frame.title = title;
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      frame.src = 'https://www.youtube-nocookie.com/embed/' + card.dataset.video + '?autoplay=1&rel=0';
      player.replaceChildren(frame);
      dialog.showModal();
      close.focus();
    });
  }
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    player.replaceChildren();
    opener?.focus({ preventScroll: true });
  });
}

// Carrusel de testimonios: las flechas avanzan una tarjeta
for (const pista of document.querySelectorAll('.citas-pista')) {
  const raiz = pista.closest('.citas');
  for (const btn of raiz.querySelectorAll('.citas-btn')) {
    btn.addEventListener('click', () => {
      const paso = pista.querySelector('.cita').getBoundingClientRect().width + 24;
      pista.scrollBy({ left: paso * Number(btn.dataset.dir), behavior: 'smooth' });
    });
  }
}
// Al llegar desde «Ver más», abrir ese testimonio completo
function abrirRelato() {
  const art = location.hash && document.querySelector(location.hash + '.relato');
  if (art) art.querySelector('details').open = true;
}
abrirRelato();
window.addEventListener('hashchange', abrirRelato);

function mostrarRelato() {
  const bloque = document.getElementById(location.hash.slice(1));
  if (!bloque?.matches('.archive details')) return;
  bloque.open = true;
  bloque.scrollIntoView();
}

window.addEventListener('hashchange', mostrarRelato);
document.querySelector('.jump-links')?.addEventListener('click', event => {
  const enlace = event.target.closest('a');
  if (enlace && enlace.hash === location.hash) mostrarRelato();
});
mostrarRelato();

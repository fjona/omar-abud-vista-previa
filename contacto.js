const form = document.querySelector('#correo-form');
const feedback = document.querySelector('#estado-correo');

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent('Consulta con Omar Abud');
  const body = encodeURIComponent([
    'Nombre: ' + data.get('nombre').trim(),
    'Correo: ' + data.get('correo').trim(),
    'Teléfono: ' + data.get('telefono').trim(),
    '',
    data.get('mensaje').trim(),
  ].join('\n'));
  feedback.textContent = 'Se solicitó abrir un borrador. Revisa tu aplicación de correo para enviarlo.';
  window.location.href = 'mailto:contacto@omarabud.cl?subject=' + subject + '&body=' + body;
});

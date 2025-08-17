// JS para formulario de contacto
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const message = document.getElementById('formMessage');

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Evita recarga por defecto
    message.textContent = '¡Mensaje enviado! Nos pondremos en contacto pronto.';
    message.style.color = 'green';
    form.reset();
  });
});

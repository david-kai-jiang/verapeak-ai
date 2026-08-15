document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('site-nav');
  const onScroll = () => {
    if (window.scrollY > 24) {
      nav.classList.add('nav-scrolled');
    } else {
      nav.classList.remove('nav-scrolled');
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll);

  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Envoi en cours...';

      const data = new FormData(form);

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
      })
        .then(() => {
          formStatus.textContent = 'Merci ! Votre demande a été reçue — nous vous répondrons sous 24h.';
          formStatus.classList.remove('hidden', 'text-red-400');
          formStatus.classList.add('text-cyan-300');
          if (typeof fbq === 'function') {
            fbq('track', 'Lead');
          }
          form.reset();
        })
        .catch(() => {
          formStatus.textContent = "Une erreur est survenue. Réessayez ou écrivez-nous directement à contact@verapeakai.com.";
          formStatus.classList.remove('hidden', 'text-cyan-300');
          formStatus.classList.add('text-red-400');
        })
        .finally(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        });
    });
  }
});

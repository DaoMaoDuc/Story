const header = document.querySelector('header');
const toggle = document.querySelector('#toggle');
const menu = document.querySelector('#menu');

function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 24);
}

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  header.classList.toggle('open', open);
}

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });
toggle.addEventListener('click', () => setMenu(!header.classList.contains('open')));
menu.addEventListener('click', () => setMenu(false));
document.addEventListener('click', event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      reveal.unobserve(entry.target);
    }
  }, { threshold: 0.08 });

  document.querySelectorAll('.values > div, .card, .quotes figure, #cta > div')
    .forEach(element => reveal.observe(element));
}

// Keep the telephone links as a fallback for browsers without native dialogs.
const appointmentLinks = document.querySelectorAll('[data-appointment]');
if (appointmentLinks.length && typeof HTMLDialogElement !== 'undefined') {
  const dialog = document.createElement('dialog');
  dialog.className = 'appointment';
  dialog.setAttribute('aria-labelledby', 'appointment-title');
  dialog.innerHTML = `
    <div class="appointment-panel">
      <form method="dialog">
        <button aria-label="Schließen" autofocus>×</button>
      </form>
      <p class="label">Madam Thảo</p>
      <h2 id="appointment-title">Termin vereinbaren</h2>
      <a href="tel:+4915758746791">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3H4Q2 3 3 8Q6 19 17 21Q21 22 21 19V16L16 14L14 16Q10 14 8 10L10 8Z"/></svg>
        Jetzt anrufen
      </a>
      <a href="https://wa.me/4915758746791" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17a9.5 9.5 0 1 1 4 3l-6 2Z"/><path d="M8 8q0 7 8 8l1-2-3-1-1 1M8 8l2-1 1 3-1 1"/></svg>
        Über WhatsApp
      </a>
      <a href="mailto:thai.massage.thao@gmail.com?subject=Terminanfrage">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5h20v14H2zM2 6l10 8 10-8"/></svg>
        Per E-Mail
      </a>
    </div>`;
  document.body.append(dialog);

  for (const link of appointmentLinks) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      event.preventDefault();
      if (header.classList.contains('open')) toggle.focus();
      dialog.showModal();
    });
  }

  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.closest('a')) dialog.close();
  });
}

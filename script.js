/* Golden Est Properties LLC — interactions */

// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', () => {
  const open = menu.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// Solid nav background after scrolling past the hero top
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('is-solid', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Reveal sections on scroll
const revealTargets = document.querySelectorAll(
  '.cards, .work__item, .split__text, .quote, .panel, .contact__intro, .form, .signage'
);
revealTargets.forEach((el) => el.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  revealTargets.forEach((el) => io.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('is-in'));
}

/* Contact form.
   If the form action still contains YOUR_FORM_ID, submission is intercepted and
   a friendly note is shown instead. Once you paste a real Formspree endpoint,
   the form posts normally and Formspree emails you each submission. */
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');

form.addEventListener('submit', (event) => {
  if (!form.checkValidity()) {
    event.preventDefault();
    note.classList.add('is-error');
    note.textContent = 'Please fill in your name, email, and message.';
    form.reportValidity();
    return;
  }

  if (form.getAttribute('action').includes('YOUR_FORM_ID')) {
    event.preventDefault();
    note.classList.remove('is-error');
    note.textContent =
      'Thanks — your message is ready to send. Connect a form service (see the note in index.html) or call (412) 420-8951 in the meantime.';
    form.reset();
  }
});

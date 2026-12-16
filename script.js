const menu = document.querySelector('.mobile-menu');
const menuButton = document.querySelector('.menu-btn');
const closeButton = document.querySelector('.mobile-menu .close');

function closeMenu({ restoreFocus = false } = {}) {
  if (!menu || !menuButton) return;
  menu.classList.remove('open');
  menu.setAttribute('aria-hidden', 'true');
  menu.inert = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  document.body.classList.remove('menu-open');
  if (restoreFocus) menuButton.focus();
}

function openMenu() {
  if (!menu || !menuButton) return;
  menu.classList.add('open');
  menu.setAttribute('aria-hidden', 'false');
  menu.inert = false;
  menuButton.setAttribute('aria-expanded', 'true');
  menuButton.setAttribute('aria-label', 'Close navigation');
  document.body.classList.add('menu-open');
  closeButton?.focus();
}

if (menu && menuButton) {
  menu.id ||= 'mobile-menu';
  menu.setAttribute('role', 'navigation');
  menu.setAttribute('aria-label', 'Mobile navigation');
  menuButton.setAttribute('aria-controls', menu.id);
  menu.inert = true;
  menuButton.addEventListener('click', () => {
    menu.classList.contains('open') ? closeMenu({ restoreFocus: true }) : openMenu();
  });
  closeButton?.addEventListener('click', () => closeMenu({ restoreFocus: true }));
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMenu({ restoreFocus: true }));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      closeMenu({ restoreFocus: true });
    }
  });
}

const header = document.querySelector('.header');
if (header && !header.id) header.id = 'top';
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const headerLogo = document.querySelector('.header .logo');
if (!reduceMotion && headerLogo) {
  try {
    const introKey = 'tia-experience-logo-intro-seen';
    if (!sessionStorage.getItem(introKey)) {
      sessionStorage.setItem(introKey, '1');
      headerLogo.classList.add('logo-reveal');
    }
  } catch {
    // If session storage is unavailable, leave the logo still rather than replaying the reveal.
  }
}

const revealSelector = [
  '.hero-copy',
  '.hero-meta',
  '.manifesto-main',
  '.experience-intro > div',
  '.experience-intro > p',
  '.experience-image',
  '.experience-copy',
  '.details-heading',
  '.detail-gallery figure',
  '.image-disclaimer',
  '.approach-top',
  '.approach > h2',
  '.approach-lead',
  '.process-grid article',
  '.quote-band > *',
  '.consult-copy',
  '.enquiry-form',
  '.inner-hero > div',
  '.inner-copy > div',
  '.inner-copy > p',
  '.service-list > div',
  '.inner-cta > *'
].join(',');

const revealItems = [...document.querySelectorAll(revealSelector)];
const imageItems = [...document.querySelectorAll('.experience-image img, .detail-gallery img')];
imageItems.forEach((image) => image.setAttribute('data-image-reveal', ''));
const innerHeroes = [...document.querySelectorAll('.inner-hero')];
innerHeroes.forEach((hero) => hero.setAttribute('data-image-reveal', ''));
const motionItems = [...new Set([...revealItems, ...imageItems, ...innerHeroes])];

['.process-grid', '.service-list', '.detail-gallery'].forEach((groupSelector) => {
  document.querySelectorAll(groupSelector).forEach((group) => {
    [...group.querySelectorAll('article, figure, :scope > div')].forEach((item, index) => {
      item.style.setProperty('--reveal-delay', `${Math.min(index * 100, 220)}ms`);
    });
  });
});

if (!reduceMotion && 'IntersectionObserver' in window && motionItems.length) {
  revealItems.forEach((item) => item.setAttribute('data-reveal', ''));
  document.body.classList.add('motion-ready');
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  motionItems.forEach((item) => observer.observe(item));
} else {
  motionItems.forEach((item) => item.classList.add('is-visible'));
}

const form = document.querySelector('#enquiry');
const status = document.querySelector('#form-status');
if (form) {
  const phoneInput = form.elements.namedItem('phone');
  const emailInput = form.elements.namedItem('email');
  [phoneInput, emailInput].forEach((input) => {
    input?.addEventListener('input', () => {
      phoneInput?.setCustomValidity('');
      emailInput?.setCustomValidity('');
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const phone = phoneInput?.value.trim() ?? '';
    const email = emailInput?.value.trim() ?? '';
    if (!phone && !email) {
      const message = 'Please provide either a phone number or an email address so Tia Experience can respond.';
      if (status) status.textContent = message;
      phoneInput?.setCustomValidity(message);
      phoneInput?.reportValidity();
      return;
    }

    const data = new FormData(form);
    const labels = [
      ['Name', 'name'],
      ['Phone / WhatsApp', 'phone'],
      ['Email', 'email'],
      ['Event', 'event'],
      ['Date', 'date'],
      ['Time', 'time'],
      ['Venue / location', 'venue'],
      ['Setting', 'setting'],
      ['Guest count', 'guests'],
      ['Service required', 'service'],
      ['Theme / colours', 'theme'],
      ['Budget', 'budget'],
      ['Inspiration / details', 'details']
    ];
    const message = 'TIA EXPERIENCE — EVENT CONSULTATION\n\n' +
      labels.map(([label, key]) => `${label}: ${data.get(key) || 'Not specified'}`).join('\n');

    try {
      await navigator.clipboard.writeText(message);
      if (status) {
        status.textContent = 'Your event brief has been copied. Direct delivery is not connected yet; paste the brief into your conversation with the studio.';
      }
    } catch {
      if (status) {
        status.textContent = 'Your event brief is ready, but automatic delivery is not connected yet. Please copy your details and send them through Tia Experience’s approved contact channel.';
      }
    }
  });
}

const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
const mobileLinks = mobileMenu ? [...mobileMenu.querySelectorAll('a')] : [];
let lastFocusedElement = null;

function setMenu(open) {
  if (!menuToggle || !mobileMenu) return;
  if (open) lastFocusedElement = document.activeElement;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  mobileMenu.hidden = !open;
  document.body.classList.toggle('menu-open', open);
  if (open) mobileLinks[0]?.focus();
  else (lastFocusedElement instanceof HTMLElement ? lastFocusedElement : menuToggle)?.focus();
}
menuToggle?.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
mobileLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });

function onScroll() {
  header?.classList.toggle('is-scrolled', window.scrollY > 18);
}
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const accordion = document.querySelector('[data-accordion]');
accordion?.querySelectorAll('.accordion-trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const item = trigger.closest('.accordion-item');
    const isOpen = item.classList.contains('is-open');
    accordion.querySelectorAll('.accordion-item').forEach(other => {
      other.classList.remove('is-open');
      const otherTrigger = other.querySelector('.accordion-trigger');
      const answer = other.querySelector('.accordion-answer');
      otherTrigger?.setAttribute('aria-expanded', 'false');
      if (answer) answer.hidden = true;
    });
    if (!isOpen) {
      item.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      const answer = item.querySelector('.accordion-answer');
      if (answer) answer.hidden = false;
    }
  });
});

const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px' });
  reveals.forEach(element => observer.observe(element));
} else {
  reveals.forEach(element => element.classList.add('is-visible'));
}

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.desktop-nav a')];
if ('IntersectionObserver' in window && navLinks.length) {
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => link.classList.toggle('is-active', link.getAttribute('href') === `#${id}` || (id === 'solucao' && link.getAttribute('href') === '#home')));
      }
    });
  }, { rootMargin: '-35% 0px -58% 0px' });
  sections.forEach(section => navObserver.observe(section));
}

document.querySelector('[data-year]')?.replaceChildren(String(new Date().getFullYear()));

const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
form?.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.checkValidity()) { form.reportValidity(); return; }
  const data = new FormData(form);
  const subject = encodeURIComponent(`Pedido de informação — ${data.get('name')}`);
  const body = encodeURIComponent(`Nome: ${data.get('name')}\nE-mail: ${data.get('email')}\n\nMensagem:\n${data.get('message')}`);
  formStatus.textContent = 'A preparar a sua mensagem…';
  window.location.href = `mailto:geral@credibil.co.ao?subject=${subject}&body=${body}`;
  window.setTimeout(() => { formStatus.textContent = 'Se o seu cliente de e-mail não abriu, escreva diretamente para geral@credibil.co.ao.'; }, 900);
});

// Carrossel otimizado: o primeiro slide aparece sem espera e os seguintes são preparados em segundo plano.
const heroSlides = [...document.querySelectorAll('[data-hero-slide]')];
const heroDots = [...document.querySelectorAll('[data-hero-dot]')];
const heroCount = document.querySelector('[data-hero-count]');
const heroCaption = document.querySelector('[data-hero-caption]');
const heroSlideshow = document.querySelector('[data-hero-slideshow]');
let heroIndex = 0;
let heroTimer;

function slideUrl(slide) {
  return slide?.style.backgroundImage.match(/url\(["']?([^"')]+)["']?\)/)?.[1];
}

function prepareSlide(slide, index) {
  const url = slideUrl(slide);
  if (!url) return Promise.resolve();
  const image = new Image();
  if (index === 0) image.fetchPriority = 'high';
  image.decoding = 'async';
  return new Promise(resolve => {
    image.onload = () => {
      slide.classList.add('is-loaded');
      if (image.decode) image.decode().catch(() => {}).finally(resolve);
      else resolve();
    };
    image.onerror = resolve;
    image.src = url;
  });
}

function showHeroSlide(index) {
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  const target = heroSlides[heroIndex];
  if (!target?.classList.contains('is-loaded')) return;
  if (heroCaption && target.dataset.caption) {
    heroCaption.classList.remove('is-changing');
    void heroCaption.offsetWidth;
    heroCaption.textContent = target.dataset.caption;
    heroCaption.classList.add('is-changing');
    heroSlideshow?.setAttribute('aria-label', `Galeria de imagens Credibil. Imagem ${heroIndex + 1} de ${heroSlides.length}: ${target.dataset.caption}`);
  }
  heroSlides.forEach((slide, i) => slide.classList.toggle('is-active', i === heroIndex));
  heroDots.forEach((dot, i) => {
    dot.classList.toggle('is-active', i === heroIndex);
    dot.setAttribute('aria-pressed', String(i === heroIndex));
  });
  if (heroCount) heroCount.textContent = `${String(heroIndex + 1).padStart(2, '0')} / ${String(heroSlides.length).padStart(2, '0')}`;
}

function startHeroTimer() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || heroSlides.length < 2) return;
  window.clearInterval(heroTimer);
  heroTimer = window.setInterval(() => showHeroSlide(heroIndex + 1), 5200);
}

heroDots.forEach(dot => dot.addEventListener('click', () => { showHeroSlide(Number(dot.dataset.heroDot)); startHeroTimer(); }));
heroSlideshow?.addEventListener('mouseenter', () => window.clearInterval(heroTimer));
heroSlideshow?.addEventListener('mouseleave', startHeroTimer);

// O primeiro slide é preparado imediatamente; os restantes não bloqueiam o conteúdo.
prepareSlide(heroSlides[0], 0).then(() => {
  showHeroSlide(0);
  startHeroTimer();
});
window.addEventListener('load', () => heroSlides.slice(1).forEach((slide, index) => prepareSlide(slide, index + 1)), { once: true });

// Abre apenas a imagem do conceito seleccionado; todos os painéis começam ocultos.
const conceptButtons = [...document.querySelectorAll('[data-concept-toggle]')];
const conceptPanels = conceptButtons.map(button => document.getElementById(button.getAttribute('aria-controls'))).filter(Boolean);
conceptButtons.forEach(button => {
  button.addEventListener('click', () => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const shouldOpen = button.getAttribute('aria-expanded') !== 'true';
    conceptButtons.forEach(item => item.setAttribute('aria-expanded', 'false'));
    conceptPanels.forEach(item => { item.hidden = true; });
    if (shouldOpen && panel) {
      button.setAttribute('aria-expanded', 'true');
      panel.hidden = false;
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      panel.scrollIntoView({behavior: reduceMotion ? 'auto' : 'smooth', block: 'start'});
    }
  });
});

document.documentElement.classList.add('js');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const hireBtn = document.getElementById('hire-btn');

let mouseX = 0;
let mouseY = 0;
let followerX = 0;
let followerY = 0;

if (cursor && follower && supportsFinePointer && !prefersReducedMotion) {
  document.documentElement.classList.add('has-custom-cursor');

  document.addEventListener('mousemove', event => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;
  }, { passive: true });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = `${followerX}px`;
    follower.style.top = `${followerY}px`;
    requestAnimationFrame(animateFollower);
  }

  animateFollower();

  document.querySelectorAll('a,button,.skill-card,.project-card,.about-card,.social-link').forEach(element => {
    element.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(2)';
      follower.style.transform = 'translate(-50%,-50%) scale(1.5)';
    });

    element.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      follower.style.transform = 'translate(-50%,-50%) scale(1)';
    });
  });
}

function setMenuOpen(isOpen) {
  if (!navLinks || !hamburger) return;

  navLinks.classList.toggle('open', isOpen);
  hamburger.classList.toggle('is-open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
}

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    setMenuOpen(!navLinks.classList.contains('open'));
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) setMenuOpen(false);
  });
}

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id], header[id]');
  const links = document.querySelectorAll('.nav-link[data-section]');
  let current = 'home';

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 130) current = section.id;
  });

  links.forEach(link => {
    link.classList.toggle('active', link.dataset.section === current);
  });
}

const bgText = document.querySelector('.hero-bg-text');
const heroImg = document.getElementById('hero-img');
let scrollTicking = false;

function handleScrollEffects() {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveNav();

  if (!prefersReducedMotion) {
    if (bgText) {
      bgText.style.transform = `translate(-50%, calc(-50% + ${window.scrollY * 0.2}px))`;
    }

    if (heroImg) {
      heroImg.style.transform = `translateY(${window.scrollY * 0.05}px)`;
    }
  }
}

window.addEventListener('scroll', () => {
  if (scrollTicking) return;
  scrollTicking = true;

  requestAnimationFrame(() => {
    handleScrollEffects();
    scrollTicking = false;
  });
}, { passive: true });

handleScrollEffects();

function animateCounter(element, target, duration = 1500) {
  if (element.dataset.counted === 'true') return;
  element.dataset.counted = 'true';

  if (prefersReducedMotion) {
    element.textContent = target;
    return;
  }

  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    element.textContent = Math.floor(progress * target);

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      element.textContent = target;
    }
  }

  requestAnimationFrame(tick);
}

function revealElement(element) {
  element.classList.add('visible');
  element.querySelectorAll('.stat-number').forEach(number => {
    animateCounter(number, Number.parseInt(number.dataset.target, 10) || 0);
  });
}

const reveals = document.querySelectorAll('.section, .about-card, .skill-card, .project-card, .project-detail-card, .timeline-item');
reveals.forEach(element => element.classList.add('reveal'));

const observedElements = [...document.querySelectorAll('.reveal, .stats-bar')];

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      revealElement(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  observedElements.forEach(element => observer.observe(element));
} else {
  observedElements.forEach(revealElement);
}

const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const formStatus = document.getElementById('form-status');
const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

function setSubmitState(isSubmitting, label) {
  if (!submitBtn) return;

  const text = submitBtn.querySelector('span:first-child');
  submitBtn.disabled = isSubmitting;
  if (text && label) text.textContent = label;
}

if (form) {
  form.addEventListener('submit', async event => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const endpoint = form.dataset.endpoint;
    const mailto = form.dataset.mailto || 'rafli.maulana@email.com';
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const subject = String(formData.get('subject') || '').trim() || `Portfolio inquiry from ${name || 'Visitor'}`;
    const message = String(formData.get('message') || '').trim();

    setSubmitState(true, 'Sending...');
    if (formStatus) formStatus.textContent = '';

    try {
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            ...(csrfToken ? { 'X-CSRF-TOKEN': csrfToken } : {})
          },
          body: formData
        });

        if (!response.ok) throw new Error('Contact endpoint failed');

        form.reset();
        if (formStatus) formStatus.textContent = 'Message saved. I will reply as soon as possible.';
      } else {
        const body = [
          `Name: ${name}`,
          `Email: ${email}`,
          '',
          message
        ].join('\n');

        window.location.href = `mailto:${mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        if (formStatus) formStatus.textContent = 'Email draft opened. Send it from your email app.';
      }
    } catch (error) {
      if (formStatus) formStatus.textContent = 'Message could not be sent. Please email me directly.';
    } finally {
      setSubmitState(false, 'Send Message');
    }
  });
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const href = link.getAttribute('href');
    if (!href || href === '#') return;

    const target = document.getElementById(decodeURIComponent(href.slice(1)));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    setMenuOpen(false);
  });
});

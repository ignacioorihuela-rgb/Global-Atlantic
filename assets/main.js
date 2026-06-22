/* ─── main.js — Global Atlantic Ventures ───────────────────────── */

'use strict';

// ── 1. Dynamic year in footer ────────────────────────────────────
document.querySelectorAll('#year').forEach(el => {
  el.textContent = new Date().getFullYear();
});

// ── 2. Header — sticky with scroll class ────────────────────────
(function initHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  // Make header always readable even before scroll
  header.classList.add('scrolled');

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ── 3. Mobile nav toggle ─────────────────────────────────────────
(function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (!toggle || !mobileNav) return;

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    mobileNav.setAttribute('aria-hidden', String(isOpen));
  });

  // Close nav when a link is clicked
  mobileNav.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !mobileNav.contains(e.target)) {
      toggle.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
    }
  });
})();

// ── 4. Scroll reveal — IntersectionObserver ──────────────────────
(function initReveal() {
  // Respect prefers-reduced-motion
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    // Make all reveal elements visible immediately
    document.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('is-visible');
    });
    return;
  }

  const opts = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.08,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Stagger siblings within the same parent
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal:not(.is-visible)'));
        const idx = siblings.indexOf(entry.target);
        const delay = Math.min(idx * 80, 320);

        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, delay);

        observer.unobserve(entry.target);
      }
    });
  }, opts);

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

// ── 5. Smooth anchor scroll (offset for fixed header) ────────────
(function initAnchorScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (!target) return;
      e.preventDefault();

      const headerH = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--header-h') || '76',
        10
      );

      const top = target.getBoundingClientRect().top + window.scrollY - headerH - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

// ── 6. Contact form — graceful no-backend handling ───────────────
(function initForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('[type="submit"]');
    const name = form.querySelector('#contact-name')?.value.trim();

    // Simple validation feedback
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = '#EF4444';
        valid = false;
      } else {
        field.style.borderColor = '';
      }
    });

    if (!valid) return;

    // Success state
    btn.textContent = '✓ Mensaje enviado';
    btn.style.background = '#22C55E';
    btn.style.color = '#fff';
    btn.disabled = true;

    // Note: In production, replace with actual fetch() to your backend / Formspree / etc.
    console.info('[Global Atlantic] Form submission intercepted. Wire up a backend endpoint.');

    setTimeout(() => {
      form.reset();
      btn.textContent = btn.dataset.original || btn.textContent;
      btn.style.background = '';
      btn.style.color = '';
      btn.disabled = false;
    }, 4000);
  });
})();

// ── 7. Active nav link on scroll (spy) ──────────────────────────
(function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const headerH = 80;

  const activateLink = (id) => {
    navLinks.forEach(link => {
      link.style.color = link.getAttribute('href') === `#${id}`
        ? 'var(--white)'
        : '';
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        activateLink(entry.target.id);
      }
    });
  }, {
    rootMargin: `-${headerH}px 0px -60% 0px`,
    threshold: 0,
  });

  sections.forEach(s => observer.observe(s));
})();

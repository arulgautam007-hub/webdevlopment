/* ============================================================
   ALEX RIVERA — DEVELOPER PORTFOLIO
   script.js
   ============================================================ */

'use strict';

/* ── 1. LOADER ─────────────────────────────────────────────── */
(function initLoader() {
  const loader = document.getElementById('loader');
  const bar    = loader?.querySelector('.loader__bar');
  if (!loader || !bar) return;

  // Animate bar width to 80% quickly, then finish on load
  bar.style.width = '70%';

  window.addEventListener('load', () => {
    bar.style.width = '100%';
    setTimeout(() => {
      loader.classList.add('done');
      // Remove from DOM after fade to keep it clean
      setTimeout(() => loader.remove(), 700);
    }, 300);
  });
})();


/* ── 2. STICKY NAVBAR — scroll classes & active link ─────── */
(function initNav() {
  const nav        = document.getElementById('nav');
  const navLinks   = document.querySelectorAll('.nav__link');
  const sections   = document.querySelectorAll('section[id]');

  if (!nav) return;

  // Add/remove .scrolled when user scrolls past threshold
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
    highlightActiveLink();
  };

  // Determine which section is in the viewport centre
  function highlightActiveLink() {
    const scrollMid = window.scrollY + window.innerHeight / 2;

    let current = '';
    sections.forEach(sec => {
      if (sec.offsetTop <= scrollMid) current = sec.id;
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', href === current);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();


/* ── 3. MOBILE MENU ─────────────────────────────────────────── */
(function initMobileMenu() {
  const burger     = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-menu__link');

  if (!burger || !mobileMenu) return;

  const toggleMenu = (force) => {
    const isOpen = typeof force === 'boolean' ? force : !burger.classList.contains('open');
    burger.classList.toggle('open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.classList.toggle('open', isOpen);
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  burger.addEventListener('click', () => toggleMenu());

  // Close when any mobile link is clicked
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (mobileMenu.classList.contains('open') &&
        !mobileMenu.contains(e.target) &&
        !burger.contains(e.target)) {
      toggleMenu(false);
    }
  });
})();


/* ── 4. SCROLL-REVEAL ANIMATIONS ───────────────────────────── */
(function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // animate once
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
  );

  elements.forEach(el => observer.observe(el));
})();


/* ── 5. FOOTER YEAR ─────────────────────────────────────────── */
(function setYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();


/* ── 6. CONTACT FORM ─────────────────────────────────────────
   • Client-side validation
   • AJAX submit to Formspree (no page reload)
   • Shows success / error feedback
   ─────────────────────────────────────────────────────────── */
(function initContactForm() {
  const form       = document.getElementById('contactForm');
  const submitBtn  = document.getElementById('submitBtn');
  const successMsg = document.getElementById('successMsg');
  const errorMsg   = document.getElementById('errorMsg');

  if (!form) return;

  /* ---- helpers ---- */
  const getField  = id => document.getElementById(id);
  const getError  = id => document.getElementById(id + 'Error');

  const showError = (fieldId, msg) => {
    const field = getField(fieldId);
    const err   = getError(fieldId);
    if (field) field.classList.add('error');
    if (err)   err.textContent = msg;
  };

  const clearError = (fieldId) => {
    const field = getField(fieldId);
    const err   = getError(fieldId);
    if (field) field.classList.remove('error');
    if (err)   err.textContent = '';
  };

  const clearAllErrors = () => {
    ['name', 'email', 'message'].forEach(clearError);
    successMsg.classList.remove('visible');
    errorMsg.classList.remove('visible');
  };

  /* Live clear-on-type */
  ['name', 'email', 'message'].forEach(id => {
    const field = getField(id);
    if (field) field.addEventListener('input', () => clearError(id));
  });

  /* ---- validation ---- */
  function validate() {
    const name    = getField('name')?.value.trim();
    const email   = getField('email')?.value.trim();
    const message = getField('message')?.value.trim();
    let valid = true;

    if (!name || name.length < 2) {
      showError('name', 'Please enter your full name (at least 2 characters).');
      valid = false;
    }

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRe.test(email)) {
      showError('email', 'Please enter a valid email address.');
      valid = false;
    }

    if (!message || message.length < 10) {
      showError('message', 'Message must be at least 10 characters.');
      valid = false;
    }

    return valid;
  }

  /* ---- submit ---- */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();       // prevent full page reload
    clearAllErrors();

    if (!validate()) return;

    // Loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    const data = new FormData(form);

    try {
      const res = await fetch(form.action, {
        method:  'POST',
        body:    data,
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        // Success
        successMsg.classList.add('visible');
        form.reset();
        // Scroll feedback into view on mobile
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        const json = await res.json().catch(() => ({}));
        if (json?.errors) {
          // Formspree field-level errors
          json.errors.forEach(err => {
            if (err.field) showError(err.field, err.message);
          });
        } else {
          errorMsg.classList.add('visible');
        }
      }
    } catch (err) {
      // Network error
      console.error('Form submit error:', err);
      errorMsg.classList.add('visible');
    } finally {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
    }
  });
})();


/* ── 7. SMOOTH SCROLL POLYFILL (for older browsers) ──────── */
(function smoothScrollFallback() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      // Native smooth scroll via CSS handles most browsers;
      // this is a fallback for those that don't support scroll-behavior.
      if (!CSS.supports('scroll-behavior', 'smooth')) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();

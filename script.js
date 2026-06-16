/**
 * Pastors Children Network — Main Script
 */

(function () {
  'use strict';

  document.documentElement.classList.add('js');

  /* --- DOM References --- */
  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav__link');
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  const valueCards = document.querySelectorAll('.value-card');
  const contactForm = document.getElementById('contactForm');
  const revealElements = document.querySelectorAll('.reveal');

  /* --- Mobile Nav Overlay --- */
  const overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  overlay.setAttribute('aria-hidden', 'true');
  document.body.appendChild(overlay);

  /* --- Mobile Menu --- */
  function openNav() {
    document.body.classList.add('nav-open');
    navToggle.setAttribute('aria-expanded', 'true');
    overlay.setAttribute('aria-hidden', 'false');
  }

  function closeNav() {
    document.body.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
    overlay.setAttribute('aria-hidden', 'true');
  }

  function toggleNav() {
    if (document.body.classList.contains('nav-open')) {
      closeNav();
    } else {
      openNav();
    }
  }

  navToggle.addEventListener('click', toggleNav);
  overlay.addEventListener('click', closeNav);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });

  /* --- Smooth Scrolling --- */
  anchorLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      closeNav();

      var headerOffset = header.offsetHeight;
      var targetPosition = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      var sectionId = targetId.replace('#', '');

      window.scrollTo({ top: targetPosition, behavior: 'smooth' });

      setTimeout(function () {
        revealSection(sectionId);
        revealInView();
      }, 400);

      setTimeout(function () {
        revealSection(sectionId);
        revealInView();
      }, 900);
    });
  });

  /* --- Header Shadow on Scroll --- */
  function handleScroll() {
    if (window.scrollY > 10) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
    updateActiveNavLink();
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* --- Active Nav Link --- */
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNavLink() {
    const scrollPos = window.scrollY + header.offsetHeight + 50;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove('nav__link--active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('nav__link--active');
          }
        });
      }
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  /* --- Scroll Reveal (IntersectionObserver) --- */
  function revealElement(el) {
    el.classList.add('visible');
  }

  function revealInView() {
    revealElements.forEach(function (el) {
      if (el.classList.contains('visible')) return;
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 20 && rect.bottom > 20) {
        revealElement(el);
      }
    });
  }

  function revealSection(sectionId) {
    if (!sectionId) return;
    var section = document.getElementById(sectionId);
    if (!section) return;
    section.querySelectorAll('.reveal').forEach(revealElement);
  }

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 50px 0px' }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  revealInView();
  window.addEventListener('load', revealInView);
  window.addEventListener('scroll', revealInView, { passive: true });

  /* --- Interactive Value Cards --- */
  function toggleValueCard(card) {
    const isActive = card.classList.contains('active');

    valueCards.forEach(function (c) {
      c.classList.remove('active');
      c.setAttribute('aria-expanded', 'false');
    });

    if (!isActive) {
      card.classList.add('active');
      card.setAttribute('aria-expanded', 'true');
    }
  }

  valueCards.forEach(function (card) {
    card.addEventListener('click', function () {
      toggleValueCard(card);
    });

    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleValueCard(card);
      }
    });
  });

  /* --- Contact Form Validation --- */
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const formSuccess = document.getElementById('formSuccess');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(input, errorEl, message) {
    input.classList.add('error');
    errorEl.textContent = message;
  }

  function clearError(input, errorEl) {
    input.classList.remove('error');
    errorEl.textContent = '';
  }

  function validateName() {
    const value = nameInput.value.trim();
    if (!value) {
      showError(nameInput, nameError, 'Name is required.');
      return false;
    }
    if (value.length < 2) {
      showError(nameInput, nameError, 'Name must be at least 2 characters.');
      return false;
    }
    clearError(nameInput, nameError);
    return true;
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      showError(emailInput, emailError, 'Email is required.');
      return false;
    }
    if (!emailRegex.test(value)) {
      showError(emailInput, emailError, 'Please enter a valid email address.');
      return false;
    }
    clearError(emailInput, emailError);
    return true;
  }

  function validateMessage() {
    const value = messageInput.value.trim();
    if (!value) {
      showError(messageInput, messageError, 'Message is required.');
      return false;
    }
    if (value.length < 10) {
      showError(messageInput, messageError, 'Message must be at least 10 characters.');
      return false;
    }
    clearError(messageInput, messageError);
    return true;
  }

  nameInput.addEventListener('blur', validateName);
  emailInput.addEventListener('blur', validateEmail);
  messageInput.addEventListener('blur', validateMessage);

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    formSuccess.hidden = true;

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (isNameValid && isEmailValid && isMessageValid) {
      formSuccess.hidden = false;
      contactForm.reset();
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

})();

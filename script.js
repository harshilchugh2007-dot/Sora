/* ============================================================
   PHANTOM MOTORS – Premium Sports Car Website
   script.js – Anti-Gravity Physics, Drag, Scroll Animations,
                Form Validation, Navigation, Animated Counters
   ============================================================ */

/* ---------- Wait for DOM to load ---------- */
document.addEventListener('DOMContentLoaded', () => {

  // =============================================
  // PAGE LOADER
  // =============================================
  const loader = document.querySelector('.page-loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('loaded'), 600);
    });
    // Fallback – hide loader after 3s even if images don't load
    setTimeout(() => loader.classList.add('loaded'), 3000);
  }

  // =============================================
  // NAVBAR – Scroll Effect & Mobile Toggle
  // =============================================
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navOverlay = document.querySelector('.nav-overlay');

  // Add "scrolled" class when page scrolls past 80px
  function handleNavScroll() {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavScroll);
  handleNavScroll(); // Run once on load

  // Mobile hamburger toggle
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
      if (navOverlay) navOverlay.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
  }

  // Close mobile nav when clicking a link
  if (navLinks) {
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        if (navOverlay) navOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // Close mobile nav when clicking the overlay
  if (navOverlay) {
    navOverlay.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
      navOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  // =============================================
  // ACTIVE NAV LINK HIGHLIGHT
  // =============================================
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // =============================================
  // SCROLL-TRIGGERED REVEAL ANIMATIONS
  // =============================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target); // Only trigger once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // =============================================
  // ANIMATED COUNTERS (for Performance page)
  // =============================================
  const counters = document.querySelectorAll('[data-count]');

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const prefix = el.getAttribute('data-prefix') || '';
    const duration = 2000; // ms
    const startTime = performance.now();
    const startValue = 0;

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(startValue + (target - startValue) * easeOut);
      el.textContent = prefix + currentValue.toLocaleString() + suffix;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    }

    requestAnimationFrame(updateCounter);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));

  // =============================================
  // PERFORMANCE BARS (animated width)
  // =============================================
  const perfBars = document.querySelectorAll('.perf-bar-fill');

  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const targetWidth = entry.target.getAttribute('data-width');
        entry.target.style.width = targetWidth + '%';
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  perfBars.forEach(bar => barObserver.observe(bar));

  // =============================================
  // ANTI-GRAVITY PHYSICS ENGINE
  // =============================================
  // This applies a floating physics effect to elements with
  // the class "antigravity-physics". Each element floats with
  // unique sine-wave oscillation to simulate anti-gravity.

  const antigravityElements = document.querySelectorAll('.antigravity-physics');
  const antigravityState = [];

  antigravityElements.forEach((el, index) => {
    // Give each element unique motion parameters
    antigravityState.push({
      el: el,
      x: 0,
      y: 0,
      baseX: 0,
      baseY: 0,
      speedX: 0.3 + Math.random() * 0.7,
      speedY: 0.4 + Math.random() * 0.6,
      amplitudeX: 8 + Math.random() * 15,
      amplitudeY: 10 + Math.random() * 20,
      phase: Math.random() * Math.PI * 2,
      rotation: 0,
      rotSpeed: (Math.random() - 0.5) * 0.5
    });

    // Position the element with transform so it doesn't affect layout
    el.style.willChange = 'transform';
  });

  let antigravityAnimFrame;
  let startTime = performance.now();

  function updateAntigravity(currentTime) {
    const elapsed = (currentTime - startTime) / 1000; // seconds

    antigravityState.forEach(state => {
      state.x = Math.sin(elapsed * state.speedX + state.phase) * state.amplitudeX;
      state.y = Math.cos(elapsed * state.speedY + state.phase) * state.amplitudeY;
      state.rotation = Math.sin(elapsed * state.rotSpeed) * 3;

      state.el.style.transform =
        `translate(${state.x}px, ${state.y}px) rotate(${state.rotation}deg)`;
    });

    antigravityAnimFrame = requestAnimationFrame(updateAntigravity);
  }

  if (antigravityElements.length > 0) {
    antigravityAnimFrame = requestAnimationFrame(updateAntigravity);
  }

  // =============================================
  // DRAGGABLE COMPONENTS
  // =============================================
  const draggables = document.querySelectorAll('.draggable');

  draggables.forEach(el => {
    let isDragging = false;
    let startX, startY, initialX, initialY;
    let currentX = 0, currentY = 0;

    function onDragStart(e) {
      isDragging = true;
      el.classList.add('dragging');

      const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
      const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;

      startX = clientX;
      startY = clientY;
      initialX = currentX;
      initialY = currentY;
    }

    function onDragMove(e) {
      if (!isDragging) return;
      e.preventDefault();

      const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
      const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;

      const dx = clientX - startX;
      const dy = clientY - startY;

      currentX = initialX + dx;
      currentY = initialY + dy;

      el.style.transform = `translate(${currentX}px, ${currentY}px)`;
    }

    function onDragEnd() {
      if (!isDragging) return;
      isDragging = false;
      el.classList.remove('dragging');

      // Spring-back animation (optional, snaps back slowly)
      // Uncomment the following to make elements snap back:
      // el.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
      // currentX = 0;
      // currentY = 0;
      // el.style.transform = `translate(0px, 0px)`;
      // setTimeout(() => el.style.transition = '', 500);
    }

    // Mouse events
    el.addEventListener('mousedown', onDragStart);
    document.addEventListener('mousemove', onDragMove);
    document.addEventListener('mouseup', onDragEnd);

    // Touch events
    el.addEventListener('touchstart', onDragStart, { passive: false });
    document.addEventListener('touchmove', onDragMove, { passive: false });
    document.addEventListener('touchend', onDragEnd);
  });

  // =============================================
  // BUTTON RIPPLE EFFECT
  // =============================================
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // =============================================
  // PARTICLES GENERATOR
  // =============================================
  const particlesContainer = document.querySelector('.particles-container');

  if (particlesContainer) {
    const particleCount = 30;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (8 + Math.random() * 12) + 's';
      particle.style.animationDelay = (Math.random() * 10) + 's';
      particle.style.width = (2 + Math.random() * 4) + 'px';
      particle.style.height = particle.style.width;
      particlesContainer.appendChild(particle);
    }
  }

  // =============================================
  // FORM VALIDATION (Test Drive & Contact)
  // =============================================

  /**
   * Validates a single form field and shows/hides error message.
   * @param {HTMLElement} input - The input element to validate
   * @returns {boolean} Whether the field is valid
   */
  function validateField(input) {
    const value = input.value.trim();
    const type = input.type;
    const name = input.name;
    let isValid = true;
    let errorMsg = '';

    // Required check
    if (input.hasAttribute('required') && value === '') {
      isValid = false;
      errorMsg = 'This field is required.';
    }
    // Email validation
    else if (type === 'email' && value !== '') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        isValid = false;
        errorMsg = 'Please enter a valid email address.';
      }
    }
    // Phone validation
    else if ((type === 'tel' || name === 'phone') && value !== '') {
      const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\./0-9]{6,15}$/;
      if (!phoneRegex.test(value)) {
        isValid = false;
        errorMsg = 'Please enter a valid phone number.';
      }
    }
    // Date validation (must be in the future)
    else if (type === 'date' && value !== '') {
      const selectedDate = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        isValid = false;
        errorMsg = 'Please select a future date.';
      }
    }
    // Select validation
    else if (input.tagName === 'SELECT' && input.hasAttribute('required') && value === '') {
      isValid = false;
      errorMsg = 'Please select an option.';
    }

    // Show or hide error
    const errorElement = input.parentElement.querySelector('.error-msg');
    if (!isValid) {
      input.classList.add('error');
      if (errorElement) {
        errorElement.textContent = errorMsg;
        errorElement.style.display = 'block';
      }
    } else {
      input.classList.remove('error');
      if (errorElement) {
        errorElement.style.display = 'none';
      }
    }

    return isValid;
  }

  /**
   * Set up form validation for a given form element
   * @param {string} formId - The ID of the form element
   */
  function setupFormValidation(formId) {
    const form = document.getElementById(formId);
    if (!form) return;

    const inputs = form.querySelectorAll('input, select, textarea');
    const successDiv = form.parentElement.querySelector('.form-success');

    // Real-time validation on blur
    inputs.forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      // Clear error on input
      input.addEventListener('input', () => {
        if (input.classList.contains('error')) {
          validateField(input);
        }
      });
    });

    // Form submission
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let allValid = true;

      inputs.forEach(input => {
        if (!validateField(input)) {
          allValid = false;
        }
      });

      if (allValid) {
        // Hide form, show success message
        form.style.display = 'none';
        if (successDiv) {
          successDiv.classList.add('show');
        }
      } else {
        // Scroll to first error
        const firstError = form.querySelector('.error');
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
          firstError.focus();
        }
      }
    });
  }

  // Initialize form validation for both forms
  setupFormValidation('testdriveForm');
  setupFormValidation('contactForm');

  // =============================================
  // GALLERY – ANTI-GRAVITY HOVER
  // =============================================
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;

      item.style.transform =
        `perspective(600px) translateY(-12px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    item.addEventListener('mouseleave', () => {
      item.style.transform = '';
    });
  });

  // =============================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // =============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // =============================================
  // GRAVITY FALL ANIMATION ON PAGE LOAD
  // =============================================
  const gravityElements = document.querySelectorAll('.gravity-fall');
  gravityElements.forEach((el, i) => {
    el.style.animationDelay = (i * 0.15) + 's';
  });

});

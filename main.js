/* =====================
   JURI ASSOCIADOS — JS
   ===================== */

document.addEventListener('DOMContentLoaded', () => {

  // ========================
  // NAVBAR SCROLL BEHAVIOR
  // ========================
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  // Active nav link based on scroll position
  function updateActiveLink() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY >= sectionTop - 120) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', () => {
    handleNavbarScroll();
    updateActiveLink();
  }, { passive: true });

  handleNavbarScroll();

  // ========================
  // MOBILE DRAWER
  // ========================
  const hamburger = document.getElementById('hamburger');
  const drawer = document.getElementById('drawer');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const drawerClose = document.getElementById('drawerClose');
  const drawerLinks = document.querySelectorAll('.drawer-link, .drawer-cta');

  function openDrawer() {
    drawer.classList.add('open');
    drawerOverlay.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    drawerOverlay.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', openDrawer);
  drawerClose.addEventListener('click', closeDrawer);
  drawerOverlay.addEventListener('click', closeDrawer);
  drawerLinks.forEach(link => link.addEventListener('click', closeDrawer));

  // ========================
  // SCROLL REVEAL
  // ========================
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ========================
  // ANIMATED COUNTERS
  // ========================
  const counterElements = document.querySelectorAll('.counter-number');

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2200;
    const startTime = performance.now();
    const easeOut = t => 1 - Math.pow(1 - t, 3);

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.round(easeOut(progress) * target);
      el.textContent = prefix + value.toLocaleString('pt-BR') + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  counterElements.forEach(el => counterObserver.observe(el));

  // ========================
  // TESTIMONIALS CAROUSEL
  // ========================
  const track = document.getElementById('testimonialsTrack');
  const cards = track ? track.querySelectorAll('.testimonial-card') : [];
  const dotsContainer = document.getElementById('sliderDots');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (cards.length && track) {
    let currentIndex = 0;
    let visibleCount = 3;
    let autoplayInterval;

    function getVisibleCount() {
      if (window.innerWidth <= 768) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    }

    function getTotalSlides() {
      return Math.max(0, cards.length - visibleCount);
    }

    function createDots() {
      dotsContainer.innerHTML = '';
      const totalSlides = getTotalSlides();
      for (let i = 0; i <= totalSlides; i++) {
        const dot = document.createElement('button');
        dot.classList.add('slider-dot');
        dot.setAttribute('aria-label', `Depoimento ${i + 1}`);
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
      }
    }

    function updateDots() {
      const dots = dotsContainer.querySelectorAll('.slider-dot');
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
      });
    }

    function goToSlide(index) {
      visibleCount = getVisibleCount();
      const maxIndex = getTotalSlides();
      currentIndex = Math.max(0, Math.min(index, maxIndex));
      const cardWidth = cards[0].getBoundingClientRect().width;
      const gap = 24;
      track.style.transform = `translateX(-${currentIndex * (cardWidth + gap)}px)`;
      updateDots();
    }

    function nextSlide() {
      visibleCount = getVisibleCount();
      const maxIndex = getTotalSlides();
      goToSlide(currentIndex >= maxIndex ? 0 : currentIndex + 1);
    }

    function prevSlide() {
      visibleCount = getVisibleCount();
      const maxIndex = getTotalSlides();
      goToSlide(currentIndex <= 0 ? maxIndex : currentIndex - 1);
    }

    function startAutoplay() {
      autoplayInterval = setInterval(nextSlide, 5000);
    }
    function stopAutoplay() {
      clearInterval(autoplayInterval);
    }

    nextBtn.addEventListener('click', () => { stopAutoplay(); nextSlide(); startAutoplay(); });
    prevBtn.addEventListener('click', () => { stopAutoplay(); prevSlide(); startAutoplay(); });

    // Touch / swipe support
    let touchStartX = 0;
    track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; stopAutoplay(); }, { passive: true });
    track.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) diff > 0 ? nextSlide() : prevSlide();
      startAutoplay();
    });

    window.addEventListener('resize', () => {
      visibleCount = getVisibleCount();
      createDots();
      goToSlide(0);
    });

    // Initialize
    visibleCount = getVisibleCount();
    createDots();
    startAutoplay();

    // Update card widths for proper sizing
    function updateCardSize() {
      visibleCount = getVisibleCount();
      const container = track.parentElement;
      const containerWidth = container.getBoundingClientRect().width;
      const gap = 24;
      const cardWidth = (containerWidth - gap * (visibleCount - 1)) / visibleCount;
      cards.forEach(card => {
        card.style.minWidth = `${cardWidth}px`;
      });
      goToSlide(currentIndex);
    }

    const resizeObserver = new ResizeObserver(updateCardSize);
    resizeObserver.observe(track.parentElement);
    updateCardSize();
  }

  // ========================
  // CONTACT FORM
  // ========================
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('submitBtn');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validation
      const nome = document.getElementById('nome');
      const email = document.getElementById('email');
      const telefone = document.getElementById('telefone');
      const area = document.getElementById('area');
      let valid = true;

      [nome, email, telefone, area].forEach(el => {
        if (!el.value.trim()) {
          el.style.borderColor = '#e74c3c';
          valid = false;
          el.addEventListener('input', () => { el.style.borderColor = ''; }, { once: true });
        }
      });

      if (!valid) return;

      // Simulate submission
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';

      setTimeout(() => {
        form.style.opacity = '0';
        form.style.transform = 'scale(0.98)';
        form.style.transition = 'all 0.3s ease';
        setTimeout(() => {
          form.style.display = 'none';
          formSuccess.classList.add('show');
        }, 300);
      }, 1200);
    });
  }

  // ========================
  // SMOOTH SCROLL FOR ANCHORS
  // ========================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      const target = document.querySelector(href);
      if (target && href !== '#') {
        e.preventDefault();
        const navOffset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 80;
        const top = target.getBoundingClientRect().top + window.scrollY - navOffset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ========================
  // WHATSAPP TOOLTIP
  // ========================
  const waBtn = document.getElementById('whatsappFloat');
  if (waBtn) {
    // Show tooltip on hover
    const tooltip = document.createElement('div');
    tooltip.style.cssText = `
      position: absolute; right: 70px; top: 50%;
      transform: translateY(-50%);
      background: #111; color: white;
      padding: 6px 12px; border-radius: 6px;
      font-size: 0.82rem; white-space: nowrap;
      font-family: 'DM Sans', sans-serif;
      opacity: 0; transition: opacity 0.2s ease;
      pointer-events: none;
    `;
    tooltip.textContent = 'Fale pelo WhatsApp';
    waBtn.appendChild(tooltip);

    waBtn.addEventListener('mouseenter', () => { tooltip.style.opacity = '1'; });
    waBtn.addEventListener('mouseleave', () => { tooltip.style.opacity = '0'; });
  }

});

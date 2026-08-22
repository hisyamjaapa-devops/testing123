(() => {
  // Mobile Navigation Overlay & Behavior
  const menuBtn = document.querySelector('.menu-btn');
  const mainNav = document.querySelector('.main-nav');
  const navBackdrop = document.getElementById('navBackdrop');

  if (menuBtn && mainNav) {
    const openMenu = () => {
      mainNav.classList.add('open');
      if (navBackdrop) navBackdrop.classList.add('open');
      menuBtn.setAttribute('aria-expanded', 'true');
      menuBtn.setAttribute('aria-label', 'Tutup menu');
      document.body.classList.add('nav-open');
    };

    const closeMenu = () => {
      mainNav.classList.remove('open');
      if (navBackdrop) navBackdrop.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'Buka menu');
      document.body.classList.remove('nav-open');
    };

    const toggleMenu = () => {
      if (mainNav.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    };

    menuBtn.addEventListener('click', toggleMenu);

    if (navBackdrop) {
      navBackdrop.addEventListener('click', closeMenu);
    }

    // Auto-close menu when clicking any nav link while preserving anchor scroll
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (mainNav.classList.contains('open')) {
          closeMenu();
        }
      });
    });

    // Close menu on Escape keypress
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && mainNav.classList.contains('open')) {
        closeMenu();
        menuBtn.focus();
      }
    });

    // Reset mobile menu and restore scrolling if viewport resized above mobile breakpoint
    window.addEventListener('resize', () => {
      if (window.innerWidth > 760 && mainNav.classList.contains('open')) {
        closeMenu();
      }
    }, { passive: true });
  }

  // Footer Dynamic Copyright Year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Quick WhatsApp Quote Form
  const quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', event => {
      event.preventDefault();

      const qName = document.getElementById('qName');
      const qDevice = document.getElementById('qDevice');
      const qService = document.getElementById('qService');
      const qProblem = document.getElementById('qProblem');

      const nameVal = qName ? qName.value.trim() : '';
      const deviceVal = qDevice ? qDevice.value.trim() : '';
      const serviceVal = qService ? qService.value : '';
      const problemVal = qProblem ? qProblem.value.trim() : '';

      const messageText = `Hi Syam PC Care, saya ${nameVal}.\n\nDevice/Model: ${deviceVal}\nServis: ${serviceVal}\nMasalah: ${problemVal}\n\nBoleh bantu semak dan bagi anggaran?`;
      const waUrl = `https://wa.me/60127103146?text=${encodeURIComponent(messageText)}`;

      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // Lightbox Dialog Controls
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCloseBtn = document.querySelector('.lightbox-close');

  if (lightbox && lightboxImage) {
    document.querySelectorAll('[data-lightbox]').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const imagePath = trigger.getAttribute('data-lightbox');
        if (imagePath) {
          lightboxImage.src = imagePath;
          if (typeof lightbox.showModal === 'function') {
            lightbox.showModal();
          }
        }
      });
    });

    if (lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener('click', () => {
        if (typeof lightbox.close === 'function') {
          lightbox.close();
        }
      });
    }

    // Close lightbox on backdrop click
    lightbox.addEventListener('click', event => {
      if (event.target === lightbox && typeof lightbox.close === 'function') {
        lightbox.close();
      }
    });

    // Close lightbox safely on Escape keypress
    lightbox.addEventListener('keydown', event => {
      if (event.key === 'Escape' && typeof lightbox.close === 'function') {
        lightbox.close();
      }
    });
  }

  // Intersection Observer for Reveal Scroll Animations
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll('.reveal').forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    // Fallback if IntersectionObserver is not supported
    document.querySelectorAll('.reveal').forEach(element => {
      element.classList.add('visible');
    });
  }

  // Back-to-Top Button with Safe Null Checking
  const backTopBtn = document.querySelector('.back-top');
  if (backTopBtn) {
    window.addEventListener('scroll', () => {
      const scrollThreshold = window.scrollY || document.documentElement.scrollTop;
      backTopBtn.classList.toggle('show', scrollThreshold > 600);
    }, { passive: true });

    backTopBtn.addEventListener('click', () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'instant' : 'smooth' });
    });
  }
})();

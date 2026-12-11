document.addEventListener('DOMContentLoaded', () => {
  // Sticky Header on Scroll & Hero Background Zoom effect
  const header = document.querySelector('header');
  const heroBg = document.querySelector('.hero-bg');
  
  if (heroBg) {
    // Add loaded class to scale image down smoothly after initial load
    setTimeout(() => {
      heroBg.classList.add('loaded');
    }, 150);
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Navigation Menu Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when links are clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // Active Menu Link highlighting on Scroll
  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 150; // offset

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Reveal Animations on Scroll
  const revealElements = document.querySelectorAll('.reveal');
  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;
    revealElements.forEach(el => {
      const elTop = el.getBoundingClientRect().top;
      if (elTop < triggerBottom) {
        el.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Trigger once on load to show elements in viewport

  // Gallery Lightbox Modal
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.querySelector('.lightbox-img');
  const lightboxClose = document.querySelector('.lightbox-close');

  if (galleryItems.length > 0 && lightbox && lightboxImg) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').src;
        lightboxImg.src = imgSrc;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Disable page scrolling when lightbox open
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = 'auto'; // Re-enable page scrolling
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  // Cookie Consent Banner & Google Consent Mode v2
  const cookieBanner = document.getElementById('cookieBanner');
  const cookieAccept = document.getElementById('cookieAccept');
  const cookieDecline = document.getElementById('cookieDecline');
  const openCookieSettings = document.getElementById('openCookieSettings');
  const CONSENT_STORAGE_KEY = 'ocs_cookie_consent';

  const getStoredConsent = () => {
    try {
      return localStorage.getItem(CONSENT_STORAGE_KEY);
    } catch (e) {
      return null;
    }
  };

  const saveConsent = (status) => {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, status);
    } catch (e) {
      // Ignore storage errors in restricted browsing modes
    }
  };

  const applyConsent = (status) => {
    const state = status === 'granted' ? 'granted' : 'denied';
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        ad_storage: state,
        ad_user_data: state,
        ad_personalization: state,
        analytics_storage: state
      });
    } else {
      window.dataLayer.push('consent', 'update', {
        ad_storage: state,
        ad_user_data: state,
        ad_personalization: state,
        analytics_storage: state
      });
    }
    window.dataLayer.push({
      event: 'cookie_consent_update',
      cookie_consent: state
    });
  };

  const showCookieBanner = () => {
    if (!cookieBanner) return;
    cookieBanner.hidden = false;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        cookieBanner.classList.add('visible');
      });
    });
  };

  const hideCookieBanner = () => {
    if (!cookieBanner) return;
    cookieBanner.classList.remove('visible');
    setTimeout(() => {
      if (!cookieBanner.classList.contains('visible')) {
        cookieBanner.hidden = true;
      }
    }, 350);
  };

  if (cookieBanner) {
    const storedConsent = getStoredConsent();
    if (!storedConsent) {
      setTimeout(showCookieBanner, 400);
    }

    if (cookieAccept) {
      cookieAccept.addEventListener('click', () => {
        saveConsent('granted');
        applyConsent('granted');
        hideCookieBanner();
      });
    }

    if (cookieDecline) {
      cookieDecline.addEventListener('click', () => {
        saveConsent('denied');
        applyConsent('denied');
        hideCookieBanner();
      });
    }

    if (openCookieSettings) {
      openCookieSettings.addEventListener('click', () => {
        showCookieBanner();
      });
    }
  }
});

/* =================================================
   MAISON CACAO — Premium Interactions & Animations
   ================================================= */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // -------------------------
  // 1. Scroll Header Effect
  // -------------------------
  const header = document.getElementById('header');
  const heroSection = document.getElementById('hero');

  const handleHeaderScroll = () => {
    const scrollY = window.scrollY;
    if (scrollY > 60) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  };

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll(); // Run once on load

  // -------------------------
  // 2. Mobile Menu Toggle
  // -------------------------
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav__link');

  const toggleMobileMenu = () => {
    const isOpen = mobileNav.classList.toggle('active');
    hamburgerBtn.classList.toggle('active');
    hamburgerBtn.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  hamburgerBtn.addEventListener('click', toggleMobileMenu);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('active');
      hamburgerBtn.classList.remove('active');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // -------------------------
  // 3. Smooth Anchor Scrolling
  // -------------------------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();

      const headerHeight = header.offsetHeight;
      const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      // Update active nav link
      document.querySelectorAll('.header__nav-link').forEach(link => {
        link.classList.remove('header__nav-link--active');
      });
      const correspondingNavLink = document.querySelector(`.header__nav-link[href="${targetId}"]`);
      if (correspondingNavLink) {
        correspondingNavLink.classList.add('header__nav-link--active');
      }
    });
  });

  // -------------------------
  // 4. Active Nav Link on Scroll
  // -------------------------
  const sections = document.querySelectorAll('section[id]');

  const updateActiveNav = () => {
    const scrollY = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        document.querySelectorAll('.header__nav-link').forEach(link => {
          link.classList.remove('header__nav-link--active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('header__nav-link--active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // -------------------------
  // 5. Scroll Reveal Animation
  // -------------------------
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // -------------------------
  // 6. Cinematic Hero Animation (Image Sequence)
  // -------------------------
  const canvas = document.getElementById('heroCanvas');
  const context = canvas?.getContext('2d');

  if (canvas && context) {
    const frameCount = 40;
    const currentFrame = index => (
      `hero/hero-animations/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`
    );

    const images = [];
    const heroAnimation = {
      frame: 0
    };

    // Preload images
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      images.push(img);
    }

    const render = () => {
      const img = images[heroAnimation.frame];
      if (!img || !img.complete) return;

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imgWidth = img.naturalWidth;
      const imgHeight = img.naturalHeight;
      
      if (imgWidth === 0 || imgHeight === 0) return;

      // Cover scaling logic
      const ratio = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
      const newWidth = imgWidth * ratio;
      const newHeight = imgHeight * ratio;
      const x = (canvasWidth - newWidth) / 2;
      const y = (canvasHeight - newHeight) / 2;

      context.clearRect(0, 0, canvasWidth, canvasHeight);
      context.drawImage(img, x, y, newWidth, newHeight);
    };

    const updateCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight; // Keep full viewport height
      render();
    };

    window.addEventListener('resize', updateCanvasSize);
    updateCanvasSize();

    const heroSequence = document.getElementById('hero');
    const heroContent = document.getElementById('heroContent');

    const handleScrollAnimation = () => {
      if (!heroSequence) return;
      
      const scrollY = window.scrollY;
      const sectionTop = heroSequence.offsetTop;
      const sectionHeight = heroSequence.offsetHeight;
      const viewportHeight = window.innerHeight;
      
      // Calculate scroll progress within the 400vh container
      const scrollableDistance = sectionHeight - viewportHeight;
      const scrolled = scrollY - sectionTop;
      
      let progress = 0;
      if (scrollableDistance > 0) {
        progress = Math.min(Math.max(scrolled / scrollableDistance, 0), 1);
      }
      
      const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(progress * frameCount)
      );

      if (heroAnimation.frame !== frameIndex) {
        heroAnimation.frame = frameIndex;
        render();
      }

      // Fade out text overlay and apply parallax translateY during the first 30% of scroll
      if (heroContent) {
        if (progress <= 0.3) {
          const fadeProgress = progress / 0.3;
          const opacity = 1 - fadeProgress;
          const translateY = fadeProgress * -150; // Move up by 150px
          
          heroContent.style.opacity = Math.max(0, opacity).toFixed(2);
          heroContent.style.transform = `translateY(${translateY}px)`;
        } else {
          heroContent.style.opacity = '0';
          heroContent.style.transform = `translateY(-150px)`;
        }
      }

      // Add 3D Dolly-in (scale) effect to the canvas across the entire scroll
      if (canvas) {
        // Scale from 1.0 to 1.15
        const scale = 1 + (progress * 0.15);
        canvas.style.transform = `scale(${scale})`;
      }
    };

    window.addEventListener('scroll', handleScrollAnimation, { passive: true });

    // Initial render when first frame is ready
    if (images[0]) {
      images[0].onload = render;
      // Also check if already cached
      if (images[0].complete) render();
    }
  }

  // -------------------------
  // 7. Staggered Reveal for Grids
  // -------------------------
  const staggerContainers = document.querySelectorAll('.features__grid, .products__grid');

  staggerContainers.forEach(container => {
    const cards = container.querySelectorAll('.reveal');

    const staggerObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        cards.forEach((card, index) => {
          setTimeout(() => {
            card.classList.add('revealed');
          }, index * 120);
        });
        staggerObserver.unobserve(container);
      }
    }, {
      threshold: 0.1
    });

    staggerObserver.observe(container);
  });

  // -------------------------
  // 8. Newsletter Form Feedback
  // -------------------------
  const newsletterForm = document.querySelector('.cta__newsletter');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      const submitBtn = newsletterForm.querySelector('button');

      if (emailInput && emailInput.value) {
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Thank You ✓';
        submitBtn.style.background = '#5A1F1F';
        submitBtn.style.color = '#F5F0E8';
        emailInput.value = '';
        emailInput.disabled = true;
        submitBtn.disabled = true;

        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.style.background = '';
          submitBtn.style.color = '';
          emailInput.disabled = false;
          submitBtn.disabled = false;
        }, 3000);
      }
    });
  }

  // -------------------------
  // 9. Initial Load Trigger
  // -------------------------
  window.addEventListener('load', () => {
    document.body.classList.add('loaded');
  });

});

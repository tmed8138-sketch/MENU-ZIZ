/* ══════════════════════════════════════════════════
   ZIZ – Café & Restauration | Menu Scripts
   ══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  // ── Preloader ──────────────────────────────────
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 800);
  });

  // Fallback: hide preloader after 3s max
  setTimeout(() => {
    preloader.classList.add('hidden');
  }, 3000);

  // ── Scroll Reveal ──────────────────────────────
  const sections = document.querySelectorAll('.menu-section');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  sections.forEach((section) => revealObserver.observe(section));

  // ── Category Filter Navigation ─────────────────
  const navPills = document.querySelectorAll('.nav-pill');

  navPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const target = pill.dataset.target;

      // Update active pill
      navPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');

      // Filter sections
      sections.forEach((section) => {
        const cat = section.dataset.category;

        if (target === 'all') {
          section.classList.remove('hidden-cat');
          // Re-observe for animation
          section.classList.remove('visible');
          setTimeout(() => revealObserver.observe(section), 50);
        } else if (cat === target) {
          section.classList.remove('hidden-cat');
          section.classList.remove('visible');
          setTimeout(() => revealObserver.observe(section), 50);
        } else {
          section.classList.add('hidden-cat');
        }
      });

      // Scroll to menu container
      const menuContainer = document.querySelector('.menu-container');
      if (menuContainer) {
        const navHeight = document.querySelector('.menu-nav')?.offsetHeight || 0;
        const top = menuContainer.getBoundingClientRect().top + window.scrollY - navHeight - 20;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ── Sticky Nav Shadow ──────────────────────────
  const menuNav = document.getElementById('menuNav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (scrollY > 100) {
      menuNav.style.borderBottomColor = 'rgba(200, 169, 110, 0.15)';
      menuNav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
    } else {
      menuNav.style.borderBottomColor = '';
      menuNav.style.boxShadow = '';
    }

    lastScroll = scrollY;
  }, { passive: true });

  // ── Menu Item Hover Sound Effect (subtle) ──────
  // Adds a micro-interaction: item glow on hover
  const items = document.querySelectorAll('.menu-item');
  items.forEach((item) => {
    item.addEventListener('mouseenter', () => {
      item.style.borderBottomColor = 'rgba(200, 169, 110, 0.2)';
    });
    item.addEventListener('mouseleave', () => {
      item.style.borderBottomColor = '';
    });
  });
});

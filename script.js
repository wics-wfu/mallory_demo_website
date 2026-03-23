/* ============================================================
   script.js — Shared JavaScript for Mallory Pitts Portfolio
   ============================================================ */

/* -----------------------------------------------------------
   1. MOBILE HAMBURGER MENU TOGGLE
   Toggles the mobile dropdown and animates the hamburger
   icon into an X when the menu is open.
   ----------------------------------------------------------- */
function initHamburgerMenu() {
  const hamburger = document.querySelector('.nav__hamburger');
  const mobileMenu = document.querySelector('.nav__mobile-menu');

  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', function () {
    // Toggle open class on both the button and the menu
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');

    // Update aria-expanded for accessibility
    const isOpen = mobileMenu.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close menu when a link inside it is clicked
  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
    });
  });
}

/* -----------------------------------------------------------
   2. ACTIVE NAV LINK HIGHLIGHTING
   Compares the current page filename to each nav link's href
   and adds the "active" class to the matching link.
   ----------------------------------------------------------- */
function highlightActiveNav() {
  // Get just the filename (e.g. "about.html" or "" for index)
  const path = window.location.pathname;
  const page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';

  // Select all nav links (both desktop and mobile)
  const allNavLinks = document.querySelectorAll('.nav__links a, .nav__mobile-menu a');

  allNavLinks.forEach(function (link) {
    const href = link.getAttribute('href');
    // Treat "index.html" and "" / "/" as equivalent
    const linkPage = href === 'index.html' || href === './' ? 'index.html' : href;

    if (linkPage === page) {
      link.classList.add('active');
    }
  });
}

/* -----------------------------------------------------------
   3. FADE-IN ON SCROLL (Intersection Observer)
   Watches for elements with the "fade-in" class entering the
   viewport and adds "visible" to trigger the CSS animation.
   ----------------------------------------------------------- */
function initFadeInObserver() {
  // Select everything that should animate in
  const fadeElements = document.querySelectorAll('.fade-in');

  if (fadeElements.length === 0) return;

  const observerOptions = {
    root: null,          // observe relative to the viewport
    rootMargin: '0px',
    threshold: 0.12      // trigger when 12% of the element is visible
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Stop observing once animated — no need to repeat
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe each fade-in element
  fadeElements.forEach(function (el) {
    observer.observe(el);
  });
}

/* -----------------------------------------------------------
   INIT — Run everything once the DOM is ready
   ----------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {
  initHamburgerMenu();
  highlightActiveNav();
  initFadeInObserver();
});

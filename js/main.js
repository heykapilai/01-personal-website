// Nav scroll behavior (CSS-driven, see reset.css) + scroll-reveal animation
(function () {
  function initBackToTop() {
    // header#top is position: sticky, so its rect.top is always 0 — the
    // browser's native anchor scroll treats it as already in view and
    // never moves window.scrollY. Scroll explicitly instead.
    var logo = document.querySelector('.logo[href="#top"]');
    if (!logo) return;

    logo.addEventListener('click', function (event) {
      event.preventDefault();
      var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      history.pushState(null, '', '#top');
    });
  }

  function initScrollReveal() {
    var reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('js-reveal');

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach(function (el) {
      observer.observe(el);
    });
  }

  function init() {
    initBackToTop();
    initScrollReveal();
  }

  document.addEventListener('DOMContentLoaded', init);
})();

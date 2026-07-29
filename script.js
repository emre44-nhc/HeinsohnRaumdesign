/* Heinsohn Raumdesign — nur drei Dinge: Jahr, Mobilmenü, ein Scroll-Reveal. */

(function () {
  'use strict';

  /* ---- Jahr in der Fußzeile ---- */
  var jetzt = String(new Date().getFullYear());
  document.querySelectorAll('#jahr, .jahr').forEach(function (el) {
    el.textContent = jetzt;
  });

  /* ---- Mobilmenü ---- */
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('mobilmenu');

  if (burger && menu) {
    var toggle = function (open) {
      burger.setAttribute('aria-expanded', String(open));
      menu.hidden = !open;
    };

    burger.addEventListener('click', function () {
      toggle(burger.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) toggle(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
        toggle(false);
        burger.focus();
      }
    });

    /* Beim Wechsel auf Desktop-Breite wieder schließen */
    window.matchMedia('(min-width: 900px)').addEventListener('change', function (e) {
      if (e.matches) toggle(false);
    });
  }

  /* ---- Reveal ---- */
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var shots = document.querySelectorAll('.reveal');

  if (reduced || !('IntersectionObserver' in window)) {
    shots.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

  shots.forEach(function (el) { io.observe(el); });
})();

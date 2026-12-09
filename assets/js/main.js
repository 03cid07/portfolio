/**
* Template Name: FolioOne
* Template URL: https://bootstrapmade.com/folioone-bootstrap-portfolio-website-template/
* Updated: Aug 23 2025 with Bootstrap v5.3.7
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

})();
/**
 * Hero carousel: 1 big card in the middle, 2 half-hidden on the sides, auto-swapping
 */
(function () {
  const strip = document.getElementById('heroStrip');
  if (!strip) return;
  const cards = Array.prototype.slice.call(strip.querySelectorAll('.strip-card'));
  const n = cards.length;
  let cur = 0;
  let timer = null;

  function layout() {
    const W = strip.clientWidth;
    cards.forEach(function (c, i) {
      let d = (((i - cur) % n) + n) % n;
      if (d > n / 2) d -= n;
      const a = Math.abs(d);
      const sign = d < 0 ? -1 : 1;
      const x = a === 0 ? 0 : a === 1 ? sign * W * 0.5 : sign * W * 0.85;
      const s = a === 0 ? 1 : 0.8;
      c.style.transform = 'translate(-50%, -50%) translateX(' + x + 'px) scale(' + s + ')';
      c.style.zIndex = a === 0 ? 3 : a === 1 ? 2 : 1;
      c.style.opacity = a <= 1 ? 1 : 0;
      c.style.filter = a === 0 ? 'none' : 'brightness(0.55)';
      c.style.pointerEvents = a <= 1 ? 'auto' : 'none';
    });
  }

  function go(i) {
    cur = ((i % n) + n) % n;
    layout();
  }

  function start() {
    stop();
    timer = setInterval(function () { go(cur + 1); }, 3000);
  }

  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  cards.forEach(function (c, i) {
    c.addEventListener('click', function () { go(i); start(); });
  });

  let startX = null;
  strip.addEventListener('pointerdown', function (e) { startX = e.clientX; });
  strip.addEventListener('pointerup', function (e) {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 30) { go(cur + (dx < 0 ? 1 : -1)); start(); }
  });
  strip.addEventListener('mouseenter', stop);
  strip.addEventListener('mouseleave', start);

  window.addEventListener('resize', layout);
  strip.scrollLeft = 0;
  layout();
  start();
})();

/* Portfolio video fix: retry play + relayout isotope */
(function () {
  var c = document.querySelector('.isotope-container');
  if (!c) return;
  var relayout = function () {
    var iso = window.Isotope && Isotope.data(c);
    if (iso) iso.layout();
  };
  c.querySelectorAll('video').forEach(function (v) {
    v.muted = true;
    v.addEventListener('loadedmetadata', relayout);
    v.addEventListener('loadeddata', relayout);
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  });
  window.addEventListener('load', relayout);
})();

/* Hero strip: click the centre card to open its section in the portfolio page */
(function () {
  var strip = document.getElementById('heroStrip');
  if (!strip) return;
  var map = null;
  var fileOf = function (u) { try { return decodeURIComponent(u.split('#')[0]).split('/').pop(); } catch (e) { return u; } };

  fetch('portfolio.html').then(function (r) { return r.text(); }).then(function (t) {
    var doc = new DOMParser().parseFromString(t, 'text/html');
    map = {};
    doc.querySelectorAll('.portfolio-item').forEach(function (it) {
      var m = it.querySelector('video, img'); if (!m) return;
      var f = (it.className.match(/filter-([\w-]+)/) || [])[1];
      var k = fileOf(m.getAttribute('src') || '');
      if (f && !map[k]) map[k] = f;
    });
  }).catch(function () {});

  var downX = 0;
  strip.addEventListener('pointerdown', function (e) { downX = e.clientX; }, true);

  strip.querySelectorAll('.strip-card').forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (Math.abs(e.clientX - downX) > 10) return;      // it was a swipe, not a click
      if (card.style.zIndex !== '3') return;              // side card: let the carousel bring it to the centre
      var m = card.querySelector('video, img');
      var f = m && map ? map[fileOf(m.getAttribute('src') || '')] : null;
      window.location.href = 'portfolio.html' + (f ? '#' + f : '');
    });
  });
})();

/* Portfolio page: open the filter named in the URL hash (e.g. portfolio.html#final) */
(function () {
  var h = location.hash.slice(1);
  var c = document.querySelector('.isotope-container');
  if (!h || !c) return;
  var li = document.querySelector('.isotope-filters li[data-filter=".filter-' + h + '"]');
  if (!li) return;
  var tries = 0;
  (function t() {
    if (window.Isotope && Isotope.data(c)) { li.click(); }
    else if (tries++ < 40) { setTimeout(t, 100); }
  })();
})();

/* Hero strip: only the centre card is clickable; side cards are swipe-only */
(function () {
  var strip = document.getElementById('heroStrip');
  if (!strip) return;
  var isCentre = function (el) { var c = el.closest('.strip-card'); return !!c && c.style.zIndex === '3'; };

  // block the carousel's "click a side card to centre it" behaviour
  strip.addEventListener('click', function (e) {
    if (!isCentre(e.target)) e.stopPropagation();
  }, true);

  // pointer cursor on the centre card only
  strip.addEventListener('mousemove', function (e) {
    strip.style.cursor = isCentre(e.target) ? 'pointer' : 'grab';
  });

  // stop native image drag so mouse swiping works
  strip.addEventListener('dragstart', function (e) { e.preventDefault(); });
})();
/* Mobile nav: tap the dark area outside the menu to close it */
(function () {
  var nav = document.querySelector('.navmenu');
  var btn = document.querySelector('.mobile-nav-toggle');
  if (!nav || !btn) return;
  nav.addEventListener('click', function (e) {
    if (e.target === nav && document.body.classList.contains('mobile-nav-active')) btn.click();
  });
})();
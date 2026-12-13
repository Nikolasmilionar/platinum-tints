/* Platinum Tints & Customs mockup motion. Choreography: MOTION.md.
   Only transform, opacity and clip-path are animated. Without JS every element stays visible.
   One pin on the page: the wall, desktop only. */
(function () {
  'use strict';

  document.querySelectorAll('a[aria-disabled="true"]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); });
  });

  if (!window.gsap || !window.ScrollTrigger) return;
  var gsap = window.gsap, ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  var mm = gsap.matchMedia();
  mm.add({
    reduce: '(prefers-reduced-motion: reduce)',
    desktop: '(min-width: 1200px)'
  }, function (ctx) {
    var c = ctx.conditions;
    if (c.reduce) return; // native scroll, no pin, no scrub, final states

    var lenis = null, raf = null;
    if (window.Lenis) {
      lenis = new window.Lenis({ lerp: 0.12 });
      lenis.on('scroll', ScrollTrigger.update);
      raf = function (t) { lenis.raf(t * 1000); };
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      document.querySelectorAll('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
          var id = a.getAttribute('href');
          if (id.length < 2 || a.getAttribute('aria-disabled') === 'true') return;
          var t = document.querySelector(id);
          if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -64 }); if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
        });
      });
    }

    // 1. Load (hero photo is the LCP: never hidden)
    gsap.from('.hero .line > span', { yPercent: 105, duration: 0.8, stagger: 0.09, ease: 'power3.out', delay: 0.1 });
    gsap.from('.hero .eyebrow, .hero__sub, .hero__ctas, .hero__facts', { opacity: 0, y: 12, duration: 0.6, stagger: 0.06, ease: 'power2.out', delay: 0.4 });

    // 2. Sheet over the held hero
    gsap.timeline({ scrollTrigger: { trigger: '.sheet', start: 'top bottom', end: 'top top', scrub: 0.6 } })
      .to('.hero__media img', { scale: 1.05, ease: 'none', duration: 1 }, 0)
      .to('.hero__content', { yPercent: -8, opacity: 0.2, ease: 'none', duration: 0.7 }, 0);

    // 3. Proof
    var reveal = gsap.timeline({ paused: true });
    reveal.fromTo('.score__num', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power3.inOut', duration: 0.9 }, 0)
          .from('.stars span', { scale: 0.5, opacity: 0, stagger: 0.06, duration: 0.35, ease: 'back.out(2)' }, 0.45)
          .from('.score__text .h2, .score__note', { y: 16, opacity: 0, stagger: 0.08, duration: 0.45, ease: 'power2.out' }, 0.5);
    ScrollTrigger.create({ trigger: '.reviews', start: 'top 72%', once: true, onEnter: function () { reveal.play(); } });
    gsap.from('.mentions__list li', { y: 14, opacity: 0, stagger: 0.05, duration: 0.4, ease: 'power2.out', scrollTrigger: { trigger: '.mentions', start: 'top 85%', once: true } });
    gsap.utils.toArray('.quote').forEach(function (q) {
      gsap.from(q, { y: 24, opacity: 0, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: q, start: 'top 90%', once: true } });
    });

    // 4. Signature: the wall fills up
    var tiles = gsap.utils.toArray('.wall__grid li');
    var n = document.querySelector('.wall__n');
    if (c.desktop) {
      document.documentElement.classList.add('has-pin');
      var counter = { v: 0 };
      var wt = gsap.timeline({
        scrollTrigger: { trigger: '.wall__pin', start: 'top top', end: '+=120%', pin: true, scrub: 0.5, anticipatePin: 1, invalidateOnRefresh: true }
      });
      wt.fromTo(tiles, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', stagger: 0.1, duration: 0.3 }, 0)
        .fromTo(counter, { v: 0 }, { v: tiles.length, ease: 'none', duration: 0.1 * (tiles.length - 1) + 0.3,
          onUpdate: function () { if (n) n.textContent = Math.round(counter.v); } }, 0);
    } else {
      gsap.utils.toArray('.wall__grid li').forEach(function (li) {
        gsap.from(li, { opacity: 0, y: 10, duration: 0.4, ease: 'power2.out', scrollTrigger: { trigger: li, start: 'top 95%', once: true } });
      });
    }

    // 5. Inside the car: photos un-clip from the bottom
    gsap.utils.toArray('.inside .pic img, .job img').forEach(function (img) {
      gsap.fromTo(img, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power3.inOut',
        scrollTrigger: { trigger: img, start: 'top 88%', once: true } });
    });

    // 6. Find us
    gsap.from('.find__card', { y: 40, opacity: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.find', start: 'top 70%', once: true } });

    return function () {
      if (lenis) { gsap.ticker.remove(raf); lenis.destroy(); }
      document.documentElement.classList.remove('has-pin');
      if (n) n.textContent = '24';
    };
  });

  var refresh = function () { ScrollTrigger.refresh(); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
  window.addEventListener('load', refresh);
})();

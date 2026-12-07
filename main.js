/*
 * Page behaviour for the portfolio.
 *
 * Everything here is an enhancement: without this file the page still renders
 * in full, every link works and the numbers show their real values. The one
 * exception is the mobile menu, which the stylesheet keeps visible when
 * scripting is off.
 */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // "Ahmed Sobhy" is split into one span per letter so the letters can slide
  // up one after another on load. The h1 keeps an aria-label with the plain
  // text, so screen readers never read the letters one by one.
  function splitHeadline() {
    var headline = document.querySelector('[data-split]');
    if (!headline) return;

    var text = headline.textContent.trim();
    headline.setAttribute('aria-label', text);
    headline.textContent = '';

    var position = 0;
    text.split(/\s+/).forEach(function (word) {
      var wordSpan = document.createElement('span');
      wordSpan.className = 'word';
      wordSpan.setAttribute('aria-hidden', 'true');

      Array.from(word).forEach(function (letter) {
        var letterSpan = document.createElement('span');
        letterSpan.className = 'letter';
        letterSpan.style.setProperty('--index', position++);
        letterSpan.textContent = letter;
        wordSpan.appendChild(letterSpan);
      });

      headline.appendChild(wordSpan);
    });
  }

  function revealOnScroll() {
    var blocks = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
      blocks.forEach(function (block) { block.classList.add('in'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    blocks.forEach(function (block, index) {
      // Stagger the three cards that share a row so they do not pop together.
      block.style.transitionDelay = (index % 3) * 70 + 'ms';
      observer.observe(block);
    });
  }

  function countUp() {
    var numbers = document.querySelectorAll('[data-count]');
    if (!numbers.length || reduceMotion) return;

    numbers.forEach(function (number) { number.textContent = '0'; });

    function animate(number) {
      var target = parseInt(number.dataset.count, 10);
      var start = null;
      var duration = 1400;

      function step(now) {
        if (start === null) start = now;
        var progress = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        number.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
    }

    function run() {
      numbers.forEach(animate);
    }

    var stats = document.querySelector('.stats');
    if (!stats || !('IntersectionObserver' in window)) {
      run();
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      run();
    }, { threshold: 0.4 });

    observer.observe(stats);
  }

  // One scroll listener drives the progress bar, the back-to-top button, the
  // WhatsApp bubble and the hiding nav. Work is batched into a single frame.
  function trackScroll() {
    var progressBar = document.getElementById('progress');
    var backToTop = document.getElementById('topbtn');
    var whatsapp = document.querySelector('.whatsapp');
    var nav = document.getElementById('nav');
    var touchLayout = window.matchMedia('(hover: none), (max-width: 680px)');
    var previousY = window.scrollY;
    var scheduled = false;

    function update() {
      var y = window.scrollY;
      var scrollable = document.documentElement.scrollHeight - window.innerHeight;

      if (progressBar) {
        progressBar.style.transform = 'scaleX(' + (scrollable > 0 ? y / scrollable : 0) + ')';
      }
      if (backToTop) {
        backToTop.classList.toggle('show', y > 700);
      }
      if (whatsapp) {
        // On phones the bubble only shows while reading the middle of the page,
        // so it never covers the contact links or the footer.
        var visible = touchLayout.matches
          ? y > 300 && scrollable - y < 900
          : y > 700;
        whatsapp.classList.toggle('show', visible);
      }
      if (nav) {
        nav.classList.toggle('hide', y > previousY && y > 300);
      }

      previousY = y;
      scheduled = false;
    }

    window.addEventListener('scroll', function () {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(update);
    }, { passive: true });

    if (touchLayout.addEventListener) {
      touchLayout.addEventListener('change', update);
    }

    update();
  }

  function setupMenu() {
    var toggle = document.getElementById('burger');
    var menu = document.getElementById('menu');
    if (!toggle || !menu) return;

    function setOpen(open) {
      menu.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('menu-open', open);
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' || !menu.classList.contains('open')) return;
      setOpen(false);
      toggle.focus();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 680) setOpen(false);
    });
  }

  // Buttons lean towards the cursor and project cards tilt slightly, with the
  // highlight following the pointer. Skipped on touch devices and for anyone
  // who asked for less motion.
  function setupPointerEffects() {
    if (reduceMotion || !canHover) return;

    document.querySelectorAll('.magnet').forEach(function (element) {
      element.addEventListener('mousemove', function (event) {
        var box = element.getBoundingClientRect();
        var x = (event.clientX - box.left - box.width / 2) * 0.25;
        var y = (event.clientY - box.top - box.height / 2) * 0.35;
        element.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
      });

      element.addEventListener('mouseleave', function () {
        element.style.transform = '';
      });
    });

    document.querySelectorAll('[data-tilt]').forEach(function (card) {
      card.addEventListener('mousemove', function (event) {
        var box = card.getBoundingClientRect();
        var x = (event.clientX - box.left) / box.width;
        var y = (event.clientY - box.top) / box.height;

        card.style.setProperty('--pointer-x', x * 100 + '%');
        card.style.setProperty('--pointer-y', y * 100 + '%');

        // Do not tilt a card that is still fading in.
        if (!card.classList.contains('in')) return;
        card.style.transform =
          'perspective(900px) rotateX(' + (0.5 - y) * 5 + 'deg) ' +
          'rotateY(' + (x - 0.5) * 7 + 'deg) translateY(-4px)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  // Project cards: four show at first, the chips filter by what each project
  // actually is, and "View all" opens the rest. With scripting off every card
  // stays on the page and the controls stay hidden.
  function setupProjectFilter() {
    var grid = document.getElementById('project-grid');
    var chips = document.querySelectorAll('[data-filter]');
    if (!grid || !chips.length) return;

    var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-category]'));
    var status = document.getElementById('filter-status');
    var viewAll = document.getElementById('view-all');
    var inProgress = document.getElementById('in-progress');
    var defaultCount = 4;
    var active = 'all';
    var expanded = false;

    function pressOnly(chosen) {
      chips.forEach(function (chip) {
        chip.setAttribute('aria-pressed', String(chip === chosen));
      });
    }

    function apply() {
      var shown = 0;

      cards.forEach(function (card, index) {
        var matches = active === 'all' || card.dataset.category === active;
        var beyondDefault = active === 'all' && !expanded && index >= defaultCount;
        var hidden = !matches || beyondDefault;
        card.classList.toggle('is-hidden', hidden);
        if (!hidden) shown++;
      });

      grid.classList.toggle('show-all', expanded);
      grid.classList.toggle('filtered', active !== 'all');

      if (inProgress) inProgress.hidden = active !== 'all';

      if (viewAll) {
        viewAll.hidden = active !== 'all';
        viewAll.setAttribute('aria-expanded', String(expanded));
        viewAll.textContent = expanded
          ? 'Show fewer projects'
          : 'View all ' + cards.length + ' projects';
      }

      if (status) {
        status.textContent = 'Showing ' + shown + ' of ' + cards.length + ' projects.';
      }
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        active = chip.dataset.filter;
        expanded = false;
        pressOnly(chip);
        apply();
      });
    });

    if (viewAll) {
      viewAll.addEventListener('click', function () {
        expanded = !expanded;
        apply();
      });
    }

    // The "hired for" cards link to a project by anchor, and that project may
    // be one of the hidden ones, so open the full list before the jump.
    document.querySelectorAll('a[href^="#project-"]').forEach(function (link) {
      link.addEventListener('click', function () {
        var target = document.querySelector(link.getAttribute('href'));
        if (!target || !target.classList.contains('is-hidden')) return;
        active = 'all';
        expanded = true;
        chips.forEach(function (chip) {
          chip.setAttribute('aria-pressed', String(chip.dataset.filter === 'all'));
        });
        apply();
      });
    });

    apply();
  }

  // Marks the nav item of the section being read. The numbers in the nav are
  // the same 01-05 the section eyebrows use.
  function setupNavState() {
    var nav = document.getElementById('menu');
    if (!nav) return;

    var items = Array.prototype.slice
      .call(nav.querySelectorAll('a[href^="#"]'))
      .map(function (link) {
        return { link: link, section: document.getElementById(link.getAttribute('href').slice(1)) };
      })
      .filter(function (item) { return item.section; });

    if (!items.length) return;

    var scheduled = false;

    function update() {
      scheduled = false;
      var line = window.innerHeight * 0.35;
      var current = null;

      items.forEach(function (item) {
        if (item.section.getBoundingClientRect().top <= line) current = item.section;
      });

      items.forEach(function (item) {
        var on = item.section === current;
        item.link.classList.toggle('is-active', on);
        if (on) {
          item.link.setAttribute('aria-current', 'true');
        } else {
          item.link.removeAttribute('aria-current');
        }
      });
    }

    window.addEventListener('scroll', function () {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(update);
    }, { passive: true });

    window.addEventListener('resize', update);
    update();
  }

  // The intro panel is decoration, so it never waits on the network. It lifts
  // as soon as the page is ready, and after 1.2s at the latest.
  function hideIntro() {
    var finished = false;

    function finish() {
      if (finished) return;
      finished = true;
      document.body.classList.add('ready');
    }

    if (document.readyState === 'complete') {
      setTimeout(finish, 250);
    } else {
      window.addEventListener('load', function () { setTimeout(finish, 250); });
    }

    setTimeout(finish, 1200);
  }

  splitHeadline();
  revealOnScroll();
  countUp();
  trackScroll();
  setupMenu();
  setupNavState();
  setupProjectFilter();
  setupPointerEffects();
  hideIntro();
})();

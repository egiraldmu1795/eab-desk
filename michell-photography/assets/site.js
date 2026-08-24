/* Michell Photography — progressive enhancement only. The site works without JS. */
(function () {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Footer year ---------- */
  var year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Missing-photo placeholders ----------
     Every <img data-ph="Label"> falls back to a styled placeholder tile if the
     file isn't there yet, so the layout still reads while photos are pending.
     Drop a real file at the src path and the placeholder disappears on its own. */
  function markPlaceholder(img) {
    var host = img.parentElement;
    if (!host || host.classList.contains('is-placeholder')) return;
    host.classList.add('is-placeholder');
    host.setAttribute('data-label', img.getAttribute('data-ph') || 'Add photo');
  }

  $$('img[data-ph]').forEach(function (img) {
    if (img.complete) {
      if (!img.naturalWidth) markPlaceholder(img);
    } else {
      img.addEventListener('error', function () { markPlaceholder(img); });
    }
  });

  /* ---------- Sticky nav shadow ---------- */
  var nav = $('#nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('is-stuck', window.scrollY > 12); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile menu ---------- */
  var toggle = $('.nav__toggle');
  var menu = $('#menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Portfolio filter ---------- */
  var chips = $$('.chip');
  var shots = $$('.shot');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var want = chip.getAttribute('data-filter');
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-selected', String(on));
      });
      shots.forEach(function (shot) {
        var show = want === 'all' || shot.getAttribute('data-cat') === want;
        shot.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ---------- Lightbox ---------- */
  var box = $('#lightbox');
  if (box) {
    var boxImg = $('.lightbox__img', box);
    var index = 0;

    // Only real, loaded photos are viewable — placeholders aren't worth opening.
    function viewable() {
      return shots.filter(function (s) {
        return !s.classList.contains('is-hidden') && !s.classList.contains('is-placeholder');
      });
    }

    function show(i) {
      var list = viewable();
      if (!list.length) return;
      index = (i + list.length) % list.length;
      var img = $('img', list[index]);
      boxImg.src = img.currentSrc || img.src;
      boxImg.alt = img.alt || '';
    }

    function open(shot) {
      var list = viewable();
      var at = list.indexOf(shot);
      if (at === -1) return;
      show(at);
      box.hidden = false;
      document.body.classList.add('is-locked');
      $('.lightbox__close', box).focus();
    }

    function close() {
      box.hidden = true;
      boxImg.removeAttribute('src');
      document.body.classList.remove('is-locked');
    }

    shots.forEach(function (shot) {
      shot.addEventListener('click', function () { open(shot); });
    });

    $('.lightbox__close', box).addEventListener('click', close);
    $('.lightbox__nav--prev', box).addEventListener('click', function () { show(index - 1); });
    $('.lightbox__nav--next', box).addEventListener('click', function () { show(index + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });

    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
  }

  /* ---------- Enquiry form ----------
     Client-side checks only; the real validation is whatever endpoint you post to.
     Until a Formspree ID is filled in, we fall back to opening the visitor's mail
     client rather than silently posting into the void. */
  var form = $('#enquiry');
  if (form) {
    var note = $('#formnote');

    form.addEventListener('submit', function (e) {
      var name = $('#name'), email = $('#email');
      var bad = [];

      [name, email].forEach(function (f) { f.classList.remove('is-invalid'); });

      if (!name.value.trim()) bad.push(name);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) bad.push(email);

      if (bad.length) {
        e.preventDefault();
        bad.forEach(function (f) { f.classList.add('is-invalid'); });
        note.textContent = 'Please add your name and a valid email address.';
        note.className = 'form__note is-error';
        bad[0].focus();
        return;
      }

      if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
        e.preventDefault();
        var body = [
          'Name: ' + name.value.trim(),
          'Email: ' + email.value.trim(),
          'Session type: ' + $('#type').value,
          'Preferred date: ' + ($('#date').value || 'flexible'),
          '',
          $('#message').value.trim()
        ].join('\n');
        window.location.href = 'mailto:hello@example.com'
          + '?subject=' + encodeURIComponent('Photography enquiry — ' + name.value.trim())
          + '&body=' + encodeURIComponent(body);
        note.textContent = 'Opening your email app. (Connect a form endpoint to send directly from here.)';
        note.className = 'form__note is-ok';
        return;
      }

      note.textContent = 'Sending…';
      note.className = 'form__note';
    });
  }

  /* ---------- Reveal on scroll ----------
     Deliberately a plain scroll handler rather than IntersectionObserver: the
     cost is trivial for ~20 elements, and there is no path where a section
     stays invisible. An unreadable price list or gallery costs a booking, so
     robustness wins over elegance here. The .reveal class is added by JS and
     never sits in the HTML, so with JS off everything is visible from the start. */
  var targets = $$('.section__head, .card, .shot, .about__media, .about__copy');

  if (targets.length) {
    var revealAll = function () {
      targets.forEach(function (el) { el.classList.add('is-in'); });
    };

    var motionOK = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    if (!motionOK) {
      revealAll();
    } else {
      targets.forEach(function (el) { el.classList.add('reveal'); });

      var pending = false;
      var sweep = function () {
        pending = false;
        var limit = window.innerHeight * 0.92;
        var remaining = false;
        targets.forEach(function (el) {
          if (el.classList.contains('is-in')) return;
          var r = el.getBoundingClientRect();
          // width 0 means the tile is filtered out; leave it for a later sweep.
          if (r.width && r.top < limit && r.bottom > 0) el.classList.add('is-in');
          else remaining = true;
        });
        if (!remaining) {
          window.removeEventListener('scroll', onMove);
          window.removeEventListener('resize', onMove);
        }
      };
      var onMove = function () {
        if (pending) return;
        pending = true;
        window.requestAnimationFrame(sweep);
      };

      window.addEventListener('scroll', onMove, { passive: true });
      window.addEventListener('resize', onMove);
      // Filtering the gallery changes what is on screen.
      chips.forEach(function (c) { c.addEventListener('click', onMove); });
      window.addEventListener('beforeprint', revealAll);

      sweep();
    }
  }
})();

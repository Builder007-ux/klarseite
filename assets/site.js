/* klarseite – kleines Verhalten für alle Seiten. Keine Abhängigkeiten außer Motion (lokal). */
(function () {
  var toggle = document.querySelector('.menu-toggle');
  var overlay = document.getElementById('menu-overlay');

  function setOpen(open) {
    if (!overlay || !toggle) return;
    overlay.classList.toggle('is-open', open);
    overlay.inert = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) {
      var first = overlay.querySelector('a');
      if (first) first.focus();
    } else {
      toggle.focus();
    }
  }

  if (overlay && toggle) {
    toggle.addEventListener('click', function () {
      setOpen(!overlay.classList.contains('is-open'));
    });
    overlay.querySelector('.menu-close').addEventListener('click', function () { setOpen(false); });
    overlay.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) setOpen(false);
    });
  }

  var pre = document.querySelector('.preloader');
  if (pre) {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var seen = false;
    try { seen = sessionStorage.getItem('klarseite-intro') === '1'; } catch (err) {}
    if (reduce || seen) {
      pre.classList.add('is-gone');
    } else {
      var count = pre.querySelector('.pl-count');
      var start = null, dur = 1100;
      var step = function (t) {
        if (start === null) start = t;
        var p = Math.min(1, (t - start) / dur);
        count.textContent = String(Math.round(p * 100)).padStart(3, '0');
        if (p < 1) { requestAnimationFrame(step); return; }
        pre.classList.add('is-done');
        setTimeout(function () { pre.classList.add('is-gone'); }, 950);
        try { sessionStorage.setItem('klarseite-intro', '1'); } catch (err) {}
      };
      requestAnimationFrame(step);
    }
  }

  if (window.Motion) {
    Motion.reveal();
  }
})();

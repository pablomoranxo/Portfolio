/* ============================================
   PROTOTIPO — Proyectos con sección de investigación/proceso
   · Scroll por pantallas dentro del proyecto
   · Al entrar en la investigación, la web se tiñe del color del proyecto
     (data-color en <section class="research">) y vuelve al blanco en el cierre
   ============================================ */
(function () {
  var view = document.getElementById('view-detail');
  if (!view) return;

  function openPanel() {
    if (getComputedStyle(view).display === 'none') return null;
    var panels = view.querySelectorAll('.detail');
    for (var i = 0; i < panels.length; i++) {
      if (panels[i].style.display !== 'none' && panels[i].style.display !== '') return panels[i];
    }
    return null;
  }

  function update() {
    var panel    = openPanel();
    var research = panel && panel.querySelector('.research');
    view.classList.toggle('deep-snap', !!research);          /* scroll por pantallas */
    if (!research) { document.body.classList.remove('deep-mode'); return; }

    var bs = document.body.style;
    bs.setProperty('--deep-bg', research.getAttribute('data-color') || '#0a0a0a');
    /* Color de texto: blanco por defecto; data-text para fondos claros (p. ej. Pícara) */
    var ink = research.getAttribute('data-text');
    if (ink) {
      var h = ink.replace('#', ''), rgb = [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }).join(', ');
      bs.setProperty('--deep-text', ink);
      bs.setProperty('--deep-muted', 'rgba(' + rgb + ', 0.82)');
      bs.setProperty('--deep-muted-strong', 'rgba(' + rgb + ', 0.94)');
    } else {
      bs.removeProperty('--deep-text');
      bs.removeProperty('--deep-muted');
      bs.removeProperty('--deep-muted-strong');
    }
    var closing = research.querySelector('.research__closing');
    var vh    = window.innerHeight;
    var start = research.getBoundingClientRect().top;
    var end   = closing ? closing.getBoundingClientRect().top : Infinity;
    document.body.classList.toggle('deep-mode', start < vh * 0.55 && end > vh * 0.45);
  }

  var ticking = false;
  view.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { update(); ticking = false; });
  }, { passive: true });

  /* Al abrir, cerrar o cambiar de proyecto */
  ['click', 'keydown', 'popstate'].forEach(function (ev) {
    window.addEventListener(ev, function () { setTimeout(update, 60); });
  });
  update();

  /* Aparición suave de cada pantalla */
  var blocks = view.querySelectorAll('.research [data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { root: view, threshold: 0.05 });
    blocks.forEach(function (b) { io.observe(b); });
  } else {
    blocks.forEach(function (b) { b.classList.add('is-in'); });
  }
}());

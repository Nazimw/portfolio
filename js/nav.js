/* Clean section URLs: nazima.me/works, /services, /work-process, /contact */
(function () {
  var SECTIONS = ['works', 'services', 'work-process', 'contact'];
  var isHome = document.documentElement.hasAttribute('data-home');

  function sectionFromPath(path) {
    var name = path.replace(/^\/+|\/+$/g, '').toLowerCase();
    return SECTIONS.indexOf(name) !== -1 ? name : null;
  }
  function scrollToSection(id, smooth) {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var url = new URL(a.getAttribute('href'), location.origin);
    if (url.origin !== location.origin) return;
    var id = sectionFromPath(url.pathname);
    if (!id) return;
    if (isHome) {
      e.preventDefault();
      scrollToSection(id, true);
      if (location.pathname !== '/' + id) history.pushState({ section: id }, '', '/' + id);
    } else if (id === 'contact' && document.getElementById('contact')) {
      e.preventDefault();
      scrollToSection('contact', true);
    }
  });

  if (isHome) {
    window.addEventListener('popstate', function () {
      var id = sectionFromPath(location.pathname);
      if (id) scrollToSection(id, true); else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    var initial = sectionFromPath(location.pathname);
    if (initial) {
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      window.addEventListener('load', function () { setTimeout(function () { scrollToSection(initial, false); }, 300); });
    }
  }
})();

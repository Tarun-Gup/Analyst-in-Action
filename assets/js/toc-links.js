/* Turns the "In this blog" lines into links to the matching sections.
   Each <li data-h="N"> points to the Nth section heading of the post, so the list
   can describe a section in its own words. Without JavaScript the list stays plain text. */
(function () {
  var pc = document.querySelector('.post-content');
  var toc = pc && pc.querySelector('.blog-toc');
  if (!toc) return;
  var kids = Array.prototype.slice.call(pc.children);
  var heads = kids.filter(function (e) { return e.tagName === 'H2'; });
  if (!heads.length) heads = kids.filter(function (e) { return e.tagName === 'H3'; });
  heads.forEach(function (h, i) { if (!h.id) h.id = 'section-' + (i + 1); });
  toc.querySelectorAll('li[data-h]').forEach(function (li) {
    var h = heads[parseInt(li.getAttribute('data-h'), 10) - 1];
    if (!h) return;
    var a = document.createElement('a');
    a.href = '#' + h.id;
    a.innerHTML = li.innerHTML;
    li.innerHTML = '';
    li.appendChild(a);
  });
})();

/* Wide screens: a slim "On this page" list stays in view once the in-article list has scrolled away,
   with the current section highlighted. */
(function () {
  var pc = document.querySelector('.post-content');
  var toc = pc && pc.querySelector('.blog-toc');
  if (!toc || !window.IntersectionObserver) return;
  var links = toc.querySelectorAll('li a[href^="#"]');
  if (links.length < 3) return;
  var nav = document.createElement('nav');
  nav.className = 'toc-float';
  nav.setAttribute('aria-label', 'On this page');
  var html = '<p class="toc-float__title">On this page</p><ol>';
  links.forEach(function (a) {
    var t = a.textContent.trim();
    var h = document.getElementById(a.getAttribute('href').slice(1));
    var label = h ? h.textContent.trim() : t;
    html += '<li><a href="' + a.getAttribute('href') + '">' + label.replace(/</g, '&lt;') + '</a></li>';
  });
  nav.innerHTML = html + '</ol>';
  document.body.appendChild(nav);
  var fl = nav.querySelectorAll('a');
  new IntersectionObserver(function (e) {
    nav.classList.toggle('is-visible', !e[0].isIntersecting && e[0].boundingClientRect.top < 0);
  }).observe(toc);
  var map = {};
  fl.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        fl.forEach(function (a) { a.classList.remove('is-current'); });
        var a = map[en.target.id]; if (a) a.classList.add('is-current');
      }
    });
  }, { rootMargin: '-10% 0px -80% 0px' });
  Object.keys(map).forEach(function (id) { var h = document.getElementById(id); if (h) io.observe(h); });
})();

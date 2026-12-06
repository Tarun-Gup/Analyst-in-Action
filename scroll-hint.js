/* Adds a small "scroll sideways" hint above wide diagrams and tables that scroll
   inside their own box. Posts only. Does nothing for content that already fits. */
(function () {
  function init() {
    var root = document.querySelector('.post-content');
    if (!root) return;
    var marked = [];
    root.querySelectorAll('div, section, figure').forEach(function (el) {
      if (el.closest('pre')) return;
      if (el.querySelector('pre') && el.children.length === 1) return;
      var cs = getComputedStyle(el);
      if (cs.overflowX !== 'auto' && cs.overflowX !== 'scroll') return;
      if (el.scrollWidth <= el.clientWidth + 2) return;
      if (marked.some(function (m) { return m.contains(el); })) return;
      marked.push(el);
    });
    marked.forEach(function (el) {
      var prev = el.previousElementSibling;
      if (prev && prev.classList.contains('scroll-hint')) return;
      var hint = document.createElement('p');
      hint.className = 'scroll-hint';
      hint.setAttribute('aria-hidden', 'true');
      hint.textContent = 'Scroll sideways to see more →';
      el.parentNode.insertBefore(hint, el);
      el.addEventListener('scroll', function () {
        if (el.scrollLeft > 8) hint.classList.add('is-done');
      }, { passive: true });
    });
  }
  if (document.readyState === 'complete') init();
  else window.addEventListener('load', init);
})();

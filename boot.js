/* Runs in <head> before the page paints: applies the saved theme and turns on animations. */
(function () {
  var root = document.documentElement;
  try {
    var saved = localStorage.getItem('orvain-theme');
    if (saved) root.setAttribute('data-theme', saved);
  } catch (e) { /* storage blocked: keep the default theme */ }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) root.classList.add('anim');
})();

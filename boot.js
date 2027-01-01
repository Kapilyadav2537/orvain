/* Runs in <head> before the page paints: picks light or dark (saved choice, else the phone's setting)
   and turns on animations. */
(function () {
  var root = document.documentElement;
  var theme = null;
  try { theme = localStorage.getItem('orvain-theme'); } catch (e) { /* storage blocked */ }
  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  root.setAttribute('data-theme', theme);
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) root.classList.add('anim');
})();

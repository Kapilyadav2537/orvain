/* PREVIEW ONLY: lets the owner try themes. Remove this file, theme-picker.css and their two tags
   once one light and one dark theme are chosen. */
(function () {
  'use strict';
  var THEMES = {
    light: [
      { id: 'pine', name: 'Pine & Cream', c: ['#f7f3ea', '#0a7b56', '#f3c97c'] },
      { id: 'clean', name: 'Clean White', c: ['#ffffff', '#0f9d6b', '#0f1720'] },
      { id: 'saffron', name: 'Saffron', c: ['#fffaf3', '#d2521a', '#3b1d0e'] },
      { id: 'ocean', name: 'Ocean', c: ['#f5f9fc', '#0e7fb0', '#0b2239'] }
    ],
    dark: [
      { id: 'midnight', name: 'Midnight Pine', c: ['#0b1714', '#34d399', '#f3c97c'] },
      { id: 'graphite', name: 'Graphite', c: ['#121417', '#4ade80', '#facc15'] },
      { id: 'deepsea', name: 'Deep Sea', c: ['#07182a', '#38bdf8', '#2dd4bf'] },
      { id: 'ember', name: 'Ember', c: ['#17110d', '#fb923c', '#fbbf24'] }
    ]
  };
  var root = document.documentElement;

  function current() { return root.getAttribute('data-theme') || 'pine'; }

  function setTheme(id) {
    root.setAttribute('data-theme', id);
    try { localStorage.setItem('orvain-theme', id); } catch (e) { /* ignore */ }
    document.querySelectorAll('.tp-opt').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-id') === id ? 'true' : 'false');
    });
    var label = document.getElementById('tpCurrent');
    var all = THEMES.light.concat(THEMES.dark);
    for (var i = 0; i < all.length; i++) if (all[i].id === id && label) label.textContent = all[i].name;
  }

  function group(title, list) {
    var wrap = document.createElement('div');
    var h = document.createElement('p');
    h.className = 'tp-h';
    h.textContent = title;
    wrap.appendChild(h);
    var grid = document.createElement('div');
    grid.className = 'tp-grid';
    list.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tp-opt';
      b.setAttribute('data-id', t.id);
      b.setAttribute('aria-pressed', 'false');
      var sw = document.createElement('span');
      sw.className = 'tp-sw';
      t.c.forEach(function (col) {
        var dot = document.createElement('i');
        dot.style.background = col;
        sw.appendChild(dot);
      });
      var name = document.createElement('span');
      name.textContent = t.name;
      b.appendChild(sw);
      b.appendChild(name);
      b.addEventListener('click', function () { setTheme(t.id); });
      grid.appendChild(b);
    });
    wrap.appendChild(grid);
    return wrap;
  }

  function build() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tp-toggle';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'tpPanel');
    btn.innerHTML = '<span aria-hidden="true">🎨</span> Themes';

    var panel = document.createElement('div');
    panel.className = 'tp-panel';
    panel.id = 'tpPanel';
    panel.hidden = true;
    var head = document.createElement('div');
    head.className = 'tp-top';
    head.innerHTML = '<strong>Try a theme</strong><span class="tp-note">Preview only. Pick one light and one dark. Now showing: <b id="tpCurrent"></b></span>';
    panel.appendChild(head);
    panel.appendChild(group('Light', THEMES.light));
    panel.appendChild(group('Dark', THEMES.dark));

    btn.addEventListener('click', function () {
      var open = panel.hidden;
      panel.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
    });

    document.body.appendChild(panel);
    document.body.appendChild(btn);
    setTheme(current());
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();

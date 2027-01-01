(function () {
  'use strict';

  var SITE = window.SITE || {};
  var PRODUCT = SITE.product || 'Orvain';
  var MONTHLY = Number(SITE.priceMonthly) || 499;
  var YEARLY = Number(SITE.priceYearly) || 4999;
  var WA_NUMBER = String(SITE.whatsapp || '919013167252').replace(/\D/g, '');

  function formatINR(num) {
    return '₹' + Math.round(num).toLocaleString('en-IN');
  }

  function waUrl(message) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(message);
  }

  function defaultWaMessage() {
    return 'Namaste! Mujhe ' + PRODUCT + ' ka WhatsApp walkthrough dekhna hai.';
  }

  /* Fill the name, prices and owner details from owner.js into the page. */
  function applySiteData() {
    if (PRODUCT !== 'Orvain') {
      document.title = document.title.split('Orvain').join(PRODUCT);
    }

    document.querySelectorAll('[data-brand]').forEach(function (el) {
      el.textContent = PRODUCT;
    });

    var prices = {
      monthly: formatINR(MONTHLY),
      yearly: formatINR(YEARLY),
      yearlyPerMonth: formatINR(YEARLY / 12),
      yearlySaving: formatINR(Math.max(0, MONTHLY * 12 - YEARLY)),
      dailyCost: formatINR(MONTHLY / 30)
    };
    document.querySelectorAll('[data-price]').forEach(function (el) {
      var key = el.getAttribute('data-price');
      if (prices[key]) el.textContent = prices[key];
    });

    document.querySelectorAll('[data-site]').forEach(function (el) {
      var key = el.getAttribute('data-site');
      var val = SITE[key];
      if (val === undefined || val === null || String(val).trim() === '') return;
      el.textContent = key === 'whatsapp' ? '+' + WA_NUMBER.slice(0, 2) + ' ' + WA_NUMBER.slice(2) : String(val);
      el.classList.remove('ph');
    });

    document.querySelectorAll('[data-wa]').forEach(function (el) {
      el.setAttribute('href', waUrl(defaultWaMessage()));
      el.setAttribute('rel', 'noopener');
    });

    var yearEl = document.getElementById('footerYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }


  /* Scroll reveal with a small stagger between siblings, and count-up numbers. */
  function initMotion() {
    var root = document.documentElement;
    if (!root.classList.contains('anim')) return;

    var selectors = '.section-head, .card, .feature, .timeline-item, .price-card, .faq details, .demo-tabs, .demo-shell, .calc-output, .callout, .quote-box, .strip-grid > div, .timeline-line';
    var items = document.querySelectorAll(selectors);

    items.forEach(function (el) {
      if (el.closest('.hero')) return;
      el.classList.add('reveal');
      if (el.classList.contains('price-card') || el.classList.contains('calc-output')) el.classList.add('reveal-zoom');
      var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.matches(selectors); });
      el.style.setProperty('--i', String(Math.min(sibs.indexOf(el), 6)));
    });

    function countUp(el) {
      var m = /^(\D*)([\d,]+)(.*)$/.exec(el.textContent);
      if (!m) return;
      var target = Number(m[2].replace(/,/g, ''));
      if (!target) return;
      var start = null;
      function step(ts) {
        if (start === null) start = ts;
        var p = Math.min(1, (ts - start) / 1100);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = m[1] + Math.round(target * eased).toLocaleString('en-IN') + m[3];
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add('is-in');
        var idx = Number(el.style.getPropertyValue('--i')) || 0;
        setTimeout(function () { el.classList.remove('reveal', 'reveal-zoom', 'is-in'); }, (el.classList.contains('timeline-line') ? 1700 : 800) + idx * 90);
        if (el.matches('.strip-grid > div')) {
          var num = el.querySelector('strong');
          if (num) countUp(num);
        }
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });

    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  }

  function bump(el) {
    if (!el) return;
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
  }


  function initThemeToggle() {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    var root = document.documentElement;
    var meta = document.querySelector('meta[name="theme-color"]');
    function sync() {
      var dark = root.getAttribute('data-theme') === 'dark';
      btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      if (meta) meta.setAttribute('content', dark ? '#041120' : '#0b2239');
    }
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('orvain-theme', next); } catch (e) { /* ignore */ }
      sync();
    });
    sync();
  }

  function initHeader() {
    var header = document.getElementById('siteHeader');
    var toggle = document.getElementById('menuToggle');
    var drawer = document.getElementById('mobileDrawer');

    if (toggle && drawer) {
      toggle.addEventListener('click', function () {
        var open = drawer.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.textContent = open ? 'Close' : 'Menu';
      });
      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          drawer.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
          toggle.textContent = 'Menu';
        });
      });
    }

    var bar = document.getElementById('mobileCta');
    function onScroll() {
      var y = window.scrollY || document.documentElement.scrollTop || 0;
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (bar) bar.classList.toggle('is-visible', y > 420);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initHeroPhone() {
    var btn = document.getElementById('heroApproveBtn');
    var upiEl = document.getElementById('heroUpiVal');
    var pendEl = document.getElementById('heroPendingVal');
    if (!btn || !upiEl || !pendEl) return;
    btn.addEventListener('click', function () {
      upiEl.textContent = '₹5,498';
      pendEl.textContent = '0';
      bump(upiEl);
      bump(pendEl);
      btn.textContent = 'Approved ✓';
      btn.classList.add('is-done');
      btn.disabled = true;
    });
  }

  var DEMO_TITLES = {
    drawer: "Today's closing hisaab · Cash vs direct UPI",
    checkin: 'Check-in · spot pending fees and absent members',
    reminders: 'WhatsApp reminders · Hinglish, Hindi, English',
    dues: 'Udhaar (balance due) and discount notes',
    classes: 'Ladies batch and group classes',
    roles: 'Staff locks · 4 roles'
  };

  var WA_SAMPLES = {
    hinglish:
      'Hi [Name]! Friendly reminder — aapka Quarterly plan 3 din mein expire ho raha hai.\nSeedhe gym ke UPI par pay karke UTR bhej dein, ya desk par mil lein.\nReminders band karne ke liye STOP reply karein.',
    hindi:
      'नमस्ते [Name]! आपका जिम प्लान आज समाप्त हो रहा है।\nकृपया सीधे जिम के UPI पर भुगतान करके UTR भेजें, या डेस्क पर मिलें।\nरिमाइंडर बंद करने के लिए STOP लिखें।',
    english:
      'Hi [Name]! Your gym plan ended 2 days ago.\nPay on the gym UPI and send the UTR, or meet us at the desk.\nReply STOP to stop reminders.'
  };

  function initDemo() {
    var tabs = document.querySelectorAll('[data-demo-tab]');
    var panels = document.querySelectorAll('[data-demo-panel]');
    var titleEl = document.getElementById('demoScreenTitle');

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-demo-tab');
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach(function (panel) {
          panel.hidden = panel.getAttribute('data-demo-panel') !== target;
        });
        if (titleEl && DEMO_TITLES[target]) titleEl.textContent = DEMO_TITLES[target];
      });
    });

    var approveBtn = document.getElementById('demoApproveBtn');
    var upiTotalEl = document.getElementById('demoUpiTotal');
    var pendingCountEl = document.getElementById('demoPendingCount');
    if (approveBtn && upiTotalEl && pendingCountEl) {
      approveBtn.addEventListener('click', function () {
        upiTotalEl.textContent = formatINR(9997 + 1499);
        pendingCountEl.textContent = '0';
        bump(upiTotalEl);
        bump(pendingCountEl);
        var chip = document.createElement('span');
        chip.className = 'chip chip-ok';
        chip.className += ' chip-pop';
        chip.textContent = 'Verified by owner ✓';
        approveBtn.replaceWith(chip);
      });
    }

    document.querySelectorAll('[data-checkin-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var warn = btn.classList.contains('is-warn');
        var chip = document.createElement('span');
        chip.className = (warn ? 'chip chip-warn' : 'chip chip-ok') + ' chip-pop';
        chip.textContent = warn ? 'Flagged at desk ✓' : 'Marked present ✓';
        btn.replaceWith(chip);
      });
    });

    var waPreviewEl = document.getElementById('demoWaPreview');
    document.querySelectorAll('[data-wa-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-wa-lang');
        if (waPreviewEl && WA_SAMPLES[lang]) {
          waPreviewEl.textContent = WA_SAMPLES[lang];
          waPreviewEl.classList.remove('pop');
          void waPreviewEl.offsetWidth;
          waPreviewEl.classList.add('pop');
        }
      });
    });

    var bookBtn = document.getElementById('demoBookSeatBtn');
    var seatEl = document.getElementById('demoLadiesSeats');
    if (bookBtn && seatEl) {
      var booked = 14;
      var cap = 20;
      bookBtn.addEventListener('click', function () {
        if (booked >= cap) return;
        booked += 1;
        seatEl.textContent = booked + ' / ' + cap;
        bump(seatEl);
        if (booked >= cap) {
          bookBtn.textContent = 'Batch full';
          bookBtn.disabled = true;
        } else {
          bookBtn.textContent = '+ Book 1 seat (' + (cap - booked) + ' left)';
        }
      });
    }
  }

  function initCalculator() {
    var ids = ['calcMembers', 'calcFee', 'calcDelayPct', 'calcDues'];
    var els = ids.map(function (id) { return document.getElementById(id); });
    if (els.some(function (el) { return !el; })) return;

    function setText(id, text) {
      var el = document.getElementById(id);
      if (el) el.textContent = text;
    }

    function update() {
      var members = Number(els[0].value) || 0;
      var fee = Number(els[1].value) || 0;
      var delayPct = Number(els[2].value) || 0;
      var dues = Number(els[3].value) || 0;

      var renewalLeakYear = members * fee * (delayPct / 100) * 12;
      var duesLeakYear = dues * 12;
      var total = renewalLeakYear + duesLeakYear;

      setText('outMembers', String(members));
      setText('outFee', formatINR(fee));
      setText('outDelayPct', delayPct.toFixed(1).replace(/\.0$/, '') + '%');
      setText('outDues', formatINR(dues));
      setText('calcAnnualTotal', formatINR(total));
      setText('calcMonthlyNote', 'About ' + formatINR(total / 12) + ' a month, from the numbers you picked.');
      setText('outRenewalLeak', formatINR(renewalLeakYear));
      setText('outDuesLeak', formatINR(duesLeakYear));

      if (fee > 0) {
        var perMonth = Math.ceil(MONTHLY / fee);
        var perYear = Math.ceil(YEARLY / fee);
        setText('pbMonthly', perMonth + (perMonth === 1 ? ' renewal a month' : ' renewals a month'));
        setText('pbYearly', perYear + (perYear === 1 ? ' renewal a year' : ' renewals a year'));
      }
    }

    els.forEach(function (el) { el.addEventListener('input', update); });
    update();
  }

  function initWalkthroughForm() {
    var form = document.getElementById('quoteForm');
    var waLink = document.getElementById('waLink');
    var preview = document.getElementById('quotePreview');
    var qOwner = document.getElementById('qOwner');
    var qGym = document.getElementById('qGym');
    var qCity = document.getElementById('qCity');
    var qMembers = document.getElementById('qMembers');
    var qPlan = document.getElementById('qPlan');
    var qHow = document.getElementById('qHow');
    if (!form || !preview || !qPlan) return;

    var planLabels = {
      monthly: 'Monthly (' + formatINR(MONTHLY) + '/month)',
      yearly: 'Yearly (' + formatINR(YEARLY) + '/year)',
      unsure: 'Not sure yet'
    };
    Array.prototype.forEach.call(qPlan.options, function (opt) {
      if (planLabels[opt.value]) opt.textContent = planLabels[opt.value];
    });

    try {
      var pre = new URLSearchParams(window.location.search).get('plan');
      if (pre && planLabels[pre]) qPlan.value = pre;
    } catch (err) { /* ignore */ }

    function clean(el, fallback) {
      var v = el ? String(el.value || '').trim() : '';
      return v || fallback;
    }

    function buildMessage() {
      return [
        defaultWaMessage(),
        '',
        'Name: ' + clean(qOwner, '[Your name]'),
        'Gym: ' + clean(qGym, '[Gym name]'),
        'City / Area: ' + clean(qCity, '[Area / City]'),
        'Active members (approx): ' + clean(qMembers, '160'),
        'Fees today: ' + clean(qHow, '[Register / WhatsApp / other app]'),
        'Plan: ' + (planLabels[qPlan.value] || planLabels.unsure),
        '',
        'Please show me how reminders and fee tracking would work for my gym, and tell me about the free offer until ' + (SITE.freeUntil || '1 March 2027') + ' and the first-three-clients offer.'
      ].join('\n');
    }

    function refresh() {
      var msg = buildMessage();
      preview.textContent = msg;
      if (waLink) waLink.href = waUrl(msg);
    }

    [qOwner, qGym, qCity, qMembers, qPlan, qHow].forEach(function (el) {
      if (!el) return;
      el.addEventListener('input', refresh);
      el.addEventListener('change', refresh);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (waLink) window.open(waLink.href, '_blank', 'noopener');
    });

    refresh();
  }

  applySiteData();
  initMotion();
  initHeader();
  initThemeToggle();
  initHeroPhone();
  initDemo();
  initCalculator();
  initWalkthroughForm();
})();

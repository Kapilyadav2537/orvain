(function () {
  'use strict';

  var DEMO_TITLES = {
    drawer: "Today's Closing Hisaab — Cash vs Direct UPI",
    checkin: '1-Tap Check-In — Spot Pending Fees & Absent Members',
    reminders: '1-Tap WhatsApp Reminders (Hinglish / Hindi / English)',
    dues: 'Udhaar (Balance Due) & Discount Notes',
    classes: 'Ladies Batch & Group Classes',
    roles: 'Staff Permission Locks (4 Roles)'
  };

  var WA_SAMPLES = {
    hinglish:
      'Hi [Name]! Friendly reminder — aapka Quarterly plan 3 din mein expire ho raha hai.\nSeedhe gym ke UPI par pay karke UTR bhej dein, ya desk par mil lein.\nReminders band karne ke liye STOP reply karein.',
    hindi:
      'नमस्ते [Name]! आपका जिम प्लान आज समाप्त हो रहा है।\nकृपया सीधे जिम के UPI पर भुगतान करके UTR भेजें, या डेस्क पर मिलें।\nरिमाइंडर बंद करने के लिए STOP लिखें।'
  };

  function formatINR(num) {
    return '₹' + Math.round(num).toLocaleString('en-IN');
  }

  function initHeaderAndNav() {
    var progressBar = document.getElementById('scrollProgress');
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

    function onScroll() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      if (progressBar) progressBar.style.width = pct + '%';
      if (header) header.classList.toggle('is-scrolled', scrollTop > 12);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;
    // Immediately reveal elements if user jumped to a hash anchor or prefers reduced motion
    var hasHash = Boolean(window.location.hash && window.location.hash.length > 1);
    if (hasHash) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.04, rootMargin: '0px 0px -10px 0px' }
      );
      revealEls.forEach(function (el) {
        observer.observe(el);
      });
      // Safety net so nothing ever stays invisible on slow mobile scrolling
      setTimeout(function () {
        revealEls.forEach(function (el) {
          el.classList.add('is-visible');
        });
      }, 900);
    } else {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
    }
  }

  function initHeroPhone() {
    var btn = document.getElementById('heroApproveBtn');
    var upiEl = document.getElementById('heroUpiVal');
    var pendEl = document.getElementById('heroPendingVal');
    if (!btn || !upiEl || !pendEl) return;

    var done = false;
    btn.addEventListener('click', function () {
      if (done) return;
      done = true;
      upiEl.textContent = '₹5,498';
      pendEl.textContent = '0';
      btn.textContent = 'Approved ✓';
      btn.classList.add('is-done');
      btn.disabled = true;
    });
  }

  function initDemoTabs() {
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
          panel.classList.toggle('hidden', panel.getAttribute('data-demo-panel') !== target);
        });
        if (titleEl && DEMO_TITLES[target]) {
          titleEl.textContent = DEMO_TITLES[target];
        }
      });
    });

    var approveBtn = document.getElementById('demoApproveBtn');
    var upiTotalEl = document.getElementById('demoUpiTotal');
    var pendingCountEl = document.getElementById('demoPendingCount');
    if (approveBtn && upiTotalEl && pendingCountEl) {
      var approved = false;
      approveBtn.addEventListener('click', function () {
        if (approved) return;
        approved = true;
        upiTotalEl.textContent = formatINR(9997 + 1499);
        pendingCountEl.textContent = '0';
        var box = upiTotalEl.closest('.kpi-box');
        if (box) box.classList.add('flash-ok');
        var chip = document.createElement('span');
        chip.className = 'status-chip chip-ok';
        chip.textContent = 'Verified by Owner ✓';
        approveBtn.replaceWith(chip);
      });
    }

    document.querySelectorAll('[data-checkin-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var warn = btn.classList.contains('demo-action-warn');
        var chip = document.createElement('span');
        chip.className = warn ? 'status-chip chip-warn' : 'status-chip chip-ok';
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
        }
      });
    });
  }

  function initCalculator() {
    var elMembers = document.getElementById('calcMembers');
    var elFee = document.getElementById('calcFee');
    var elDelayPct = document.getElementById('calcDelayPct');
    var elDues = document.getElementById('calcDues');
    var elSaas = document.getElementById('calcSaas');
    if (!elMembers || !elFee || !elDelayPct || !elDues || !elSaas) return;

    function renewalCount(cost, avgFee) {
      if (avgFee <= 0) return '—';
      var count = Math.ceil(cost / avgFee);
      return count + (count === 1 ? ' renewal' : ' renewals');
    }

    function update() {
      var members = Number(elMembers.value) || 0;
      var fee = Number(elFee.value) || 0;
      var delayPct = Number(elDelayPct.value) || 0;
      var duesMonthly = Number(elDues.value) || 0;
      var saasYearly = Number(elSaas.value) || 0;

      var renewalLeakYear = members * fee * (delayPct / 100) * 12;
      var duesLeakYear = duesMonthly * 12;
      var totalYear = renewalLeakYear + duesLeakYear + saasYearly;
      var totalMonth = totalYear / 12;

      document.getElementById('outMembers').textContent = String(members);
      document.getElementById('outFee').textContent = formatINR(fee);
      document.getElementById('outDelayPct').textContent = delayPct.toFixed(1).replace(/\.0$/, '') + '%';
      document.getElementById('outDues').textContent = formatINR(duesMonthly);
      document.getElementById('outSaas').textContent = formatINR(saasYearly);

      document.getElementById('calcAnnualTotal').textContent = formatINR(totalYear);
      document.getElementById('calcMonthlyNote').textContent =
        'Approx. ' + formatINR(totalMonth) + ' / month based only on the sliders you picked.';
      document.getElementById('outRenewalLeak').textContent = formatINR(renewalLeakYear);
      document.getElementById('outDuesLeak').textContent = formatINR(duesLeakYear);
      document.getElementById('outSaasLeak').textContent = formatINR(saasYearly);

      document.getElementById('pbSheet').textContent = renewalCount(1999, fee);
      document.getElementById('pbCore').textContent = renewalCount(5999, fee);
      document.getElementById('pbAuto').textContent = renewalCount(7999, fee);
      document.getElementById('pbOnline').textContent = renewalCount(8999, fee);
    }

    [elMembers, elFee, elDelayPct, elDues, elSaas].forEach(function (input) {
      input.addEventListener('input', update);
    });
    update();
  }

  function initQuoteBuilder() {
    var form = document.getElementById('quoteForm');
    var qOwner = document.getElementById('qOwner');
    var qGym = document.getElementById('qGym');
    var qCity = document.getElementById('qCity');
    var qMembers = document.getElementById('qMembers');
    var qPlan = document.getElementById('qPlan');
    var preview = document.getElementById('quotePreview');
    var status = document.getElementById('copyStatus');
    var resetBtn = document.getElementById('resetQuoteBtn');
    if (!form || !preview || !qPlan) return;

    try {
      var params = new URLSearchParams(window.location.search);
      var preselect = params.get('plan');
      if (preselect) {
        for (var i = 0; i < qPlan.options.length; i++) {
          if (qPlan.options[i].getAttribute('data-plan-key') === preselect) {
            qPlan.selectedIndex = i;
            break;
          }
        }
      }
    } catch (err) {
      /* ignore URL parsing issues */
    }

    function clean(val, fallback) {
      var trimmed = String(val || '').trim();
      return trimmed || fallback;
    }

    function buildMessage() {
      var owner = clean(qOwner.value, '[Your Name]');
      var gym = clean(qGym.value, '[Gym Name]');
      var city = clean(qCity.value, '[Area / City]');
      var members = clean(qMembers.value, '160');
      var plan = clean(qPlan.value, 'PukkaDesk App — Core (₹5,999 once)');

      return [
        'Namaste! Mujhe PukkaDesk ka WhatsApp walkthrough dekhna hai.',
        '',
        'Name: ' + owner,
        'Gym: ' + gym,
        'City / Area: ' + city,
        'Active Members (approx): ' + members,
        'Plan to see: ' + plan,
        '',
        'Please confirm: one-time cost, recurring third-party costs (if any), and what setup I need to do.'
      ].join('\n');
    }

    function refreshPreview() {
      preview.textContent = buildMessage();
    }

    function fallbackCopy(text) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.className = 'sr-only';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (err) {
        ok = false;
      }
      document.body.removeChild(ta);
      return ok;
    }

    [qOwner, qGym, qCity, qMembers, qPlan].forEach(function (el) {
      el.addEventListener('input', function () {
        refreshPreview();
        if (status) status.textContent = '';
      });
      el.addEventListener('change', refreshPreview);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = buildMessage();
      refreshPreview();
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(msg).then(function () {
          if (status) status.textContent = 'Copied! Paste this in WhatsApp to request your walkthrough.';
        }).catch(function () {
          if (status) {
            status.textContent = fallbackCopy(msg)
              ? 'Copied! Paste this in WhatsApp to request your walkthrough.'
              : 'Please select and copy the message preview manually.';
          }
        });
      } else if (status) {
        status.textContent = fallbackCopy(msg)
          ? 'Copied! Paste this in WhatsApp to request your walkthrough.'
          : 'Please select and copy the message preview manually.';
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        qOwner.value = '';
        qGym.value = '';
        qCity.value = '';
        qMembers.value = '160';
        qPlan.value = 'PukkaDesk App — Core (₹5,999 once)';
        refreshPreview();
        if (status) status.textContent = 'Fields cleared.';
      });
    }

    refreshPreview();
  }

  initHeaderAndNav();
  initHeroPhone();
  initDemoTabs();
  initCalculator();
  initQuoteBuilder();
})();

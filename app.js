(function () {
  'use strict';

  var DEMO_TITLES = {
    drawer: "Today's Drawer Tally — Evening Closing View",
    checkin: '1-Tap Check-In — Morning & Evening Desk',
    reminders: 'Due Reminders (wa.me) — Respectful Hinglish / Hindi / English',
    dues: 'Dues (Udhaar) & Discount Reason Ledger',
    classes: 'Classes & Dedicated Ladies-Only Slot',
    analytics: 'Anonymized Analytics — Aggregate Counts Only'
  };

  var WA_SAMPLES = {
    hinglish:
      'Hi [Name]! Friendly reminder — aapka Quarterly plan 3 din mein expire ho raha hai.\nSeedhe gym ke UPI par pay karke UTR bhej dein, ya desk par mil lein.\nRenewal reminders band karne ke liye STOP reply karein.',
    hindi:
      'नमस्ते [Name]! आपका जिम प्लान आज समाप्त हो रहा है।\nकृपया सीधे जिम के UPI पर भुगतान करके UTR भेजें, या डेस्क पर मिलें।\nरिमाइंडर बंद करने के लिए STOP लिखें।'
  };

  function formatINR(num) {
    return '₹' + Math.round(num).toLocaleString('en-IN');
  }

  function initScrollEffects() {
    var progressBar = document.getElementById('scrollProgress');
    var header = document.getElementById('siteHeader');

    function onScroll() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      if (progressBar) {
        progressBar.style.width = pct + '%';
      }
      if (header) {
        header.classList.toggle('is-scrolled', scrollTop > 16);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var revealEls = document.querySelectorAll('.reveal');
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
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );
      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
    }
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
          var match = panel.getAttribute('data-demo-panel') === target;
          panel.classList.toggle('hidden', !match);
        });

        if (titleEl && DEMO_TITLES[target]) {
          titleEl.textContent = DEMO_TITLES[target];
        }
      });
    });

    // Interactive "Approve UPI" in Drawer Demo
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

    // Interactive Check-In buttons
    document.querySelectorAll('[data-checkin-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var chip = document.createElement('span');
        chip.className = btn.classList.contains('demo-action-warn')
          ? 'status-chip chip-warn'
          : 'status-chip chip-ok';
        chip.textContent = btn.classList.contains('demo-action-warn')
          ? 'Reminder sent ✓'
          : 'Marked present ✓';
        btn.replaceWith(chip);
      });
    });

    // Interactive WA language preview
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

    if (!elMembers || !elFee || !elDelayPct || !elDues || !elSaas) {
      return;
    }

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
        'Roughly ' + formatINR(totalMonth) + ' / month across renewals, dues & software rent (using your inputs).';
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
    var planButtons = document.querySelectorAll('[data-pick-plan]');

    if (!form || !preview) {
      return;
    }

    function clean(val, fallback) {
      var trimmed = String(val || '').trim();
      return trimmed || fallback;
    }

    function buildMessage() {
      var owner = clean(qOwner.value, '[Your Name]');
      var gym = clean(qGym.value, '[Gym Name]');
      var city = clean(qCity.value, '[Locality / City]');
      var members = clean(qMembers.value, '200');
      var plan = clean(qPlan.value, 'Core — BEST VALUE (₹5,999 once)');

      return [
        'Hi! I would like a 10-minute walkthrough of PukkaDesk.',
        '',
        'Owner: ' + owner,
        'Gym: ' + gym,
        'Area / City: ' + city,
        'Approx. Active Members: ' + members,
        'Interested Plan: ' + plan,
        '',
        'Please share a live demo slot and confirm what stays free inside my own account.'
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

    planButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var plan = btn.getAttribute('data-pick-plan');
        if (plan) {
          qPlan.value = plan;
          refreshPreview();
        }
        var quoteSection = document.getElementById('quote');
        if (quoteSection) {
          quoteSection.scrollIntoView({ behavior: 'smooth' });
        }
        if (status) {
          status.textContent = 'Plan pre-selected — add your gym name and copy the message.';
        }
      });
    });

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
          if (status) status.textContent = 'Copied! Paste into WhatsApp to send your walkthrough request.';
        }).catch(function () {
          var copied = fallbackCopy(msg);
          if (status) {
            status.textContent = copied
              ? 'Copied! Paste into WhatsApp to send your walkthrough request.'
              : 'Select and copy the message text above manually.';
          }
        });
      } else {
        var copied = fallbackCopy(msg);
        if (status) {
          status.textContent = copied
            ? 'Copied! Paste into WhatsApp to send your walkthrough request.'
            : 'Select and copy the message text above manually.';
        }
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        qOwner.value = '';
        qGym.value = '';
        qCity.value = '';
        qMembers.value = '200';
        qPlan.value = 'Core — BEST VALUE (₹5,999 once)';
        refreshPreview();
        if (status) status.textContent = 'Fields cleared.';
      });
    }

    refreshPreview();
  }

  initScrollEffects();
  initDemoTabs();
  initCalculator();
  initQuoteBuilder();
})();

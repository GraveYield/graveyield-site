(function () {
  'use strict';

  /* 1. Mobile navigation drawer + Escape/outside/resize close + Desktop scroll-spy */
  var navEl = document.querySelector('nav');
  var toggleBtn = document.getElementById('menu-toggle');
  var drawer = document.getElementById('mobile-drawer');
  function closeDrawer() {
    if (!drawer || !toggleBtn) return;
    drawer.classList.remove('open');
    toggleBtn.setAttribute('aria-expanded', 'false');
  }
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', function () {
      var open = drawer.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeDrawer);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        closeDrawer();
        toggleBtn.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (drawer.classList.contains('open') && navEl && !navEl.contains(e.target)) {
        closeDrawer();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 720 && drawer.classList.contains('open')) closeDrawer();
    });
  }

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  var sections = navLinks.map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  }).filter(Boolean);
  if (sections.length) {
    var scrollTicking = false;
    var lastActiveId = null;
    function updateActiveNav() {
      scrollTicking = false;
      var scrollY = window.scrollY || window.pageYOffset || 0;
      var docHeight = document.documentElement.scrollHeight;
      var activeId = '';
      if (scrollY + window.innerHeight >= docHeight - 48) {
        activeId = '#' + sections[sections.length - 1].id;
      } else {
        var cursor = scrollY + 140;
        for (var i = 0; i < sections.length; i++) {
          var top = sections[i].getBoundingClientRect().top + scrollY;
          if (top <= cursor) activeId = '#' + sections[i].id;
        }
      }
      if (activeId === lastActiveId) return;
      lastActiveId = activeId;
      navLinks.forEach(function (a) {
        var isMatch = activeId !== '' && a.getAttribute('href') === activeId;
        a.classList.toggle('active', isMatch);
        if (isMatch) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }
    function requestNavSync() {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateActiveNav);
      }
    }
    window.addEventListener('scroll', requestNavSync, { passive: true });
    window.addEventListener('resize', requestNavSync, { passive: true });
    window.addEventListener('hashchange', requestNavSync);
    updateActiveNav();
  }

  /* 2. Hero Console Window interactive stage switcher (WAI-ARIA Tabs + safe DOM creation) */
  var stages = {
    certify: {
      heading: 'GraveScanner · Eligibility Certification',
      sub: 'TWO-PHASE ANCHOR · ≥2 EPOCHS',
      rows: [
        ['Program Boundary', 'Evaluation only — never moves liquidity'],
        ['Required Bitmap', '0x3F (C1–C6 all pass)'],
        ['Signed Attestations', '112B Activity Oracle (C1) · 168B Launch Price (C2)'],
        ['Confirmation Window', '≥2 Solana epochs (~4–6 days) with identical bitmap'],
        ['Output Artifact', 'Time-limited on-chain EligibilityCert']
      ],
      footL: 'Scope: Raydium AMM V4 (WSOL-paired) · Jupiter v6 · Ed25519',
      footR: 'Apache-2.0 · Open Source'
    },
    salvage: {
      heading: 'GraveVault · Atomic Salvage Execution',
      sub: 'SINGLE TRANSACTION · ALL-OR-NOTHING',
      rows: [
        ['Precondition', 'Valid, unexpired EligibilityCert from GraveScanner'],
        ['Liquidity Withdrawal', 'Raydium AMM V4 (WSOL-paired)'],
        ['Swap Route', 'Jupiter v6 in-transaction execution'],
        ['Failure Behavior', 'Full atomic revert on any invariant mismatch'],
        ['Audit Trail', 'Immutable on-chain salvage receipt']
      ],
      footL: 'Permissionless execution — any salvor may submit',
      footR: 'Zero admin custody path'
    },
    settle: {
      heading: 'Settlement Split · Bytecode Bounded',
      sub: 'DEFAULT 40 / 40 / 20 · CAP ≤20%',
      rows: [
        ['LP Holders (Default)', '40% · Unsweepable vault · Non-expiring Merkle claim'],
        ['Salvor (Default)', '40% · Direct payout on atomic execution'],
        ['Protocol (Default)', '20% · Hard bytecode ceiling (Error 7005 above 20%)'],
        ['Sum Invariant', 'LP + Salvor + Protocol = 100%'],
        ['Token / Points Policy', '0 tokens, 0 NFTs, 0 points']
      ],
      footL: 'LP vault has no administrative sweep instruction',
      footR: 'Error 7005 enforced in bytecode'
    },
    devnet: {
      heading: 'Solana Testnet & Devnet · Recorded Acceptance',
      sub: 'TESTNET SLOT 481,389,202 · DEVNET NS-3',
      rows: [
        ['Testnet Scope A', '27 December 2026 (v1.1.0 sBPF v3 · Exact ELF SHA-256 Parity)'],
        ['Devnet NS-3', '12 November 2026 (Solana Devnet)'],
        ['W2 Post-Deployment', '56/56 passed (29/29 deploy + 27/27 ELF digest)'],
        ['Independent Verification', '14/14 passed (15 November 2026, read-only)'],
        ['Historical Generations', 'NS-1 & NS-2 preserved untouched on Devnet'],
        ['Mainnet / Live Salvage', 'None — Pre-Mainnet, no salvage run yet']
      ],
      footL: 'Deployment evidence is not live protocol operation',
      footR: 'Verified public artifacts'
    }
  };

  var winTabs = Array.prototype.slice.call(document.querySelectorAll('.win-tab'));
  var winMain = document.getElementById('win-main');
  var winHeading = document.getElementById('win-heading');
  var winSub = document.getElementById('win-sub');
  var winTableBody = document.querySelector('#win-table tbody');
  var winFootL = document.getElementById('win-foot-l');
  var winFootR = document.getElementById('win-foot-r');

  function activateTab(tab, moveFocus) {
    var key = tab.getAttribute('data-stage');
    var data = stages[key];
    if (!data) return;
    winTabs.forEach(function (t) {
      var active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
      t.setAttribute('tabindex', active ? '0' : '-1');
    });
    if (moveFocus) tab.focus();
    winMain.setAttribute('aria-labelledby', tab.id);
    winHeading.textContent = data.heading;
    winSub.textContent = data.sub;
    winFootL.textContent = data.footL;
    winFootR.textContent = data.footR;
    var frag = document.createDocumentFragment();
    data.rows.forEach(function (r) {
      var tr = document.createElement('tr');
      var td1 = document.createElement('td');
      var td2 = document.createElement('td');
      td1.textContent = r[0];
      td2.textContent = r[1];
      tr.appendChild(td1);
      tr.appendChild(td2);
      frag.appendChild(tr);
    });
    winTableBody.replaceChildren(frag);
  }

  winTabs.forEach(function (tab, idx) {
    tab.addEventListener('click', function () { activateTab(tab, false); });
    tab.addEventListener('keydown', function (e) {
      var nextIdx = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIdx = (idx + 1) % winTabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIdx = (idx - 1 + winTabs.length) % winTabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = winTabs.length - 1;
      if (nextIdx !== -1) {
        e.preventDefault();
        activateTab(winTabs[nextIdx], true);
      }
    });
  });

  /* 3. Interactive 0x3F Eligibility Matrix */
  var mask = 0x3F;
  var cells = document.querySelectorAll('.c-cell');
  var pill = document.getElementById('bitmap-pill');
  var resetBitmapBtn = document.getElementById('btn-reset-bitmap');

  function renderBitmap() {
    var passed = 0;
    for (var i = 0; i < 6; i++) { if (mask & (1 << i)) passed++; }
    var hex = '0x' + mask.toString(16).toUpperCase().padStart(2, '0');
    if (mask === 0x3F) {
      pill.textContent = 'BITMAP ' + hex + ' · 6/6 PASS · ELIGIBLE';
      pill.classList.remove('fail');
    } else {
      pill.textContent = 'BITMAP ' + hex + ' · ' + passed + '/6 PASS · INELIGIBLE';
      pill.classList.add('fail');
    }
  }

  cells.forEach(function (cell) {
    cell.addEventListener('click', function () {
      var bit = parseInt(cell.getAttribute('data-bit'), 10);
      mask ^= (1 << bit);
      var on = !!(mask & (1 << bit));
      cell.classList.toggle('off', !on);
      cell.setAttribute('aria-pressed', on ? 'true' : 'false');
      cell.querySelector('.c-state').textContent = on ? 'PASS' : 'FAIL';
      renderBitmap();
    });
  });

  if (resetBitmapBtn) {
    resetBitmapBtn.addEventListener('click', function () {
      mask = 0x3F;
      cells.forEach(function (c) {
        c.classList.remove('off');
        c.setAttribute('aria-pressed', 'true');
        c.querySelector('.c-state').textContent = 'PASS';
      });
      renderBitmap();
    });
  }

  /* 4. Settlement Split Constraint Check (Error 7005 preserves committed state truthfully) */
  var sProto = document.getElementById('slider-proto');
  var sSalvor = document.getElementById('slider-salvor');
  var barLp = document.getElementById('bar-lp');
  var barSalvor = document.getElementById('bar-salvor');
  var barProto = document.getElementById('bar-proto');
  var capMarker = document.getElementById('cap-marker');
  var lblLp = document.getElementById('lbl-lp');
  var lblSalvor = document.getElementById('lbl-salvor');
  var lblProto = document.getElementById('lbl-proto');
  var cardLp = document.getElementById('card-lp');
  var cardSalvor = document.getElementById('card-salvor');
  var cardProto = document.getElementById('card-proto');
  var valProto = document.getElementById('val-proto');
  var valSalvor = document.getElementById('val-salvor');
  var simMsg = document.getElementById('sim-msg');
  var btnTest = document.getElementById('btn-test-7005');
  var btnReset = document.getElementById('btn-reset-split');
  var committedProto = 20, committedSalvor = 40;

  function renderCommittedSplit(proto, salvor) {
    committedProto = proto;
    committedSalvor = salvor;
    var lp = Math.max(0, 100 - proto - salvor);
    barLp.style.width = lp + '%';
    barSalvor.style.width = salvor + '%';
    barProto.style.width = proto + '%';
    barProto.classList.toggle('zero', proto === 0);
    capMarker.classList.remove('err');
    lblLp.textContent = lp + '%';
    lblSalvor.textContent = salvor + '%';
    lblProto.textContent = proto + '%';
    if (cardLp) cardLp.textContent = lp + '%';
    if (cardSalvor) cardSalvor.textContent = salvor + '%';
    if (cardProto) cardProto.textContent = proto + '%';
    valProto.textContent = proto + '%';
    valSalvor.textContent = salvor + '%';
    simMsg.className = 'sim-msg';
    simMsg.textContent = 'Committed split: ' + lp + '% LP · ' + salvor + '% Salvor · ' + proto + '% Protocol (sum 100%, cap ≤20%).';
  }

  function onSlider() {
    var p = parseInt(sProto.value, 10);
    var s = parseInt(sSalvor.value, 10);
    if (p + s > 90) { s = 90 - p; sSalvor.value = s; }
    renderCommittedSplit(p, s);
  }
  if (sProto && sSalvor) {
    sProto.addEventListener('input', onSlider);
    sSalvor.addEventListener('input', onSlider);
  }
  if (btnTest) {
    btnTest.addEventListener('click', function () {
      var lp = 100 - committedProto - committedSalvor;
      capMarker.classList.add('err');
      simMsg.className = 'sim-msg err';
      simMsg.textContent = 'REJECTED · Error 7005: 25% protocol exceeds 20% bytecode cap. State unchanged (' + lp + '/' + committedSalvor + '/' + committedProto + ').';
    });
  }
  if (btnReset) {
    btnReset.addEventListener('click', function () {
      sProto.value = 20;
      sSalvor.value = 40;
      renderCommittedSplit(20, 40);
    });
  }
})();

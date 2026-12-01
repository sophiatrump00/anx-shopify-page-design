(() => {
  'use strict';

  const SESSION_KEY = 'sn_active_promo_code';
  const DISMISSED_KEY = 'sn_active_promo_dismissed';

  let autoSyncInFlight = false;
  let lastAutoSyncSignature = '';
  let drawerSafetyTimer = 0;

  function getBarMeta(bar) {
    const targetBar = bar || document.querySelector('[data-sn-promo-bar]');
    const currency = targetBar?.dataset.snCurrency || window.Shopify?.currency?.active || 'EUR';
    const locale = targetBar?.dataset.snLocale || document.documentElement.lang || 'en';
    let i18n = {};
    try {
      if (targetBar?.dataset.snI18n) i18n = JSON.parse(targetBar.dataset.snI18n);
    } catch {
      i18n = {};
    }
    return { currency, locale, i18n };
  }

  const fmtMoney = (cents, bar) => {
    const { currency, locale } = getBarMeta(bar);
    try {
      return new Intl.NumberFormat(locale === 'en' ? 'en-IE' : locale, {
        style: 'currency',
        currency,
      }).format(Math.max(0, Number(cents) || 0) / 100);
    } catch {
      return `€${(Math.max(0, Number(cents) || 0) / 100).toFixed(2)}`;
    }
  };

  function getConfiguredPromo(bar) {
    const targetBar = bar || document.querySelector('[data-sn-promo-bar]');
    if (targetBar && targetBar.dataset.snPromoCode) {
      return {
        code: String(targetBar.dataset.snPromoCode || 'SN5').trim().toUpperCase(),
        pct: Math.max(0, Number(targetBar.dataset.snPromoPercent || 5)),
        minCents: Math.max(0, Number(targetBar.dataset.snPromoMinCents || 4500)),
        minEur: Math.max(0, Number(targetBar.dataset.snPromoMinEur || 45)),
      };
    }
    try {
      const bulkCfgRaw = document.querySelector('[data-sn-bulk-config]')?.textContent;
      if (bulkCfgRaw) {
        const cfg = JSON.parse(bulkCfgRaw);
        const minCents = Math.max(0, Number(cfg.promoMinSubtotalCents ?? 4500));
        return {
          code: String(cfg.promoCode || 'SN5').trim().toUpperCase(),
          pct: Math.max(0, Number(cfg.promoPercent ?? 5)),
          minCents,
          minEur: Math.round(minCents / 100),
        };
      }
    } catch {
      // Ignore config parse fallback
    }
    return { code: 'SN5', pct: 5, minCents: 4500, minEur: 45 };
  }

  function isConfiguredCode(code) {
    const clean = String(code || '').trim().toUpperCase();
    if (!clean) return false;
    const cfg = getConfiguredPromo();
    return clean === cfg.code;
  }

  function parseCodeSet(raw) {
    return new Set(
      String(raw || '')
        .split(',')
        .map((c) => c.trim().toUpperCase())
        .filter((c) => isConfiguredCode(c))
    );
  }

  function safeGetSession(key) {
    try {
      return window.sessionStorage.getItem(key) || '';
    } catch {
      return '';
    }
  }

  function safeSetSession(key, value) {
    try {
      if (value === '') window.sessionStorage.removeItem(key);
      else window.sessionStorage.setItem(key, value);
    } catch {
      // Ignore storage errors
    }
  }

  function copyCodeSilently(code) {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(code).catch(() => {});
      }
    } catch {
      // Ignore clipboard failures
    }
  }

  function getRoot() {
    return (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || '/';
  }

  function resolveActiveCodeSet(preferredRaw) {
    const fromPreferred = parseCodeSet(preferredRaw);
    if (fromPreferred.size > 0) return fromPreferred;

    const cartBar = document.querySelector('[data-sn-promo-bar][data-sn-cart-applied-code]');
    const fromCartBar = parseCodeSet(cartBar?.dataset.snCartAppliedCode || '');
    if (fromCartBar.size > 0) return fromCartBar;

    return parseCodeSet(safeGetSession(SESSION_KEY));
  }

  function getCurrentVariantPriceCents() {
    const selectedId = String(document.getElementById('selected-variant')?.value || '');
    try {
      const bulkCfgRaw = document.querySelector('[data-sn-bulk-config]')?.textContent;
      if (bulkCfgRaw) {
        const cfg = JSON.parse(bulkCfgRaw);
        const m = (cfg.variants || []).find((v) => String(v.id) === selectedId) || (cfg.variants || [])[0];
        if (m && Number(m.priceCents) > 0) return Number(m.priceCents);
      }
    } catch {
      // Fall through
    }
    try {
      const raw = document.querySelector('[data-flagship-variant]')?.textContent;
      if (raw) {
        const data = JSON.parse(raw);
        const m = Array.isArray(data?.variants)
          ? data.variants.find((v) => String(v.id) === selectedId) || data.variants[0]
          : null;
        if (m && Number(m.priceCents) > 0) return Number(m.priceCents);
      }
    } catch {
      // Ignore
    }
    return 0;
  }

  function setToggleVisual(btn, isApplied) {
    const bar = btn.closest('[data-sn-promo-bar]');
    const cfg = getConfiguredPromo(bar);
    const { i18n } = getBarMeta(bar);
    const code = String(btn.dataset.snCouponToggle || cfg.code || '').trim().toUpperCase();

    btn.classList.toggle('is-applied', isApplied);
    btn.setAttribute('aria-checked', isApplied ? 'true' : 'false');

    const checkEl = btn.querySelector('.sn-coupon-toggle__check');
    if (checkEl) checkEl.textContent = isApplied ? '✓' : '';

    const tagEl = btn.querySelector('[data-sn-coupon-tag]');
    if (tagEl) tagEl.textContent = isApplied ? (i18n.applied || 'Applied') : (i18n.coupon || 'Coupon');

    const priceCents = Number(bar?.dataset.snLastTotalCents || getCurrentVariantPriceCents() || 0);
    const saveCents = priceCents > 0 ? Math.round((priceCents * cfg.pct) / 100) : 0;
    const finalCents = Math.max(0, priceCents - saveCents);

    const leadEl = btn.querySelector('[data-sn-coupon-lead]');
    if (leadEl) {
      const saveWord = i18n.save || 'Save';
      const offWord = i18n.off || 'OFF';
      const appliedWord = i18n.couponApplied || 'coupon applied';
      const applyWord = i18n.applyCoupon || 'Apply';
      const savePart = saveCents > 0 ? ` (${saveWord} ${fmtMoney(saveCents, bar)})` : '';
      leadEl.textContent = isApplied
        ? `${cfg.pct}% ${offWord} ${appliedWord}${savePart}`
        : `${applyWord} ${cfg.pct}% ${offWord}${savePart}`;
    }

    const finalEl = btn.querySelector('[data-sn-coupon-final]');
    if (finalEl && priceCents > 0) {
      finalEl.textContent = fmtMoney(finalCents, bar);
    }

    const codeDeskEl = btn.querySelector('[data-sn-coupon-code]');
    if (codeDeskEl && code) {
      codeDeskEl.textContent = isApplied ? `(${code})` : code;
    }

    const codeMobEl = btn.querySelector('.sn-coupon-toggle__code-mob');
    if (codeMobEl && code) {
      codeMobEl.textContent = ` · ${code}`;
    }
  }

  function syncAppliedUI(preferredRaw = '') {
    const activeCodes = resolveActiveCodeSet(preferredRaw);

    document.querySelectorAll('[data-sn-promo-apply]').forEach((btn) => {
      const bar = btn.closest('[data-sn-promo-bar]');
      const { i18n } = getBarMeta(bar);
      const btnCode = String(btn.dataset.snPromoApply || '').trim().toUpperCase();
      const isMatch = activeCodes.has(btnCode);
      btn.classList.toggle('is-applied', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      const cta = btn.querySelector('[data-sn-promo-cta]');
      if (cta) cta.textContent = isMatch ? `✓ ${i18n.applied || 'Applied'}` : (i18n.apply || 'Apply');
    });

    document.querySelectorAll('[data-sn-coupon-toggle]').forEach((btn) => {
      const code = String(btn.dataset.snCouponToggle || '').trim().toUpperCase();
      setToggleVisual(btn, activeCodes.has(code));
    });
  }

  function setStatus(bar, text) {
    const targets = bar ? [bar] : [...document.querySelectorAll('[data-sn-promo-bar]')];
    targets.forEach((node) => {
      const statusEl = node.querySelector('[data-sn-promo-status]');
      if (!statusEl) return;
      statusEl.textContent = text;
      statusEl.hidden = !text;
    });
  }

  function updatePdpBarDisplay(totalCents, totalUnits = 1) {
    document.querySelectorAll('[data-sn-promo-bar][data-sn-context="pdp"]').forEach((bar) => {
      const cfg = getConfiguredPromo(bar);
      const { i18n } = getBarMeta(bar);
      const toggleBtn = bar.querySelector('[data-sn-coupon-toggle]');
      const infoEl = bar.querySelector('[data-sn-promo-info]');
      const activeCents = Number(totalCents || bar.dataset.snLastTotalCents || getCurrentVariantPriceCents() || 0);
      if (activeCents > 0) bar.dataset.snLastTotalCents = String(activeCents);

      if (totalUnits >= 2) {
        if (toggleBtn) toggleBtn.hidden = true;
        if (infoEl) {
          infoEl.hidden = false;
          infoEl.classList.add('is-volume');
          infoEl.textContent = `✓ ${i18n.volumeBeats || `Volume savings active — beats ${cfg.pct}% coupon (auto-applied at checkout)`}`;
        }
        return;
      }

      if (activeCents > 0 && activeCents < cfg.minCents) {
        if (toggleBtn) toggleBtn.hidden = true;
        if (infoEl) {
          infoEl.hidden = false;
          infoEl.classList.remove('is-volume');
          infoEl.textContent = i18n.unlockMsg || `Orders €${cfg.minEur}+ unlock ${cfg.pct}% OFF (${cfg.code}) · Choose 2+ Pack below`;
        }
        return;
      }

      if (toggleBtn) {
        toggleBtn.hidden = false;
        toggleBtn.dataset.snCouponToggle = cfg.code;
      }
      if (infoEl) {
        infoEl.hidden = true;
        infoEl.classList.remove('is-volume');
        infoEl.textContent = '';
      }
      syncAppliedUI();
    });
  }

  async function postDiscountToCart(codeExpr) {
    const root = getRoot();
    const cleanCode = String(codeExpr || '').trim();
    const firstCode = cleanCode.split(',')[0].trim();
    const cookieReq =
      firstCode && !cleanCode.includes(',')
        ? fetch(`${root}discount/${encodeURIComponent(firstCode)}`, {
            method: 'GET',
            credentials: 'same-origin',
            keepalive: true,
          }).catch(() => null)
        : Promise.resolve(null);

    const cartReq = fetch(`${root}cart/update.js`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ discount: cleanCode }),
    })
      .then(async (res) => ({
        ok: res.ok,
        data: res.ok ? await res.json().catch(() => null) : null,
      }))
      .catch(() => ({ ok: false, data: null }));

    const [, cartResult] = await Promise.all([cookieReq, cartReq]);
    return cartResult;
  }

  function triggerCartDrawerRefresh(expectedCode = '') {
    document.dispatchEvent(new CustomEvent('cart:refresh', { bubbles: true }));
    if (drawerSafetyTimer) window.clearTimeout(drawerSafetyTimer);
    drawerSafetyTimer = window.setTimeout(() => {
      const drawer = document.getElementById('cart-drawer');
      if (!drawer || !drawer.open) return;
      const rendered = parseCodeSet(
        drawer.querySelector('[data-sn-promo-bar]')?.dataset.snCartAppliedCode || ''
      );
      const expected = parseCodeSet(expectedCode);
      const synced = expected.size > 0 && [...expected].every((c) => rendered.has(c));
      if (!synced) {
        document.dispatchEvent(new CustomEvent('cart:refresh', { bubbles: true }));
      }
    }, 380);
  }

  async function togglePromoCoupon(btn) {
    const bar = btn.closest('[data-sn-promo-bar]');
    const cfg = getConfiguredPromo(bar);
    const code = String(btn.dataset.snCouponToggle || cfg.code || '').trim().toUpperCase();
    if (!code) return;

    const currentlyApplied = btn.getAttribute('aria-checked') === 'true';
    const nextApplied = !currentlyApplied;

    if (!nextApplied) {
      const remaining = [...parseCodeSet(safeGetSession(SESSION_KEY))].filter((c) => c !== code);
      safeSetSession(SESSION_KEY, remaining.join(','));
      setToggleVisual(btn, false);
      setStatus(bar, '');
      await postDiscountToCart(remaining.join(','));
      return;
    }

    safeSetSession(DISMISSED_KEY, '');
    copyCodeSilently(code);
    safeSetSession(SESSION_KEY, code);
    setToggleVisual(btn, true);

    const cartResult = await postDiscountToCart(code);
    if (cartResult.ok && Number(cartResult.data?.item_count || 0) > 0) {
      triggerCartDrawerRefresh(code);
    }
    setStatus(bar, '');
  }

  async function applyPromoCode(btn) {
    const bar = btn.closest('[data-sn-promo-bar]');
    const cfg = getConfiguredPromo(bar);
    const { i18n } = getBarMeta(bar);
    const code = String(btn.dataset.snPromoApply || cfg.code || '').trim().toUpperCase();
    if (!code) return;

    safeSetSession(DISMISSED_KEY, '');
    copyCodeSilently(code);
    safeSetSession(SESSION_KEY, code);
    syncAppliedUI(code);

    const cartResult = await postDiscountToCart(code);
    const cartData = cartResult && cartResult.data;
    const itemCount = Number(cartData?.item_count || 0);
    const hasInapplicable =
      Array.isArray(cartData?.discount_codes) &&
      cartData.discount_codes.some(
        (d) => String(d.code || '').trim().toUpperCase() === code && d.applicable === false
      );

    if (!cartResult.ok || hasInapplicable || itemCount <= 0) {
      if (hasInapplicable) {
        setStatus(
          bar,
          i18n.singleUnitNote || `Code ${code} applies to single-unit orders €${cfg.minEur}+ (larger pack savings auto-apply instead).`
        );
      }
      return;
    }

    if (btn.closest('cart-drawer')) {
      triggerCartDrawerRefresh(code);
      return;
    }

    if (
      window.themeVariables?.settings?.pageType === 'cart' &&
      !parseCodeSet(bar?.dataset.snCartAppliedCode || '').has(code)
    ) {
      window.location.reload();
    }
  }

  async function ensureOptimalCartDiscount(options = {}) {
    if (autoSyncInFlight) return;
    const bar = document.querySelector('[data-sn-promo-bar]');
    if (!bar) return;
    if (safeGetSession(DISMISSED_KEY) === '1') return;

    const cfg = getConfiguredPromo(bar);
    if (!cfg.code) return;

    autoSyncInFlight = true;
    try {
      const root = getRoot();
      const res = await fetch(`${root}cart.js`, { method: 'GET', credentials: 'same-origin' }).catch(() => null);
      if (!res || !res.ok) return;
      const cart = await res.json().catch(() => null);
      if (!cart) return;

      const itemCount = Number(cart.item_count || 0);
      if (itemCount <= 0) {
        lastAutoSyncSignature = '';
        return;
      }

      const existingCodes = Array.isArray(cart.discount_codes) ? cart.discount_codes : [];
      const hasCustomApplicableCode = existingCodes.some((d) => {
        const c = String(d?.code || '').trim().toUpperCase();
        return Boolean(c && !isConfiguredCode(c) && d.applicable !== false);
      });
      if (hasCustomApplicableCode) return;

      const items = Array.isArray(cart.items) ? cart.items : [];
      const hasSingleEligibleItem = items.some(
        (item) =>
          Number(item?.quantity || 0) === 1 &&
          Number(item?.original_price ?? item?.price ?? 0) >= cfg.minCents
      );
      const cartTotal = Number(cart.original_total_price ?? cart.total_price ?? 0);

      let targetCode = '';
      if (hasSingleEligibleItem && cartTotal >= cfg.minCents) {
        targetCode = cfg.code;
      }
      if (!targetCode) return;

      const alreadyApplied = existingCodes.some(
        (d) => String(d?.code || '').trim().toUpperCase() === targetCode && d.applicable !== false
      );
      const sig = `${itemCount}:${cartTotal}:${targetCode}`;
      if (alreadyApplied) {
        safeSetSession(SESSION_KEY, targetCode);
        syncAppliedUI(targetCode);
        lastAutoSyncSignature = sig;
        return;
      }
      if (!options.force && lastAutoSyncSignature === sig) return;
      lastAutoSyncSignature = sig;

      const updateResult = await postDiscountToCart(targetCode);
      if (!updateResult || !updateResult.ok) return;

      safeSetSession(SESSION_KEY, targetCode);
      syncAppliedUI(targetCode);

      const drawer = document.getElementById('cart-drawer');
      if (drawer && (drawer.open || options.refreshDrawer)) {
        triggerCartDrawerRefresh(targetCode);
      }

      if (window.themeVariables?.settings?.pageType === 'cart') {
        const cartBar = document.querySelector('[data-sn-promo-bar][data-sn-context="cart"]');
        const rendered = parseCodeSet(cartBar?.dataset.snCartAppliedCode || '');
        if (!rendered.has(targetCode)) {
          window.location.reload();
        }
      }
    } finally {
      autoSyncInFlight = false;
    }
  }

  document.addEventListener('click', (event) => {
    const removeBtn =
      event.target && event.target.closest ? event.target.closest('cart-discount-remove-button') : null;
    if (removeBtn) {
      const removedCode = String(removeBtn.getAttribute('discount-code') || '').trim().toUpperCase();
      if (isConfiguredCode(removedCode)) {
        safeSetSession(DISMISSED_KEY, '1');
        safeSetSession(SESSION_KEY, '');
      }
      return;
    }

    const toggleBtn =
      event.target && event.target.closest ? event.target.closest('[data-sn-coupon-toggle]') : null;
    if (toggleBtn) {
      void togglePromoCoupon(toggleBtn);
      return;
    }

    const target =
      event.target && event.target.closest ? event.target.closest('[data-sn-promo-apply]') : null;
    if (target) {
      void applyPromoCode(target);
    }
  });

  function scheduleSync(checkCart = false, force = false) {
    window.setTimeout(() => {
      syncAppliedUI();
      if (checkCart) {
        void ensureOptimalCartDiscount({ refreshDrawer: true, force });
      }
    }, 60);
  }

  function init() {
    const unitCents = getCurrentVariantPriceCents();
    updatePdpBarDisplay(unitCents, 1);
    syncAppliedUI();
    if (window.themeVariables?.settings?.pageType === 'cart') {
      void ensureOptimalCartDiscount();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }

  document.addEventListener('sn:variant-change', (event) => {
    const priceCents = Number(event?.detail?.priceCents || 0);
    if (priceCents > 0) updatePdpBarDisplay(priceCents, 1);
  });

  document.addEventListener('suntneew:bulk-change', (event) => {
    const detail = event?.detail || {};
    const totalUnits = Math.max(1, Number(detail.totalUnits ?? detail.qty ?? 1));
    const activeCents = Number(detail.total || detail.unitPrice || getCurrentVariantPriceCents() || 0);
    updatePdpBarDisplay(activeCents, totalUnits);
  });

  document.addEventListener('variant:add', () => scheduleSync(true, true));
  document.addEventListener('cart:refresh', () => scheduleSync(false, false));
  document.addEventListener('cart:change', () => scheduleSync(true, true));

  function observeCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    if (!drawer || typeof MutationObserver !== 'function') return;
    const observer = new MutationObserver(() => {
      syncAppliedUI();
      if (drawer.open) {
        void ensureOptimalCartDiscount({ refreshDrawer: true });
      }
    });
    observer.observe(drawer, { childList: true, attributes: true, attributeFilter: ['open'] });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeCartDrawer, { once: true });
  } else {
    observeCartDrawer();
  }
})();

(() => {
  'use strict';

  const SESSION_KEY = 'sn_active_promo_code';
  const DISMISSED_KEY = 'sn_active_promo_dismissed';
  const FALLBACK_HOLIDAY_START_MS = Date.parse('2026-12-17T05:00:00Z');
  const FALLBACK_HOLIDAY_END_MS = Date.parse('2027-01-11T04:59:59Z');
  function isHolidayActive(bar) {
    const targetBar = bar || document.querySelector('[data-sn-promo-bar][data-sn-holiday-active]');
    const attr = targetBar?.dataset?.snHolidayActive;
    if (attr === 'true') return true;
    if (attr === 'false') return false;
    const endIso = targetBar?.dataset?.snHolidayEndIso;
    const endMs = endIso ? Date.parse(endIso) : FALLBACK_HOLIDAY_END_MS;
    return Date.now() >= FALLBACK_HOLIDAY_START_MS && Date.now() <= (Number.isFinite(endMs) ? endMs : FALLBACK_HOLIDAY_END_MS);
  }
  const G31_HANDLE = 'suntneew-12-8v-100ah-lifepo4-rv-battery-group-31';
  const G31_VARIANT_COUPONS = {
    '51847422509351': { code: 'G31SAVE16', cents: 1600 },
    '52569095766311': { code: 'G31SAVE49', cents: 4900 },
    '52569095799079': { code: 'G31SAVE119', cents: 11900 },
  };
  const G31_CODES = new Set(['G31SAVE16', 'G31SAVE49', 'G31SAVE119']);
  const A20_HANDLE = 'suntneew-a20-jump-starter-8000mah';
  const A20_VARIANT_COUPONS_HOLIDAY = {
    '51848503001383': { code: 'XMASA20', cents: 1100 },
    '51847425032487': { code: 'XMASA20', cents: 1100 },
    '51864706285863': { code: 'XMASA20', cents: 1100 },
    '51864706318631': { code: 'XMASA20', cents: 1100 },
    '52569105137959': { code: 'XMASA20P2', cents: 2000 },
    '52569105039655': { code: 'XMASA20P2', cents: 2000 },
    '52569105236263': { code: 'XMASA20P2', cents: 2000 },
    '52569105334567': { code: 'XMASA20P2', cents: 2000 },
    '52569105170727': { code: 'XMASA20P4', cents: 4000 },
    '52569105072423': { code: 'XMASA20P4', cents: 4000 },
    '52569105269031': { code: 'XMASA20P4', cents: 4000 },
    '52569105367335': { code: 'XMASA20P4', cents: 4000 },
  };
  const A20_VARIANT_COUPONS_REGULAR = {
    '51848503001383': { code: 'A20SAVE10', cents: 1000 },
    '51847425032487': { code: 'A20SAVE10', cents: 1000 },
    '51864706285863': { code: 'A20SAVE10', cents: 1000 },
    '51864706318631': { code: 'A20SAVE10', cents: 1000 },
    '52569105137959': { code: 'A20SAVE14', cents: 1400 },
    '52569105039655': { code: 'A20SAVE14', cents: 1400 },
    '52569105236263': { code: 'A20SAVE14', cents: 1400 },
    '52569105334567': { code: 'A20SAVE14', cents: 1400 },
    '52569105170727': { code: 'A20SAVE26', cents: 2600 },
    '52569105072423': { code: 'A20SAVE26', cents: 2600 },
    '52569105269031': { code: 'A20SAVE26', cents: 2600 },
    '52569105367335': { code: 'A20SAVE26', cents: 2600 },
  };
  const A20_CODES = new Set(['A20SAVE10', 'A20SAVE14', 'A20SAVE26', 'XMASA20', 'XMASA20P2', 'XMASA20P4']);
  const HOLIDAY_CODES = new Set(['XMASA20', 'XMASA20P2', 'XMASA20P4', 'XMASM7', 'RVXMAS20']);
  const M7_HANDLE = 'suntneew-m7-4000a-jump-starter-air-compressor';
  const G24_HANDLE = 'suntneew-12-8v-100ah-lifepo4-rv-battery-group-24';
  const RV230_HANDLE = 'suntneew-12-8v-230ah-lifepo4-rv-battery';
  const RV314_HANDLE = 'suntneew-12-8v-314ah-lifepo4-rv-battery';
  const KP700_HANDLE = 'suntneew-kb700-fan-jump-starter-7-200mah';
  const KP700_VARIANT_ID = 51917631881511;
  const A20_2PK_IDS = new Set(['52569105137959', '52569105039655', '52569105236263', '52569105334567']);
  const A20_4PK_IDS = new Set(['52569105170727', '52569105072423', '52569105269031', '52569105367335']);

  let autoSyncInFlight = false;
  let lastAutoSyncSignature = '';
  let drawerSafetyTimer = 0;

  const fmtMoney = (cents) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(
      Math.max(0, Number(cents) || 0) / 100
    );

  function parseVariantCoupons(raw) {
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch {
      return null;
    }
  }

  function getConfiguredPromo(bar) {
    const targetBar = bar || document.querySelector('[data-sn-promo-bar]');
    if (targetBar && targetBar.dataset.snPromoCode) {
      const fixedCode = String(targetBar.dataset.snFixedCode || '').trim().toUpperCase();
      const fixedCents = Math.max(0, Number(targetBar.dataset.snFixedCents || 0));
      return {
        code: String(targetBar.dataset.snPromoCode || 'SN5').trim().toUpperCase(),
        pct: Math.max(0, Number(targetBar.dataset.snPromoPercent || 5)),
        minCents: Math.max(0, Number(targetBar.dataset.snPromoMinCents || 4500)),
        minUsd: Math.max(0, Number(targetBar.dataset.snPromoMinUsd || 45)),
        fixedCode,
        fixedCents,
        variantCoupons:
          parseVariantCoupons(targetBar.dataset.snVariantCoupons) ||
          (targetBar.dataset.snVariantCouponsMode === 'g31'
            ? G31_VARIANT_COUPONS
            : targetBar.dataset.snVariantCouponsMode === 'a20'
            ? isHolidayActive(targetBar)
              ? A20_VARIANT_COUPONS_HOLIDAY
              : A20_VARIANT_COUPONS_REGULAR
            : null),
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
          minUsd: Math.round(minCents / 100),
          fixedCode: '',
          fixedCents: 0,
          variantCoupons: null,
        };
      }
    } catch {
      // Ignore config parse fallback
    }
    return {
      code: 'SN5',
      pct: 5,
      minCents: 4500,
      minUsd: 45,
      fixedCode: '',
      fixedCents: 0,
      variantCoupons: null,
    };
  }

  function isConfiguredCode(code) {
    const clean = String(code || '').trim().toUpperCase();
    if (!clean) return false;
    const cfg = getConfiguredPromo();
    if (clean === cfg.code || clean === cfg.fixedCode || G31_CODES.has(clean) || A20_CODES.has(clean) || HOLIDAY_CODES.has(clean)) {
      return true;
    }
    if (cfg.variantCoupons) {
      return Object.values(cfg.variantCoupons).some((entry) => String(entry?.code || '').trim().toUpperCase() === clean);
    }
    return false;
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
    const variantId = String(document.getElementById('selected-variant')?.value || '');
    const variantCoupon = cfg.variantCoupons ? cfg.variantCoupons[variantId] || null : null;
    const fixedCode = String(variantCoupon?.code || cfg.fixedCode || '').trim().toUpperCase();
    const fixedUnitCents = Math.max(0, Number(variantCoupon?.cents ?? cfg.fixedCents ?? 0));
    const isFixedMode = Boolean(fixedCode && fixedUnitCents > 0);
    const code = String(btn.dataset.snCouponToggle || (isFixedMode ? fixedCode : cfg.code) || '')
      .trim()
      .toUpperCase();

    btn.classList.toggle('is-applied', isApplied);
    btn.setAttribute('aria-checked', isApplied ? 'true' : 'false');

    const checkEl = btn.querySelector('.sn-coupon-toggle__check');
    if (checkEl) checkEl.textContent = isApplied ? '✓' : '';

    const tagEl = btn.querySelector('[data-sn-coupon-tag]');
    if (tagEl) tagEl.textContent = isApplied ? 'Applied' : 'Coupon';

    const priceCents = Number(bar?.dataset.snLastTotalCents || getCurrentVariantPriceCents() || 0);
    const formQty = Math.max(1, Number(bar?.dataset.snLastFormQty || 1));
    const saveCents = isFixedMode
      ? fixedUnitCents * (variantCoupon ? formQty : 1)
      : priceCents > 0
      ? Math.round((priceCents * cfg.pct) / 100)
      : 0;
    const finalCents = Math.max(0, priceCents - saveCents);

    const leadEl = btn.querySelector('[data-sn-coupon-lead]');
    if (leadEl) {
      if (isFixedMode) {
        const dlr = saveCents % 100 === 0 ? String(saveCents / 100) : (saveCents / 100).toFixed(2);
        leadEl.textContent = isApplied ? `$${dlr} coupon applied` : `Apply $${dlr} coupon`;
      } else {
        const savePart = saveCents > 0 ? ` (Save ${fmtMoney(saveCents)})` : '';
        leadEl.textContent = isApplied
          ? `${cfg.pct}% OFF coupon applied${savePart}`
          : `Apply ${cfg.pct}% OFF coupon${savePart}`;
      }
    }

    const finalEl = btn.querySelector('[data-sn-coupon-final]');
    if (finalEl && priceCents > 0) {
      finalEl.textContent = fmtMoney(finalCents);
    }
    updateKlarnaCallout(finalCents > 0 ? finalCents : priceCents);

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
      const btnCode = String(btn.dataset.snPromoApply || '').trim().toUpperCase();
      const isMatch = activeCodes.has(btnCode);
      btn.classList.toggle('is-applied', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      const cta = btn.querySelector('[data-sn-promo-cta]');
      if (cta) cta.textContent = isMatch ? '✓ Applied' : 'Apply';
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

  function renderVolumeInfo(infoEl, { tag, lead, metaText, badgeText }) {
    if (!infoEl) return;
    infoEl.replaceChildren();

    const body = document.createElement('span');
    body.className = 'sn-promo-info__body';

    const top = document.createElement('span');
    top.className = 'sn-promo-info__top';

    const tagEl = document.createElement('span');
    tagEl.className = 'sn-promo-info__tag';
    tagEl.textContent = tag;

    const leadEl = document.createElement('strong');
    leadEl.className = 'sn-promo-info__lead';
    leadEl.textContent = lead;

    top.append(tagEl, leadEl);
    body.appendChild(top);

    if (metaText) {
      const metaEl = document.createElement('span');
      metaEl.className = 'sn-promo-info__meta';

      const sepEl = document.createElement('span');
      sepEl.className = 'sn-promo-info__sep';
      sepEl.setAttribute('aria-hidden', 'true');
      sepEl.textContent = '· ';

      metaEl.append(sepEl, document.createTextNode(metaText));
      body.appendChild(metaEl);
    }

    const badgeEl = document.createElement('span');
    badgeEl.className = 'sn-promo-info__badge';
    badgeEl.setAttribute('aria-hidden', 'true');
    badgeEl.textContent = badgeText;

    infoEl.append(body, badgeEl);
  }

  function updateKlarnaCallout(effectiveCents) {
    const cents = Math.max(0, Number(effectiveCents || 0));
    document.querySelectorAll('[data-sn-klarna-bnpl]').forEach((el) => {
      if (cents < 3500) {
        el.hidden = true;
        return;
      }
      el.hidden = false;
      const amtEl = el.querySelector('[data-sn-klarna-installment]');
      if (amtEl) {
        amtEl.textContent = fmtMoney(Math.round(cents / 4));
      }
    });
  }

  function updatePdpBarDisplay(totalCents, totalUnits = 1, meta = {}) {
    const savedCents = Number(meta?.savedCents || 0);
    const effectiveUnitCents = Number(meta?.effectiveUnitCents || 0);
    const isBulk = Boolean(meta?.isBulk);
    const isVariantPriced = Boolean(meta?.isVariantPriced);

    document.querySelectorAll('[data-sn-promo-bar][data-sn-context="pdp"]').forEach((bar) => {
      const cfg = getConfiguredPromo(bar);
      const toggleBtn = bar.querySelector('[data-sn-coupon-toggle]');
      const infoEl = bar.querySelector('[data-sn-promo-info]');
      const activeCents = Number(totalCents || bar.dataset.snLastTotalCents || getCurrentVariantPriceCents() || 0);
      if (activeCents > 0) bar.dataset.snLastTotalCents = String(activeCents);
      bar.dataset.snLastFormQty = String(isVariantPriced ? 1 : totalUnits);

      if (cfg.variantCoupons) {
        const variantId = String(meta?.variantId || document.getElementById('selected-variant')?.value || '');
        const vc = cfg.variantCoupons[variantId] || null;
        if (isBulk && totalUnits >= 5) {
          if (toggleBtn) toggleBtn.hidden = true;
          if (infoEl) {
            infoEl.hidden = false;
            infoEl.classList.add('is-volume');
            const lead =
              savedCents > 0 && effectiveUnitCents > 0
                ? `Bulk saves ${fmtMoney(savedCents)} (${fmtMoney(effectiveUnitCents)}/ea)`
                : 'Volume savings active';
            renderVolumeInfo(infoEl, {
              tag: 'Best Price',
              lead,
              metaText: 'Beats coupon (auto-applied at checkout)',
              badgeText: '✓ Active',
            });
          }
          updateKlarnaCallout(activeCents);
          return;
        }
        if (vc) {
          bar.dataset.snFixedCode = vc.code;
          bar.dataset.snFixedCents = String(vc.cents);
          if (toggleBtn) {
            toggleBtn.hidden = false;
            toggleBtn.dataset.snCouponToggle = vc.code;
          }
          if (infoEl) {
            infoEl.hidden = true;
            infoEl.classList.remove('is-volume');
            infoEl.textContent = '';
          }
          syncAppliedUI();
          return;
        }
      }

      if (cfg.a20FixedCode && cfg.a20FixedCents > 0) {
        if (totalUnits >= 5) {
          if (toggleBtn) toggleBtn.hidden = true;
          if (infoEl) {
            infoEl.hidden = false;
            infoEl.classList.add('is-volume');
            const dlr = cfg.a20FixedCents % 100 === 0 ? String(cfg.a20FixedCents / 100) : (cfg.a20FixedCents / 100).toFixed(2);
            const lead =
              savedCents > 0 && effectiveUnitCents > 0
                ? `Bulk saves ${fmtMoney(savedCents)} (${fmtMoney(effectiveUnitCents)}/ea)`
                : 'Volume savings active';
            renderVolumeInfo(infoEl, {
              tag: 'Best Price',
              lead,
              metaText: `Beats $${dlr} coupon (auto-applied at checkout)`,
              badgeText: '✓ Active',
            });
          }
          updateKlarnaCallout(activeCents);
          return;
        }
        if (toggleBtn) {
          toggleBtn.hidden = false;
          toggleBtn.dataset.snCouponToggle = cfg.a20FixedCode;
        }
        if (infoEl) {
          infoEl.hidden = true;
          infoEl.classList.remove('is-volume');
          infoEl.textContent = '';
        }
        syncAppliedUI();
        return;
      }

      const hasSingleFixed = Boolean(cfg.fixedCode && cfg.fixedCents > 0);
      const fixedDlr = hasSingleFixed
        ? cfg.fixedCents % 100 === 0
          ? String(cfg.fixedCents / 100)
          : (cfg.fixedCents / 100).toFixed(2)
        : '';
      const couponRefLabel = hasSingleFixed ? `$${fixedDlr} coupon` : `${cfg.pct}% coupon`;

      if (totalUnits >= 2) {
        if (toggleBtn) toggleBtn.hidden = true;
        if (infoEl) {
          infoEl.hidden = false;
          infoEl.classList.add('is-volume');
          let lead = 'Volume savings active';
          let metaText = `Beats ${couponRefLabel} (auto-applied at checkout)`;
          if (savedCents > 0 && effectiveUnitCents > 0) {
            if (isVariantPriced) {
              lead = `Multi-pack saves ${fmtMoney(savedCents)} (${fmtMoney(effectiveUnitCents)}/ea)`;
              metaText = `Beats ${couponRefLabel}`;
            } else {
              lead = `${isBulk ? 'Bulk' : 'Volume'} saves ${fmtMoney(savedCents)} (${fmtMoney(effectiveUnitCents)}/ea)`;
              metaText = `Beats ${couponRefLabel} (auto-applied at checkout)`;
            }
          }
          renderVolumeInfo(infoEl, {
            tag: 'Best Price',
            lead,
            metaText,
            badgeText: '✓ Active',
          });
        }
        updateKlarnaCallout(activeCents);
        return;
      }

      if (!hasSingleFixed && activeCents > 0 && activeCents < cfg.minCents) {
        if (toggleBtn) toggleBtn.hidden = true;
        if (infoEl) {
          infoEl.hidden = false;
          infoEl.classList.remove('is-volume');
          infoEl.textContent = `Orders $${cfg.minUsd}+ unlock ${cfg.pct}% OFF (${cfg.code}) · Choose 2+ Pack below for instant savings`;
        }
        updateKlarnaCallout(activeCents);
        return;
      }

      if (toggleBtn) {
        toggleBtn.hidden = false;
        toggleBtn.dataset.snCouponToggle = hasSingleFixed ? cfg.fixedCode : cfg.code;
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
    const code = String(btn.dataset.snCouponToggle || cfg.fixedCode || cfg.code || '').trim().toUpperCase();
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
    const code = String(btn.dataset.snPromoApply || cfg.fixedCode || cfg.code || '').trim().toUpperCase();
    if (!code) return;

    const alreadyPressed = btn.classList.contains('is-applied') || btn.getAttribute('aria-pressed') === 'true';
    safeSetSession(DISMISSED_KEY, '');
    copyCodeSilently(code);
    safeSetSession(SESSION_KEY, code);
    syncAppliedUI(code);

    if (alreadyPressed) {
      setStatus(bar, `✓ ${code} is already applied — discount applies automatically at checkout.`);
      return;
    }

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
          G31_CODES.has(code)
            ? `Code ${code} applies automatically to matching Group 31 packs (5+ bulk discount beats coupon).`
            : A20_CODES.has(code)
            ? `Code ${code} applies automatically to matching A20 packs (5+ bulk discount beats coupon).`
            : `Code ${code} applies to single-unit orders $${cfg.minUsd}+ (larger pack savings auto-apply instead).`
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

  function extractItemHandle(item) {
    const direct = String(item?.handle || '').trim().toLowerCase();
    if (direct) return direct;
    const url = String(item?.url || '');
    const m = url.match(/\/products\/([^/?#]+)/i);
    return m ? m[1].toLowerCase() : '';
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

      const holidayActive = isHolidayActive(bar);
      const items = Array.isArray(cart.items) ? cart.items : [];
      let g31Code = '';
      let a20Code = '';
      let holidayUnitCode = '';
      let hasGiftRvBattery = false;
      let hasKp700 = false;
      for (const item of items) {
        const h = extractItemHandle(item);
        const vid = String(item?.variant_id || '');
        const qty = Number(item?.quantity || 0);
        if (h === RV230_HANDLE || h === RV314_HANDLE) {
          hasGiftRvBattery = true;
        } else if (h === KP700_HANDLE) {
          hasKp700 = true;
        }
        if (h === G31_HANDLE) {
          if (vid === '52569095799079') {
            g31Code = 'G31SAVE119';
            break;
          }
          if (vid === '52569095766311' && g31Code !== 'G31SAVE119') {
            g31Code = 'G31SAVE49';
          } else if (vid === '51847422509351' && qty < 5 && !g31Code) {
            g31Code = 'G31SAVE16';
          }
        } else if (h === A20_HANDLE) {
          if (A20_4PK_IDS.has(vid)) {
            a20Code = holidayActive ? 'XMASA20P4' : 'A20SAVE26';
          } else if (A20_2PK_IDS.has(vid) && a20Code !== 'A20SAVE26' && a20Code !== 'XMASA20P4') {
            a20Code = holidayActive ? 'XMASA20P2' : 'A20SAVE14';
          } else if (!A20_2PK_IDS.has(vid) && !A20_4PK_IDS.has(vid) && qty < 5 && !a20Code) {
            a20Code = holidayActive ? 'XMASA20' : 'A20SAVE10';
          }
        } else if (holidayActive && h === G24_HANDLE && qty === 1) {
          holidayUnitCode = 'RVXMAS20';
        } else if (holidayActive && h === M7_HANDLE && qty === 1 && !holidayUnitCode) {
          holidayUnitCode = 'XMASM7';
        }
      }

      if (holidayActive && hasGiftRvBattery && hasKp700) {
        const hasConfiguredApplied = existingCodes.some((d) => {
          const c = String(d?.code || '').trim().toUpperCase();
          return Boolean(c && isConfiguredCode(c));
        });
        safeSetSession(SESSION_KEY, '');
        if (hasConfiguredApplied) {
          await postDiscountToCart('');
          const drawer = document.getElementById('cart-drawer');
          if (drawer && (drawer.open || options.refreshDrawer)) {
            triggerCartDrawerRefresh('');
          }
        }
        lastAutoSyncSignature = `${itemCount}:FREE_KP700`;
        return;
      }

      const hasSingleEligibleItem = items.some(
        (item) =>
          extractItemHandle(item) !== G31_HANDLE &&
          extractItemHandle(item) !== A20_HANDLE &&
          !(holidayActive && (extractItemHandle(item) === G24_HANDLE || extractItemHandle(item) === M7_HANDLE) && Number(item?.quantity || 0) === 1) &&
          Number(item?.quantity || 0) === 1 &&
          !/\b(2|4)\s*units?\b/i.test(String(item?.variant_title || '')) &&
          Number(item?.original_price ?? item?.price ?? 0) >= cfg.minCents
      );
      const cartTotal = Number(cart.original_total_price ?? cart.total_price ?? 0);

      let targetCode = '';
      if (g31Code) {
        targetCode = g31Code;
      } else if (a20Code) {
        targetCode = a20Code;
      } else if (holidayUnitCode) {
        targetCode = holidayUnitCode;
      } else if (hasSingleEligibleItem && cartTotal >= cfg.minCents) {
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

    const copyBtn =
      event.target && event.target.closest ? event.target.closest('[data-sn-promo-copy]') : null;
    if (copyBtn) {
      const code = String(copyBtn.dataset.snPromoCopy || '').trim().toUpperCase();
      if (code) {
        copyCodeSilently(code);
        const bar = copyBtn.closest('[data-sn-promo-bar]');
        const prevLabel = copyBtn.textContent;
        copyBtn.textContent = 'Copied ✓';
        setStatus(bar, `Code ${code} copied — already auto-applied at checkout.`);
        window.setTimeout(() => {
          if (copyBtn.isConnected) copyBtn.textContent = prevLabel || 'Copy code';
        }, 2000);
      }
      return;
    }

    const target =
      event.target && event.target.closest ? event.target.closest('[data-sn-promo-apply]') : null;
    if (target) {
      void applyPromoCode(target);
      return;
    }

    const kpBonusBtn =
      event.target && event.target.closest ? event.target.closest('[data-sn-kp700-bonus-add]') : null;
    if (kpBonusBtn) {
      void addKp700HolidayGift(kpBonusBtn, false);
      return;
    }

    const kpBundleBtn =
      event.target && event.target.closest ? event.target.closest('[data-sn-kp700-bundle-add]') : null;
    if (kpBundleBtn) {
      void addKp700HolidayGift(kpBundleBtn, true);
    }
  });

  async function addKp700HolidayGift(btn, includeCurrentBattery) {
    if (!btn || btn.disabled) return;
    const prevText = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Adding...';
    try {
      const root = getRoot();
      const items = [];
      if (includeCurrentBattery) {
        const vid = Number(document.getElementById('selected-variant')?.value || btn.dataset.snKp700BundleAdd || 0);
        if (vid > 0) items.push({ id: vid, quantity: 1 });
      }
      const kpVid = Number(btn.dataset.snKp700BonusAdd || KP700_VARIANT_ID);
      items.push({ id: kpVid, quantity: 1 });

      const addRes = await fetch(`${root}cart/add.js`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ items }),
      });
      if (!addRes.ok) throw new Error(`Add failed (${addRes.status})`);
      await addRes.json().catch(() => null);

      safeSetSession(SESSION_KEY, '');
      await postDiscountToCart('');

      if (window.themeVariables?.settings?.pageType === 'cart' && !includeCurrentBattery) {
        window.location.reload();
        return;
      }

      const drawer = document.getElementById('cart-drawer');
      if (drawer) {
        if (typeof drawer.show === 'function') drawer.show();
        else drawer.setAttribute('open', '');
      }
      triggerCartDrawerRefresh('');
      btn.textContent = '✓ Gift Added';
      window.setTimeout(() => {
        if (btn.isConnected) {
          btn.disabled = false;
          btn.textContent = prevText;
        }
      }, 1500);
    } catch {
      btn.disabled = false;
      btn.textContent = prevText;
    }
  }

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
    updatePdpBarDisplay(activeCents, totalUnits, {
      variantId: String(detail.variantId || ''),
      savedCents: Number(detail.savedCents ?? detail.saved ?? 0),
      effectiveUnitCents: Number(detail.effectiveUnitPrice || 0),
      isBulk: Boolean(detail.isBulk),
      isVariantPriced: Boolean(detail.isVariantPriced),
    });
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

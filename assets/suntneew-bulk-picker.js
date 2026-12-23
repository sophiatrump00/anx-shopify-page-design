(() => {
  'use strict';

  const root = document.querySelector('[data-sn-bulk-picker]');
  if (!root) return;

  let config;
  try {
    config = JSON.parse(root.querySelector('[data-sn-bulk-config]')?.textContent || '{}');
  } catch {
    return;
  }
  if (!config || !config.handle || !Array.isArray(config.variants) || !config.variants.length) return;

  const IS_HOLIDAY_ACTIVE = Date.now() >= Date.parse('2026-12-17T05:00:00Z') && Date.now() <= Date.parse('2027-01-04T04:59:59Z');
  const GROUP_DEFS = {
    A: {
      packPct: { 1: 0, 2: 8, 4: 11 },
      bulkTiers: [
        { min: 20, pct: 25 },
        { min: 10, pct: 21 },
        { min: 5, pct: 16 },
      ],
    },
    B: {
      packPct: { 1: 0, 2: 8, 4: 11 },
      bulkTiers: [
        { min: 20, pct: 20 },
        { min: 10, pct: 18 },
        { min: 5, pct: 14 },
      ],
    },
    B_A20: {
      packPct: { 1: 0, 2: 8, 4: 11 },
      bulkTiers: IS_HOLIDAY_ACTIVE
        ? [
            { min: 20, pct: 33 },
            { min: 10, pct: 33 },
            { min: 5, pct: 33 },
          ]
        : [
            { min: 20, pct: 30 },
            { min: 10, pct: 28 },
            { min: 5, pct: 26 },
          ],
    },
    C: {
      packPct: { 1: 0, 2: 8, 4: 11 },
      bulkTiers: [
        { min: 10, pct: 15 },
        { min: 5, pct: 13 },
      ],
    },
    C_G31: {
      packPct: { 1: 0, 2: 7.4, 4: 10.1 },
      bulkTiers: [
        { min: 10, pct: 18 },
        { min: 5, pct: 17.5 },
      ],
    },
  };

  const CHIPS_BY_CAT = {
    RV: [5, 8, 10, 15, 20],
    JS: [5, 10, 20, 30, 50],
  };

  const groupDef = GROUP_DEFS[config.group] || GROUP_DEFS.B;
  const currency = config.currency || 'USD';
  const isA20 = config.handle === 'suntneew-a20-jump-starter-8000mah';
  const isG31 = config.handle === 'suntneew-12-8v-100ah-lifepo4-rv-battery-group-31';

  const G31_VARIANT_COUPONS = {
    '51847422509351': 1600,
    '52569095766311': 4900,
    '52569095799079': 11900,
  };
  const A20_VARIANT_COUPONS = IS_HOLIDAY_ACTIVE
    ? {
        '51848503001383': 1400,
        '51847425032487': 1400,
        '51864706285863': 1400,
        '51864706318631': 1400,
        '52569105137959': 2200,
        '52569105039655': 2200,
        '52569105236263': 2200,
        '52569105334567': 2200,
        '52569105170727': 4200,
        '52569105072423': 4200,
        '52569105269031': 4200,
        '52569105367335': 4200,
      }
    : {
        '51848503001383': 1000,
        '51847425032487': 1000,
        '51864706285863': 1000,
        '51864706318631': 1000,
        '52569105137959': 1400,
        '52569105039655': 1400,
        '52569105236263': 1400,
        '52569105334567': 1400,
        '52569105170727': 2600,
        '52569105072423': 2600,
        '52569105269031': 2600,
        '52569105367335': 2600,
      };
  const SINGLE_UNIT_HOLIDAY_COUPONS = IS_HOLIDAY_ACTIVE
    ? {
        'suntneew-12-8v-100ah-lifepo4-rv-battery-group-24': 2000,
        'suntneew-m7-4000a-jump-starter-air-compressor': 700,
      }
    : {};

  const money = (cents) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency }).format((Number(cents) || 0) / 100);
  const roundCents = (c) => Math.round(Number(c) || 0);
  const shortMoney = (cents) => {
    const r = roundCents(cents);
    if (currency === 'USD' && r % 100 === 0) return `$${r / 100}`;
    return money(r);
  };
  const unitMoney = (cents) => `${shortMoney(roundCents(cents))}/ea`;

  const els = {
    grid: root.querySelector('[data-sn-bp-grid]'),
    bulkBar: root.querySelector('[data-sn-bp-bulk-bar]'),
    unitInline: root.querySelector('[data-sn-bp-unit-inline]'),
    panel: root.querySelector('[data-sn-bp-panel]'),
    qtyInput: root.querySelector('[data-sn-bp-input]'),
    minusBtn: root.querySelector('[data-sn-bp-minus]'),
    plusBtn: root.querySelector('[data-sn-bp-plus]'),
    chips: root.querySelector('[data-sn-bp-chips]'),
    amber: root.querySelector('[data-sn-bp-amber]'),
    unitEl: root.querySelector('[data-sn-bp-unit]'),
    origEl: root.querySelector('[data-sn-bp-orig]'),
    totalEl: root.querySelector('[data-sn-bp-total]'),
    savePill: root.querySelector('[data-sn-bp-save-pill]'),
    nudge: root.querySelector('[data-sn-bp-nudge]'),
    capNote: root.querySelector('[data-sn-bp-cap]'),
  };

  const state = {
    mode: 'pack', // 'pack' | 'bulk'
    packQty: 1,   // 1 | 2 | 4
    bulkQty: 5,
    syncingHost: false,
  };

  function getSelectedVariantObj() {
    const id = String(document.getElementById('selected-variant')?.value || config.selectedVariantId || '');
    return config.variants.find((v) => String(v.id) === id) || config.variants[0];
  }

  function getSingleUnitVariant() {
    if (isG31) {
      return config.variants.find((v) => /1\s*unit/i.test(v.title) || v.id === '51847422509351') || config.variants[0];
    }
    if (isA20) {
      const cur = getSelectedVariantObj();
      const match = config.variants.find(
        (v) => v.option1 === cur.option1 && v.option2 === cur.option2 && /^1\s*unit/i.test(String(v.option3 || ''))
      );
      return match || cur;
    }
    return getSelectedVariantObj();
  }

  function findPackVariant(packQty) {
    if (isG31) {
      const needle = packQty === 1 ? '1 unit' : `${packQty} units`;
      return config.variants.find((v) => String(v.title).toLowerCase() === needle) || getSingleUnitVariant();
    }
    if (isA20) {
      const cur = getSelectedVariantObj();
      const needle = packQty === 1 ? '1 unit' : `${packQty} units`;
      return (
        config.variants.find(
          (v) => v.option1 === cur.option1 && v.option2 === cur.option2 && String(v.option3 || '').toLowerCase() === needle
        ) || getSingleUnitVariant()
      );
    }
    return getSelectedVariantObj();
  }

  function getEffectiveMaxQty(variant) {
    const inv = Number(variant?.inventoryQuantity ?? 0);
    const deny = String(variant?.inventoryPolicy || 'deny').toLowerCase() === 'deny';
    if (!variant?.available) return 1;
    if (deny && inv > 0) return Math.min(config.maxQty, inv);
    return config.maxQty;
  }

  function clampBulk(variant, rawQty) {
    const maxQ = getEffectiveMaxQty(variant);
    const parsed = Math.floor(Number(rawQty) || 1);
    const qty = Math.min(maxQ, Math.max(1, parsed));
    return { qty, maxQ, wasClampedHigh: parsed > maxQ };
  }

  function calcPackInfo(packQty) {
    const baseVar = getSingleUnitVariant();
    const basePrice = Number(baseVar?.priceCents || 0);
    const origTotal = basePrice * packQty;

    if (config.multiVariant) {
      const packVar = findPackVariant(packQty);
      const total = Number(packVar?.priceCents || origTotal);
      const unitPrice = Math.round(total / packQty);
      const saved = Math.max(0, origTotal - total);
      const compareTotal = Number(packVar?.compareAtCents || 0) || Number(baseVar?.compareAtCents || 0) * packQty;
      return {
        qty: packQty,
        totalUnits: packQty,
        formQty: 1,
        variant: packVar,
        unitPrice,
        total,
        origTotal,
        compareTotal,
        saved,
        pct: 0,
      };
    }

    const pct = groupDef.packPct[packQty] || 0;
    const unitPrice = roundCents(basePrice * (1 - pct / 100));
    const total = unitPrice * packQty;
    const saved = Math.max(0, origTotal - total);
    const compareTotal = Number(baseVar?.compareAtCents || 0) * packQty;
    return {
      qty: packQty,
      totalUnits: packQty,
      formQty: packQty,
      variant: baseVar,
      unitPrice,
      total,
      origTotal,
      compareTotal,
      saved,
      pct,
    };
  }

  function calcBulkInfo(rawQty) {
    const baseVar = getSingleUnitVariant();
    const basePrice = Number(baseVar?.priceCents || 0);
    const { qty, maxQ, wasClampedHigh } = clampBulk(baseVar, rawQty);
    const origTotal = basePrice * qty;
    const compareTotal = Number(baseVar?.compareAtCents || 0) * qty;

    if (qty < 5) {
      const firstTier = groupDef.bulkTiers[groupDef.bulkTiers.length - 1];
      return {
        qty,
        totalUnits: qty,
        formQty: qty,
        maxQ,
        wasClampedHigh,
        unlocked: false,
        pct: 0,
        variant: baseVar,
        unitPrice: basePrice,
        total: origTotal,
        origTotal,
        compareTotal,
        saved: 0,
        nextTier: firstTier,
      };
    }

    const activeTier = groupDef.bulkTiers.find((t) => qty >= t.min) || groupDef.bulkTiers[groupDef.bulkTiers.length - 1];
    const nextTier = [...groupDef.bulkTiers].reverse().find((t) => t.min > qty) || null;
    const unitPrice = roundCents(basePrice * (1 - activeTier.pct / 100));
    const total = unitPrice * qty;
    const saved = Math.max(0, origTotal - total);

    return {
      qty,
      totalUnits: qty,
      formQty: qty,
      maxQ,
      wasClampedHigh,
      unlocked: true,
      pct: activeTier.pct,
      variant: baseVar,
      unitPrice,
      total,
      origTotal,
      compareTotal,
      saved,
      nextTier,
    };
  }

  function getSelection() {
    if (state.mode === 'pack') {
      return { ...calcPackInfo(state.packQty), mode: 'pack', unlocked: state.packQty > 1, wasClampedHigh: false };
    }
    return { ...calcBulkInfo(state.bulkQty), mode: 'bulk' };
  }

  function syncHostVariantAndQuantity(sel) {
    state.syncingHost = true;
    try {
      const targetVar = sel.variant;
      if (isG31 && targetVar) {
        const currentId = String(document.getElementById('selected-variant')?.value || '');
        if (currentId !== String(targetVar.id)) {
          const btn = document.querySelector(`[data-sn-variant-id="${targetVar.id}"]`);
          if (btn) btn.click();
        }
      } else if (isA20 && targetVar) {
        const targetPackName = state.mode === 'bulk' ? '1 unit' : state.packQty === 1 ? '1 unit' : `${state.packQty} units`;
        const radio = document.querySelector(`#pack-choices input[name="pack"][value="${targetPackName}"]`);
        if (radio && !radio.checked) {
          radio.checked = true;
          radio.dispatchEvent(new Event('change', { bubbles: true }));
        }
      }

      const qtyInput = document.getElementById('quantity');
      const form = qtyInput?.closest('form');
      if (qtyInput && targetVar) {
        const maxForm = getEffectiveMaxQty(targetVar);
        qtyInput.min = '1';
        qtyInput.max = String(maxForm);
        qtyInput.value = String(sel.formQty);
        qtyInput.disabled = !targetVar.available;
        if (!config.multiVariant) {
          qtyInput.dispatchEvent(new Event('change', { bubbles: true }));
        }
      }

      const avail = Boolean(targetVar?.available);
      const totalEl = document.getElementById('total-price');
      const compareEl = document.getElementById('compare-price');
      const badgeEl = document.getElementById('discount-badge');
      const savingEl = document.getElementById('total-saving');
      const stickyTotalEl = document.getElementById('sticky-total');
      const stickyOptEl = document.getElementById('sticky-options');
      const purchaseBtn = document.getElementById('purchase-button');
      const stickyPurchaseBtn = document.getElementById('sticky-purchase-button');
      const purchaseLabel = document.getElementById('purchase-label');
      const stickyLabel = document.getElementById('sticky-purchase-label');
      const buyNowBtns = document.querySelectorAll('[data-suntneew-buy-now]');

      if (totalEl) totalEl.textContent = avail ? money(sel.total) : 'Out of stock';
      const hasCompareSaving = avail && sel.compareTotal > sel.total;
      if (compareEl) {
        compareEl.hidden = !hasCompareSaving;
        compareEl.textContent = hasCompareSaving ? money(sel.compareTotal) : '';
      }
      if (badgeEl) {
        const pct = hasCompareSaving && sel.compareTotal > 0 ? Math.round(((sel.compareTotal - sel.total) / sel.compareTotal) * 100) : 0;
        badgeEl.hidden = !hasCompareSaving || pct <= 0;
        badgeEl.textContent = pct > 0 ? `${pct}% OFF` : '';
      }
      if (savingEl) {
        savingEl.hidden = true;
        savingEl.textContent = '';
      }
      if (stickyTotalEl && avail) stickyTotalEl.textContent = money(sel.total);
      if (stickyOptEl && avail) {
        stickyOptEl.textContent = sel.totalUnits > 1 ? `${sel.totalUnits} Units · ${money(sel.unitPrice)}/ea` : '1 Unit';
      }

      if (avail) {
        const btnText =
          sel.totalUnits > 1 ? `Add ${sel.totalUnits} Units to Cart — ${money(sel.total)}` : 'Add to cart';
        if (purchaseLabel) purchaseLabel.textContent = btnText;
        if (stickyLabel) stickyLabel.textContent = btnText;
      }

      const busy = form?.dataset.purchaseBusy === 'true';
      if (purchaseBtn) purchaseBtn.disabled = !avail || busy;
      if (stickyPurchaseBtn) stickyPurchaseBtn.disabled = !avail || busy;
      buyNowBtns.forEach((b) => { b.disabled = !avail || busy; });
    } finally {
      state.syncingHost = false;
    }
  }

  function getPackDeal(packInfo) {
    if (config.promoEnabled === false) {
      if (packInfo.saved > 0) {
        return `<span class="sn-bp-card__deal"><span class="sn-bp-card__coupon">Save ${shortMoney(packInfo.saved)}</span><span class="sn-bp-card__dot">·</span><span class="sn-bp-card__ea">${unitMoney(packInfo.unitPrice)}</span></span>`;
      }
      return `<span class="sn-bp-card__deal sn-bp-card__deal--muted"><span class="sn-bp-card__ea">${unitMoney(packInfo.unitPrice)}</span></span>`;
    }

    const packKey = String(packInfo.qty);
    const overrideCents = Number(config.overridePackCents?.[packKey] || 0);
    if (overrideCents > 0) {
      const finalTotal = Math.max(0, packInfo.total - overrideCents);
      const finalUnit = roundCents(finalTotal / packInfo.qty);
      return `<span class="sn-bp-card__deal"><span class="sn-bp-card__coupon">-${shortMoney(overrideCents)} coupon</span><span class="sn-bp-card__dot">·</span><span class="sn-bp-card__ea">${unitMoney(finalUnit)}</span></span>`;
    }

    const variantId = String(packInfo.variant?.id || '');
    const holActive = typeof config.holidayActive === 'boolean' ? config.holidayActive : IS_HOLIDAY_ACTIVE;
    const variantCouponCents = isG31
      ? Number(config.g31PackCents?.[packKey] || G31_VARIANT_COUPONS[variantId] || 0)
      : isA20
      ? Number((holActive ? config.holidayA20PackCents?.[packKey] : 0) || A20_VARIANT_COUPONS[variantId] || 0)
      : 0;

    if (variantCouponCents > 0) {
      const finalTotal = Math.max(0, packInfo.total - variantCouponCents);
      const finalUnit = roundCents(finalTotal / packInfo.qty);
      return `<span class="sn-bp-card__deal"><span class="sn-bp-card__coupon">-${shortMoney(variantCouponCents)} coupon</span><span class="sn-bp-card__dot">·</span><span class="sn-bp-card__ea">${unitMoney(finalUnit)}</span></span>`;
    }

    const singleHolidayCents =
      packInfo.qty === 1 && holActive
        ? Number(config.holidaySingleCents?.[config.handle] || SINGLE_UNIT_HOLIDAY_COUPONS[config.handle] || 0)
        : 0;
    if (singleHolidayCents > 0) {
      const finalUnit = Math.max(0, packInfo.total - singleHolidayCents);
      return `<span class="sn-bp-card__deal"><span class="sn-bp-card__coupon">-${shortMoney(singleHolidayCents)} coupon</span><span class="sn-bp-card__dot">·</span><span class="sn-bp-card__ea">${unitMoney(finalUnit)}</span></span>`;
    }

    const promoPct = Number(config.promoPercent || 0);
    const promoMinCents = Number(config.promoMinSubtotalCents || 0);
    if (packInfo.qty === 1 && config.promoEnabled && promoPct > 0 && packInfo.total >= promoMinCents) {
      const saveCents = roundCents((packInfo.total * promoPct) / 100);
      const finalUnit = Math.max(0, packInfo.total - saveCents);
      return `<span class="sn-bp-card__deal"><span class="sn-bp-card__coupon">${promoPct}% coupon</span><span class="sn-bp-card__dot">·</span><span class="sn-bp-card__ea">${unitMoney(finalUnit)}</span></span>`;
    }

    if (packInfo.saved > 0) {
      return `<span class="sn-bp-card__deal"><span class="sn-bp-card__coupon">Save ${shortMoney(packInfo.saved)}</span><span class="sn-bp-card__dot">·</span><span class="sn-bp-card__ea">${unitMoney(packInfo.unitPrice)}</span></span>`;
    }

    return `<span class="sn-bp-card__deal sn-bp-card__deal--muted"><span class="sn-bp-card__ea">${unitMoney(packInfo.unitPrice)}</span></span>`;
  }

  function render() {
    const baseVar = getSingleUnitVariant();
    const sel = getSelection();
    const maxPct = groupDef.bulkTiers[0].pct;
    const basePrice = Number(baseVar?.priceCents || 0);
    const minUnit = roundCents(basePrice * (1 - maxPct / 100));

    const p1 = calcPackInfo(1);
    const p2 = calcPackInfo(2);
    const p4 = calcPackInfo(4);
    const maxQ = getEffectiveMaxQty(baseVar);

    const cardHtml = (packInfo, active) => {
      const suffix = packInfo.qty > 1 ? '<span class="sn-bp-card__suffix">/pack</span>' : '';
      return `
        <button type="button" class="sn-bp-card${active ? ' is-active' : ''}" data-sn-bp-card="${packInfo.qty}" aria-pressed="${active}">
          <span class="sn-bp-card__title">${packInfo.qty} Pack</span>
          <span class="sn-bp-card__price-row">
            <strong class="sn-bp-card__price">${money(packInfo.total)}</strong>${suffix}
          </span>
          ${getPackDeal(packInfo)}
        </button>
      `;
    };

    els.grid.innerHTML = [
      cardHtml(p1, state.mode === 'pack' && state.packQty === 1),
      cardHtml(p2, state.mode === 'pack' && state.packQty === 2),
      cardHtml(p4, state.mode === 'pack' && state.packQty === 4),
    ].join('');

    if (els.bulkBar) {
      const bulkActive = state.mode === 'bulk';
      els.bulkBar.classList.toggle('is-active', bulkActive);
      els.bulkBar.setAttribute('aria-pressed', bulkActive ? 'true' : 'false');
      els.bulkBar.innerHTML = `
        <span class="sn-bp-bulk-bar__left">
          <strong>5+ Bulk</strong>
          <span class="sn-bp-bulk-bar__range">5–${maxQ} units ·</span>
          <span>From <span class="sn-bp-bulk-bar__price">${money(minUnit)}/ea</span></span>
        </span>
        <span class="sn-bp-bulk-bar__cta">${bulkActive ? 'Selected ▴' : 'Enter qty →'}</span>
      `;
    }

    if (state.mode === 'bulk' && sel.totalUnits > 1 && baseVar?.available) {
      els.unitInline.hidden = false;
      els.unitInline.textContent = `${money(sel.unitPrice)}/ea`;
    } else {
      els.unitInline.hidden = true;
    }

    if (state.mode !== 'bulk') {
      els.panel.hidden = true;
    } else {
      els.panel.hidden = false;
      els.qtyInput.max = String(sel.maxQ);
      els.qtyInput.value = String(sel.qty);
      els.minusBtn.disabled = sel.qty <= 1;
      els.plusBtn.disabled = sel.qty >= sel.maxQ;

      const rawChips = CHIPS_BY_CAT[config.cat] || CHIPS_BY_CAT.RV;
      const chips = rawChips.filter((q) => q <= sel.maxQ);
      els.chips.innerHTML = chips
        .map((q) => `<button type="button" class="sn-bp-chip${q === sel.qty ? ' is-active' : ''}" data-sn-bp-chip="${q}">${q}</button>`)
        .join('');

      const isAtCap = sel.qty >= sel.maxQ || sel.wasClampedHigh;
      els.capNote.classList.toggle('is-at-cap', isAtCap);
      els.capNote.innerHTML = `Max ${sel.maxQ} units per online order (instant checkout) · Ordering more? Email <a href="mailto:info@suntneew.com">info@suntneew.com</a>`;

      if (!sel.unlocked) {
        els.amber.hidden = false;
        els.unitEl.textContent = money(basePrice);
        els.origEl.hidden = true;
        els.totalEl.textContent = `Total: ${money(sel.total)} (${sel.qty} ${sel.qty === 1 ? 'unit' : 'units'})`;
        const need = 5 - sel.qty;
        const firstSavePerUnit = roundCents((basePrice * sel.nextTier.pct) / 100);
        els.savePill.textContent = `Add ${need} more for Extra ${money(firstSavePerUnit)}/ea Off`;
        els.nudge.textContent = `Add ${need} more ${need === 1 ? 'unit' : 'units'} (5+) to save ${money(firstSavePerUnit)}/ea!`;
      } else {
        els.amber.hidden = true;
        els.unitEl.textContent = money(sel.unitPrice);
        els.origEl.hidden = false;
        els.origEl.textContent = money(basePrice);
        els.totalEl.textContent = `Total: ${money(sel.total)} (${sel.qty} units · Orig ${money(sel.origTotal)})`;
        els.savePill.textContent = `Extra ${money(sel.saved)} Off`;

        if (sel.nextTier && sel.nextTier.min <= sel.maxQ) {
          const need = sel.nextTier.min - sel.qty;
          const nextUnit = roundCents(basePrice * (1 - sel.nextTier.pct / 100));
          const extraPerUnit = Math.max(0, sel.unitPrice - nextUnit);
          els.nudge.textContent = `Add ${need} more ${need === 1 ? 'unit' : 'units'} (${sel.nextTier.min}+) to save an extra ${money(extraPerUnit)}/ea!`;
        } else {
          const savePerUnit = Math.max(0, basePrice - sel.unitPrice);
          els.nudge.textContent = `✓ Max bulk savings unlocked (Save ${money(savePerUnit)}/ea off sale price)!`;
        }
      }
    }

    syncHostVariantAndQuantity(sel);

    document.dispatchEvent(
      new CustomEvent('suntneew:bulk-change', {
        bubbles: true,
        detail: {
          handle: config.handle,
          variantId: String(sel.variant?.id || ''),
          mode: sel.mode,
          packQty: state.packQty,
          qty: sel.totalUnits,
          totalUnits: sel.totalUnits,
          unitPrice: basePrice,
          effectiveUnitPrice: sel.unitPrice,
          total: sel.total,
          origTotal: sel.origTotal,
          compareTotal: sel.compareTotal,
          saved: sel.saved,
          pct: sel.pct,
          isBulk: state.mode === 'bulk' && sel.qty >= 5,
          savedCents: sel.saved,
          multiVariant: Boolean(config.multiVariant),
          isVariantPriced: Boolean(config.multiVariant && state.mode === 'pack'),
        },
      })
    );
  }

  // Events
  els.grid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-sn-bp-card]');
    if (!card) return;
    const key = card.dataset.snBpCard;
    state.mode = 'pack';
    state.packQty = Number(key);
    render();
  });

  if (els.bulkBar) {
    els.bulkBar.addEventListener('click', () => {
      if (state.mode === 'bulk') {
        state.mode = 'pack';
      } else {
        state.mode = 'bulk';
        state.bulkQty = clampBulk(getSingleUnitVariant(), Math.max(5, state.bulkQty)).qty;
      }
      render();
    });
  }

  els.chips.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-sn-bp-chip]');
    if (!chip) return;
    state.mode = 'bulk';
    state.bulkQty = clampBulk(getSingleUnitVariant(), Number(chip.dataset.snBpChip)).qty;
    render();
  });

  els.minusBtn.addEventListener('click', () => {
    const cur = parseInt(els.qtyInput.value, 10) || state.bulkQty;
    state.bulkQty = clampBulk(getSingleUnitVariant(), cur - 1).qty;
    render();
  });

  els.plusBtn.addEventListener('click', () => {
    const cur = parseInt(els.qtyInput.value, 10) || state.bulkQty;
    state.bulkQty = clampBulk(getSingleUnitVariant(), cur + 1).qty;
    render();
  });

  els.qtyInput.addEventListener('input', () => {
    const raw = els.qtyInput.value.trim();
    if (raw === '') return;
    const parsed = parseInt(raw, 10);
    if (!Number.isNaN(parsed)) {
      const clamped = clampBulk(getSingleUnitVariant(), parsed);
      state.bulkQty = clamped.qty;
      render();
      if (clamped.wasClampedHigh) els.capNote.classList.add('is-at-cap');
    }
  });

  els.qtyInput.addEventListener('blur', () => {
    const parsed = parseInt(els.qtyInput.value, 10);
    state.bulkQty = Number.isNaN(parsed) || parsed < 1 ? 5 : clampBulk(getSingleUnitVariant(), parsed).qty;
    render();
  });

  if (isA20) {
    document.addEventListener('a20:sale-update', () => {
      if (state.syncingHost) return;
      render();
    });
  }

  function init() {
    document.body.classList.add('sn-has-bulk-picker');
    const urlQty = parseInt(new URLSearchParams(window.location.search).get('quantity') || '1', 10);
    if (urlQty >= 5) {
      state.mode = 'bulk';
      state.bulkQty = clampBulk(getSingleUnitVariant(), urlQty).qty;
    } else if (isA20 || isG31) {
      const cur = getSelectedVariantObj();
      if (/4\s*units/i.test(cur?.title || '') || /4\s*units/i.test(cur?.option3 || '')) state.packQty = 4;
      else if (/2\s*units/i.test(cur?.title || '') || /2\s*units/i.test(cur?.option3 || '')) state.packQty = 2;
    }
    // Run after host PDP JS initial render
    window.setTimeout(render, 60);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();

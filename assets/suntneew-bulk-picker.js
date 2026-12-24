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

  const grid = root.querySelector('[data-sn-bp-grid]');
  if (!grid) return;

  const GROUP_DEFS = {
    A: { packPct: { 1: 0, 2: 8, 4: 11 } },
    B: { packPct: { 1: 0, 2: 8, 4: 11 } },
    B_A20: { packPct: { 1: 0, 2: 8, 4: 11 } },
    C: { packPct: { 1: 0, 2: 8, 4: 11 } },
    C_G31: { packPct: { 1: 0, 2: 7.4, 4: 10.1 } },
  };

  const groupDef = GROUP_DEFS[config.group] || GROUP_DEFS.B;
  const currency = config.currency || 'USD';
  const isA20 = config.handle === 'suntneew-a20-jump-starter-8000mah';
  const isG31 = config.handle === 'suntneew-12-8v-100ah-lifepo4-rv-battery-group-31';

  const money = (cents) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency }).format((Number(cents) || 0) / 100);
  const roundCents = (c) => Math.round(Number(c) || 0);

  const state = {
    packQty: 1, // 1 | 2 | 4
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

  function getSelection() {
    return { ...calcPackInfo(state.packQty), mode: 'pack', unlocked: state.packQty > 1, wasClampedHigh: false };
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
        const targetPackName = state.packQty === 1 ? '1 unit' : `${state.packQty} units`;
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
        const btnText = sel.totalUnits > 1 ? `Add ${sel.totalUnits} Units to Cart` : 'Add to cart';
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

  function render() {
    const baseVar = getSingleUnitVariant();
    const basePrice = Number(baseVar?.priceCents || 0);
    const sel = getSelection();

    const p1 = calcPackInfo(1);
    const p2 = calcPackInfo(2);
    const p4 = calcPackInfo(4);

    const cardHtml = (packInfo, active) => `
      <button type="button" class="sn-bp-card${active ? ' is-active' : ''}" data-sn-bp-card="${packInfo.qty}" aria-pressed="${active}">
        <span class="sn-bp-card__title">${packInfo.qty} ${packInfo.qty === 1 ? 'Pack' : 'Packs'}</span>
      </button>
    `;

    grid.innerHTML = [
      cardHtml(p1, state.packQty === 1),
      cardHtml(p2, state.packQty === 2),
      cardHtml(p4, state.packQty === 4),
    ].join('');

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
          isBulk: false,
          savedCents: sel.saved,
          multiVariant: Boolean(config.multiVariant),
          isVariantPriced: Boolean(config.multiVariant && sel.mode === 'pack'),
        },
      })
    );
  }

  // Events
  grid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-sn-bp-card]');
    if (!card) return;
    state.packQty = Number(card.dataset.snBpCard);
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
    if (urlQty === 4) {
      state.packQty = 4;
    } else if (urlQty === 2) {
      state.packQty = 2;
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

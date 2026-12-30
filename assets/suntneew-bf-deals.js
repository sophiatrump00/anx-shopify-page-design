(() => {
  'use strict';

  const SESSION_KEY = 'sn_active_promo_code';
  const DISMISSED_KEY = 'sn_active_promo_dismissed';
  const G31_HANDLE = 'suntneew-12-8v-100ah-lifepo4-rv-battery-group-31';
  const A20_HANDLE = 'suntneew-a20-jump-starter-8000mah';
  const M7_HANDLE = 'suntneew-m7-4000a-jump-starter-air-compressor';
  const G24_HANDLE = 'suntneew-12-8v-100ah-lifepo4-rv-battery-group-24';
  const RV230_HANDLE = 'suntneew-12-8v-230ah-lifepo4-rv-battery';
  const RV314_HANDLE = 'suntneew-12-8v-314ah-lifepo4-rv-battery';
  const KP700_HANDLE = 'suntneew-kb700-fan-jump-starter-7-200mah';
  const A20_2PK_IDS = new Set(['52569105137959', '52569105039655', '52569105236263', '52569105334567']);
  const A20_4PK_IDS = new Set(['52569105170727', '52569105072423', '52569105269031', '52569105367335']);

  function getRoot() {
    const r = window.Shopify?.routes?.root || '/';
    return r.endsWith('/') ? r : `${r}/`;
  }

  function extractItemHandle(item) {
    const direct = String(item?.handle || '').trim().toLowerCase();
    if (direct) return direct;
    const url = String(item?.url || '');
    const m = url.match(/\/products\/([^/?#]+)/i);
    return m ? m[1].toLowerCase() : '';
  }

  function pickOptimalCartCode(cart, config, isSeasonalActive) {
    const promoCode = String(config.promoCode || 'SN5').trim().toUpperCase();
    const promoPct = Math.max(0, Number(config.promoPercent ?? 5));
    const promoMinCents = Math.max(0, Number(config.promoMinCents ?? 4500));
    const g31Codes = config.g31Codes || { 1: 'G31SAVE16', 2: 'G31SAVE49', 4: 'G31SAVE119' };
    const a20Codes =
      config.a20Codes ||
      (isSeasonalActive
        ? { 1: 'XMASA20', 2: 'XMASA20P2', 4: 'XMASA20P4' }
        : { 1: 'A20SAVE10', 2: 'A20SAVE14', 4: 'A20SAVE26' });
    const holidayM7Code = String(config.holidayM7Code || 'XMASM7').trim().toUpperCase();
    const holidayG24Code = String(config.holidayG24Code || 'RVXMAS20').trim().toUpperCase();

    const items = Array.isArray(cart?.items) ? cart.items : [];
    let g31Code = '';
    let a20Code = '';
    let holidayUnitCode = '';
    let hasGiftBattery = false;
    let hasKp700 = false;
    let hasEligibleSingle = false;

    for (const item of items) {
      const h = extractItemHandle(item);
      const q = Math.max(0, Number(item?.quantity || 0));
      const vid = String(item?.variant_id || '');
      const title = String(item?.variant_title || '');
      const unitCents = Number(item?.original_price ?? item?.price ?? 0);

      if (h === RV230_HANDLE || h === RV314_HANDLE) {
        hasGiftBattery = true;
      } else if (h === KP700_HANDLE) {
        hasKp700 = true;
      }

      if (h === G31_HANDLE) {
        if (vid === String(config.variants?.g31_4pk || '52569095799079')) {
          g31Code = g31Codes[4];
        } else if (vid === String(config.variants?.g31_2pk || '52569095766311') && g31Code !== g31Codes[4]) {
          g31Code = g31Codes[2];
        } else if (vid === String(config.variants?.g31 || '51847422509351') && q > 0 && q < 5 && !g31Code) {
          g31Code = g31Codes[1];
        }
      } else if (h === A20_HANDLE) {
        if (A20_4PK_IDS.has(vid)) {
          a20Code = a20Codes[4];
        } else if (A20_2PK_IDS.has(vid) && a20Code !== a20Codes[4]) {
          a20Code = a20Codes[2];
        } else if (!A20_2PK_IDS.has(vid) && !A20_4PK_IDS.has(vid) && q > 0 && q < 5 && !a20Code) {
          a20Code = a20Codes[1];
        }
      } else if (isSeasonalActive && h === G24_HANDLE && q === 1) {
        holidayUnitCode = holidayG24Code;
      } else if (isSeasonalActive && h === M7_HANDLE && q === 1 && !holidayUnitCode) {
        holidayUnitCode = holidayM7Code;
      } else if (q === 1 && !/\b(2|4)\s*units?\b/i.test(title) && unitCents >= promoMinCents) {
        hasEligibleSingle = true;
      }
    }

    if (isSeasonalActive && hasGiftBattery && hasKp700) {
      return '';
    }
    if (g31Code) return g31Code;
    if (a20Code) return a20Code;
    if (holidayUnitCode) return holidayUnitCode;
    if (hasEligibleSingle && promoCode && promoPct > 0) return promoCode;
    return '';
  }

  function fmt(n) {
    return (
      '$' +
      Number(n).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    );
  }

  function initSection(rootEl) {
    if (!rootEl || rootEl.dataset.snBfInit === '1') return;
    rootEl.dataset.snBfInit = '1';

    const configNode = rootEl.querySelector('[data-sn-bf-config]');
    let config = {};
    try {
      config = JSON.parse(configNode?.textContent || '{}');
    } catch {
      config = {};
    }

    const endMs = config.endsAt ? Date.parse(config.endsAt) : NaN;
    const isSeasonalActive = Boolean(config.holidayActive) && (!Number.isFinite(endMs) || Date.now() <= endMs);
    const isEvergreen = config.evergreen !== false && !isSeasonalActive;
    const promoCode = String(config.promoCode || 'SN5').trim().toUpperCase();
    const promoPct = Math.max(0, Number(config.promoPercent ?? 5));
    const promoMinCents = Math.max(0, Number(config.promoMinCents ?? 4500));
    const holidayM7Code = String(config.holidayM7Code || 'XMASM7').trim().toUpperCase();
    const holidayG24Code = String(config.holidayG24Code || 'RVXMAS20').trim().toUpperCase();
    const holidayG24Off = Math.max(0, Number(config.holidayG24Off ?? 20));
    const g31Codes = config.g31Codes || { 1: 'G31SAVE16', 2: 'G31SAVE49', 4: 'G31SAVE119' };
    const a20Codes =
      config.a20Codes ||
      { 1: 'XMASA20', 2: 'XMASA20P2', 4: 'XMASA20P4' };

    const ALLOWED_CODES = new Set([
      promoCode,
      holidayM7Code,
      holidayG24Code,
      g31Codes[1],
      g31Codes[2],
      g31Codes[4],
      a20Codes[1],
      a20Codes[2],
      a20Codes[4],
      'G31SAVE16',
      'G31SAVE49',
      'G31SAVE119',
      'A20SAVE10',
      'A20SAVE14',
      'A20SAVE26',
      'XMASA20',
      'XMASA20P2',
      'XMASA20P4',
      'XMASM7',
      'RVXMAS20',
    ]);
    const variants = config.variants || {};
    const prices = config.prices || {};
    let isEnded = false;

    const toastEl = rootEl.querySelector('[data-sn-bf-toast]');
    let toastTimer = 0;

    function showToast(msg) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.classList.add('is-visible');
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
    }

    function applyEndedState(ended) {
      if (isEvergreen) {
        isEnded = false;
        return;
      }
      isEnded = ended;
      const endedBanner = rootEl.querySelector('[data-sn-bf-ended-banner]');
      if (endedBanner) endedBanner.hidden = !ended;
      const cdLabel = rootEl.querySelector('[data-cd-label]');
      if (cdLabel && ended) {
        cdLabel.textContent = 'New Year Sale Ended · Standard Direct Deals Active';
      }
    }

    if (!isEvergreen && Number.isFinite(endMs)) {
      const updateCountdown = () => {
        const nowMs = Date.now();
        const diff = nowMs >= endMs ? 0 : endMs - nowMs;
        const ended = diff === 0;
        if (ended !== isEnded) {
          applyEndedState(ended);
        }
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);

        const dEl = rootEl.querySelector('[data-cd="days"]');
        const hEl = rootEl.querySelector('[data-cd="hours"]');
        const mEl = rootEl.querySelector('[data-cd="mins"]');
        const sEl = rootEl.querySelector('[data-cd="secs"]');
        if (dEl) dEl.textContent = String(d).padStart(2, '0');
        if (hEl) hEl.textContent = String(h).padStart(2, '0');
        if (mEl) mEl.textContent = String(m).padStart(2, '0');
        if (sEl) sEl.textContent = String(s).padStart(2, '0');
      };
      updateCountdown();
      window.setInterval(updateCountdown, 1000);
    }

    // Category filter tabs
    function selectCategory(cat) {
      rootEl.querySelectorAll('[data-sn-bf-cat-tab]').forEach((btn) => {
        const active = btn.dataset.snBfCatTab === cat;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      rootEl.querySelectorAll('[data-sn-bf-card]').forEach((card) => {
        const c = card.dataset.cat;
        const hasBulk = card.dataset.hasBulk === 'true';
        let show = true;
        if (cat === 'bulk-tiers') show = hasBulk;
        else if (cat !== 'all') show = c === cat;
        card.hidden = !show;
      });
    }

    rootEl.querySelectorAll('[data-sn-bf-cat-tab]').forEach((btn) => {
      btn.addEventListener('click', () => selectCategory(btn.dataset.snBfCatTab));
    });

    rootEl.querySelectorAll('[data-sn-bf-jump-cat]').forEach((link) => {
      link.addEventListener('click', () => {
        selectCategory(link.dataset.snBfJumpCat);
      });
    });

    // Coupon center tabs
    rootEl.querySelectorAll('[data-sn-bf-ctab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.snBfCtab;
        rootEl.querySelectorAll('[data-sn-bf-ctab]').forEach((b) => {
          const active = b.dataset.snBfCtab === tab;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        rootEl.querySelectorAll('[data-sn-bf-cgrid]').forEach((g) => {
          g.hidden = g.dataset.snBfCgrid !== tab;
        });
      });
    });

    // Pack switcher (reads live PDP prices from card data attributes or config)
    rootEl.querySelectorAll('[data-sn-bf-pack-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('[data-sn-bf-card]');
        if (!card) return;
        const qty = Math.max(1, Number(btn.dataset.qty || 1));
        const key = btn.dataset.key;
        const pct = Math.max(0, Number(btn.dataset.pct || promoPct));
        const mode = btn.dataset.mode || 'coupon';
        const handle = String(card.dataset.snBfHandle || '').toLowerCase();
        const unitPrice = Number(card.dataset.snBfPrice ?? prices[key]?.price ?? 0);
        const unitCompare = Number(card.dataset.snBfCompare ?? prices[key]?.compareAt ?? 0);
        const cardCode = String(card.dataset.snBfCode || promoCode).trim().toUpperCase();
        const cardFixedOff = Math.max(0, Number(card.dataset.snBfFixedOff || 0));
        const isFixedCard = card.dataset.snBfIsFixed === 'true';

        card.querySelectorAll('[data-sn-bf-pack-btn]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });

        const isSeasonalG24Single =
          isSeasonalActive && !isEnded && qty === 1 && (handle === G24_HANDLE || key === 'g24') && holidayG24Off > 0;
        const isFixedSingle = mode !== 'auto' && qty === 1 && (isSeasonalG24Single || (isFixedCard && cardFixedOff > 0));
        const activeFixedOff = isSeasonalG24Single ? holidayG24Off : cardFixedOff;
        const activeCode = isSeasonalG24Single ? holidayG24Code : cardCode;

        const totalDisplay = unitPrice * qty;
        const totalCompare = unitCompare * qty;
        const hasCompare = totalCompare > totalDisplay;
        const unitFinal = isFixedSingle
          ? Math.max(0, unitPrice - activeFixedOff)
          : Math.round(unitPrice * (100 - pct)) / 100;
        const totalFinal = unitFinal * qty;

        const nowEl = card.querySelector('[data-pack-now]');
        const wasEl = card.querySelector('[data-pack-was]');
        const gmcEl = card.querySelector('[data-pack-gmc]');
        const barLabelEl = card.querySelector('[data-pack-bar-label]');
        const giftEl = card.querySelector('[data-pack-gift]');
        const atcBtn = card.querySelector('[data-sn-bf-atc]');

        if (nowEl) nowEl.textContent = fmt(totalFinal);
        if (wasEl) {
          if (hasCompare) {
            wasEl.hidden = false;
            wasEl.textContent = fmt(totalCompare);
          } else if (totalFinal < totalDisplay) {
            wasEl.hidden = false;
            wasEl.textContent = fmt(totalDisplay);
          } else {
            wasEl.hidden = true;
            wasEl.textContent = '';
          }
        }
        if (gmcEl) {
          gmcEl.textContent =
            mode === 'auto'
              ? `List: ${fmt(totalDisplay)} · ${fmt(unitFinal)}/unit (${pct}% OFF auto-applied)`
              : isFixedSingle
              ? `List price: ${fmt(totalDisplay)} · -${fmt(activeFixedOff)} w/ ${activeCode}`
              : `List price: ${fmt(totalDisplay)} · ${pct}% OFF w/ ${promoCode}`;
        }
        if (barLabelEl) {
          barLabelEl.innerHTML =
            mode === 'auto'
              ? `Auto Bulk <strong>${pct}% OFF</strong> (${qty}× Pack) → <strong>${fmt(totalFinal)}</strong>`
              : isFixedSingle
              ? `Code <strong>${activeCode}</strong> (-${fmt(activeFixedOff)}) → <strong>${fmt(totalFinal)}</strong>`
              : `Code <strong>${promoCode}</strong> (${pct}% OFF) → <strong>${fmt(totalFinal)}</strong>`;
        }
        if (giftEl) {
          giftEl.textContent =
            qty >= 2
              ? `${qty}× Pack: ${pct}% Auto Bulk OFF`
              : key === '230ah'
              ? '2+ Packs: 8%–25% Auto Bulk OFF'
              : '2+ Packs: 8%–20% Auto Bulk OFF';
        }
        if (atcBtn) {
          atcBtn.dataset.qty = String(qty);
          atcBtn.textContent = qty > 1 ? `Add ${qty}× to Cart` : 'Add to Cart';
        }
      });
    });

    // Copy code buttons
    rootEl.querySelectorAll('[data-sn-bf-copy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const code = btn.dataset.snBfCopy;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).catch(() => {});
        }
        showToast(`Copied code: ${code}`);
      });
    });

    // FAQ accordion
    rootEl.querySelectorAll('[data-sn-bf-faq-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.sn-bf-faq-item');
        if (!item) return;
        const nextOpen = !item.classList.contains('is-open');
        item.classList.toggle('is-open', nextOpen);
        btn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      });
    });

    // Real Shopify Cart Add + Optimal Auto-Applied Coupon + Open Drawer
    async function addItemsAndOpenCart(items, btn) {
      if (!items.length || btn.disabled) return;

      const prevText = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Adding...';

      try {
        try {
          window.sessionStorage.removeItem(DISMISSED_KEY);
        } catch {}

        const root = getRoot();
        const addRes = await fetch(`${root}cart/add.js`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          credentials: 'same-origin',
          body: JSON.stringify({ items }),
        });

        if (!addRes.ok) {
          throw new Error(`Add failed (${addRes.status})`);
        }
        await addRes.json().catch(() => null);

        const cartRes = await fetch(`${root}cart.js`, {
          method: 'GET',
          credentials: 'same-origin',
        });
        const cart = cartRes.ok ? await cartRes.json().catch(() => null) : null;
        const codeExpr = cart ? pickOptimalCartCode(cart, config, isSeasonalActive && !isEnded) : '';

        if (codeExpr && ALLOWED_CODES.has(codeExpr)) {
          try {
            window.sessionStorage.setItem(SESSION_KEY, codeExpr);
          } catch {}

          const cookieReq = fetch(`${root}discount/${encodeURIComponent(codeExpr)}`, {
            method: 'GET',
            credentials: 'same-origin',
            keepalive: true,
          }).catch(() => null);

          const updateReq = fetch(`${root}cart/update.js`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'same-origin',
            body: JSON.stringify({ discount: codeExpr }),
          }).catch(() => null);

          await Promise.all([cookieReq, updateReq]);
        } else {
          try {
            window.sessionStorage.removeItem(SESSION_KEY);
          } catch {}
          await fetch(`${root}cart/update.js`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'same-origin',
            body: JSON.stringify({ discount: '' }),
          }).catch(() => null);
        }

        document.dispatchEvent(new CustomEvent('cart:refresh', { bubbles: true }));

        const drawer = document.getElementById('cart-drawer');
        if (drawer) {
          if (typeof drawer.show === 'function') {
            drawer.show();
          } else {
            drawer.setAttribute('open', '');
          }
          window.setTimeout(() => {
            document.dispatchEvent(new CustomEvent('cart:refresh', { bubbles: true }));
          }, 350);
        }

        btn.textContent = '✓ Added';
        window.setTimeout(() => {
          btn.disabled = false;
          btn.textContent = prevText;
        }, 1200);
      } catch {
        btn.disabled = false;
        btn.textContent = prevText;
        showToast('Could not add item to cart. Please try again.');
      }
    }

    rootEl.querySelectorAll('[data-sn-bf-atc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const directVid = Number(btn.dataset.snBfVariantId || 0);
        const key = btn.dataset.snBfAtc;
        const vid = directVid || Number(variants[key] || 0);
        const qty = Math.max(1, Number(btn.dataset.qty || 1));
        if (!vid) return;
        void addItemsAndOpenCart([{ id: vid, quantity: qty }], btn);
      });
    });

    rootEl.querySelectorAll('[data-sn-bf-gift-bundle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const directVid = Number(btn.dataset.snBfGiftBundleVid || 0);
        const key = btn.dataset.snBfGiftBundle;
        const batVid = directVid || Number(variants[key] || 0);
        const kpVid = Number(config.kp700VariantId || variants.kp700 || 51917631881511);
        if (!batVid || !kpVid) return;
        void addItemsAndOpenCart(
          [
            { id: batVid, quantity: 1 },
            { id: kpVid, quantity: 1 },
          ],
          btn
        );
      });
    });

    rootEl.querySelectorAll('[data-sn-bf-bundle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const kind = btn.dataset.snBfBundle;
        const g24Vid = Number(variants.g24 || 0);
        const rv230Vid = Number(variants['230ah'] || 0);
        let items = [];
        if (kind === 'g24-2pk' && g24Vid) {
          items = [{ id: g24Vid, quantity: 2 }];
        } else if (kind === 'g24-4pk' && g24Vid) {
          items = [{ id: g24Vid, quantity: 4 }];
        } else if (kind === '230ah-2pk' && rv230Vid) {
          items = [{ id: rv230Vid, quantity: 2 }];
        }
        if (items.length) {
          void addItemsAndOpenCart(items, btn);
        }
      });
    });

    // Scroll spy for sticky anchor nav
    const anchorIds = ['coupon-vault', 'featured-deals', 'all-deals', 'bulk-savings', 'coupon-guide'].filter((id) =>
      Boolean(rootEl.querySelector(`#${id}`))
    );
    window.addEventListener(
      'scroll',
      () => {
        if (!anchorIds.length) return;
        const y = window.scrollY + 180;
        let current = anchorIds[0];
        for (const id of anchorIds) {
          const el = rootEl.querySelector(`#${id}`);
          if (el && el.offsetTop <= y) current = id;
        }
        rootEl.querySelectorAll('.sn-bf-anchor-link').forEach((a) => {
          a.classList.toggle('is-active', a.dataset.snBfAnchor === current);
        });
      },
      { passive: true }
    );
  }

  function boot() {
    document.querySelectorAll('[data-sn-bf-root]').forEach(initSection);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();

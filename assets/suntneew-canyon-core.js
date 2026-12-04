/* SuntNeew Europe — Canyon Core Navigation Drawer, Locale Switcher, Search & Live Shopify Ajax Cart */
(() => {
  if (window.__suntneewCanyonCoreInit) return;
  window.__suntneewCanyonCoreInit = true;

  const toastEl = () => document.getElementById('cn-toast');
  const showToast = (msg) => {
    const el = toastEl();
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => { el.hidden = true; }, 2600);
  };
  window.SuntNeewToast = showToast;

  const formatMoney = (cents) => {
    const eur = (Number(cents || 0) / 100).toFixed(2);
    return '€' + eur;
  };

  /* 1. Left Single-Column Canyon Drawer (In-place <- drill-down) */
  const initNavDrawer = () => {
    const backdrop = document.getElementById('canyon-nav-backdrop');
    const openBtn = document.getElementById('open-canyon-nav');
    const closeBtn = document.getElementById('close-canyon-nav');
    const backBtn = document.getElementById('drawer-back-btn');
    const backLabel = document.getElementById('drawer-back-label');
    if (!backdrop || !openBtn) return;

    const railViews = [...backdrop.querySelectorAll('[data-rail-view]')];
    const VIEW_TITLES = { shop: 'Shop', downloads: 'Downloads', guides: 'Guides' };

    const setView = (view = 'root') => {
      const next = VIEW_TITLES[view] ? view : 'root';
      railViews.forEach((v) => { v.hidden = v.dataset.railView !== next; });
      if (next === 'root') {
        if (backBtn) backBtn.hidden = true;
      } else {
        if (backLabel) backLabel.textContent = VIEW_TITLES[next];
        if (backBtn) backBtn.hidden = false;
      }
    };

    const openNav = (view = 'root') => {
      closeLocale();
      setView(view);
      backdrop.hidden = false;
      openBtn.setAttribute('aria-expanded', 'true');
    };

    const closeNav = () => {
      backdrop.hidden = true;
      openBtn.setAttribute('aria-expanded', 'false');
      setView('root');
    };

    openBtn.addEventListener('click', () => openNav('root'));
    backBtn?.addEventListener('click', () => setView('root'));
    closeBtn?.addEventListener('click', closeNav);
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closeNav(); });

    document.querySelectorAll('[data-drawer-open]').forEach((btn) => {
      btn.addEventListener('click', () => openNav(btn.dataset.drawerOpen));
    });
    backdrop.querySelectorAll('[data-drill]').forEach((btn) => {
      btn.addEventListener('click', () => setView(btn.dataset.drill));
    });
    backdrop.querySelectorAll('[data-close-drawer]').forEach((el) => {
      el.addEventListener('click', closeNav);
    });
    document.querySelectorAll('[data-drawer-toolkit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.drawerToolkit;
        closeNav();
        if (window.__openToolkit) {
          window.__openToolkit(tab);
        } else {
          window.location.href = '/pages/power-calculator';
        }
      });
    });
    document.querySelectorAll('[data-drawer-guide]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.drawerGuide;
        closeNav();
        if (window.__openGuide) {
          window.__openGuide(key);
        } else {
          window.location.href = '/#closing-showcase';
        }
      });
    });

    window.__cnCloseNav = closeNav;
  };

  /* 2. Locale Menu (Live Shopify DE / EN URLs) */
  const closeLocale = () => {
    const menu = document.getElementById('locale-menu');
    const btn = document.getElementById('locale-toggle-btn');
    if (menu && !menu.hidden) {
      menu.hidden = true;
      btn?.setAttribute('aria-expanded', 'false');
    }
  };

  const initLocaleMenu = () => {
    const btn = document.getElementById('locale-toggle-btn');
    const menu = document.getElementById('locale-menu');
    if (!btn || !menu) return;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = menu.hidden;
      menu.hidden = !willOpen;
      btn.setAttribute('aria-expanded', String(willOpen));
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.cn-locale-wrap')) closeLocale();
    });
  };

  /* 3. Utility Bar Dispatch Banner Toggle */
  const initUtilBar = () => {
    const btn = document.getElementById('cn-util-toggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
      showToast('Free EU parcel from Herford, DE (DE/AT/NL/BE/FR/IT/ES) · Use code SN5 for 5% off €45+');
    });
  };

  /* 4. Live Shopify Ajax Cart Drawer */
  const bagDrawer = () => document.getElementById('cn-bag-drawer');
  const escHtml = (s) => String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const renderCart = (cart) => {
    const count = Number(cart?.item_count || 0);
    document.querySelectorAll('[data-cn-bag-count]').forEach((el) => {
      el.textContent = String(count);
    });
    const listEl = document.getElementById('cn-bag-items');
    const totalEl = document.getElementById('cn-bag-total');
    if (!listEl || !totalEl) return;

    const items = Array.isArray(cart?.items) ? cart.items : [];
    if (!items.length) {
      listEl.innerHTML = '<p style="font-size:13.5px;color:#666;margin:16px 0;">Your EU bag is currently empty.</p>';
      totalEl.textContent = '€0.00';
      return;
    }

    listEl.innerHTML = items.map((it, idx) => `
      <div class="cn-bag-item">
        <div style="min-width:0;flex:1;">
          <div style="font-size:14px;font-weight:500;">${escHtml(it.product_title)}</div>
          <div style="font-size:12px;color:#555;">${it.variant_title && it.variant_title !== 'Default Title' ? escHtml(it.variant_title) + ' · ' : ''}Qty ${it.quantity}</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <strong>${formatMoney(it.final_line_price)}</strong>
          <button type="button" class="cn-pill-chip" style="height:28px;padding:0 10px;" data-cn-cart-rm="${idx + 1}" aria-label="Remove item">×</button>
        </div>
      </div>
    `).join('');
    totalEl.textContent = formatMoney(cart.total_price);

    listEl.querySelectorAll('[data-cn-cart-rm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const line = Number(btn.dataset.cnCartRm);
        updateCartLine(line, 0);
      });
    });
  };

  const fetchCart = async () => {
    try {
      const r = await fetch('/cart.js', { headers: { Accept: 'application/json' } });
      if (!r.ok) return null;
      const cart = await r.json();
      renderCart(cart);
      return cart;
    } catch (_) {
      return null;
    }
  };

  const updateCartLine = async (line, quantity) => {
    try {
      const r = await fetch('/cart/change.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ line, quantity })
      });
      if (!r.ok) throw new Error('Cart update failed');
      const cart = await r.json();
      renderCart(cart);
      return cart;
    } catch (_) {
      showToast('Could not update bag — please refresh');
      return null;
    }
  };

  const addToCart = async (variantId, quantity = 1) => {
    try {
      const r = await fetch('/cart/add.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ items: [{ id: Number(variantId), quantity: Number(quantity) || 1 }] })
      });
      const data = await r.json();
      if (!r.ok) {
        showToast(data?.description || 'Unable to add item');
        return false;
      }
      await fetchCart();
      const dr = bagDrawer();
      if (dr) dr.hidden = false;
      showToast('Added to EU Bag');
      return true;
    } catch (_) {
      showToast('Network error adding to bag');
      return false;
    }
  };

  window.SuntNeewCart = { add: addToCart, refresh: fetchCart, open: () => { const d = bagDrawer(); if (d) { fetchCart(); d.hidden = false; } } };

  const initBagDrawer = () => {
    const dr = bagDrawer();
    document.querySelectorAll('[data-cn-open-bag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        fetchCart();
        if (dr) dr.hidden = false;
      });
    });
    document.getElementById('close-cn-bag-btn')?.addEventListener('click', () => { if (dr) dr.hidden = true; });
    dr?.addEventListener('click', (e) => { if (e.target === dr) dr.hidden = true; });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        window.__cnCloseNav?.();
        closeLocale();
        if (dr && !dr.hidden) dr.hidden = true;
      }
    });
    fetchCart();
  };

  const boot = () => {
    initNavDrawer();
    initLocaleMenu();
    initUtilBar();
    initBagDrawer();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

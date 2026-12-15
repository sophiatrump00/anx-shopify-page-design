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

    const rail = backdrop.querySelector('.cn-left-rail');
    const railViews = [...backdrop.querySelectorAll('[data-rail-view]')];
    const VIEW_TITLES = { shop: 'Shop', downloads: 'Downloads', guides: 'Guides' };
    const prefetchedUrls = new Set();

    const clearPendingNavState = () => {
      rail?.classList.remove('is-loading');
      backdrop.querySelectorAll('a.is-navigating').forEach((el) => el.classList.remove('is-navigating'));
    };

    const prefetchUrl = (rawHref) => {
      if (!rawHref || navigator.connection?.saveData) return;
      if (prefetchedUrls.size >= 16) return;
      try {
        const url = new URL(rawHref, window.location.origin);
        if (url.origin !== window.location.origin) return;
        if (url.pathname === window.location.pathname && url.search === window.location.search) return;
        const key = url.pathname + url.search;
        if (prefetchedUrls.has(key)) return;
        prefetchedUrls.add(key);
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.as = 'document';
        link.href = key;
        document.head.appendChild(link);
      } catch (_) {}
    };

    const prefetchViewLinks = (viewName) => {
      const targetView = railViews.find((v) => v.dataset.railView === viewName);
      if (!targetView) return;
      const links = targetView.querySelectorAll('a[href]');
      let queued = 0;
      links.forEach((a) => {
        if (queued >= 4) return;
        const href = a.getAttribute('href');
        if (!href || href.startsWith('#')) return;
        prefetchUrl(a.href);
        queued += 1;
      });
    };

    const setView = (view = 'root') => {
      const next = VIEW_TITLES[view] ? view : 'root';
      railViews.forEach((v) => { v.hidden = v.dataset.railView !== next; });
      if (next === 'root') {
        if (backBtn) backBtn.hidden = true;
      } else {
        if (backLabel) backLabel.textContent = VIEW_TITLES[next];
        if (backBtn) backBtn.hidden = false;
      }
      if (!backdrop.hidden) {
        setTimeout(() => prefetchViewLinks(next), 0);
      }
    };

    const openNav = (view = 'root') => {
      closeLocale();
      clearPendingNavState();
      setView(view);
      backdrop.hidden = false;
      openBtn.setAttribute('aria-expanded', 'true');
      window.dispatchEvent(new CustomEvent('suntneew:drawer', { detail: { open: true, view } }));
      setTimeout(() => prefetchViewLinks(VIEW_TITLES[view] ? view : 'root'), 0);
    };

    const closeNav = () => {
      clearPendingNavState();
      backdrop.hidden = true;
      openBtn.setAttribute('aria-expanded', 'false');
      setView('root');
      window.dispatchEvent(new CustomEvent('suntneew:drawer', { detail: { open: false } }));
    };

    const onHoverPrefetch = (e) => {
      const link = e.target?.closest?.('a[href]');
      if (!link || link.hasAttribute('download')) return;
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      prefetchUrl(link.href);
    };
    backdrop.addEventListener('pointerenter', onHoverPrefetch, true);
    backdrop.addEventListener('touchstart', onHoverPrefetch, { passive: true, capture: true });
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) { closeNav(); return; }
      const link = e.target?.closest?.('a[href]');
      if (!link || link.hasAttribute('download') || link.target === '_blank') return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      try {
        const url = new URL(link.href, window.location.origin);
        if (url.origin !== window.location.origin) return;
        if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) return;
        rail?.classList.add('is-loading');
        link.classList.add('is-navigating');
      } catch (_) {}
    });
    window.addEventListener('pageshow', clearPendingNavState);

    openBtn.addEventListener('click', () => openNav('root'));
    backBtn?.addEventListener('click', () => setView('root'));
    closeBtn?.addEventListener('click', closeNav);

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

  /* 2b. Mobile Search Drawer Bar */
  const closeMobileSearch = () => {
    const bar = document.getElementById('cn-mobile-search-bar');
    const toggle = document.getElementById('cn-mobile-search-toggle');
    if (bar && !bar.hidden) {
      bar.hidden = true;
      toggle?.setAttribute('aria-expanded', 'false');
    }
  };

  const initMobileSearch = () => {
    const toggle = document.getElementById('cn-mobile-search-toggle');
    const bar = document.getElementById('cn-mobile-search-bar');
    const closeBtn = document.getElementById('cn-mobile-search-close');
    const input = bar?.querySelector('input[type="search"]');
    if (!toggle || !bar) return;

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = bar.hidden;
      closeLocale();
      bar.hidden = !willOpen;
      toggle.setAttribute('aria-expanded', String(willOpen));
      if (willOpen && input) {
        requestAnimationFrame(() => input.focus());
      }
    });
    closeBtn?.addEventListener('click', closeMobileSearch);
    window.addEventListener('suntneew:drawer', (e) => {
      if (e.detail?.open) closeMobileSearch();
    });
  };

  /* 3. Utility Bar Dispatch Banner Toggle */
  const initUtilBar = () => {
    const btn = document.getElementById('cn-util-toggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
      showToast('Free EU parcel from Germany (DE/AT/NL/BE/FR/IT/ES) · Use code SN5 for 5% off €45+');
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
        closeMobileSearch();
        if (dr && !dr.hidden) dr.hidden = true;
      }
    });
    fetchCart();
  };

  const boot = () => {
    initNavDrawer();
    initLocaleMenu();
    initMobileSearch();
    initUtilBar();
    initBagDrawer();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

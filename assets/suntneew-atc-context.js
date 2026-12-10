(() => {
  'use strict';

  try {
    if (window.__suntneewAtcContextInitialized) return;
    window.__suntneewAtcContextInitialized = true;

    const currentScript = document.currentScript;
    const config = {
      pageType: currentScript?.dataset?.pageType || '',
      productHandle: currentScript?.dataset?.productHandle || '',
      ga4Id: currentScript?.dataset?.ga4Id || 'G-X7ZGZXJPHK',
    };

    const pageLoadTs = Date.now();
    const seenSections = [];
    const seenSet = new Set();

    let maxScrollPct = 0;
    let deepestSection = 'top';
    let deepestOffset = -1;
    let lastAction = 'none';
    let interactionCount = 0;
    let pendingSnapshot = null;

    const SECTION_PRIORITY_SELECTOR = [
      '#sales-summary',
      '#gallery',
      '#feature-01',
      '#feature-02',
      '#feature-03',
      '#feature-04',
      '#feature-05',
      '#feature-06',
      '#a20-cases',
      '#before-use',
      '#specs',
      '#box',
      '#manuals',
      '#reviews',
      '#faq',
      '#support',
      'section[id]',
      '.pdp-tab-panel[id]',
    ].join(',');

    function toScrollBucket(pct) {
      if (pct <= 10) return '0-10%';
      if (pct <= 15) return '11-15%';
      if (pct <= 20) return '16-20%';
      if (pct <= 25) return '21-25%';
      if (pct <= 30) return '26-30%';
      if (pct <= 50) return '31-50%';
      if (pct <= 75) return '51-75%';
      return '76-100%';
    }

    function calcScrollPct() {
      const docEl = document.documentElement;
      const body = document.body;
      const scrollHeight = Math.max(
        docEl?.scrollHeight || 0,
        body?.scrollHeight || 0,
        1
      );
      const viewportH = window.innerHeight || docEl?.clientHeight || 0;
      const scrollTop = window.scrollY ?? window.pageYOffset ?? docEl?.scrollTop ?? 0;
      const raw = Math.round(((scrollTop + viewportH) / scrollHeight) * 100);
      return Math.min(100, Math.max(0, Number.isFinite(raw) ? raw : 0));
    }

    function isElementVisible(el) {
      if (!el || el.hidden) return false;
      if (el.closest('[hidden]')) return false;
      if (typeof window.getComputedStyle === 'function') {
        const style = window.getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden') return false;
      }
      return true;
    }

    function normalizeSectionId(id) {
      return String(id || '')
        .trim()
        .replace(/^a20-panel-/, '')
        .replace(/[^a-zA-Z0-9_-]/g, '_')
        .slice(0, 48) || 'top';
    }

    function getCandidateSections() {
      const nodes = Array.from(document.querySelectorAll(SECTION_PRIORITY_SELECTOR));
      const unique = [];
      const seenNodes = new Set();
      for (const el of nodes) {
        if (!seenNodes.has(el) && el.id && isElementVisible(el)) {
          seenNodes.add(el);
          unique.push(el);
        }
      }
      return unique;
    }

    function markSectionSeen(el) {
      if (!el || !el.id || !isElementVisible(el)) return;
      const norm = normalizeSectionId(el.id);
      if (!seenSet.has(norm)) {
        seenSet.add(norm);
        seenSections.push(norm);
      }
      const rect = typeof el.getBoundingClientRect === 'function' ? el.getBoundingClientRect() : null;
      const scrollTop = window.scrollY ?? window.pageYOffset ?? 0;
      const absTop = rect ? rect.top + scrollTop : 0;
      if (norm !== 'gallery' && absTop >= deepestOffset) {
        deepestOffset = absTop;
        deepestSection = norm;
      } else if (deepestSection === 'top') {
        deepestSection = norm;
      }
    }

    function resolveVisibleSection() {
      const viewportH = window.innerHeight || document.documentElement?.clientHeight || 800;
      const candidates = getCandidateSections();
      if (!candidates.length) return 'top';

      const salesSummary = document.getElementById('sales-summary');
      const scored = [];

      for (const el of candidates) {
        const rect = el.getBoundingClientRect();
        if (rect.width <= 0 && rect.height <= 0) continue;
        const top = Math.max(0, rect.top);
        const bottom = Math.min(viewportH, rect.bottom);
        const overlap = Math.max(0, bottom - top);
        if (overlap <= 0) continue;

        markSectionSeen(el);
        scored.push({ el, id: normalizeSectionId(el.id), overlap, rect });
      }

      if (!scored.length) return deepestSection || 'top';

      // Exclude container wrappers when a child candidate inside them is also visible
      const leafScored = scored.filter((item) => {
        if (item.el.classList.contains('pdp-tab-panel')) {
          return !scored.some((other) => other.el !== item.el && item.el.contains(other.el));
        }
        if (item.el.id === 'gallery' && salesSummary) {
          const summaryVisible = scored.some((other) => other.el === salesSummary);
          if (summaryVisible) return false;
        }
        return true;
      });

      const pool = leafScored.length ? leafScored : scored;
      pool.sort((a, b) => b.overlap - a.overlap);
      return pool[0]?.id || 'top';
    }

    function resolveActiveTab() {
      const active = document.querySelector('[role="tab"][aria-selected="true"]');
      if (!active) return 'none';
      const panelId = active.getAttribute('aria-controls') || active.dataset?.tab || active.id || active.textContent || '';
      return String(panelId)
        .trim()
        .toLowerCase()
        .replace(/^a20-(tab|panel)-/, '')
        .replace(/[^a-z0-9_-]+/g, '_')
        .replace(/^_+|_+$/g, '')
        .slice(0, 32) || 'none';
    }

    function updateScrollMetrics() {
      const pct = calcScrollPct();
      if (pct > maxScrollPct) maxScrollPct = pct;
      resolveVisibleSection();
      return pct;
    }

    function detectButtonSource(target) {
      if (!target || typeof target.closest !== 'function') return '';
      const btn = target.closest(
        '#purchase-button, #sticky-purchase-button, #sticky-buy-now, [data-suntneew-buy-now], [data-sn-bf-atc], [data-purchase], button[name="add"], form[action*="/cart/add"] button[type="submit"], form[action*="/cart/add"] input[type="submit"]'
      );
      if (!btn) return '';

      const isBuyNow = btn.id === 'sticky-buy-now' || btn.hasAttribute('data-suntneew-buy-now') || btn.dataset?.purchase === 'now';
      if (btn.id === 'sticky-purchase-button' || btn.id === 'sticky-buy-now' || btn.closest('#sticky-buy')) {
        return isBuyNow ? 'sticky_buy_now' : 'sticky_atc';
      }
      if (btn.id === 'purchase-button' || btn.closest('#sales-summary')) {
        return isBuyNow ? 'hero_buy_now' : 'hero_atc';
      }
      if (btn.hasAttribute('data-sn-bf-atc')) return 'deals_card_atc';
      if (btn.dataset?.purchase === 'cart') return 'mobile_bar_atc';
      if (btn.dataset?.purchase === 'now') return 'mobile_bar_buy_now';
      if (isBuyNow) return 'buy_now';
      return 'form_atc';
    }

    function recordInteractionHint(target) {
      if (!target || typeof target.closest !== 'function') return;
      const el = target.closest('button, a, summary, input, label, [role="tab"], [data-vs-idx]');
      if (!el) return;

      const text = (el.textContent || '').trim().toLowerCase();
      const id = (el.id || '').toLowerCase();

      if (el.getAttribute('role') === 'tab') {
        const tabName = (el.getAttribute('aria-controls') || id || text)
          .replace(/^a20-(tab|panel)-/, '')
          .replace(/[^a-z0-9]+/g, '_')
          .replace(/^_+|_+$/g, '')
          .slice(0, 24);
        lastAction = tabName ? `tab_${tabName}` : 'tab_switch';
        interactionCount += 1;
      } else if (el.matches('[data-vs-idx], .sn-vs-thumb-btn') || el.closest('.sn-video-modal')) {
        lastAction = 'video';
        interactionCount += 1;
      } else if (el.matches('[data-sn-gallery-mode], .image-button')) {
        lastAction = 'gallery';
        interactionCount += 1;
      } else if (el.matches('[data-colour], input[name="colour"], input[name="color"]')) {
        lastAction = 'colour_switch';
        interactionCount += 1;
      } else if (el.matches('input[name="pack"], [data-pack]') || el.closest('#pack-choices')) {
        lastAction = 'pack_option';
        interactionCount += 1;
      } else if (/highlight/.test(text) || /highlight/.test(el.className || '')) {
        lastAction = 'highlights';
        interactionCount += 1;
      } else if (/apply|coupon|save\d|off/.test(text) || el.closest('[data-coupon]')) {
        lastAction = 'coupon';
        interactionCount += 1;
      } else if (el.tagName === 'SUMMARY' || el.closest('#faq')) {
        lastAction = el.closest('#faq') ? 'faq_toggle' : 'specs_expand';
        interactionCount += 1;
      }
    }

    function captureSnapshot(buttonSource) {
      const maxBefore = maxScrollPct;
      const scrollPct = calcScrollPct();
      if (scrollPct > maxScrollPct) maxScrollPct = scrollPct;
      const visibleSection = resolveVisibleSection();
      return {
        ts: Date.now(),
        scrollPct,
        scrollBucket: toScrollBucket(scrollPct),
        maxScrollBefore: Math.max(maxBefore, scrollPct),
        maxBucketBefore: toScrollBucket(Math.max(maxBefore, scrollPct)),
        visibleSection,
        deepestSection: deepestSection || visibleSection,
        activeTab: resolveActiveTab(),
        buttonSource: buttonSource || 'unknown',
        secSinceLoad: Math.max(0, Math.round((Date.now() - pageLoadTs) / 1000)),
        lastAction,
        interactionCount,
      };
    }

    function readCookie(name) {
      const prefix = `${name}=`;
      const parts = String(document.cookie || '').split(';');
      for (const raw of parts) {
        const item = raw.trim();
        if (item.startsWith(prefix)) return decodeURIComponent(item.slice(prefix.length));
      }
      return '';
    }

    function parseGaClientId(raw) {
      const parts = String(raw || '').split('.');
      return parts.length >= 4 ? `${parts[2]}.${parts[3]}` : '';
    }

    function parseGaSessionId(raw) {
      const str = String(raw || '');
      if (str.startsWith('GS1.')) {
        const parts = str.split('.');
        if (parts.length >= 3 && /^\d+$/.test(parts[2])) return parts[2];
      }
      if (str.startsWith('GS2.')) {
        const match = str.match(/s(\d+)/);
        if (match) return match[1];
      }
      return '';
    }

    function sendGa4Context(eventType, snap) {
      const payload = {
        atc_event_type: eventType,
        atc_scroll_pct: snap.scrollPct,
        atc_scroll_bucket: snap.scrollBucket,
        atc_max_scroll_before: snap.maxScrollBefore,
        atc_max_bucket_before: snap.maxBucketBefore,
        atc_visible_section: snap.visibleSection,
        atc_deepest_section: snap.deepestSection,
        atc_button_source: snap.buttonSource,
        atc_active_tab: snap.activeTab,
        atc_last_action: snap.lastAction,
        atc_pre_clicks: snap.interactionCount,
        atc_sec_since_load: snap.secSinceLoad,
        page_type: config.pageType || 'unknown',
        product_handle: config.productHandle || '',
      };

      if (typeof window.gtag === 'function') {
        window.gtag('event', 'sn_atc_context', payload);
        return;
      }

      const gaCookie = readCookie('_ga');
      const gaSessionCookie = readCookie(`_ga_${config.ga4Id.replace('G-', '')}`);
      const cid = parseGaClientId(gaCookie) || `atc.${Date.now()}`;
      const sid = parseGaSessionId(gaSessionCookie) || String(Math.floor(Date.now() / 1000));

      const params = new URLSearchParams({
        v: '2',
        tid: config.ga4Id,
        cid,
        sid,
        en: 'sn_atc_context',
        dl: window.location?.href || '',
        dt: document.title || '',
      });

      for (const [k, v] of Object.entries(payload)) {
        if (v !== undefined && v !== null && String(v) !== '') {
          params.set(typeof v === 'number' ? `epn.${k}` : `ep.${k}`, String(v).slice(0, 100));
        }
      }

      const url = `https://www.google-analytics.com/g/collect?${params.toString()}`;
      const sent = typeof navigator?.sendBeacon === 'function' ? navigator.sendBeacon(url) : false;
      if (!sent && typeof window.fetch === 'function') {
        window.fetch(url, { method: 'POST', mode: 'no-cors', keepalive: true }).catch(() => {});
      }
    }

    function emitAtcContext(eventType, fallbackSource) {
      const now = Date.now();
      const usePending = pendingSnapshot && now - pendingSnapshot.ts <= 8000;
      const snap = usePending ? pendingSnapshot : captureSnapshot(fallbackSource);
      pendingSnapshot = null;

      if (typeof window.clarity === 'function') {
        window.clarity('set', 'atc_scroll_bucket', snap.scrollBucket);
        window.clarity('set', 'atc_max_bucket_before', snap.maxBucketBefore);
        window.clarity('set', 'atc_visible_section', snap.visibleSection);
        window.clarity('set', 'atc_deepest_section', snap.deepestSection);
        window.clarity('set', 'atc_button_source', snap.buttonSource);
        window.clarity('set', 'atc_active_tab', snap.activeTab);
        window.clarity('set', 'atc_last_action', snap.lastAction);
        window.clarity('event', `atc_at_${snap.visibleSection}`);
      }

      sendGa4Context(eventType, snap);
      return snap;
    }

    // Track section visibility with IntersectionObserver when supported
    if (typeof window.IntersectionObserver === 'function') {
      const observer = new window.IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) markSectionSeen(entry.target);
          }
        },
        { threshold: [0.1, 0.4] }
      );
      const observeAll = () => {
        for (const el of getCandidateSections()) observer.observe(el);
      };
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', observeAll, { once: true });
      } else {
        observeAll();
      }
    }

    const onReady = () => updateScrollMetrics();
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', onReady, { once: true });
    } else {
      onReady();
    }

    window.addEventListener('scroll', updateScrollMetrics, { passive: true });
    window.addEventListener('resize', updateScrollMetrics, { passive: true });

    document.addEventListener(
      'click',
      (event) => {
        const source = detectButtonSource(event.target);
        if (source) {
          pendingSnapshot = captureSnapshot(source);
          return;
        }
        recordInteractionHint(event.target);
      },
      true
    );

    document.addEventListener(
      'submit',
      (event) => {
        const form = event.target;
        if (form && form.matches && form.matches('form[action*="/cart/add"]')) {
          if (!pendingSnapshot || Date.now() - pendingSnapshot.ts > 1500) {
            const source = form.closest('#sales-summary') ? 'hero_atc' : 'form_atc';
            pendingSnapshot = captureSnapshot(source);
          }
        }
      },
      true
    );

    document.addEventListener('a20:colour', () => {
      lastAction = 'colour_switch';
      interactionCount += 1;
    }, { passive: true });

    document.addEventListener('variant:change', () => {
      if (lastAction === 'none') lastAction = 'variant_change';
      interactionCount += 1;
    }, { passive: true });

    document.addEventListener('variant:add', () => {
      emitAtcContext('add_to_cart', 'form_atc');
    }, { passive: true });

    document.addEventListener('suntneew:buy-now', () => {
      emitAtcContext('buy_now', 'buy_now');
    }, { passive: true });

    window.__suntneewAtcContext = {
      toScrollBucket,
      calcScrollPct,
      resolveVisibleSection,
      resolveActiveTab,
      getState: () => ({
        maxScrollPct,
        deepestSection,
        seenSections: [...seenSections],
        lastAction,
        interactionCount,
      }),
    };
  } catch (_) {}
})();

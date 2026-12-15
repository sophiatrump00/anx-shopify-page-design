/* SuntNeew Europe — Canyon Collection PLP: Filtering, Sorting, Compare & 3-Step Fit Matcher */
(() => {
  const root = document.querySelector('[data-col-root]');
  if (!root || root.dataset.colInit === 'true') return;
  root.dataset.colInit = 'true';

  const series = root.dataset.series || 'rv';
  const grid = root.querySelector('#col-grid');
  const layout = root.querySelector('[data-col-layout]');
  const sidebar = root.querySelector('#col-sidebar');
  const toggleBtn = root.querySelector('[data-col-toggle-filters]');
  const toggleLabel = root.querySelector('[data-col-toggle-label]');
  const sortSelect = root.querySelector('[data-col-sort]');
  const countEl = root.querySelector('[data-col-count]');
  const chipsWrap = root.querySelector('[data-col-active-chips]');
  const emptyState = root.querySelector('#col-empty-state');
  const editorialTile = root.querySelector('[data-col-editorial]');
  const cards = [...root.querySelectorAll('[data-col-card]')];

  /* Mobile starts collapsed; desktop starts open */
  let filtersHidden = window.matchMedia('(max-width: 1024px)').matches;
  const syncSidebarVisibility = () => {
    if (!layout || !toggleBtn || !toggleLabel) return;
    layout.classList.toggle('is-filters-hidden', filtersHidden);
    toggleBtn.setAttribute('aria-expanded', String(!filtersHidden));
    toggleLabel.textContent = filtersHidden ? 'Show Filters' : 'Hide Filters';
    if (sidebar) sidebar.hidden = filtersHidden;
  };
  syncSidebarVisibility();

  toggleBtn?.addEventListener('click', () => {
    filtersHidden = !filtersHidden;
    syncSidebarVisibility();
  });

  /* 1. Multi-Facet Filtering (AND across groups, OR within group) */
  const filterBtns = [...root.querySelectorAll('[data-filter-group]')];
  const activeFilters = new Map();

  const applyFiltersAndSort = () => {
    let visibleCount = 0;
    cards.forEach((card) => {
      let matches = true;
      for (const [group, values] of activeFilters.entries()) {
        if (!values.size) continue;
        const raw = (card.dataset[`f${group.charAt(0).toUpperCase()}${group.slice(1)}`] || '').split(/\s+/).filter(Boolean);
        const hit = [...values].some((v) => raw.includes(v));
        if (!hit) {
          matches = false;
          break;
        }
      }
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    if (editorialTile) {
      editorialTile.hidden = visibleCount === 0;
    }
    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
    if (countEl) {
      countEl.textContent = `${visibleCount} ${visibleCount === 1 ? 'model' : 'models'}`;
    }

    /* Render active filter chips */
    if (chipsWrap) {
      chipsWrap.innerHTML = '';
      let chipCount = 0;
      filterBtns.forEach((btn) => {
        const g = btn.dataset.filterGroup;
        const v = btn.dataset.filterValue;
        const set = activeFilters.get(g);
        if (set && set.has(v)) {
          chipCount += 1;
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'col-active-chip';
          chip.textContent = `${btn.textContent.trim()} ×`;
          chip.addEventListener('click', () => {
            set.delete(v);
            btn.classList.remove('is-active');
            btn.setAttribute('aria-pressed', 'false');
            applyFiltersAndSort();
          });
          chipsWrap.appendChild(chip);
        }
      });
      if (chipCount > 0) {
        const resetBtn = document.createElement('button');
        resetBtn.type = 'button';
        resetBtn.className = 'col-reset-link';
        resetBtn.textContent = 'Reset all';
        resetBtn.addEventListener('click', resetAllFilters);
        chipsWrap.appendChild(resetBtn);
      }
    }
  };

  const resetAllFilters = () => {
    activeFilters.clear();
    filterBtns.forEach((btn) => {
      btn.classList.remove('is-active');
      btn.setAttribute('aria-pressed', 'false');
    });
    applyFiltersAndSort();
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.filterGroup;
      const val = btn.dataset.filterValue;
      if (!activeFilters.has(group)) activeFilters.set(group, new Set());
      const set = activeFilters.get(group);
      const next = !set.has(val);
      if (next) set.add(val);
      else set.delete(val);
      btn.classList.toggle('is-active', next);
      btn.setAttribute('aria-pressed', String(next));
      applyFiltersAndSort();
    });
  });

  root.querySelectorAll('[data-col-reset-filters]').forEach((btn) => {
    btn.addEventListener('click', resetAllFilters);
  });

  /* 2. Sorting */
  sortSelect?.addEventListener('change', () => {
    if (!grid) return;
    const mode = sortSelect.value;
    const sorted = [...cards].sort((a, b) => {
      if (mode === 'price-asc') return Number(a.dataset.price || 0) - Number(b.dataset.price || 0);
      if (mode === 'price-desc') return Number(b.dataset.price || 0) - Number(a.dataset.price || 0);
      if (mode === 'cap-desc') return Number(b.dataset.capRank || 0) - Number(a.dataset.capRank || 0);
      return Number(a.dataset.order || 0) - Number(b.dataset.order || 0);
    });
    sorted.forEach((card) => {
      if (editorialTile) grid.insertBefore(card, editorialTile);
      else grid.appendChild(card);
    });
  });

  /* 3. A20 Red / Signal Orange Swatch Toggle */
  root.querySelectorAll('[data-swatch-src]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const stage = btn.closest('.col-card__stage');
      const img = stage?.querySelector('[data-a20-img]');
      if (img && btn.dataset.swatchSrc) {
        img.src = btn.dataset.swatchSrc;
        if (btn.dataset.swatchSrcset) img.srcset = btn.dataset.swatchSrcset;
        else img.removeAttribute('srcset');
      }
      stage?.querySelectorAll('[data-swatch-src]').forEach((s) => {
        const active = s === btn;
        s.classList.toggle('is-active', active);
        s.setAttribute('aria-pressed', String(active));
      });
    });
  });

  /* 4. Compare Selection + Floating Bar + Table Highlight */
  const selectedHandles = new Set();
  const cmpBtns = [...root.querySelectorAll('[data-col-cmp]')];
  const cmpBar = root.querySelector('#col-cmp-bar');
  const cmpCountEl = root.querySelector('[data-col-cmp-count]');
  const cmpGoBtn = root.querySelector('[data-col-cmp-go]');
  const cmpClearBtn = root.querySelector('[data-col-cmp-clear]');
  const cmpFilterBtn = root.querySelector('[data-col-cmp-filter]');
  const cmpTable = root.querySelector('[data-col-cmp-table]');
  let cmpSelectedOnly = false;

  const syncCompareUI = () => {
    const count = selectedHandles.size;
    cmpBtns.forEach((btn) => {
      const isSel = selectedHandles.has(btn.dataset.colCmp);
      btn.classList.toggle('is-selected', isSel);
      btn.setAttribute('aria-pressed', String(isSel));
    });
    if (cmpBar && cmpCountEl) {
      cmpBar.hidden = count === 0;
      cmpCountEl.textContent = `${count} ${count === 1 ? 'model' : 'models'} selected`;
    }
    if (cmpFilterBtn) {
      cmpFilterBtn.hidden = count === 0;
      if (count === 0) cmpSelectedOnly = false;
      cmpFilterBtn.classList.toggle('is-active', cmpSelectedOnly);
      cmpFilterBtn.textContent = cmpSelectedOnly ? 'Show all models' : 'Show selected only';
    }
    if (cmpTable) {
      cmpTable.querySelectorAll('[data-cmp-col]').forEach((cell) => {
        const handle = cell.dataset.cmpCol;
        const isSel = selectedHandles.has(handle);
        cell.classList.toggle('is-cmp-highlight', isSel);
        cell.hidden = cmpSelectedOnly && count > 0 && !isSel;
      });
    }
  };

  cmpBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const handle = btn.dataset.colCmp;
      if (!handle) return;
      if (selectedHandles.has(handle)) selectedHandles.delete(handle);
      else selectedHandles.add(handle);
      syncCompareUI();
    });
  });

  cmpClearBtn?.addEventListener('click', () => {
    selectedHandles.clear();
    cmpSelectedOnly = false;
    syncCompareUI();
  });

  cmpFilterBtn?.addEventListener('click', () => {
    cmpSelectedOnly = !cmpSelectedOnly;
    syncCompareUI();
  });

  cmpGoBtn?.addEventListener('click', () => {
    const cmpSec = root.querySelector('#compare');
    if (selectedHandles.size >= 2) {
      cmpSelectedOnly = true;
      syncCompareUI();
    }
    cmpSec?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* 5. Inline 3-Step Fit Matcher Modal */
  const modal = root.querySelector('#col-matcher-modal');
  const resultEl = root.querySelector('#col-matcher-result');
  const openMatcherBtns = [...root.querySelectorAll('[data-col-open-matcher]')];
  const closeMatcherBtns = [...root.querySelectorAll('[data-col-close-matcher]')];

  const matcherState = {
    bay: '260',
    load: '1200',
    prio: 'compact',
    engine: 'small',
    feature: 'compressor',
    essvolt: 'lv',
    esskwh: '5',
  };

  const getRecommendation = () => {
    if (series === 'rv') {
      const bay = matcherState.bay;
      const load = Number(matcherState.load);
      const prio = matcherState.prio;
      if (bay === '260') {
        let note = 'Smallest 12.8V 100Ah footprint — verify 260 × 170 × 212 mm clearance before ordering (not DIN H6/H8).';
        if (prio === 'ip65' || load > 1280) {
          note = 'Only Group 24 fits ≤ 270 mm length; note it is splash-resistant (IP65 is G31 only) and rated 1,280W continuous (2,000W+ loads require 230Ah/314Ah in a ≥ 525 mm bay).';
        }
        return {
          handle: 'suntneew-12-8v-100ah-lifepo4-rv-battery-group-24',
          title: '12.8V 100Ah LiFePO4 · Group 24',
          specs: '1,280Wh · 100A / 1,280W BMS · 260 × 170 × 212 mm · 9.4 kg',
          note,
          url: '/products/suntneew-12-8v-100ah-lifepo4-rv-battery-group-24',
        };
      }
      if (bay === '340' || prio === 'ip65') {
        let note = 'Only IP65-certified model in the 12.8V RV series; 0±3 °C low-temp charge cutoff & Bluetooth 5.0.';
        if (load > 1280) {
          note = 'Fits ≤ 350 mm bays with certified IP65 protection (1,280W continuous ceiling; 2,000W+ inverters need a ≥ 525 mm bay for 230Ah/314Ah).';
        }
        return {
          handle: 'suntneew-12-8v-100ah-lifepo4-rv-battery-group-31',
          title: '12.8V 100Ah LiFePO4 · Group 31',
          specs: '1,280Wh · 100A / 1,280W BMS · 339 × 185 × 218 mm · 9.6 kg · Certified IP65',
          note,
          url: '/products/suntneew-12-8v-100ah-lifepo4-rv-battery-group-31',
        };
      }
      if (load >= 2000 || prio === 'output') {
        return {
          handle: 'suntneew-12-8v-230ah-lifepo4-rv-battery',
          title: '12.8V 230Ah LiFePO4 · High-Output Flagship',
          specs: '2,944Wh · 200A / 2,560W JBD BMS · 522 × 268 × 222 mm · 20.6 kg',
          note: 'Full 2,560W continuous discharge for 2,000W+ inverters and induction hobs, 5.4 kg lighter than 314Ah in the same footprint.',
          url: '/products/suntneew-12-8v-230ah-lifepo4-rv-battery',
        };
      }
      return {
        handle: 'suntneew-12-8v-314ah-lifepo4-rv-battery',
        title: '12.8V 314Ah LiFePO4 · Max Off-Grid Reserve',
        specs: '4,019.2Wh · 157A / 2,010W Continuous · 522 × 268 × 222 mm · 26.0 kg',
        note: 'Maximum 4.02 kWh reserve in a single parcel-shippable (<31.5 kg) enclosure for multi-day off-grid autonomy.',
        url: '/products/suntneew-12-8v-314ah-lifepo4-rv-battery',
      };
    }

    if (series === 'jump') {
      const eng = matcherState.engine;
      const feat = matcherState.feature;
      if (feat === 'utility') {
        if (eng === 'small') {
          return {
            handle: 'suntneew-oj02-obd2-jump-starter',
            title: 'SuntNeew OJ02 · OBD2 Diagnostic + Booster',
            specs: '1,500A Peak · 8,000mAh · Integrated OBD2 Fault Reader · Up to 6.0L Petrol / 3.0L Diesel',
            note: 'Best when you want both 12V jump starting and onboard OBD2 fault-code diagnostics (or check KB700 for 3-speed air duster utility).',
            url: '/products/suntneew-oj02-obd2-jump-starter',
          };
        }
        return {
          handle: 'suntneew-kb700-fan-jump-starter-7-200mah',
          title: 'SuntNeew KB700 · Air Duster + Jump Starter',
          specs: '1,000A Peak · 7,200mAh · 3-Speed Blower + 2W Light · Up to 6.0L Petrol / 3.0L Diesel',
          note: 'Note: Utility models cover up to 6.0L petrol / 3.0L diesel; for heavier diesels choose B21AP or M7.',
          url: '/products/suntneew-kb700-fan-jump-starter-7-200mah',
        };
      }
      if (feat === 'compressor') {
        if (eng === 'heavy') {
          return {
            handle: 'suntneew-b21ap-5000a-jump-starter-air-compressor',
            title: 'SuntNeew B21AP · 5,000A + 160 PSI Compressor',
            specs: '5,000A Peak · 20,000mAh · 160 PSI Auto-Stop · USB-C PD 45W · 9.0L Petrol / 6.0L Diesel',
            note: 'Field-tested on cold diesel tractor engines; handles motorhomes, vans, trailers and roadside inflation.',
            url: '/products/suntneew-b21ap-5000a-jump-starter-air-compressor',
          };
        }
        if (eng === 'medium') {
          return {
            handle: 'suntneew-m7-4000a-jump-starter-air-compressor',
            title: 'SuntNeew M7 · 4,000A + 150 PSI (0.76 kg)',
            specs: '4,000A Peak · 150 PSI Auto-Stop · 0.76 kg UL94-V0 Shell · 8.0L Petrol / 5.0L Diesel',
            note: 'Lightweight daily booster + inflator combo (choose C2 if you prefer a 4-in-1 EVA hard case).',
            url: '/products/suntneew-m7-4000a-jump-starter-air-compressor',
          };
        }
        return {
          handle: 'suntneew-c2-jump-starter-air-compressor',
          title: 'SuntNeew C2 · 4-in-1 Hard Case + 150 PSI',
          specs: '4,000A Peak · 12,000mAh · 22-Cyl 150 PSI Digital Inflator + EVA Case · 8.0L Petrol / 5.0L Diesel',
          note: 'Neat trunk-ready EVA kit for passenger cars and crossovers.',
          url: '/products/suntneew-c2-jump-starter-air-compressor',
        };
      }
      if (eng === 'heavy' || eng === 'medium') {
        return {
          handle: 'suntneew-a3-jump-starter-16000mah',
          title: 'SuntNeew A3 · 4,000A + USB-C PD 60W',
          specs: '4,000A Peak · 16,000mAh · Bidirectional PD 60W · Up to 8.0L Petrol / 5.5L Diesel',
          note: 'Compact high-discharge booster without inflator bulk; pairs fast laptop/phone PD 60W output.',
          url: '/products/suntneew-a3-jump-starter-16000mah',
        };
      }
      return {
        handle: 'suntneew-a20-jump-starter-8000mah',
        title: 'SuntNeew A20 · Glovebox Compact (Red / Orange)',
        specs: '1,500A Peak · 8,000mAh · Reverse-Polarity Guard · Up to 6.0L Petrol / 3.0L Diesel',
        note: 'Deliberately omits forced-short BOOST mode to protect modern vehicle electronics; ships with code SN5 −5% (€45+).',
        url: '/products/suntneew-a20-jump-starter-8000mah',
      };
    }

    /* Home Storage */
    if (matcherState.essvolt === 'hv') {
      return {
        handle: 'suntneew-vh-high-voltage-home-energy-storage-system',
        title: 'SuntNeew VH · High-Voltage Modular ESS',
        specs: '10.24 – 15.36 kWh Stack · HV Inverter BMS Bridge · >31.5 kg UN3480 Pallet Freight',
        note: 'Confirm three-phase inverter BMS protocol and UN3480 tail-lift pallet freight quote before ordering.',
        url: '/products/suntneew-vh-high-voltage-home-energy-storage-system',
      };
    }
    if (matcherState.esskwh === '10') {
      return {
        handle: 'suntneew-wl10b-10-24-kwh-low-voltage-home-battery',
        title: 'SuntNeew WL10B · 10.24 kWh Whole-Home Reserve',
        specs: '51.2V 200Ah LV · CAN & RS485 BMS · Parallel Ready · >31.5 kg UN3480 Pallet Freight',
        note: 'Consolidates 10.24 kWh inside one slim cabinet; freight quoted pre-order from Pfungstadt, DE.',
        url: '/products/suntneew-wl10b-10-24-kwh-low-voltage-home-battery',
      };
    }
    return {
      handle: 'suntneew-wl5a-5-12-kwh-low-voltage-home-battery',
      title: 'SuntNeew WL5A · 5.12 kWh Modular Wall / Rack',
      specs: '51.2V 100Ah LV · CAN & RS485 BMS · >31.5 kg UN3480 Pallet Freight',
      note: 'Modular 5.12 kWh entry point for European hybrid solar setups; tail-lift pallet quote confirmed prior to dispatch.',
      url: '/products/suntneew-wl5a-5-12-kwh-low-voltage-home-battery',
    };
  };

  const renderMatcherResult = () => {
    if (!resultEl) return;
    const rec = getRecommendation();
    resultEl.innerHTML = '';

    const k = document.createElement('span');
    k.className = 'col-matcher-result__kicker';
    k.textContent = 'RECOMMENDED MATCH';

    const t = document.createElement('h3');
    t.className = 'col-matcher-result__title';
    t.textContent = rec.title;

    const s = document.createElement('p');
    s.className = 'col-matcher-result__specs';
    s.textContent = rec.specs;

    const n = document.createElement('p');
    n.className = 'col-matcher-result__note';
    n.textContent = rec.note;

    const actions = document.createElement('div');
    actions.className = 'col-matcher-result__actions';

    const locPrefix = window.location.pathname.startsWith('/de/') || window.location.pathname === '/de' ? '/de' : '';
    const pdpLink = document.createElement('a');
    pdpLink.className = 'col-pill is-active';
    pdpLink.href = rec.url.startsWith('/de/') ? rec.url : (locPrefix + rec.url);
    pdpLink.textContent = 'Open Product Page →';

    const hlBtn = document.createElement('button');
    hlBtn.type = 'button';
    hlBtn.className = 'col-pill';
    hlBtn.textContent = 'Highlight in Grid';
    hlBtn.addEventListener('click', () => {
      closeMatcher();
      resetAllFilters();
      const targetCard = cards.find((c) => c.dataset.handle === rec.handle);
      if (targetCard) {
        cards.forEach((c) => c.classList.remove('is-matched'));
        targetCard.classList.add('is-matched');
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        window.setTimeout(() => targetCard.classList.remove('is-matched'), 3600);
      }
    });

    actions.append(pdpLink, hlBtn);
    resultEl.append(k, t, s, n, actions);
  };

  modal?.querySelectorAll('[data-m-group]').forEach((groupEl) => {
    const groupName = groupEl.dataset.mGroup;
    groupEl.querySelectorAll('[data-m-val]').forEach((optBtn) => {
      optBtn.addEventListener('click', () => {
        matcherState[groupName] = optBtn.dataset.mVal;
        groupEl.querySelectorAll('[data-m-val]').forEach((b) => b.classList.toggle('is-active', b === optBtn));
        renderMatcherResult();
      });
    });
  });

  const openMatcher = () => {
    if (!modal) return;
    renderMatcherResult();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeMatcher = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  openMatcherBtns.forEach((b) => b.addEventListener('click', openMatcher));
  closeMatcherBtns.forEach((b) => b.addEventListener('click', closeMatcher));
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeMatcher(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal && !modal.hidden) closeMatcher(); });
})();

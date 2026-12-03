(function () {
  'use strict';

  function boot() {
    var root = document.querySelector('[data-suntneew-calculator]');
    var core = window.SuntNeewPowerCalculatorCore;
    if (!root || !core) return;

    var STORAGE_KEY = 'suntneew-power-planner-v6';
    var customSeq = 0;
    var lastRecTrackTimer = null;
    var shareResetTimer = null;

    var prodMeta = {};
    var prodMetaById = {};
    var rawRecords = Array.prototype.map.call(root.querySelectorAll('[data-product-record]'), function (el) {
      var rec = {
        scenario: el.dataset.productScenario,
        key: el.dataset.productKey,
        id: el.dataset.productId,
        model: el.dataset.productModel,
        variant: el.dataset.productVariant,
        fit: el.dataset.productFit,
        fitClass: el.dataset.productFit,
        lengthMm: el.dataset.productLengthMm,
        widthMm: el.dataset.productWidthMm,
        heightMm: el.dataset.productHeightMm,
        weightKg: el.dataset.productWeightKg,
        capacityWh: el.dataset.productCapacityWh,
        outputW: el.dataset.productOutputW,
        maxSeries: el.dataset.productMaxSeries,
        maxParallel: el.dataset.productMaxParallel,
        maxUnits: el.dataset.productMaxUnits,
        voltage: el.dataset.productVoltage,
        gasoline: el.dataset.productGasoline,
        diesel: el.dataset.productDiesel,
        priority: {
          compact: el.dataset.productPriorityCompact,
          display: el.dataset.productPriorityDisplay,
          charging: el.dataset.productPriorityCharging,
          reserve: el.dataset.productPriorityReserve,
          inflator: el.dataset.productPriorityInflator
        },
        architecture: el.dataset.productArchitecture,
        maxSystemOutputW: el.dataset.productMaxSystemOutputW,
        available: el.dataset.productAvailable
      };
      var meta = {
        key: rec.key,
        id: rec.id,
        model: rec.model,
        variant: rec.variant || '',
        url: el.dataset.productUrl || '#',
        image: el.dataset.productImage || '',
        description: el.dataset.productDescription || '',
        price: el.dataset.productPrice || '',
        priceCents: Number(el.dataset.productPriceCents) || 0,
        comparePrice: el.dataset.productComparePrice || '',
        compareCents: Number(el.dataset.productCompareCents) || 0,
        weightKg: Number(el.dataset.productWeightKg) || 0,
        role: el.dataset.productRole || '',
        roleTone: el.dataset.productRoleTone || ''
      };
      if (rec.key) prodMeta[rec.key] = meta;
      if (rec.id) prodMetaById[rec.id] = meta;
      return rec;
    });

    core.configureCatalog(rawRecords);

    var DEFAULT_LOADS = [
      { id: 'fridge', name: '12V RV Fridge', watts: 60, hours: 10, checked: true, simultaneous: true, icon: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M5 10h14"/>' },
      { id: 'lights', name: 'LED Cabin Lights', watts: 25, hours: 6, checked: true, simultaneous: true, icon: '<path d="M9 18h6M10 21h4M8.5 14.5A6.5 6.5 0 1 1 15.5 14.5"/>' },
      { id: 'wifi', name: 'Starlink / Wi-Fi', watts: 50, hours: 2, checked: true, simultaneous: true, icon: '<path d="M5 12.5a10 10 0 0 1 14 0M8 16a6 6 0 0 1 8 0M12 19.5h.01"/>' },
      { id: 'trolling', name: '55 lb Trolling Motor', watts: 540, hours: 2, checked: false, simultaneous: true, icon: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>' },
      { id: 'inverter', name: 'Microwave / Inverter', watts: 1000, hours: 1, checked: false, simultaneous: true, icon: '<rect x="2" y="5" width="20" height="14" rx="2"/><rect x="5" y="8" width="10" height="8" rx="1"/>' },
      { id: 'cpap', name: 'CPAP / Laptop', watts: 65, hours: 8, checked: false, simultaneous: false, icon: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M2 20h20"/>' }
    ];

    var state = {
      mode: 'rv',
      unit: 'in',
      preset: 'weekend',
      spaceMode: 'all',
      lenMm: 400,
      widMm: 220,
      heiMm: 250,
      series: 1,
      days: 1,
      fuel: 'gasoline',
      engine: 3.5,
      jcond: 'standard',
      jprio: 'inflator',
      loads: DEFAULT_LOADS.map(function (l) { return Object.assign({}, l); })
    };

    var els = {
      modeBtns: Array.prototype.slice.call(root.querySelectorAll('[data-mode-btn]')),
      rvPanel: root.querySelector('[data-panel="rv"]'),
      jumpPanel: root.querySelector('[data-panel="jump"]'),
      presetBtns: Array.prototype.slice.call(root.querySelectorAll('[data-preset]')),
      unitBtns: Array.prototype.slice.call(root.querySelectorAll('[data-unit-btn]')),
      spaceBtns: Array.prototype.slice.call(root.querySelectorAll('[data-space]')),
      measuredBox: root.querySelector('[data-measured-box]'),
      rngLen: root.querySelector('[data-rng-len]'),
      rngWid: root.querySelector('[data-rng-wid]'),
      rngHei: root.querySelector('[data-rng-hei]'),
      lblLen: root.querySelector('[data-lbl-len]'),
      lblWid: root.querySelector('[data-lbl-wid]'),
      lblHei: root.querySelector('[data-lbl-hei]'),
      minLen: root.querySelector('[data-min-len]'),
      maxLen: root.querySelector('[data-max-len]'),
      minWid: root.querySelector('[data-min-wid]'),
      maxWid: root.querySelector('[data-max-wid]'),
      minHei: root.querySelector('[data-min-hei]'),
      maxHei: root.querySelector('[data-max-hei]'),
      dimG24: root.querySelector('[data-dim-g24]'),
      dimG31: root.querySelector('[data-dim-g31]'),
      seriesBtns: Array.prototype.slice.call(root.querySelectorAll('[data-series]')),
      rngDays: root.querySelector('[data-rng-days]'),
      lblDays: root.querySelector('[data-lbl-days]'),
      totalLoadBadge: root.querySelector('[data-total-load-badge]'),
      loadsGrid: root.querySelector('[data-rv-loads-grid]'),
      fuelBtns: Array.prototype.slice.call(root.querySelectorAll('[data-fuel]')),
      rngEngine: root.querySelector('[data-rng-engine]'),
      lblEngine: root.querySelector('[data-lbl-engine]'),
      maxEngine: root.querySelector('[data-max-engine]'),
      jcondBtns: Array.prototype.slice.call(root.querySelectorAll('[data-jcond]')),
      jprioBtns: Array.prototype.slice.call(root.querySelectorAll('[data-jprio]')),
      resKicker: root.querySelector('[data-res-kicker]'),
      resImg: root.querySelector('[data-res-img]'),
      resTitle: root.querySelector('[data-res-title]'),
      resPrice: root.querySelector('[data-res-price]'),
      resCompare: root.querySelector('[data-res-compare]'),
      resNet: root.querySelector('[data-res-net]'),
      resSpecs: root.querySelector('[data-res-specs]'),
      resGaugeWrap: root.querySelector('[data-res-gauge-wrap]'),
      resGaugeLbl: root.querySelector('[data-res-gauge-lbl]'),
      resGaugePct: root.querySelector('[data-res-gauge-pct]'),
      resGaugeFill: root.querySelector('[data-res-gauge-fill]'),
      mBankLbl: root.querySelector('[data-m-bank-lbl]'),
      mBank: root.querySelector('[data-m-bank]'),
      mWhLbl: root.querySelector('[data-m-wh-lbl]'),
      mWh: root.querySelector('[data-m-wh]'),
      mDaysLbl: root.querySelector('[data-m-days-lbl]'),
      mDays: root.querySelector('[data-m-days]'),
      resWarn: root.querySelector('[data-res-warn]'),
      resCta: root.querySelector('[data-res-cta]'),
      resAltCta: root.querySelector('[data-res-alt-cta]'),
      shareBtn: root.querySelector('[data-share-btn]'),
      resSupportCta: root.querySelector('[data-res-support-cta]'),
      resNote: root.querySelector('[data-res-note]'),
      runnerupTitle: root.querySelector('[data-runnerup-title]'),
      runnerupSub: root.querySelector('[data-runnerup-sub]'),
      runnerupList: root.querySelector('[data-runnerup-list]')
    };

    function escapeHtml(value) {
      return String(value == null ? '' : value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }

    function hasAnalyticsConsent() {
      var privacy = window.Shopify && window.Shopify.customerPrivacy;
      if (!privacy) return false;
      try {
        if (typeof privacy.analyticsProcessingAllowed === 'function') return privacy.analyticsProcessingAllowed() === true;
        if (typeof privacy.getTrackingConsent === 'function') {
          var c = privacy.getTrackingConsent();
          return c === 'yes' || c === true;
        }
        if (typeof privacy.currentVisitorConsent === 'function') {
          var v = privacy.currentVisitorConsent();
          return Boolean(v && (v.analytics === true || v.analytics === 'yes'));
        }
      } catch (_) {
        return false;
      }
      return false;
    }

    function track(eventName, details) {
      var payload = {
        event: 'suntneew_power_planner',
        suntneew_event: eventName,
        scenario: (details && details.scenario) || state.mode,
        result_type: details && details.resultType ? details.resultType : undefined,
        energy_band: details && details.energyBand ? details.energyBand : undefined,
        peak_band: details && details.peakBand ? details.peakBand : undefined,
        product_id: details && details.productId ? details.productId : undefined
      };
      Object.keys(payload).forEach(function (k) {
        if (payload[k] === undefined) delete payload[k];
      });

      try {
        if (typeof window.clarity === 'function') {
          window.clarity('set', 'planner_scenario', state.mode);
          window.clarity('event', 'planner_' + eventName);
        }
        document.dispatchEvent(new CustomEvent('suntneew:planner', { detail: payload }));
      } catch (_) {}

      if (!hasAnalyticsConsent()) return false;
      try {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push(payload);
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'suntneew_power_planner', payload);
        }
      } catch (_) {}
      return true;
    }

    function scheduleRecTrack(result) {
      if (lastRecTrackTimer) clearTimeout(lastRecTrackTimer);
      lastRecTrackTimer = setTimeout(function () {
        if (!result) return;
        track('recommendation_viewed', {
          scenario: state.mode,
          resultType: result.resultType,
          energyBand: result.energyBand,
          peakBand: result.peakBand,
          productId: result.productId
        });
      }, 600);
    }

    function fmtDim(mm, decimals) {
      if (state.unit === 'in') {
        return (Number(mm) / 25.4).toFixed(decimals == null ? 2 : decimals) + ' in';
      }
      return Math.round(Number(mm)) + ' mm';
    }

    function fmtTriple(l, w, h) {
      if (state.unit === 'in') {
        return (l / 25.4).toFixed(2) + ' \u00D7 ' + (w / 25.4).toFixed(2) + ' \u00D7 ' + (h / 25.4).toFixed(2) + ' in';
      }
      return Math.round(l) + ' \u00D7 ' + Math.round(w) + ' \u00D7 ' + Math.round(h) + ' mm';
    }

    function fmtWeight(kg) {
      if (!kg || kg <= 0) return '';
      if (state.unit === 'in') {
        return (kg * 2.20462).toFixed(1) + ' lb';
      }
      return kg.toFixed(kg < 2 ? 2 : 1) + ' kg';
    }

    function pluralDays(n) {
      return n + (Number(n) === 1 ? ' day' : ' days');
    }

    function pluralUnits(n) {
      return n + (Number(n) === 1 ? ' unit' : ' units');
    }

    function formatMoneyDiff(cents) {
      var dollars = (Number(cents) / 100);
      if (!Number.isFinite(dollars) || dollars <= 0) return '';
      return '$' + dollars.toFixed(dollars % 1 === 0 ? 0 : 2);
    }

    function applyPresetLoads(presetName) {
      state.preset = presetName;
      state.loads = DEFAULT_LOADS.map(function (l) { return Object.assign({}, l); });
      if (presetName === 'weekend') {
        state.loads.forEach(function (l) {
          l.checked = ['fridge', 'lights', 'wifi'].indexOf(l.id) !== -1;
        });
        state.spaceMode = 'all';
        state.series = 1;
        state.days = 1;
      } else if (presetName === 'trolling') {
        state.loads.forEach(function (l) {
          l.checked = l.id === 'trolling';
        });
        state.spaceMode = 'group31';
        state.series = 1;
        state.days = 1;
      } else if (presetName === 'offgrid') {
        state.loads.forEach(function (l) {
          l.checked = ['fridge', 'lights', 'wifi', 'inverter', 'cpap'].indexOf(l.id) !== -1;
        });
        state.spaceMode = 'all';
        state.days = 2;
      }
    }

    function saveStorage() {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
          mode: state.mode,
          unit: state.unit,
          preset: state.preset,
          spaceMode: state.spaceMode,
          lenMm: state.lenMm,
          widMm: state.widMm,
          heiMm: state.heiMm,
          series: state.series,
          days: state.days,
          fuel: state.fuel,
          engine: state.engine,
          jcond: state.jcond,
          jprio: state.jprio,
          loads: state.loads.map(function (l) {
            return {
              id: l.id,
              name: l.name,
              watts: l.watts,
              hours: l.hours,
              checked: l.checked,
              simultaneous: l.simultaneous,
              isCustom: Boolean(l.isCustom)
            };
          })
        }));
      } catch (_) {}
    }

    function restoreFromStorageOrQuery() {
      var params = new URLSearchParams(window.location.search || '');
      var hasQuery = false;

      if (!params.toString()) {
        try {
          var raw = window.sessionStorage.getItem(STORAGE_KEY);
          if (raw) {
            var saved = JSON.parse(raw);
            if (saved && (saved.mode === 'rv' || saved.mode === 'jump')) state.mode = saved.mode;
            if (saved && (saved.unit === 'in' || saved.unit === 'mm')) state.unit = saved.unit;
            if (saved && typeof saved.preset === 'string') state.preset = saved.preset;
            if (saved && ['all', 'group24', 'group31', 'measured'].indexOf(saved.spaceMode) !== -1) state.spaceMode = saved.spaceMode;
            if (saved && Number.isFinite(Number(saved.lenMm))) state.lenMm = Math.max(260, Math.min(1000, Number(saved.lenMm)));
            if (saved && Number.isFinite(Number(saved.widMm))) state.widMm = Math.max(170, Math.min(600, Number(saved.widMm)));
            if (saved && Number.isFinite(Number(saved.heiMm))) state.heiMm = Math.max(212, Math.min(500, Number(saved.heiMm)));
            if (saved && [1, 2, 3, 4].indexOf(Number(saved.series)) !== -1) state.series = Number(saved.series);
            if (saved && Number.isFinite(Number(saved.days))) state.days = Math.max(1, Math.min(14, Number(saved.days)));
            if (saved && (saved.fuel === 'gasoline' || saved.fuel === 'diesel')) state.fuel = saved.fuel;
            if (saved && Number.isFinite(Number(saved.engine))) state.engine = Math.max(0.5, Math.min(saved.fuel === 'diesel' ? 6.0 : 9.0, Number(saved.engine)));
            if (saved && ['standard', 'cold', 'demanding'].indexOf(saved.jcond) !== -1) state.jcond = saved.jcond;
            if (saved && ['inflator', 'compact', 'reserve', 'charging', 'display'].indexOf(saved.jprio) !== -1) state.jprio = saved.jprio;
            if (saved && Array.isArray(saved.loads) && saved.loads.length) {
              state.loads = saved.loads.map(function (sl) {
                var base = DEFAULT_LOADS.find(function (dl) { return dl.id === sl.id; });
                return {
                  id: sl.id || 'custom-' + (++customSeq),
                  name: String(sl.name || 'Custom device').slice(0, 40),
                  watts: Math.max(1, Math.min(10000, Number(sl.watts) || 100)),
                  hours: Math.max(0.5, Math.min(24, Number(sl.hours) || 1)),
                  checked: sl.checked !== false,
                  simultaneous: sl.simultaneous !== false,
                  isCustom: Boolean(sl.isCustom),
                  icon: base ? base.icon : '<path d="m13 2-9 12h7l-1 8 9-12h-7l1-8Z"/>'
                };
              });
            }
          }
        } catch (_) {}
      }

      if (params.has('scenario')) {
        var sc = (params.get('scenario') || '').toLowerCase();
        if (sc === 'rv' || sc === 'jump') {
          state.mode = sc;
          hasQuery = true;
        }
      }
      if (params.has('unit')) {
        var u = (params.get('unit') || '').toLowerCase();
        if (u === 'in' || u === 'mm') {
          state.unit = u;
          hasQuery = true;
        }
      }
      if (params.has('preset')) {
        var pr = (params.get('preset') || '').toLowerCase();
        if (['weekend', 'trolling', 'offgrid'].indexOf(pr) !== -1) {
          applyPresetLoads(pr);
          hasQuery = true;
        }
      }
      if (params.has('space')) {
        var sp = (params.get('space') || '').toLowerCase();
        if (['all', 'group24', 'group31', 'measured'].indexOf(sp) !== -1) {
          state.spaceMode = sp;
          hasQuery = true;
        }
      }
      if (params.has('len')) state.lenMm = Math.max(260, Math.min(1000, Number(params.get('len')) || 400));
      if (params.has('wid')) state.widMm = Math.max(170, Math.min(600, Number(params.get('wid')) || 220));
      if (params.has('hei')) state.heiMm = Math.max(212, Math.min(500, Number(params.get('hei')) || 250));
      if (params.has('series')) {
        var sr = Number(params.get('series'));
        if ([1, 2, 3, 4].indexOf(sr) !== -1) state.series = sr;
      }
      if (params.has('days')) {
        var dy = Number(params.get('days'));
        if (Number.isFinite(dy)) state.days = Math.max(1, Math.min(14, Math.round(dy)));
      }
      if (params.has('fuel')) {
        var fl = (params.get('fuel') || '').toLowerCase();
        if (fl === 'gasoline' || fl === 'diesel') state.fuel = fl;
      }
      if (params.has('engine')) {
        var en = Number(params.get('engine'));
        if (Number.isFinite(en)) state.engine = Math.max(0.5, Math.min(state.fuel === 'diesel' ? 6.0 : 9.0, en));
      }
      if (params.has('cond')) {
        var cd = (params.get('cond') || '').toLowerCase();
        if (['standard', 'cold', 'demanding'].indexOf(cd) !== -1) state.jcond = cd;
      }
      if (params.has('priority')) {
        var jp = (params.get('priority') || '').toLowerCase();
        if (['inflator', 'compact', 'reserve', 'charging', 'display'].indexOf(jp) !== -1) state.jprio = jp;
      }
      if (hasQuery) saveStorage();
    }

    function buildShareUrl() {
      var url = new URL(window.location.href);
      url.search = '';
      url.searchParams.set('scenario', state.mode);
      if (state.mode === 'rv') {
        url.searchParams.set('unit', state.unit);
        url.searchParams.set('space', state.spaceMode);
        if (state.spaceMode === 'measured') {
          url.searchParams.set('len', String(Math.round(state.lenMm)));
          url.searchParams.set('wid', String(Math.round(state.widMm)));
          url.searchParams.set('hei', String(Math.round(state.heiMm)));
        }
        url.searchParams.set('series', String(state.series));
        url.searchParams.set('days', String(state.days));
        if (['weekend', 'trolling', 'offgrid'].indexOf(state.preset) !== -1) {
          url.searchParams.set('preset', state.preset);
        }
      } else {
        url.searchParams.set('fuel', state.fuel);
        url.searchParams.set('engine', state.engine.toFixed(1));
        url.searchParams.set('cond', state.jcond);
        url.searchParams.set('priority', state.jprio);
      }
      return url.toString();
    }

    function renderLoads() {
      if (!els.loadsGrid) return;
      var html = state.loads.map(function (ld, idx) {
        var wh = Math.round(ld.watts * ld.hours);
        var customHead = ld.isCustom
          ? '<div class="sn-load-item__custom-head">' +
              '<input type="text" maxlength="40" value="' + escapeHtml(ld.name) + '" aria-label="Custom device name" data-load-name="' + idx + '">' +
              '<button type="button" class="sn-load-item__remove" data-load-remove="' + idx + '">Remove</button>' +
            '</div>'
          : '';
        return (
          '<div class="sn-load-item ' + (ld.checked ? 'is-selected' : '') + '" data-load-idx="' + idx + '">' +
            '<div class="sn-load-item__top">' +
              '<label class="sn-load-item__name">' +
                '<input type="checkbox" ' + (ld.checked ? 'checked' : '') + ' data-load-chk="' + idx + '">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ld.icon + '</svg>' +
                '<span>' + escapeHtml(ld.name) + '</span>' +
              '</label>' +
              '<span class="sn-load-item__meta">' + Math.round(ld.watts) + 'W</span>' +
            '</div>' +
            '<div class="sn-load-item__controls" ' + (ld.checked ? '' : 'hidden') + '>' +
              customHead +
              '<label class="sn-load-item__field"><span>Watts</span><input type="number" min="1" max="10000" step="5" value="' + Math.round(ld.watts) + '" data-load-watts="' + idx + '"></label>' +
              '<label class="sn-load-item__field"><span>Hrs/day</span><input type="number" min="0.5" max="24" step="0.5" value="' + ld.hours + '" data-load-hrs="' + idx + '"></label>' +
              '<div class="sn-load-item__foot">' +
                '<label class="sn-load-item__simul"><input type="checkbox" ' + (ld.simultaneous ? 'checked' : '') + ' data-load-simul="' + idx + '"><span>Runs simultaneously</span></label>' +
                '<span class="sn-load-item__wh">' + wh.toLocaleString() + ' Wh/day</span>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      html += '<button type="button" class="sn-add-load-btn" data-add-load>' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>' +
        '<span>Add Custom Appliance</span>' +
      '</button>';

      els.loadsGrid.innerHTML = html;

      Array.prototype.forEach.call(els.loadsGrid.querySelectorAll('[data-load-chk]'), function (el) {
        el.addEventListener('change', function (e) {
          state.loads[Number(e.target.dataset.loadChk)].checked = e.target.checked;
          state.preset = 'custom';
          renderLoads();
          recalc(true);
        });
      });

      Array.prototype.forEach.call(els.loadsGrid.querySelectorAll('[data-load-watts]'), function (el) {
        el.addEventListener('change', function (e) {
          var idx = Number(e.target.dataset.loadWatts);
          state.loads[idx].watts = Math.max(1, Math.min(10000, Number(e.target.value) || 50));
          state.preset = 'custom';
          renderLoads();
          recalc(true);
        });
      });

      Array.prototype.forEach.call(els.loadsGrid.querySelectorAll('[data-load-hrs]'), function (el) {
        el.addEventListener('change', function (e) {
          var idx = Number(e.target.dataset.loadHrs);
          state.loads[idx].hours = Math.max(0.5, Math.min(24, Number(e.target.value) || 1));
          state.preset = 'custom';
          renderLoads();
          recalc(true);
        });
      });

      Array.prototype.forEach.call(els.loadsGrid.querySelectorAll('[data-load-simul]'), function (el) {
        el.addEventListener('change', function (e) {
          var idx = Number(e.target.dataset.loadSimul);
          state.loads[idx].simultaneous = e.target.checked;
          state.preset = 'custom';
          recalc(true);
        });
      });

      Array.prototype.forEach.call(els.loadsGrid.querySelectorAll('[data-load-name]'), function (el) {
        el.addEventListener('input', function (e) {
          var idx = Number(e.target.dataset.loadName);
          state.loads[idx].name = e.target.value.slice(0, 40) || 'Custom device';
          var titleSpan = e.target.closest('.sn-load-item').querySelector('.sn-load-item__name span');
          if (titleSpan) titleSpan.textContent = state.loads[idx].name;
          saveStorage();
        });
      });

      Array.prototype.forEach.call(els.loadsGrid.querySelectorAll('[data-load-remove]'), function (el) {
        el.addEventListener('click', function (e) {
          var idx = Number(e.target.dataset.loadRemove);
          state.loads.splice(idx, 1);
          state.preset = 'custom';
          renderLoads();
          recalc(true);
        });
      });

      var addBtn = els.loadsGrid.querySelector('[data-add-load]');
      if (addBtn) {
        addBtn.addEventListener('click', function () {
          customSeq += 1;
          state.loads.push({
            id: 'custom-' + customSeq,
            name: 'Custom Device ' + customSeq,
            watts: 120,
            hours: 2,
            checked: true,
            simultaneous: true,
            isCustom: true,
            icon: '<path d="m13 2-9 12h7l-1 8 9-12h-7l1-8Z"/>'
          });
          state.preset = 'custom';
          renderLoads();
          recalc(true);
        });
      }
    }

    function syncControlsUI() {
      els.modeBtns.forEach(function (btn) {
        var active = btn.dataset.modeBtn === state.mode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      if (els.rvPanel) els.rvPanel.hidden = state.mode !== 'rv';
      if (els.jumpPanel) els.jumpPanel.hidden = state.mode !== 'jump';

      els.presetBtns.forEach(function (btn) {
        btn.classList.toggle('is-active', btn.dataset.preset === state.preset);
      });

      els.unitBtns.forEach(function (btn) {
        var active = btn.dataset.unitBtn === state.unit;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      els.spaceBtns.forEach(function (btn) {
        var active = btn.dataset.space === state.spaceMode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (els.measuredBox) els.measuredBox.hidden = state.spaceMode !== 'measured';

      if (els.dimG24) els.dimG24.textContent = fmtTriple(260, 170, 212);
      if (els.dimG31) els.dimG31.textContent = fmtTriple(339, 185, 218);
      if (els.rngLen) els.rngLen.value = String(state.lenMm);
      if (els.rngWid) els.rngWid.value = String(state.widMm);
      if (els.rngHei) els.rngHei.value = String(state.heiMm);
      if (els.lblLen) els.lblLen.textContent = fmtDim(state.lenMm);
      if (els.lblWid) els.lblWid.textContent = fmtDim(state.widMm);
      if (els.lblHei) els.lblHei.textContent = fmtDim(state.heiMm);
      if (els.minLen) els.minLen.textContent = fmtDim(260, 1);
      if (els.maxLen) els.maxLen.textContent = fmtDim(1000, 1);
      if (els.minWid) els.minWid.textContent = fmtDim(170, 1);
      if (els.maxWid) els.maxWid.textContent = fmtDim(600, 1);
      if (els.minHei) els.minHei.textContent = fmtDim(212, 1);
      if (els.maxHei) els.maxHei.textContent = fmtDim(500, 1);

      els.seriesBtns.forEach(function (btn) {
        var active = Number(btn.dataset.series) === state.series;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (els.rngDays) els.rngDays.value = String(state.days);
      if (els.lblDays) els.lblDays.textContent = pluralDays(state.days);

      els.fuelBtns.forEach(function (btn) {
        var active = btn.dataset.fuel === state.fuel;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      var maxEng = state.fuel === 'diesel' ? 6.0 : 9.0;
      if (state.engine > maxEng) state.engine = maxEng;
      if (els.rngEngine) {
        els.rngEngine.max = String(maxEng);
        els.rngEngine.value = state.engine.toFixed(1);
      }
      if (els.maxEngine) els.maxEngine.textContent = maxEng.toFixed(1) + 'L';
      if (els.lblEngine) els.lblEngine.textContent = state.engine.toFixed(1) + 'L';

      els.jcondBtns.forEach(function (btn) {
        var active = btn.dataset.jcond === state.jcond;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      els.jprioBtns.forEach(function (btn) {
        var active = btn.dataset.jprio === state.jprio;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    function renderPricing(meta) {
      if (els.resPrice) {
        els.resPrice.textContent = meta && meta.price ? meta.price : '';
        els.resPrice.hidden = !(meta && meta.price);
      }
      if (els.resCompare && els.resNet) {
        if (meta && meta.compareCents > meta.priceCents && meta.comparePrice) {
          els.resCompare.textContent = meta.comparePrice;
          els.resCompare.hidden = false;
          els.resNet.textContent = 'Save ' + formatMoneyDiff(meta.compareCents - meta.priceCents);
          els.resNet.hidden = false;
        } else if (meta && meta.role) {
          els.resCompare.hidden = true;
          els.resNet.textContent = meta.role;
          els.resNet.hidden = false;
        } else {
          els.resCompare.hidden = true;
          els.resNet.hidden = true;
        }
      }
    }

    function recalc(shouldTrack) {
      syncControlsUI();
      var catalog = core.getCatalog();

      if (state.mode === 'rv') {
        var activeLoads = state.loads.filter(function (l) { return l.checked; });
        var loadStats = core.calculateLoads(activeLoads.map(function (l) {
          return { watts: l.watts, hours: l.hours, selected: true, simultaneous: l.simultaneous };
        }));
        if (els.totalLoadBadge) {
          els.totalLoadBadge.textContent = Math.round(loadStats.dailyWh).toLocaleString() + ' Wh/day \u00B7 ' + Math.round(loadStats.peakW).toLocaleString() + 'W peak';
        }

        var plan = core.recommendRv({
          spaceMode: state.spaceMode,
          spaceLongMm: state.lenMm,
          spaceShortMm: state.widMm,
          spaceHeightMm: state.heiMm,
          seriesCount: state.series,
          backupDays: state.days,
          loads: activeLoads.map(function (l) {
            return { watts: l.watts, hours: l.hours, selected: true, simultaneous: l.simultaneous };
          })
        });

        var fallbackRv = catalog.rv.find(function (x) {
          if (state.spaceMode === 'group24') return x.key === 'rv-g24';
          if (state.spaceMode === 'group31') return x.key === 'rv-g31';
          if (state.spaceMode === 'measured') return x.lengthMm <= state.lenMm && x.widthMm <= state.widMm && x.heightMm <= state.heiMm;
          return true;
        }) || catalog.rv[0];

        var isMatch = plan && plan.status === 'match';
        var p = isMatch
          ? (catalog.rv.find(function (x) { return x.key === plan.productKey; }) || fallbackRv)
          : fallbackRv;
        var meta = prodMeta[p.key] || prodMeta['rv-g31'];
        var qty = isMatch ? plan.quantity : state.series;
        var combinedWh = isMatch ? plan.combinedWh : p.capacityWh * qty;
        var usableWh = Math.round(combinedWh * core.PLANNING_FACTOR);
        var totalNeedWh = loadStats.dailyWh * state.days;
        var rawPct = usableWh > 0 ? Math.round((totalNeedWh / usableWh) * 100) : 100;
        var pct = Math.max(0, Math.min(100, rawPct));
        var estDays = loadStats.dailyWh > 0 ? (usableWh / loadStats.dailyWh).toFixed(1) : '30+';

        if (els.resKicker) {
          els.resKicker.classList.toggle('is-warn', !isMatch);
          els.resKicker.textContent = !isMatch
            ? '\u26A0 EXCEEDS SINGLE-BANK OR TRAY LIMIT'
            : (state.spaceMode === 'group24'
              ? '\u2713 GROUP 24 COMPACT TRAY FIT'
              : state.spaceMode === 'group31'
                ? '\u2713 GROUP 31 TRAY FIT'
                : '\u2713 VERIFIED FIT & CAPACITY MATCH');
        }
        if (els.resImg && meta.image) {
          els.resImg.src = meta.image;
          els.resImg.alt = 'SuntNeew ' + p.model + ' LiFePO4 Battery';
        }
        if (els.resTitle) {
          els.resTitle.textContent = 'SuntNeew ' + p.model + ' LiFePO4' + (qty > 1 ? ' \u00D7 ' + qty : '');
        }
        renderPricing(meta);

        var weightText = fmtWeight(meta.weightKg);
        if (els.resSpecs) {
          els.resSpecs.textContent = fmtTriple(p.lengthMm, p.widthMm, p.heightMm) +
            (weightText ? ' \u00B7 ' + weightText + '/unit' : '') +
            ' \u00B7 ' + Math.round(combinedWh).toLocaleString() + 'Wh total';
        }
        if (els.resGaugeWrap) els.resGaugeWrap.hidden = false;
        if (els.resGaugeLbl) els.resGaugeLbl.textContent = pluralDays(state.days) + ' Draw vs. Usable Reserve (85%)';
        if (els.resGaugePct) els.resGaugePct.textContent = rawPct + '% used';
        if (els.resGaugeFill) {
          els.resGaugeFill.style.width = pct + '%';
          els.resGaugeFill.classList.toggle('is-over', rawPct > 100 || !isMatch);
        }

        if (els.mBankLbl) els.mBankLbl.textContent = 'Recommended Bank';
        if (els.mBank) els.mBank.textContent = isMatch ? (qty + ' \u00D7 ' + (12.8 * state.series).toFixed(1) + 'V (' + plan.seriesCount + 'S' + plan.parallelCount + 'P)') : ('Max ' + state.series + 'S4P');
        if (els.mWhLbl) els.mWhLbl.textContent = 'Usable Energy';
        if (els.mWh) els.mWh.textContent = usableWh.toLocaleString() + ' Wh';
        if (els.mDaysLbl) els.mDaysLbl.textContent = 'Est. Runtime';
        if (els.mDays) els.mDays.textContent = estDays + ' days';

        if (els.resWarn) {
          if (!activeLoads.length) {
            els.resWarn.hidden = false;
            els.resWarn.textContent = 'Select at least one appliance below to calculate your battery bank.';
          } else if (!isMatch) {
            els.resWarn.hidden = false;
            els.resWarn.textContent = (plan && plan.reason ? plan.reason + ' ' : '') +
              'Try switching to Compare All trays, stepping up system voltage (25.6V / 51.2V), or reducing backup days.';
          } else {
            els.resWarn.hidden = true;
            els.resWarn.textContent = '';
          }
        }

        if (els.resCta) {
          els.resCta.href = meta.url;
          els.resCta.dataset.productId = meta.id;
          els.resCta.textContent = 'View ' + p.model + ' Details \u2192';
        }

        var altKey = isMatch && plan.alternateKey ? plan.alternateKey : (p.key === 'rv-g31' ? 'rv-g24' : 'rv-g31');
        var altProd = catalog.rv.find(function (x) { return x.key === altKey; });
        var altMeta = altProd ? prodMeta[altProd.key] : null;
        if (els.resAltCta) {
          if (altMeta && altProd.key !== p.key) {
            els.resAltCta.hidden = false;
            els.resAltCta.href = altMeta.url;
            els.resAltCta.dataset.productId = altMeta.id;
            els.resAltCta.textContent = 'Compare ' + altProd.model + (altMeta.price ? ' (' + altMeta.price + ')' : '');
          } else {
            els.resAltCta.hidden = true;
          }
        }

        if (els.resSupportCta) {
          var supportUrl = root.dataset.supportUrl || '/pages/contact-us';
          var sep = supportUrl.indexOf('?') === -1 ? '?' : '&';
          els.resSupportCta.href = supportUrl + sep + 'planner=scenario-rv&result=technical-review';
          els.resSupportCta.hidden = isMatch;
        }

        if (els.resNote) {
          if (isMatch) {
            var noteHtml = '<strong>Sizing note:</strong> ' + (qty > 1 ? pluralUnits(qty) + ' of ' : '') +
              escapeHtml(p.model) + ' (' + escapeHtml(fmtTriple(p.lengthMm, p.widthMm, p.heightMm)) + ') deliver ' +
              usableWh.toLocaleString() + 'Wh usable reserve (85% planning factor) for your ' +
              Math.round(loadStats.dailyWh).toLocaleString() + 'Wh/day load (' + Math.round(loadStats.peakW).toLocaleString() + 'W peak).';
            if (plan.productCaveat) {
              noteHtml += ' ' + escapeHtml(plan.productCaveat);
            }
            els.resNote.innerHTML = noteHtml;
          } else {
            els.resNote.innerHTML = '<strong>Closest reference:</strong> ' + escapeHtml(meta.description);
          }
        }

        var othersRv = catalog.rv.filter(function (x) { return x.key !== p.key; });
        if (els.runnerupTitle) els.runnerupTitle.textContent = 'Full RV Lineup Comparison';
        if (els.runnerupSub) els.runnerupSub.textContent = othersRv.length + ' alternatives';
        if (els.runnerupList) {
          els.runnerupList.innerHTML = othersRv.map(function (item) {
            var im = prodMeta[item.key] || prodMeta['rv-g31'];
            var fitsBay = true;
            var badgeText = im.role || 'Alternative';
            var badgeCls = im.roleTone ? 'is-' + im.roleTone : '';
            if (state.spaceMode === 'group24' && item.fit !== 'group24') {
              fitsBay = false;
              badgeText = 'Too long (' + fmtDim(item.lengthMm) + ')';
              badgeCls = 'is-warn';
            } else if (state.spaceMode === 'group31' && item.fit !== 'group24' && item.fit !== 'group31') {
              fitsBay = false;
              badgeText = 'Too long (' + fmtDim(item.lengthMm) + ')';
              badgeCls = 'is-warn';
            } else if (state.spaceMode === 'measured' && (item.lengthMm > state.lenMm || item.widthMm > state.widMm || item.heightMm > state.heiMm)) {
              fitsBay = false;
              badgeText = 'Exceeds tray (' + fmtDim(item.lengthMm) + ')';
              badgeCls = 'is-warn';
            } else if (loadStats.peakW > item.outputW * state.series * item.maxParallel) {
              fitsBay = false;
              badgeText = 'Max ' + Math.round(item.outputW * state.series * item.maxParallel).toLocaleString() + 'W';
              badgeCls = 'is-warn';
            }
            var itemUsable = Math.round(item.capacityWh * state.series * 0.85);
            var itemDays = loadStats.dailyWh > 0 ? (itemUsable / loadStats.dailyWh).toFixed(1) : '30+';
            return (
              '<div class="sn-runnerup-card ' + (fitsBay ? '' : 'is-muted') + '">' +
                '<img src="' + escapeHtml(im.image) + '" alt="' + escapeHtml(item.model) + '" width="54" height="54" loading="lazy">' +
                '<div>' +
                  '<div class="sn-runnerup-card__top">' +
                    '<span class="sn-runnerup-card__name">' + escapeHtml(item.model) + '</span>' +
                    '<span class="sn-role-pill ' + escapeHtml(badgeCls) + '">' + escapeHtml(badgeText) + '</span>' +
                  '</div>' +
                  '<div class="sn-runnerup-card__meta">' + escapeHtml(fmtTriple(item.lengthMm, item.widthMm, item.heightMm)) + ' \u00B7 ' + escapeHtml(itemDays) + 'd est. (' + Math.round(item.capacityWh).toLocaleString() + 'Wh/unit)</div>' +
                '</div>' +
                '<div class="sn-runnerup-card__right">' +
                  '<span class="sn-runnerup-card__price">' + escapeHtml(im.price) + '</span>' +
                  '<a class="sn-runnerup-card__link" href="' + escapeHtml(im.url) + '" data-runnerup-link data-product-id="' + escapeHtml(im.id) + '">View \u2192</a>' +
                '</div>' +
              '</div>'
            );
          }).join('');
        }

        if (shouldTrack) scheduleRecTrack(plan);
      } else {
        var jplan = core.recommendJump({
          voltage: '12v',
          fuel: state.fuel,
          engineLiters: state.engine,
          environment: state.jcond,
          priority: state.jprio
        });

        var jMatch = jplan && jplan.status === 'match';
        var jp = jMatch
          ? (catalog.jump.find(function (x) { return x.key === jplan.productKey; }) || catalog.jump[catalog.jump.length - 1])
          : catalog.jump[catalog.jump.length - 1];
        var jmeta = prodMeta[jp.key] || prodMeta['jump-b21ap'];

        if (els.resKicker) {
          els.resKicker.classList.toggle('is-warn', !jMatch);
          els.resKicker.textContent = jMatch
            ? '\u2713 RATED UP TO ' + jp.gasoline + 'L GAS / ' + jp.diesel + 'L DIESEL'
            : '\u26A0 EXCEEDS 12V COVERAGE';
        }
        if (els.resImg && jmeta.image) {
          els.resImg.src = jmeta.image;
          els.resImg.alt = 'SuntNeew ' + jp.model;
        }
        if (els.resTitle) {
          els.resTitle.textContent = 'SuntNeew ' + jp.model;
        }
        renderPricing(jmeta);

        var jWeight = fmtWeight(jmeta.weightKg);
        if (els.resSpecs) {
          els.resSpecs.textContent = jp.variant + (jWeight ? ' \u00B7 ' + jWeight : '');
        }
        if (els.resGaugeWrap) els.resGaugeWrap.hidden = true;
        if (els.mBankLbl) els.mBankLbl.textContent = 'Gasoline Limit';
        if (els.mBank) els.mBank.textContent = 'Up to ' + jp.gasoline + 'L';
        if (els.mWhLbl) els.mWhLbl.textContent = 'Diesel Limit';
        if (els.mWh) els.mWh.textContent = 'Up to ' + jp.diesel + 'L';
        if (els.mDaysLbl) els.mDaysLbl.textContent = 'Vehicle System';
        if (els.mDays) els.mDays.textContent = '12V Vehicles';

        if (els.resWarn) {
          if (!jMatch) {
            els.resWarn.hidden = false;
            els.resWarn.textContent = (jplan && jplan.reason) || 'This engine requirement exceeds our current 12V lineup.';
          } else {
            els.resWarn.hidden = true;
            els.resWarn.textContent = '';
          }
        }

        if (els.resCta) {
          els.resCta.href = jmeta.url;
          els.resCta.dataset.productId = jmeta.id;
          els.resCta.textContent = 'View Product Details \u2192';
        }

        var altJump = jMatch && jplan.alternateKey ? catalog.jump.find(function (x) { return x.key === jplan.alternateKey; }) : null;
        var altJumpMeta = altJump ? prodMeta[altJump.key] : null;
        if (els.resAltCta) {
          if (altJumpMeta && altJump.key !== jp.key) {
            els.resAltCta.hidden = false;
            els.resAltCta.href = altJumpMeta.url;
            els.resAltCta.dataset.productId = altJumpMeta.id;
            els.resAltCta.textContent = 'Compare ' + altJump.model.replace(/\s+Jump Starter.*$/i, '') + (altJumpMeta.price ? ' (' + altJumpMeta.price + ')' : '');
          } else {
            els.resAltCta.hidden = true;
          }
        }

        if (els.resSupportCta) {
          var jSupportUrl = root.dataset.supportUrl || '/pages/contact-us';
          var jSep = jSupportUrl.indexOf('?') === -1 ? '?' : '&';
          els.resSupportCta.href = jSupportUrl + jSep + 'planner=scenario-jump&result=technical-review';
          els.resSupportCta.hidden = jMatch;
        }

        if (els.resNote) {
          els.resNote.innerHTML = jMatch
            ? '<strong>Engine match:</strong> Sized for your ' + state.engine.toFixed(1) + 'L ' + escapeHtml(state.fuel) +
              ' engine (with ' + escapeHtml(state.jcond) + ' planning margin: ' + jplan.planningLiters + 'L). ' + escapeHtml(jmeta.description)
            : '<strong>Support note:</strong> ' + escapeHtml(jmeta.description);
        }

        var othersJump = catalog.jump.filter(function (x) { return x.key !== jp.key; });
        var sortedJump = othersJump.sort(function (a, b) {
          var aFits = a[state.fuel] >= state.engine ? 0 : 1;
          var bFits = b[state.fuel] >= state.engine ? 0 : 1;
          var ap = a.priority && a.priority[state.jprio] != null ? a.priority[state.jprio] : 3;
          var bp = b.priority && b.priority[state.jprio] != null ? b.priority[state.jprio] : 3;
          return aFits - bFits || ap - bp;
        });

        if (els.runnerupTitle) els.runnerupTitle.textContent = 'Other Jump Starters to Consider';
        if (els.runnerupSub) els.runnerupSub.textContent = sortedJump.length + ' other models';
        if (els.runnerupList) {
          els.runnerupList.innerHTML = sortedJump.map(function (item) {
            var im = prodMeta[item.key] || prodMeta['jump-a20'];
            var fitsEngine = item[state.fuel] >= state.engine;
            var badgeText = fitsEngine ? (im.role || '12V Starter') : ('Up to ' + item[state.fuel] + 'L ' + state.fuel);
            var badgeCls = fitsEngine ? (im.roleTone ? 'is-' + im.roleTone : '') : 'is-warn';
            return (
              '<div class="sn-runnerup-card ' + (fitsEngine ? '' : 'is-muted') + '">' +
                '<img src="' + escapeHtml(im.image) + '" alt="' + escapeHtml(item.model) + '" width="54" height="54" loading="lazy">' +
                '<div>' +
                  '<div class="sn-runnerup-card__top">' +
                    '<span class="sn-runnerup-card__name">' + escapeHtml(item.model) + '</span>' +
                    '<span class="sn-role-pill ' + escapeHtml(badgeCls) + '">' + escapeHtml(badgeText) + '</span>' +
                  '</div>' +
                  '<div class="sn-runnerup-card__meta">' + escapeHtml(item.variant) + ' \u00B7 ' + item.gasoline + 'L Gas / ' + item.diesel + 'L Diesel</div>' +
                '</div>' +
                '<div class="sn-runnerup-card__right">' +
                  '<span class="sn-runnerup-card__price">' + escapeHtml(im.price) + '</span>' +
                  '<a class="sn-runnerup-card__link" href="' + escapeHtml(im.url) + '" data-runnerup-link data-product-id="' + escapeHtml(im.id) + '">View \u2192</a>' +
                '</div>' +
              '</div>'
            );
          }).join('');
        }

        if (shouldTrack) scheduleRecTrack(jplan);
      }

      saveStorage();
    }

    function setMode(mode) {
      if (mode !== 'rv' && mode !== 'jump') return;
      state.mode = mode;
      track('scenario_selected', { scenario: mode });
      recalc(true);
    }

    // Bind UI event listeners
    els.modeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setMode(btn.dataset.modeBtn);
      });
    });

    els.presetBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyPresetLoads(btn.dataset.preset);
        renderLoads();
        track('preset_selected', { scenario: 'rv', resultType: state.preset });
        recalc(true);
      });
    });

    els.unitBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.unit = btn.dataset.unitBtn === 'mm' ? 'mm' : 'in';
        track('unit_toggled', { scenario: state.mode, resultType: state.unit });
        recalc(false);
      });
    });

    els.spaceBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.spaceMode = btn.dataset.space;
        recalc(true);
      });
    });

    if (els.rngLen) {
      els.rngLen.addEventListener('input', function (e) {
        state.lenMm = Number(e.target.value);
        recalc(true);
      });
    }
    if (els.rngWid) {
      els.rngWid.addEventListener('input', function (e) {
        state.widMm = Number(e.target.value);
        recalc(true);
      });
    }
    if (els.rngHei) {
      els.rngHei.addEventListener('input', function (e) {
        state.heiMm = Number(e.target.value);
        recalc(true);
      });
    }

    els.seriesBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.series = Number(btn.dataset.series) || 1;
        recalc(true);
      });
    });

    if (els.rngDays) {
      els.rngDays.addEventListener('input', function (e) {
        state.days = Math.max(1, Math.min(14, Number(e.target.value) || 1));
        recalc(true);
      });
    }

    els.fuelBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.fuel = btn.dataset.fuel === 'diesel' ? 'diesel' : 'gasoline';
        recalc(true);
      });
    });

    if (els.rngEngine) {
      els.rngEngine.addEventListener('input', function (e) {
        state.engine = Number(e.target.value) || 3.5;
        recalc(true);
      });
    }

    els.jcondBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.jcond = btn.dataset.jcond;
        recalc(true);
      });
    });

    els.jprioBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.jprio = btn.dataset.jprio;
        recalc(true);
      });
    });

    if (els.shareBtn) {
      els.shareBtn.addEventListener('click', function () {
        var shareUrl = buildShareUrl();
        try {
          window.history.replaceState(null, '', shareUrl);
        } catch (_) {}
        var finishCopy = function () {
          els.shareBtn.classList.add('is-copied');
          els.shareBtn.textContent = 'Link Copied \u2713';
          if (shareResetTimer) clearTimeout(shareResetTimer);
          shareResetTimer = setTimeout(function () {
            els.shareBtn.classList.remove('is-copied');
            els.shareBtn.textContent = 'Copy Share Link';
          }, 2200);
          track('share_link_copied', { scenario: state.mode });
        };
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(shareUrl).then(finishCopy, function () {
            finishCopy();
          });
        } else {
          try {
            var ta = document.createElement('textarea');
            ta.value = shareUrl;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
          } catch (_) {}
          finishCopy();
        }
      });
    }

    root.addEventListener('click', function (e) {
      var prodLink = e.target.closest('[data-res-cta], [data-res-alt-cta], [data-runnerup-link]');
      if (prodLink) {
        track('product_clicked', { scenario: state.mode, productId: prodLink.dataset.productId });
      }
      var supLink = e.target.closest('[data-res-support-cta]');
      if (supLink) {
        track('support_clicked', { scenario: state.mode });
      }
    });

    window.SuntNeewPowerCalculator = {
      root: root,
      setMode: setMode,
      recalc: function () { recalc(false); },
      buildShareUrl: buildShareUrl,
      track: track
    };

    restoreFromStorageOrQuery();
    renderLoads();
    recalc(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
